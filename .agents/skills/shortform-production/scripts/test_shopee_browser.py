"""Offline unit tests for Shopee Affiliate Playwright browser helper and affiliate.py browser CLI."""
import io
import json
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

import affiliate
import env_loader
import shopee_browser


SAMPLE_V3_PAYLOAD = {
    'code': 0,
    'msg': 'success',
    'data': {
        'list': [
            {
                'item_id': 23456789012,
                'shop_id': 123456789,
                'default_commission_rate': 12500,  # 12.5% total (2.5% Shopee base + 10.0% seller XTRA)
                'seller_commission_rate': 10000,  # 10.0%
                'max_commission_rate': 0,
                'is_amsa_offer': True,
                'offer_link': 'https://s.shopee.co.id/7pThermostat01',
                'batch_item_for_item_card_full': {
                    'itemid': 23456789012,
                    'shopid': 123456789,
                    'name': 'Thermostat Digital W3001 220V Otomatis Rp35.000',
                    'price_min': 2850000000,  # Rp28.500
                    'price_max': 3200000000,  # Rp32.000
                    'historical_sold': 4200,
                    'item_rating': {'rating_star': 4.92},
                    'shop_name': 'Toko Teknik Halaman',
                    'is_preferred_plus_seller': True,
                    'image': 'id-11134207-7r98o-thermostat01',
                },
            },
            {
                'item_id': 98765432100,
                'shop_id': 111222333,
                'default_commission_rate': '3%',
                'seller_commission_rate': '0%',
                'batch_item_for_item_card_full': {
                    'itemid': 98765432100,
                    'shopid': 111222333,
                    'name': 'Pelampung Air Mini Otomatis 1/2 Inch',
                    'price_min': 1900000000,  # Rp19.000
                    'price_max': 1900000000,
                    'historical_sold': 850,
                    'item_rating': {'rating_star': 4.75},
                    'shop_name': 'Official Hidroponik',
                    'is_official_shop': True,
                    'image': 'https://down-id.img.susercontent.com/file/floatvalve01',
                },
            },
        ],
    },
}

SAMPLE_GQL_PAYLOAD = {
    'data': {
        'productOfferV2': {
            'nodes': [
                {
                    'itemId': '555666777',
                    'shopId': '444333222',
                    'productName': 'Soil Moisture Meter Analog Tanpa Baterai',
                    'productLink': 'https://shopee.co.id/Soil-Moisture-i.444333222.555666777',
                    'offerLink': 'https://s.shopee.co.id/9qSoilMeter88',
                    'imageUrl': 'https://down-id.img.susercontent.com/file/soil01.jpg',
                    'priceMin': '34500',
                    'priceMax': '39000',
                    'sales': 1600,
                    'ratingStar': '4.85',
                    'commissionRate': '0.14',
                    'shopeeCommissionRate': '0.04',
                    'sellerCommissionRate': '0.10',
                    'commission': '4830',
                    'shopName': 'Kebun Pintar',
                    'shopType': 2,
                }
            ],
            'pageInfo': {'page': 1, 'limit': 20, 'hasNextPage': False},
        }
    }
}


class ShopeeBrowserHelperTests(unittest.TestCase):
    def setUp(self):
        env_loader.clear_cache()

    def test_detect_blocker_catches_login_captcha_otp_and_avoids_false_positives(self):
        hit_login = shopee_browser.detect_blocker('https://shopee.co.id/buyer/login?next=affiliate')
        self.assertIsNotNone(hit_login)
        self.assertEqual(hit_login['blocker'], 'login')

        hit_captcha_url = shopee_browser.detect_blocker('https://affiliate.shopee.co.id/verify/captcha?code=90309999')
        self.assertIsNotNone(hit_captcha_url)
        self.assertEqual(hit_captcha_url['blocker'], 'captcha')

        hit_captcha_text = shopee_browser.detect_blocker(
            'https://affiliate.shopee.co.id/offer/product_offer',
            body_text='Silakan geser untuk verifikasi keamanan akun Anda.',
        )
        self.assertIsNotNone(hit_captcha_text)
        self.assertEqual(hit_captcha_text['blocker'], 'captcha')

        hit_otp = shopee_browser.detect_blocker(
            'https://affiliate.shopee.co.id/offer/product_offer',
            body_text='Masukkan kode verifikasi OTP yang dikirim via WhatsApp.',
        )
        self.assertIsNotNone(hit_otp)
        self.assertEqual(hit_otp['blocker'], 'verification')

        hit_429 = shopee_browser.detect_blocker(
            'https://affiliate.shopee.co.id/offer/product_offer',
            status_code=429,
        )
        self.assertIsNotNone(hit_429)
        self.assertEqual(hit_429['blocker'], 'captcha')

        # Normal product listing mentioning "robot" must NOT false-positive
        clear = shopee_browser.detect_blocker(
            'https://affiliate.shopee.co.id/offer/product_offer',
            title='Shopee Affiliate Program - Penawaran Produk',
            body_text='Robot Vacuum Cleaner Mini | Komisi XTRA 12% | Rp199.000 | 4,9 | 1,2RB terjual',
            status_code=200,
        )
        self.assertIsNone(clear)

    def test_price_commission_sales_and_name_normalizers(self):
        self.assertEqual(shopee_browser.normalize_price_idr(4500000000, scaled_1e5=True), 45000)
        self.assertEqual(shopee_browser.normalize_price_idr(4500000000), 45000)
        self.assertEqual(shopee_browser.normalize_price_idr('Rp45.000'), 45000)
        self.assertEqual(shopee_browser.normalize_price_idr('Rp 125.500'), 125500)
        self.assertEqual(shopee_browser.normalize_price_idr('34500.00'), 34500)

        self.assertEqual(shopee_browser.normalize_commission_pct('12.5%'), 12.5)
        self.assertEqual(shopee_browser.normalize_commission_pct('12,5%'), 12.5)
        self.assertEqual(shopee_browser.normalize_commission_pct('0.14'), 14.0)
        self.assertEqual(shopee_browser.normalize_commission_pct(1), 1.0)
        self.assertEqual(shopee_browser.normalize_commission_pct(12500), 12.5)
        self.assertEqual(shopee_browser.normalize_commission_pct(0), 0.0)

        self.assertEqual(shopee_browser.normalize_sales('4,2RB terjual'), 4200)
        self.assertEqual(shopee_browser.normalize_sales('10RB+'), 10000)
        self.assertEqual(shopee_browser.normalize_sales('1.2K sold'), 1200)
        self.assertEqual(shopee_browser.normalize_sales('1.500'), 1500)

        self.assertEqual(
            shopee_browser.clean_product_name('Paranet 75% Anti UV Rp45.000 - 3x4m'),
            'Paranet 75% Anti UV - 3x4m',
        )
        self.assertEqual(
            shopee_browser.parse_shopee_product_ids('https://shopee.co.id/Thermostat-W3001-i.123456.789012?sp_atk=1'),
            ('123456', '789012'),
        )
        self.assertEqual(
            shopee_browser.parse_shopee_product_ids('https://www.shopee.co.id/product/123456/789012'),
            ('123456', '789012'),
        )
        self.assertEqual(
            shopee_browser.sanitize_sub_ids(['budidaya-di-halaman', 'kolam lele #1']),
            ['budidayaDiHalaman', 'kolamLele1'],
        )
        self.assertEqual(
            shopee_browser.sanitize_sub_ids(['SepatuOlahraga']),
            ['SepatuOlahraga'],
        )
        with self.assertRaises(ValueError):
            shopee_browser.sanitize_sub_ids(['a', 'b', 'c', 'd', 'e', 'f'])

    def test_extract_products_from_v3_and_graphql_payloads(self):
        v3_items = shopee_browser.extract_products_from_payload(SAMPLE_V3_PAYLOAD)
        self.assertEqual(len(v3_items), 2)

        first = v3_items[0]
        self.assertEqual(first['item_id'], '23456789012')
        self.assertEqual(first['shop_id'], '123456789')
        self.assertEqual(first['clean_name'], 'Thermostat Digital W3001 220V Otomatis')
        self.assertEqual(first['price_min_idr'], 28500)
        self.assertEqual(first['price_max_idr'], 32000)
        self.assertEqual(first['commission_rate_pct'], 12.5)
        self.assertEqual(first['shopee_commission_rate_pct'], 2.5)
        self.assertEqual(first['seller_commission_rate_pct'], 10.0)
        self.assertTrue(first['is_xtra_commission'])
        self.assertEqual(first['sales'], 4200)
        self.assertEqual(first['rating'], 4.92)
        self.assertEqual(first['shop_type'], 'star_plus')
        self.assertEqual(first['image_url'], 'https://down-id.img.susercontent.com/file/id-11134207-7r98o-thermostat01')
        self.assertEqual(first['product_url'], 'https://shopee.co.id/product/123456789/23456789012')
        self.assertEqual(first['offer_url'], 'https://s.shopee.co.id/7pThermostat01')

        # Live Shopee ID portal v3 shape: default_commission_rate is total (base + seller),
        # while max_commission_rate is "0%" unless a tiered campaign applies.
        live_id_payload = {
            'code': 0,
            'msg': 'success',
            'data': {
                'list': [
                    {
                        'item_id': 28127733966,
                        'default_commission_rate': '8,5%',
                        'seller_commission_rate': '7%',
                        'max_commission_rate': '0%',
                        'product_link': 'https://shopee.co.id/product/1065923696/28127733966',
                        'long_link': 'https://shopee.co.id/universal-link/product/1065923696/28127733966?utm_medium=affiliates',
                        'batch_item_for_item_card_full': {
                            'itemid': 28127733966,
                            'shopid': 1065923696,
                            'name': 'Aerator Aquarium Pompa Oksigen Portabel USB',
                            'price_min': 2070000000,
                            'price_max': 2070000000,
                            'historical_sold': 9000,
                            'item_rating': {'rating_star': 4.88},
                            'shop_name': 'Pets Store',
                            'is_preferred_plus_seller': True,
                            'image': 'sg-11134201-7rd5h-sample',
                        },
                    }
                ]
            },
        }
        live_items = shopee_browser.extract_products_from_payload(live_id_payload)
        self.assertEqual(len(live_items), 1)
        lv = live_items[0]
        self.assertEqual(lv['price_min_idr'], 20700)
        self.assertEqual(lv['commission_rate_pct'], 8.5)
        self.assertEqual(lv['shopee_commission_rate_pct'], 1.5)
        self.assertEqual(lv['seller_commission_rate_pct'], 7.0)
        self.assertTrue(lv['is_xtra_commission'])
        self.assertEqual(lv['commission_idr'], 1760)
        self.assertTrue(lv['affiliate_long_url'].startswith('https://shopee.co.id/universal-link/'))

        second = v3_items[1]
        self.assertEqual(second['shop_type'], 'mall')
        self.assertFalse(second['is_xtra_commission'])
        self.assertEqual(second['commission_rate_pct'], 3.0)

        gql_items = shopee_browser.extract_products_from_payload(SAMPLE_GQL_PAYLOAD)
        self.assertEqual(len(gql_items), 1)
        g = gql_items[0]
        self.assertEqual(g['item_id'], '555666777')
        self.assertEqual(g['price_min_idr'], 34500)
        self.assertEqual(g['commission_rate_pct'], 14.0)
        self.assertEqual(g['commission_idr'], 4830)
        self.assertEqual(g['shop_type'], 'star')
        self.assertTrue(g['is_xtra_commission'])

    def test_dom_fallback_extraction_and_rating_disambiguation(self):
        cards = [
            {
                'href': 'https://shopee.co.id/Pipa-Venturi-4.5-cm-i.101.202',
                'title': 'Pipa Venturi 4.5 cm Aerator Kolam',
                'text': 'Komisi XTRA\nStar+\nPipa Venturi 4.5 cm Aerator Kolam\nRp24.000\nKomisi 11,5%\n4,8\n4.5RB terjual\nDapatkan Tautan',
                'image_url': 'https://down-id.img.susercontent.com/file/venturi.jpg',
            }
        ]
        items = shopee_browser.extract_products_from_dom_cards(cards)
        self.assertEqual(len(items), 1)
        item = items[0]
        self.assertEqual(item['shop_id'], '101')
        self.assertEqual(item['item_id'], '202')
        self.assertEqual(item['price_min_idr'], 24000)
        self.assertEqual(item['commission_rate_pct'], 11.5)
        self.assertEqual(item['rating'], 4.8)
        self.assertEqual(item['sales'], 4500)
        self.assertEqual(item['shop_type'], 'star_plus')
        self.assertTrue(item['is_xtra_commission'])

    def test_filter_and_rank_products(self):
        combined = (
            shopee_browser.extract_products_from_payload(SAMPLE_V3_PAYLOAD)
            + shopee_browser.extract_products_from_payload(SAMPLE_GQL_PAYLOAD)
        )
        # Filter xtra_only + sort by commission desc
        top_comm = shopee_browser.filter_and_rank_products(
            combined,
            sort_by='commission',
            xtra_only=True,
            min_rating=4.8,
            limit=10,
        )
        self.assertEqual([p['item_id'] for p in top_comm], ['555666777', '23456789012'])

        # Filter shop_type=mall
        mall_only = shopee_browser.filter_and_rank_products(combined, shop_types=['mall'])
        self.assertEqual([p['item_id'] for p in mall_only], ['98765432100'])

        # Sort price-asc with max_price
        cheap = shopee_browser.filter_and_rank_products(combined, sort_by='price-asc', max_price_idr=30000)
        self.assertEqual([p['item_id'] for p in cheap], ['98765432100', '23456789012'])

    def test_shortlink_extractors(self):
        payload = {'data': {'batchCustomLink': [{'shortLink': 'https://s.shopee.co.id/3fXYZ987ab'}]}}
        self.assertEqual(
            shopee_browser.extract_shortlink_from_payload(payload),
            'https://s.shopee.co.id/3fXYZ987ab',
        )
        self.assertEqual(
            shopee_browser.extract_shortlink_from_text('Tautan berhasil dibuat: https://s.shopee.co.id/8kLMN123cd.'),
            'https://s.shopee.co.id/8kLMN123cd',
        )

    def test_resolve_browser_config_precedence(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / 'AGENTS.md').write_text('# test\n', encoding='utf-8')
            (root / '.env').write_text(
                'SHOPEE_BROWSER_CDP_URL=http://127.0.0.1:9222\n'
                'SHOPEE_BROWSER_PROFILE_DIR=/tmp/custom-shopee-profile\n',
                encoding='utf-8',
            )
            cfg_env = shopee_browser.resolve_browser_config(root=root)
            self.assertEqual(cfg_env.mode, 'cdp')
            self.assertEqual(cfg_env.cdp_url, 'http://127.0.0.1:9222')

            # Explicit --profile-dir switches to profile mode even if .env has CDP
            cfg_prof = shopee_browser.resolve_browser_config(root=root, profile_dir=root / 'my-prof')
            self.assertEqual(cfg_prof.mode, 'profile')
            self.assertIsNone(cfg_prof.cdp_url)
            self.assertEqual(cfg_prof.profile_dir, root / 'my-prof')


class AffiliateBrowserCLITests(unittest.TestCase):
    def setUp(self):
        env_loader.clear_cache()
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)
        (self.root / 'AGENTS.md').write_text('# test root\n', encoding='utf-8')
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

    def test_browser_status_returns_exit_code_2_on_human_action_required(self):
        out, err = io.StringIO(), io.StringIO()
        blocker_exc = shopee_browser.HumanActionRequiredError(
            blocker='captcha',
            reason='Shopee verification/CAPTCHA gate detected',
            url='https://affiliate.shopee.co.id/verify/captcha',
        )
        with patch.object(shopee_browser, 'check_browser_status', side_effect=blocker_exc):
            with patch('sys.stdout', out), patch('sys.stderr', err):
                code = affiliate.main(['--root', str(self.root), 'browser-status', '--cdp-url', 'http://127.0.0.1:9222'])
        self.assertEqual(code, 2, err.getvalue())
        payload = json.loads(out.getvalue())
        self.assertEqual(payload['status'], 'needs_human_action')
        self.assertEqual(payload['blocker'], 'captcha')

    def test_cli_search_and_shorten_delegate_to_shopee_browser(self):
        mock_search_res = {
            'status': 'ok',
            'connection_mode': 'cdp',
            'keyword': 'thermostat digital',
            'sort': 'commission',
            'extraction_source': 'network_json',
            'observed_json_responses': 1,
            'total_extracted': 1,
            'returned_count': 1,
            'products': shopee_browser.extract_products_from_payload(SAMPLE_GQL_PAYLOAD),
        }
        out, err = io.StringIO(), io.StringIO()
        with patch.object(shopee_browser, 'search_portal_products', return_value=mock_search_res) as mock_fn:
            with patch('sys.stdout', out), patch('sys.stderr', err):
                code = affiliate.main([
                    '--root', str(self.root),
                    'search',
                    '--cdp-url', 'http://127.0.0.1:9222',
                    '--keyword', 'thermostat digital',
                    '--sort', 'commission',
                    '--xtra-only',
                    '--min-rating', '4.7',
                ])
        self.assertEqual(code, 0, err.getvalue())
        self.assertEqual(json.loads(out.getvalue())['returned_count'], 1)
        _, kwargs = mock_fn.call_args
        self.assertTrue(kwargs['xtra_only'])
        self.assertEqual(kwargs['min_rating'], 4.7)

        mock_short = {
            'status': 'ok',
            'connection_mode': 'cdp',
            'origin_url': 'https://shopee.co.id/product/123456/789012',
            'short_url': 'https://s.shopee.co.id/7pShortLink1',
            'sub_ids': ['budidaya-di-halaman'],
            'source': 'network_json',
        }
        out2, err2 = io.StringIO(), io.StringIO()
        with patch.object(shopee_browser, 'generate_shortlink_in_browser', return_value=mock_short):
            with patch('sys.stdout', out2), patch('sys.stderr', err2):
                code2 = affiliate.main([
                    '--root', str(self.root),
                    'shorten',
                    '--cdp-url', 'http://127.0.0.1:9222',
                    '--shop-id', '123456',
                    '--item-id', '789012',
                    '--sub-id', 'budidaya-di-halaman',
                ])
        self.assertEqual(code2, 0, err2.getvalue())
        self.assertEqual(json.loads(out2.getvalue())['short_url'], 'https://s.shopee.co.id/7pShortLink1')

    def test_cli_import_item_shortens_raw_url_cleans_price_and_saves_catalog(self):
        mock_short = {
            'status': 'ok',
            'connection_mode': 'cdp',
            'origin_url': 'https://shopee.co.id/product/123456789/23456789012',
            'short_url': 'https://s.shopee.co.id/7pThermostat99',
            'sub_ids': ['budidaya-di-halaman', 'inkubator-telur'],
            'source': 'network_json',
        }
        out, err = io.StringIO(), io.StringIO()
        with patch.object(shopee_browser, 'generate_shortlink_in_browser', return_value=mock_short) as mock_gen:
            with patch('sys.stdout', out), patch('sys.stderr', err):
                code = affiliate.main([
                    '--root', str(self.root),
                    'import-item', 'budidaya-di-halaman',
                    '--cdp-url', 'http://127.0.0.1:9222',
                    '--shop-id', '123456789',
                    '--item-id', '23456789012',
                    '--episode', 'inkubator-telur',
                    '--id', 'thermostat-w3001',
                    '--name', 'Thermostat Digital W3001 220V Rp35.000',
                    '--category', 'tools',
                    '--specs', 'Digital temperature controller 220V AC with waterproof probe sensor',
                    '--use-case', 'penetasan telur otomatis',
                    '--visual-notes', 'White rectangular digital module with red LED display and metal probe wire',
                ])
        self.assertEqual(code, 0, err.getvalue())
        res = json.loads(out.getvalue())
        self.assertEqual(res['action'], 'added')
        self.assertEqual(res['product']['name'], 'Thermostat Digital W3001 220V')
        self.assertEqual(res['product']['shopee_url'], 'https://s.shopee.co.id/7pThermostat99')
        _, kwargs = mock_gen.call_args
        self.assertEqual(kwargs['sub_ids'], ['budidaya-di-halaman', 'inkubator-telur'])

        # Importing an existing s.shopee.co.id link skips browser shortening by default
        out2, err2 = io.StringIO(), io.StringIO()
        with patch.object(shopee_browser, 'generate_shortlink_in_browser') as mock_gen2:
            with patch('sys.stdout', out2), patch('sys.stderr', err2):
                code2 = affiliate.main([
                    '--root', str(self.root),
                    'import-item', 'budidaya-di-halaman',
                    '--url', 'https://s.shopee.co.id/9qDirectShort1',
                    '--id', 'pelampung-mini',
                    '--name', 'Pelampung Air Mini Otomatis',
                    '--category', 'plumbing',
                    '--specs', 'Mechanical float valve 1/2 inch nylon body',
                    '--use-case', 'tandon air otomatis',
                ])
        self.assertEqual(code2, 0, err2.getvalue())
        mock_gen2.assert_not_called()
        saved = json.loads(self.catalog_path.read_text(encoding='utf-8'))
        self.assertEqual(len(saved['products']), 2)

    def test_cli_browser_probe_saves_sanitized_json_and_login_guards_missing_gui(self):
        probe_out = self.root / 'probe.json'
        mock_probe = {
            'status': 'ok',
            'connection_mode': 'cdp',
            'pages': {'product_offer': {'url': shopee_browser.PRODUCT_OFFER_URL, 'endpoints': []}},
        }
        out, err = io.StringIO(), io.StringIO()
        with patch.object(shopee_browser, 'probe_portal', return_value=mock_probe):
            with patch('sys.stdout', out), patch('sys.stderr', err):
                code = affiliate.main([
                    '--root', str(self.root),
                    'browser-probe',
                    '--cdp-url', 'http://127.0.0.1:9222',
                    '--out', str(probe_out),
                ])
        self.assertEqual(code, 0, err.getvalue())
        self.assertTrue(probe_out.is_file())
        self.assertEqual(json.loads(probe_out.read_text(encoding='utf-8'))['status'], 'ok')

        # Profile login fails cleanly with helpful message when no GUI display is present
        out2, err2 = io.StringIO(), io.StringIO()
        with patch.object(shopee_browser, 'has_gui_display', return_value=False):
            with patch('sys.stdout', out2), patch('sys.stderr', err2):
                code2 = affiliate.main([
                    '--root', str(self.root),
                    'browser-login',
                    '--profile-dir', str(self.root / 'profile'),
                ])
        self.assertEqual(code2, 1)
        self.assertIn('DISPLAY', err2.getvalue())


if __name__ == '__main__':
    unittest.main()
