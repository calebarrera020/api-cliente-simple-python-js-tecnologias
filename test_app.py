import unittest

from app import app


class ApiInspiraTestCase(unittest.TestCase):
    def setUp(self):
        app.config.update(TESTING=True)
        self.client = app.test_client()

    def test_la_pagina_principal_carga(self):
        response = self.client.get("/")
        self.assertEqual(response.status_code, 200)
        self.assertIn("text/html", response.content_type)
        self.assertIn("API", response.get_data(as_text=True))

    def test_frases_devuelve_cuatro_elementos(self):
        response = self.client.get("/frases")
        payload = response.get_json()
        self.assertEqual(response.status_code, 200)
        self.assertTrue(payload["ok"])
        self.assertEqual(len(payload["data"]), 4)
        self.assertEqual(set(payload["data"][0]), {"id", "texto", "autor"})

    def test_usuarios_devuelve_tres_elementos(self):
        response = self.client.get("/usuarios")
        payload = response.get_json()
        self.assertEqual(response.status_code, 200)
        self.assertTrue(payload["ok"])
        self.assertEqual(len(payload["data"]), 3)
        self.assertEqual(payload["data"][0]["nombre"], "Ana López")
        self.assertEqual(
            set(payload["data"][0]),
            {"id", "nombre", "email", "rol"},
        )

    def test_json_conserva_acentos(self):
        response = self.client.get("/frases")
        self.assertIn("también", response.get_data(as_text=True))

    def test_recurso_inexistente_devuelve_json_404(self):
        response = self.client.get("/no-existe")
        payload = response.get_json()
        self.assertEqual(response.status_code, 404)
        self.assertFalse(payload["ok"])
        self.assertIsNone(payload["data"])

    def test_el_depurador_esta_apagado_por_defecto(self):
        self.assertFalse(app.debug)


if __name__ == "__main__":
    unittest.main()
