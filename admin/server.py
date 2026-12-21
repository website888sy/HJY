#!/usr/bin/env python3
"""
HJY local server + auto local-sync.
Run:  admin/venv/Scripts/python.exe admin/server.py
Then open:  http://localhost:8333/admin/index.html
Every publish in the admin writes changes to the PROJECT folder automatically (CSV + photos).
"""
import json, base64, os, sys
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlparse, unquote

ADMIN_DIR = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(ADMIN_DIR)
PORT = 8333
SETTINGS_FILE = os.path.join(ADMIN_DIR, "github-settings.json")
ALLOWED_ORIGINS = ("http://localhost:%d" % PORT, "http://127.0.0.1:%d" % PORT)

# ---- USD exchange rate helpers (SPToday API, key stays local / GitHub Secret) ----
def _rate_json_path():
    return os.path.join(ROOT, "data", "usd-rate.json")

def _read_rate_record():
    try:
        with open(_rate_json_path(), "r", encoding="utf-8") as fh:
            data = json.load(fh)
        return data if isinstance(data, dict) else None
    except Exception:
        return None

def _load_rate_updater():
    import importlib.util
    path = os.path.join(ROOT, "sy-api", "update_rate.py")
    if not os.path.isfile(path):
        raise RuntimeError("ملف sy-api/update_rate.py غير موجود")
    spec = importlib.util.spec_from_file_location("hjy_update_rate", path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod

def _fetch_usd_rate_now(write=False):
    mod = _load_rate_updater()
    api_key = mod._resolve_key("")
    if not api_key:
        raise RuntimeError("مفتاح SPToday API غير موجود في sy-api/sy-api.txt أو SPTODAY_API_KEY")
    data = mod.fetch_overview(api_key, city="damascus", lang="ar")
    record = mod.build_rate_record(data, "damascus")
    content = json.dumps(record, ensure_ascii=False, indent=2) + "\n"
    if write:
        mod.write_json(_rate_json_path(), record)
    return record, content

def resolve(path):
    parts = [p for p in path.split("/") if p and p not in (".", "..")]
    local = os.path.join(ROOT, *parts)
    real = os.path.realpath(local)
    if not (real == os.path.realpath(ROOT) or real.startswith(os.path.realpath(ROOT) + os.sep)):
        return None
    return local

class Handler(BaseHTTPRequestHandler):
    def log_message(self, *a):
        pass
    def _origin_allowed(self):
        origin = self.headers.get("Origin")
        return (not origin) or (origin in ALLOWED_ORIGINS)
    def _cors(self):
        origin = self.headers.get("Origin")
        if origin in ALLOWED_ORIGINS:
            self.send_header("Access-Control-Allow-Origin", origin)
            self.send_header("Vary", "Origin")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
    def _json(self, code, obj):
        data = json.dumps(obj, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self._cors()
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)
    def do_OPTIONS(self):
        if not self._origin_allowed():
            return self._json(403, {"ok": False, "error": "origin not allowed"})
        self.send_response(204)
        self._cors()
        self.end_headers()
    def do_GET(self):
        if not self._origin_allowed():
            return self._json(403, {"ok": False, "error": "origin not allowed"})
        parsed = urlparse(self.path)
        if parsed.path == "/ping":
            return self._json(200, {"ok": True, "root": ROOT})
        if parsed.path == "/settings":
            data = None
            if os.path.isfile(SETTINGS_FILE):
                try:
                    with open(SETTINGS_FILE, "r", encoding="utf-8") as fh:
                        data = json.load(fh)
                except Exception:
                    data = None
            return self._json(200, {"ok": True, "settings": data})
        if parsed.path == "/rate/current":
            rec = _read_rate_record()
            if not rec:
                return self._json(404, {"ok": False, "error": "لا يوجد ملف سعر محفوظ بعد"})
            return self._json(200, {"ok": True, "data": rec})
        # serve files (so the admin can be opened from here)
        rel = unquote(parsed.path).lstrip("/")
        if not rel:
            rel = "index.html"
        if rel.replace("\\", "/").lower() == "admin/github-settings.json":
            return self._json(404, {"ok": False, "error": "not found"})
        local = resolve(rel)
        if local and os.path.realpath(local) == os.path.realpath(SETTINGS_FILE):
            return self._json(404, {"ok": False, "error": "not found"})
        if not local or not os.path.isfile(local):
            return self._json(404, {"ok": False, "error": "not found"})
        data = open(local, "rb").read()
        ctype = "application/octet-stream"
        if local.endswith(".html"): ctype = "text/html; charset=utf-8"
        elif local.endswith(".js"): ctype = "application/javascript; charset=utf-8"
        elif local.endswith(".css"): ctype = "text/css; charset=utf-8"
        elif local.endswith(".json"): ctype = "application/json; charset=utf-8"
        elif local.endswith((".png", ".webp", ".jpg", ".jpeg", ".gif", ".ico")): ctype = "image/" + local.rsplit(".", 1)[-1]
        elif local.endswith(".csv"): ctype = "text/csv; charset=utf-8"
        elif local.endswith(".txt"): ctype = "text/plain; charset=utf-8"
        self.send_response(200)
        self.send_header("Content-Type", ctype)
        self.send_header("Cache-Control", "no-cache")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)
    def do_POST(self):
        if not self._origin_allowed():
            return self._json(403, {"ok": False, "error": "origin not allowed"})
        parsed = urlparse(self.path)
        length = int(self.headers.get("Content-Length") or 0)
        body = self.rfile.read(length) if length else b"{}"
        try:
            payload = json.loads(body)
        except Exception:
            payload = {}
        if parsed.path == "/rate/test":
            try:
                record, _content = _fetch_usd_rate_now(write=False)
                return self._json(200, {"ok": True, "rate": record})
            except Exception as e:
                return self._json(502, {"ok": False, "error": str(e)})
        if parsed.path == "/rate/update":
            try:
                record, content = _fetch_usd_rate_now(write=True)
                return self._json(200, {"ok": True, "rate": record, "content": content})
            except Exception as e:
                return self._json(502, {"ok": False, "error": str(e)})
        if parsed.path == "/settings":
            current = {}
            if os.path.isfile(SETTINGS_FILE):
                try:
                    with open(SETTINGS_FILE, "r", encoding="utf-8") as fh:
                        current = json.load(fh) or {}
                except Exception:
                    current = {}
            for key in ("token", "repo", "branch"):
                if key in payload:
                    current[key] = str(payload.get(key) or "").strip()
            try:
                tmp = SETTINGS_FILE + ".tmp"
                with open(tmp, "w", encoding="utf-8") as fh:
                    json.dump(current, fh, ensure_ascii=False, indent=2)
                os.replace(tmp, SETTINGS_FILE)
                return self._json(200, {"ok": True})
            except Exception as e:
                return self._json(500, {"ok": False, "error": str(e)})
        if parsed.path == "/list":
            # list files inside a folder (e.g. data-csv) -> used by the admin
            folder = str(payload.get("dir", "")).strip("/")
            out = []
            base = os.path.join(ROOT, *[p for p in folder.split("/") if p])
            if os.path.isdir(base) and os.path.realpath(base).startswith(os.path.realpath(ROOT) + os.sep):
                for fn in sorted(os.listdir(base)):
                    lp = os.path.join(base, fn)
                    if os.path.isfile(lp):
                        out.append(fn)
            return self._json(200, {"ok": True, "dir": folder, "files": out})
        if parsed.path == "/write":
            written, failed = 0, 0
            for f in payload.get("files", []):
                p = resolve(str(f.get("path", "")))
                if not p:
                    failed += 1; continue
                try:
                    os.makedirs(os.path.dirname(p), exist_ok=True)
                    if f.get("base64"):
                        data = base64.b64decode(f["base64"])
                        with open(p, "wb") as fh:
                            fh.write(data)
                    else:
                        with open(p, "w", encoding="utf-8", newline="") as fh:
                            fh.write(str(f.get("content", "")))
                    written += 1
                except Exception:
                    failed += 1
            return self._json(200, {"ok": True, "written": written, "failed": failed})
        if parsed.path == "/exists":
            result = {}
            for p in payload.get("paths", []):
                lp = resolve(str(p))
                result[str(p)] = bool(lp and os.path.isfile(lp))
            return self._json(200, {"ok": True, "exists": result})
        if parsed.path == "/delete":
            deleted = 0
            for p in payload.get("paths", []):
                lp = resolve(str(p))
                if lp and os.path.exists(lp) and os.path.isfile(lp):
                    try:
                        os.remove(lp); deleted += 1
                    except Exception:
                        pass
            return self._json(200, {"ok": True, "deleted": deleted})
        return self._json(404, {"ok": False})

if __name__ == "__main__":
    print("=" * 56)
    print("HJY local server + auto local-sync")
    print("Root folder:", ROOT)
    print("Open admin at:  http://localhost:%d/admin/index.html" % PORT)
    print("Press Ctrl+C to stop.")
    print("=" * 56)
    try:
        ThreadingHTTPServer(("127.0.0.1", PORT), Handler).serve_forever()
    except KeyboardInterrupt:
        print("\nStopped.")
