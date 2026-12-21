/* Small top-bar USD/SYP rate display (reads data/usd-rate.json updated by GitHub Action). */
(function () {
  "use strict";

  var bar = document.getElementById("fxRateBar");
  var inner = document.getElementById("fxRateBarInner");
  if (!bar || !inner) return;

  function toNumber(value) {
    var n = Number(value);
    return isFinite(n) ? n : 0;
  }

  function money(value) {
    return toNumber(value).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  }

  function whole(value) {
    return toNumber(value).toLocaleString("en-US", {
      maximumFractionDigits: 2
    });
  }

  function damascusParts(iso) {
    var d = new Date(String(iso || ""));
    if (isNaN(d.getTime())) return null;
    try {
      var parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Damascus",
        day: "2-digit",
        month: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      }).formatToParts(d);
      var out = {};
      parts.forEach(function (p) { out[p.type] = p.value; });
      return out;
    } catch (e) {
      return {
        day: String(d.getDate()).padStart(2, "0"),
        month: String(d.getMonth() + 1).padStart(2, "0"),
        hour: String(d.getHours()).padStart(2, "0"),
        minute: String(d.getMinutes()).padStart(2, "0")
      };
    }
  }

  function shortTime(iso) {
    var p = damascusParts(iso);
    if (!p) return "";
    return p.day + "/" + p.month + " " + p.hour + ":" + p.minute;
  }

  function fullTime(iso) {
    var p = damascusParts(iso);
    if (!p) return "";
    return p.day + "/" + p.month + " " + p.hour + ":" + p.minute;
  }

  function render(data) {
    var buyNew = data.buy_new != null ? toNumber(data.buy_new) : toNumber(data.buy_old) / 100;
    var sellNew = data.sell_new != null ? toNumber(data.sell_new) : toNumber(data.sell_old) / 100;
    if (!buyNew && !sellNew) throw new Error("empty rate");

    var buyOld = data.buy_old != null ? toNumber(data.buy_old) : buyNew * 100;
    var sellOld = data.sell_old != null ? toNumber(data.sell_old) : sellNew * 100;
    var updated = shortTime(data.fetched_at || data.updated_at);
    var sourceUpdated = fullTime(data.updated_at);
    var title = "دولار أمريكي / ليرة سورية جديدة"
      + " | شراء: " + money(buyNew) + " | مبيع: " + money(sellNew)
      + " | بالليرة القديمة: " + whole(buyOld) + " / " + whole(sellOld)
      + (sourceUpdated ? " | تحديث المصدر: " + sourceUpdated : "")
      + " | المصدر: SPToday.com";

    inner.innerHTML =
      '<span class="fx-label">سعر الدولار اليوم</span>' +
      '<span class="fx-sep">•</span>' +
      '<span class="fx-buy">شراء <b>' + money(buyNew) + '</b> ل.س</span>' +
      '<span class="fx-sep">•</span>' +
      '<span class="fx-sell">مبيع <b>' + money(sellNew) + '</b> ل.س</span>' +
      (updated ? '<span class="fx-sep">•</span><span class="fx-updated">آخر تحديث: ' + updated + '</span>' : '');
    bar.title = title;
    bar.setAttribute("data-ok", "1");
  }

  function fail() {
    inner.innerHTML = '<span class="fx-label">سعر الدولار اليوم</span><span class="fx-sep">•</span><span class="fx-updated">غير متوفر حالياً</span>';
    bar.classList.add("fx-rate-bar-error");
  }

  var url = new URL("data/usd-rate.json", document.baseURI).href + "?v=" + Date.now();
  fetch(url, { cache: "no-store" })
    .then(function (res) {
      if (!res.ok) throw new Error("HTTP " + res.status);
      return res.json();
    })
    .then(function (data) {
      if (!data || data.ok === false) throw new Error("bad rate file");
      render(data);
    })
    .catch(fail);
})();
