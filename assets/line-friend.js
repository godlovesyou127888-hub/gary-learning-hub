// Gary Learning Hub shared "加入 GARY 教練 LINE 好友" button, shown at the bottom of every page.
// Pages that load /assets/hub-nav.js get it automatically. On any other page add before </body>:
// <script src="/assets/line-friend.js" defer></script>
(function () {
  if (window.__garyLine) return; window.__garyLine = true;
  if (window.top !== window.self) return; // 內嵌頁面由外層顯示，避免重複
  function mount() {
    if (document.getElementById("gary-line-friend")) return;
    var css = document.createElement("style");
    css.textContent =
      "#gary-line-friend{all:initial;display:block;box-sizing:border-box;width:100%;flex:0 0 100%;grid-column:1/-1;clear:both;position:relative;padding:18px 16px 24px;text-align:center}" +
      "#gary-line-friend a{display:inline-block;line-height:0;border-radius:6px;font:700 16px/36px system-ui,'Noto Sans TC',sans-serif;color:#fff;background:#06c755;text-decoration:none;cursor:pointer}" +
      "#gary-line-friend img{display:inline-block;height:36px;width:auto;border:0;vertical-align:top}" +
      "#gary-line-friend a:focus-visible{outline:3px solid #f0b35b;outline-offset:3px}" +
      "@media print{#gary-line-friend{display:none}}";
    document.head.appendChild(css);
    var box = document.createElement("div");
    box.id = "gary-line-friend";
    box.innerHTML = '<a href="https://lin.ee/ZO8gptN" target="_blank" rel="noopener"><img src="https://scdn.line-apps.com/n/line_add_friends/btn/zh-Hant.png" alt="加入GARY教練好友" height="36" border="0"></a>';
    document.body.appendChild(box);
    // 頁面底部若有固定選單或浮動按鈕，往上留出空間，避免蓋住
    function clear() {
      var need = 0, H = window.innerHeight, a = box.firstChild.getBoundingClientRect();
      document.querySelectorAll("body *").forEach(function (el) {
        if (getComputedStyle(el).position !== "fixed") return;
        var r = el.getBoundingClientRect();
        if (r.height && r.height < 200 && r.bottom > H - 60 && r.top < H && r.left < a.right && r.right > a.left) need = Math.max(need, H - r.top);
      });
      box.style.paddingBottom = need ? Math.round(need + 16) + "px" : "";
    }
    clear();
    window.addEventListener("load", clear);
    window.addEventListener("resize", clear);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();
})();
