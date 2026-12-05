#!/usr/bin/env python3
"""Serve the existing website locally for synthetic staged-intake testing."""

from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from io import BytesIO
from pathlib import Path
from urllib.parse import parse_qs, urlsplit


ROOT = Path(__file__).resolve().parent
HOST = "127.0.0.1"
PORT = 8080
LOCAL_CSP = b"form-action 'none'; connect-src 'self' http://127.0.0.1:8000"


class LocalWebsiteHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def do_GET(self):
        self.local_registration_page = False
        if self.headers.get("Host") != f"{HOST}:{PORT}":
            self.send_error(403)
            return
        super().do_GET()

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        if getattr(self, "local_registration_page", False):
            self.send_header("Content-Security-Policy", LOCAL_CSP.decode("ascii"))
        super().end_headers()

    def send_head(self):
        request_path = urlsplit(self.path)
        query = parse_qs(request_path.query, keep_blank_values=True)
        if (query.get("local-testing") == ["1"]
                and request_path.path in ("/register.html", "/employer.html")):
            self.local_registration_page = True
            path = Path(self.translate_path(request_path.path))
            content = path.read_bytes()
            content = content.replace(b"form-action 'none'; connect-src 'none'", LOCAL_CSP)
            self.send_response(200)
            self.send_header("Content-type", self.guess_type(str(path)))
            self.send_header("Content-Length", str(len(content)))
            self.send_header("Last-Modified", self.date_time_string(path.stat().st_mtime))
            self.end_headers()
            return BytesIO(content)
        return super().send_head()

    def log_message(self, _format, *_args):
        # Query strings and request contents are unnecessary and can carry
        # identifiers during local tests; do not emit access logs.
        return


if __name__ == "__main__":
    with ThreadingHTTPServer((HOST, PORT), LocalWebsiteHandler) as server:
        print(f"Local synthetic registration website: http://{HOST}:{PORT}")
        server.serve_forever()
