// Adds a one-line personal-data notice above the submit button of any form
// (or form-like block) that asks for an email address.
// Add with: <script src="/assets/privacy-notice.js" defer></script>
(function () {
  if (window.__garyPrivacy) return; window.__garyPrivacy = true;
  var TEXT = "你的姓名與 Email 只用來寄送這份結果，並同步一份給 Gary 教練，不會提供給其他人。";
  var css = "font:14px/1.6 -apple-system,BlinkMacSystemFont,'Segoe UI','Noto Sans TC','PingFang TC',Arial,sans-serif;color:#5d6f73;margin:8px 0;";
  function addNotice(email) {
    var box = email.closest("form") || email.closest("section, .card, .panel, div");
    if (!box || box.querySelector(".gary-privacy-note")) return;
    if (/個資|隱私|資料使用說明/.test(box.textContent || "")) return;
    var p = document.createElement("p");
    p.className = "gary-privacy-note";
    p.setAttribute("style", css);
    p.innerHTML = TEXT + ' <a href="/privacy/" target="_blank" rel="noopener" style="color:#3f625e">資料使用說明</a>';
    var submit = box.querySelector('button[type=submit], input[type=submit]') ||
      Array.prototype.slice.call(box.querySelectorAll("button")).filter(function (b) { return /送出|寄|提交|儲存|保存|submit|send/i.test(b.textContent || ""); })[0];
    if (submit && submit.parentNode) submit.parentNode.insertBefore(p, submit);
    else box.appendChild(p);
  }
  function scan() {
    var list = document.querySelectorAll('input[type=email], input[name*="email" i], input[id*="email" i]');
    for (var i = 0; i < list.length; i++) addNotice(list[i]);
  }
  function start() {
    scan();
    if (window.MutationObserver) {
      var t; new MutationObserver(function () { clearTimeout(t); t = setTimeout(scan, 200); })
        .observe(document.body, { childList: true, subtree: true });
    }
  }
  if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
})();
