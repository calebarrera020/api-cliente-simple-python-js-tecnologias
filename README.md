# API + cliente simple

Mini API hecha con Flask y una interfaz web que consume sus endpoints usando
`fetch()`.

## Endpoints

- `GET /frases`: devuelve frases motivacionales.
- `GET /usuarios`: devuelve una lista de usuarios de ejemplo.

Las respuestas siguen esta estructura:

```json
{
  "ok": true,
  "mensaje": "Descripción del resultado.",
  "data": []
}
```

## Ejecutar

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python app.py
```

Luego visita `http://127.0.0.1:5000`.
