// Gary Learning Hub shared header: back-to-Hub link and "ask Coach Gary" email.
// Add to any page with: <script src="/assets/hub-nav.js" defer></script>
(function () {
  if (window.__garyHubNav) return; window.__garyHubNav = true;
  var EMAIL = "godlovesyou127888@gmail.com";
  function mount() {
    if (document.getElementById("gary-hub-nav")) return;
    var title = (document.title || "").split(/[｜|]/)[0].trim().slice(0, 40);
    var subject = encodeURIComponent("[" + (title || "Gary Learning Hub") + "] 我想問");
    var bar = document.createElement("nav");
    bar.id = "gary-hub-nav";
    bar.setAttribute("aria-label", "Gary Learning Hub");
    bar.innerHTML =
      '<a href="/" class="ghn-home">← Gary Learning Hub</a>' +
      '<a href="mailto:' + EMAIL + '?subject=' + subject + '" class="ghn-ask">有問題？寫信問 Gary 教練</a>';
    var css = document.createElement("style");
    css.textContent =
      "#gary-hub-nav{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;" +
      "padding:8px 14px;background:#fffdf8;border-bottom:1px solid #dce7e2;font:600 15px/1.4 -apple-system,BlinkMacSystemFont,'Segoe UI','Noto Sans TC','PingFang TC',Arial,sans-serif;position:relative;z-index:50}" +
      "#gary-hub-nav a{color:#3f625e;text-decoration:none;padding:6px 2px;min-height:32px;display:inline-flex;align-items:center}" +
      "#gary-hub-nav a:hover{text-decoration:underline}" +
      "#gary-hub-nav .ghn-ask{background:#496965;color:#fff;border-radius:999px;padding:6px 14px}" +
      "#gary-hub-nav .ghn-ask:hover{text-decoration:none;filter:brightness(1.08)}" +
      "#gary-hub-nav a:focus-visible{outline:3px solid #f0b35b;outline-offset:2px}" +
      "@media print{#gary-hub-nav{display:none}}";
    document.head.appendChild(css);
    document.body.insertBefore(bar, document.body.firstChild);
  }
  if (document.body) mount(); else document.addEventListener("DOMContentLoaded", mount);
  // 每個網站底部的 LINE 加好友按鈕
  var line = document.createElement("script"); line.src = "/assets/line-friend.js"; document.head.appendChild(line);
})();
