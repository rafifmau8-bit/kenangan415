import ssl
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path

ROOT = Path(__file__).resolve().parent
PORT = 8443

class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def log_message(self, format, *args):
        print(f"[HTTPS] {self.address_string()} - {format % args}")

cert_file = ROOT / 'certs' / 'server.crt'
key_file = ROOT / 'certs' / 'server.key'

if not cert_file.exists() or not key_file.exists():
    raise FileNotFoundError('Certificate files not found. Run: openssl req -x509 -nodes -newkey rsa:2048 -keyout certs/server.key -out certs/server.crt -days 365 -subj "/CN=localhost"')

server = ThreadingHTTPServer(('0.0.0.0', PORT), Handler)
context = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
context.load_cert_chain(certfile=str(cert_file), keyfile=str(key_file))
server.socket = context.wrap_socket(server.socket, server_side=True)

print(f'Serving HTTPS on https://localhost:{PORT}')
server.serve_forever()
