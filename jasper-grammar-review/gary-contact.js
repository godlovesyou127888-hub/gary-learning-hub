// Shared in-site contact form, version 2026-10-25-r2. No request is made on page load.
export const CONTACT_ENDPOINT = 'https://formsubmit.co/ajax/godlovesyou127888@gmail.com';

export function buildPayload(config, fields, source) {
  const name = String(fields.name || '').trim();
  const email = String(fields.email || '').trim();
  const message = String(fields.message || '').trim();
  if (!name || name.length > 60 || /[\r\n]/.test(name)) throw Error('請填寫稱呼，最多 60 字。');
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || /[\r\n]/.test(email)) throw Error('請填寫有效的回覆 Email。');
  if (!message || message.length > 3000) throw Error('請填寫留言，最多 3000 字。');
  if (!config.title || !config.url || !config.id) throw Error('網站設定不完整，請重新開啟表單。');
  let sourceURL = config.url;
  try { const u = new URL(source); if (u.origin === new URL(config.url).origin) sourceURL = u.origin + u.pathname; } catch {}
  return {name, email, _replyto: email, message, website: config.title, source_url: sourceURL,
    _subject: `${config.title}｜聯絡站長`, _url: config.url + '/contact.html', _template: 'table', _honey: ''};
}

export async function submitContact(payload, invoke = fetch, timeoutMs = 25000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await invoke(CONTACT_ENDPOINT, {method: 'POST', credentials: 'omit', referrerPolicy: 'no-referrer',
      headers: {'Content-Type': 'application/json', Accept: 'application/json'}, body: JSON.stringify(payload), signal: controller.signal});
    const data = await response.json();
    return {accepted: response.ok && (data.success === true || data.success === 'true'), code: response.ok ? 'provider_response' : 'http_error'};
  } catch (error) { return {accepted: false, code: error?.name === 'AbortError' ? 'timeout' : 'network_error'}; }
  finally { clearTimeout(timer); }
}

export function initContact(doc = document, invoke = fetch) {
  const form = doc.querySelector('#gc-form');
  if (!form || form.dataset.ready) return;
  form.dataset.ready = 'true';
  const config = JSON.parse(doc.querySelector('#gc-config').textContent);
  const status = doc.querySelector('#gc-status');
  const button = doc.querySelector('#gc-send');
  const retry = doc.querySelector('#gc-retry');
  let busy = false, accepted = false, uncertain = false;
  const nameInput = form.elements.namedItem('name');
  const emailInput = form.elements.namedItem('email');
  const messageInput = form.elements.namedItem('message');
  const counter = doc.querySelector('#gc-count');
  const another = doc.querySelector('#gc-another');
  const updateCount = () => { if (counter) counter.textContent = `${messageInput.value.length} / 3000 字`; };
  const lockFields = value => { for (const input of [nameInput, emailInput, messageInput]) input.readOnly = value; };
  form.addEventListener('input', updateCount); updateCount();
  if (another) another.addEventListener('click', () => {
    if (busy) return;
    accepted = false; uncertain = false; messageInput.value = ''; retry.checked = false;
    doc.querySelector('#gc-retry-wrap').hidden = true; another.hidden = true;
    button.disabled = false; button.textContent = '寄送給 Gary'; status.textContent = '';
    updateCount(); messageInput.focus();
  });
  const fields = () => ({name: form.elements.namedItem('name').value, email: form.elements.namedItem('email').value, message: form.elements.namedItem('message').value});
  // Keep the form mounted when the parent overlay closes, preserving unfinished text.
  if (new URLSearchParams(location.search).has('embedded')) doc.body.classList.add('gc-embedded');
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (busy || accepted) return;
    nameInput.value = nameInput.value.trim(); emailInput.value = emailInput.value.trim();
    if (!form.reportValidity()) return;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      status.textContent = '目前沒有網路，留言還在。連上網路後，再按寄送即可。'; return;
    }
    if (uncertain && !retry.checked) { status.textContent = '請先勾選確認，再重新寄送。'; retry.focus(); return; }
    if (form.elements.namedItem('_honey').value) return;
    let payload;
    try { payload = buildPayload(config, fields(), doc.referrer); }
    catch (error) { status.textContent = error.message; return; }
    busy = true; lockFields(true); button.disabled = true; form.setAttribute?.('aria-busy', 'true'); status.textContent = '寄送中，請稍候…';
    const result = await submitContact(payload, invoke);
    busy = false; lockFields(false); form.setAttribute?.('aria-busy', 'false');
    if (result.accepted) {
      accepted = true; uncertain = false; if (another) another.hidden = false; doc.querySelector('#gc-retry-wrap').hidden = true;
      button.textContent = '已送交寄信服務';
      status.textContent = '已送交寄信服務。Gary 會人工閱讀與回覆；此狀態不代表已確認送達信箱。';
    } else {
      uncertain = true; retry.checked = false; doc.querySelector('#gc-retry-wrap').hidden = false;
      button.disabled = false; button.textContent = '重新確認寄送';
      status.textContent = '尚未確認寄出。你的留言已保留在表單內。請稍後勾選確認，再按重新寄送；系統不會自動重寄。';
    }
  });
}
if (typeof document !== 'undefined') initContact();
