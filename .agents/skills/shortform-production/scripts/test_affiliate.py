"""Offline unit tests for Shopee affiliate catalog and package validator."""
import io
import json
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

from affiliate import (
    check_package_markdown,
    is_valid_shopee_url,
    main,
    match_products,
    validate_catalog_data,
)


VALID_PACKAGE_MD = """# Content Package — Bikin Kolam Lele di Halaman

## Publishable Copy

### Recommended Title (35 chars)

```text
Bikin Kolam Lele di Sudut Halaman
```

### Shared Caption (520 chars)

```text
Bikin Kolam Lele di Sudut Halaman

Mulai dari rangka bambu di sudut halaman, kolam ini berkembang lewat tujuh perbaikan nyata termasuk peneduh paranet dan aerator mini.

Perlengkapan yang dipakai:
- Paranet 75% Anti UV: https://s.shopee.co.id/7pABC123xy
- Aerator Mini Dua Lubang: https://s.shopee.co.id/9qDEF456zw

Catatan: visualisasi halaman bersifat skematis. Nilai sekitar Rp250.000 adalah estimasi kasar harga pasar kotor (bukan laba bersih). Tautan perlengkapan di atas merupakan tautan afiliasi Shopee.

Habis ini, apa lagi yang mau kamu bikin di halaman?

#bikindihalaman #kolamlele #budidayahalaman #terpalkolam #lele
```

### Pinned Comment

```text
Perlengkapan yang dipakai di build kolam lele ini:
- Paranet 75% Anti UV: https://s.shopee.co.id/7pABC123xy
- Aerator Mini Dua Lubang: https://s.shopee.co.id/9qDEF456zw
(Tautan afiliasi Shopee)
```
"""


class AffiliateTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)
        (self.root / 'TRACKER.json').write_text('{"boards": [], "productions": []}\n', encoding='utf-8')
        self.board_dir = self.root / 'boards' / 'budidaya-di-halaman'
        self.board_dir.mkdir(parents=True)
        self.catalog_path = self.board_dir / 'AFFILIATE.json'
        self.catalog_path.write_text(
            json.dumps({
                'schema_version': 1,
                'provider': 'shopee',
                'board': 'budidaya-di-halaman',
                'products': [],
            }, indent=2) + '\n',
            encoding='utf-8',
        )

    def test_valid_and_invalid_shopee_urls(self):
        for good in (
            'https://s.shopee.co.id/7pABC123xy',
            'https://shopee.co.id/Paranet-75-i.12345.67890',
            'https://www.shopee.co.id/product/12345/67890',
            'https://shp.ee/abcdef1',
        ):
            ok, err = is_valid_shopee_url(good)
            self.assertTrue(ok, f'{good} should pass, got {err}')

        for bad in (
            '',
            'http://s.shopee.co.id/7pABC123xy',
            'https://s.shopee.co.id/',
            'https://tokopedia.link/abc123',
            'https://s.shopee.co.id/[ISI_LINK_SHOPEE]',
            'https://example.com/shopee',
        ):
            ok, _ = is_valid_shopee_url(bad)
            self.assertFalse(ok, f'{bad} should fail')

    def test_validate_empty_catalog_and_duplicate_id_rejection(self):
        empty = {
            'schema_version': 1,
            'provider': 'shopee',
            'board': 'budidaya-di-halaman',
            'products': [],
        }
        self.assertEqual(validate_catalog_data(empty), [])

        dup = {
            'schema_version': 1,
            'provider': 'shopee',
            'board': 'budidaya-di-halaman',
            'products': [
                {
                    'id': 'paranet-75',
                    'name': 'Paranet 75% Anti UV',
                    'category': 'shading',
                    'use_cases': ['kolam lele'],
                    'shopee_url': 'https://s.shopee.co.id/7pABC123xy',
                    'functional_specs': 'Kerapatan 75%, HDPE',
                    'visual_notes': 'Jaring hitam bertali',
                    'active': True,
                },
                {
                    'id': 'paranet-75',
                    'name': 'Paranet 75% Rp45.000',
                    'category': 'shading',
                    'use_cases': ['kolam nila'],
                    'shopee_url': 'https://s.shopee.co.id/8pXYZ999',
                    'functional_specs': 'Kerapatan 75%',
                    'active': True,
                },
            ],
        }
        errors = validate_catalog_data(dup)
        self.assertTrue(any('duplicate product id' in e for e in errors))
        self.assertTrue(any('omit rupiah prices' in e for e in errors))

    def test_cli_add_update_list_and_match(self):
        out = io.StringIO()
        err = io.StringIO()
        with patch('sys.stdout', out), patch('sys.stderr', err):
            code = main([
                '--root', str(self.root),
                'add', 'budidaya-di-halaman',
                '--id', 'paranet-75-uv',
                '--name', 'Paranet 75% Anti UV',
                '--category', 'shading',
                '--url', 'https://s.shopee.co.id/7pABC123xy',
                '--specs', 'Kerapatan 75% HDPE dengan lubang tali tepi',
                '--use-case', 'kolam lele',
                '--use-case', 'peneduh halaman',
                '--visual-notes', 'Jaring peneduh hitam berjahit tepi',
            ])
        self.assertEqual(code, 0, err.getvalue())
        added = json.loads(out.getvalue())
        self.assertEqual(added['action'], 'added')

        # Duplicate add without --update fails cleanly
        out2, err2 = io.StringIO(), io.StringIO()
        with patch('sys.stdout', out2), patch('sys.stderr', err2):
            code2 = main([
                '--root', str(self.root),
                'add', 'budidaya-di-halaman',
                '--id', 'paranet-75-uv',
                '--name', 'Paranet 75% Anti UV',
                '--category', 'shading',
                '--url', 'https://s.shopee.co.id/7pABC123xy',
                '--specs', 'Kerapatan 75% HDPE',
                '--use-case', 'kolam lele',
            ])
        self.assertEqual(code2, 1)

        # Match returns the active product
        catalog = json.loads(self.catalog_path.read_text(encoding='utf-8'))
        matches = match_products(catalog, 'kolam lele butuh peneduh paranet')
        self.assertEqual(len(matches), 1)
        self.assertEqual(matches[0]['product']['id'], 'paranet-75-uv')

        # Unrelated query returns empty list (strict fallback -> blocker)
        self.assertEqual(match_products(catalog, 'kumbung jamur tiram baglog'), [])

    def test_check_package_passes_valid_affiliate_package(self):
        report = check_package_markdown(
            VALID_PACKAGE_MD,
            expected_urls=[
                'https://s.shopee.co.id/7pABC123xy',
                'https://s.shopee.co.id/9qDEF456zw',
            ],
        )
        self.assertEqual(report['status'], 'ok', report['errors'])
        self.assertEqual(len(report['caption_urls']), 2)
        self.assertEqual(len(report['pinned_comment_urls']), 2)
        self.assertEqual(report['hashtag_count'], 5)

    def test_check_package_catches_placeholder_missing_disclosure_price_and_ad_tag(self):
        bad_md = VALID_PACKAGE_MD.replace(
            'https://s.shopee.co.id/7pABC123xy',
            '[ISI_LINK_SHOPEE]',
        ).replace(
            'Tautan perlengkapan di atas merupakan tautan afiliasi Shopee.',
            '',
        ).replace(
            '- Aerator Mini Dua Lubang: https://s.shopee.co.id/9qDEF456zw',
            '- Aerator Mini Rp45.000: https://s.shopee.co.id/9qDEF456zw',
        ).replace(
            '#lele',
            '#affiliate',
        )
        report = check_package_markdown(bad_md)
        self.assertEqual(report['status'], 'error')
        joined = '\n'.join(report['errors'])
        self.assertIn('placeholder', joined.lower())
        self.assertIn('disclosure', joined.lower())
        self.assertIn('omit rupiah prices', joined.lower())
        self.assertIn('#affiliate', joined.lower())

    def test_check_package_enforces_max_three_products(self):
        four_urls_md = VALID_PACKAGE_MD.replace(
            '- Aerator Mini Dua Lubang: https://s.shopee.co.id/9qDEF456zw',
            '- Aerator Mini: https://s.shopee.co.id/9qDEF456zw\n'
            '- Terpal Kolam: https://s.shopee.co.id/1aAAA111aa\n'
            '- Pompa Air: https://s.shopee.co.id/2bBBB222bb',
        )
        report = check_package_markdown(four_urls_md)
        self.assertEqual(report['status'], 'error')
        self.assertTrue(any('maximum allowed is 3' in e for e in report['errors']))


if __name__ == '__main__':
    unittest.main()
