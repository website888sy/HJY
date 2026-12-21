#!/usr/bin/env python3
"""Fetch the SPToday USD/SYP rate and write the static JSON used by the site.

The API key is read from (in this order):
  1. --api-key argument (optional)
  2. SPTODAY_API_KEY environment variable (used by GitHub Actions Secret)
  3. sy-api/sy-api.txt next to this script (local development only; ignored by git)

The key is never written to the output file or printed to logs.
"""
from __future__ import annotations

import argparse
import json
import os
import sys
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timedelta, timezone

BASE_URL = "https://api-v2.sp-today.com/api/v1/overview"
DEFAULT_CITY = "damascus"
DEFAULT_LANG = "ar"
SOURCE_PAGE = "https://sp-today.com/currency/us-dollar"
DAMASCUS_TZ = timezone(timedelta(hours=3))
ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DEFAULT_OUTPUT = os.path.join(ROOT_DIR, "data", "usd-rate.json")


def _normalize_city(value: str) -> str:
    city = str(value or "").strip().lower()
    # API uses "damascus" for "سوريا - عام" (General/Damascus).
    if city in ("general", "damascus", "دمشق", "سوريا", "سوريا - عام"):
        return "damascus"
    return city or DEFAULT_CITY


def _read_local_key() -> str:
    key_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), "sy-api.txt")
    if not os.path.isfile(key_path):
        return ""
    try:
        with open(key_path, "r", encoding="utf-8-sig") as fh:
            return fh.read().strip()
    except Exception:
        return ""


def _resolve_key(explicit: str = "") -> str:
    key = str(explicit or "").strip()
    if key:
        return key
    key = os.environ.get("SPTODAY_API_KEY", "").strip()
    if key:
        return key
    return _read_local_key()


def _to_float(value, default=0.0) -> float:
    try:
        if value is None or str(value).strip() == "":
            return float(default)
        return float(value)
    except Exception:
        return float(default)


def _round_money(value) -> float:
    return round(_to_float(value), 2)


def fetch_overview(api_key: str, city: str = DEFAULT_CITY, lang: str = DEFAULT_LANG) -> dict:
    query = urllib.parse.urlencode({
        "lang": lang,
        "city": city,
        "api_key": api_key,
    })
    url = f"{BASE_URL}?{query}"
    req = urllib.request.Request(
        url,
        headers={
            "Accept": "application/json",
            "User-Agent": "HJY-LAB-RateUpdater/1.0",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=30) as resp:
            payload = json.loads(resp.read().decode("utf-8", "replace"))
    except urllib.error.HTTPError as exc:
        detail = ""
        try:
            body = exc.read().decode("utf-8", "replace")
            parsed = json.loads(body)
            err = parsed.get("error") if isinstance(parsed, dict) else None
            if isinstance(err, dict):
                detail = str(err.get("message") or err.get("code") or "")
            elif err:
                detail = str(err)
        except Exception:
            detail = ""
        raise RuntimeError(f"SPToday API HTTP {exc.code}" + (f": {detail}" if detail else "")) from exc
    except urllib.error.URLError as exc:
        raise RuntimeError(f"SPToday API network error: {exc.reason}") from exc

    if not isinstance(payload, dict) or not payload.get("ok"):
        err = payload.get("error") if isinstance(payload, dict) else None
        msg = ""
        if isinstance(err, dict):
            msg = str(err.get("message") or err.get("code") or "")
        elif err:
            msg = str(err)
        raise RuntimeError("SPToday API returned an error" + (f": {msg}" if msg else ""))
    data = payload.get("data")
    if not isinstance(data, dict):
        raise RuntimeError("SPToday API response has no data object")
    return data


def build_rate_record(data: dict, city: str) -> dict:
    rates = data.get("rates")
    if not isinstance(rates, list):
        raise RuntimeError("SPToday API response has no rates list")

    usd = None
    for item in rates:
        if isinstance(item, dict) and str(item.get("code", "")).strip().upper() == "USD":
            usd = item
            break
    if usd is None:
        raise RuntimeError("USD rate was not found in the SPToday response")

    cities = usd.get("cities")
    city_data = None
    if isinstance(cities, dict):
        city_data = cities.get(city)
        if not isinstance(city_data, dict):
            # Fallback: use the first city object if the requested city is unavailable.
            for candidate in cities.values():
                if isinstance(candidate, dict):
                    city_data = candidate
                    break
    if not isinstance(city_data, dict):
        raise RuntimeError(f"City data was not found for '{city}'")

    # SPToday API returns the "old" SYP figures (e.g. 14,850 / 15,000);
    # the new SYP is 1/100 of that (148.50 / 150.00).
    buy_old = _round_money(city_data.get("buy"))
    sell_old = _round_money(city_data.get("sell"))
    buy_new = round(buy_old / 100.0, 2)
    sell_new = round(sell_old / 100.0, 2)

    if buy_new <= 0 and sell_new <= 0:
        raise RuntimeError("SPToday API returned an empty USD rate")

    now_utc = datetime.now(timezone.utc)
    now_local = now_utc.astimezone(DAMASCUS_TZ)
    updated_at = str(usd.get("updated_at") or data.get("currencies_updated_at") or data.get("updated_at") or "").strip()
    if not updated_at:
        updated_at = now_local.isoformat(timespec="seconds")

    return {
        "ok": True,
        "source": "SPToday API",
        "source_page": SOURCE_PAGE,
        "city": city,
        "currency": "USD",
        "unit": "new_syp",
        "buy_old": buy_old,
        "sell_old": sell_old,
        "buy_new": buy_new,
        "sell_new": sell_new,
        "change": _round_money(city_data.get("change")),
        "updated_at": updated_at,
        "fetched_at": now_local.isoformat(timespec="seconds"),
        "fetched_at_utc": now_utc.isoformat(timespec="seconds").replace("+00:00", "Z"),
    }


def write_json(path: str, record: dict) -> None:
    os.makedirs(os.path.dirname(os.path.abspath(path)), exist_ok=True)
    tmp = path + ".tmp"
    with open(tmp, "w", encoding="utf-8", newline="\n") as fh:
        json.dump(record, fh, ensure_ascii=False, indent=2)
        fh.write("\n")
    os.replace(tmp, path)


def main() -> int:
    parser = argparse.ArgumentParser(description="Update data/usd-rate.json from SPToday API")
    parser.add_argument("--output", default=DEFAULT_OUTPUT, help="Output JSON path")
    parser.add_argument("--city", default=DEFAULT_CITY, help="SPToday city slug (default: damascus)")
    parser.add_argument("--lang", default=DEFAULT_LANG, help="Response language (default: ar)")
    parser.add_argument("--api-key", default="", help="API key (prefer SPTODAY_API_KEY env var)")
    args = parser.parse_args()

    api_key = _resolve_key(args.api_key)
    if not api_key:
        print(
            "ERROR: SPTODAY_API_KEY is missing. Add it as a GitHub Actions Secret "
            "or in sy-api/sy-api.txt for local runs.",
            file=sys.stderr,
        )
        return 2

    city = _normalize_city(args.city)
    try:
        data = fetch_overview(api_key, city=city, lang=args.lang)
        record = build_rate_record(data, city)
        write_json(args.output, record)
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1

    print(
        "Updated {path}: USD buy={buy_new:.2f} / sell={sell_new:.2f} new SYP "
        "(old: {buy_old:g} / {sell_old:g}) fetched_at={fetched_at}".format(
            path=args.output,
            buy_new=record["buy_new"],
            sell_new=record["sell_new"],
            buy_old=record["buy_old"],
            sell_old=record["sell_old"],
            fetched_at=record["fetched_at"],
        )
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
