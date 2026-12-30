// Gary Learning Hub shared "加入 GARY 教練 LINE 好友" button (@968vhorz), shown at the top of every page.
// Pages that load /assets/hub-nav.js get it automatically, inside the shared header.
// On any other page add before </body>: <script src="/assets/line-friend.js" defer></script>
(function () {
  if (window.__garyLine) return; window.__garyLine = true;
  if (window.top !== window.self) return; // 內嵌頁面由外層顯示，避免重複
  function mount() {
    if (document.getElementById("gary-line-friend")) return;
    var css = document.createElement("style");
    css.textContent =
      "#gary-line-friend{all:initial;display:block;box-sizing:border-box;width:100%;flex:0 0 auto;grid-column:1/-1;position:relative;padding:8px 14px;text-align:right}" +
      "#gary-hub-nav #gary-line-friend{width:auto;padding:0;margin-left:auto}" +
      "#gary-line-friend a,#gary-hub-nav #gary-line-friend a{display:inline-block;min-height:0;padding:0;border-radius:4px;font:700 16px/36px system-ui,'Noto Sans TC',sans-serif;color:#fff;background:#06c755;text-decoration:none;cursor:pointer}" +
      "#gary-line-friend img{display:block;height:36px;width:auto;max-width:none;margin:0;padding:0;border:0}" +
      "#gary-line-friend a:focus-visible{outline:3px solid #f0b35b;outline-offset:3px}" +
      "@media print{#gary-line-friend{display:none}}";
    document.head.appendChild(css);
    var box = document.createElement("div");
    box.id = "gary-line-friend";
    box.innerHTML = '<a href="https://lin.ee/ZO8gptN" target="_blank" rel="noopener"><img src="https://scdn.line-apps.com/n/line_add_friends/btn/zh-Hant.png" alt="加入GARY教練好友" height="36" border="0"></a>';
    var nav = document.getElementById("gary-hub-nav");
    if (nav) { nav.insertBefore(box, nav.querySelector(".ghn-ask")); return; }
    document.body.insertBefore(box, document.body.firstChild);
    // 頁面頂端若有固定選單，往下留出空間，避免被蓋住
    function clear() {
      box.style.paddingTop = "";
      var a = box.firstChild.getBoundingClientRect(), top = a.top + window.scrollY, low = 0;
      document.querySelectorAll("body *").forEach(function (el) {
        if (getComputedStyle(el).position !== "fixed") return;
        var r = el.getBoundingClientRect();
        if (r.height && r.height < 200 && r.top < top + a.height && r.bottom > top && r.left < a.right && r.right > a.left) low = Math.max(low, r.bottom);
      });
      if (low) box.style.paddingTop = Math.round(8 + low - top + 8) + "px";
    }
    clear();
    window.addEventListener("load", clear);
    window.addEventListener("resize", clear);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();
})();
