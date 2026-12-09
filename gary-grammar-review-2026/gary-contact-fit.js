// Same-origin layout messages only. This module never submits form data.
const iframe = document.querySelector('#works-contact iframe');
if (iframe) {
  window.addEventListener('message', event => {
    if (event.origin !== location.origin || event.source !== iframe.contentWindow) return;
    if (event.data?.type !== 'gary-contact-height') return;
    const height = event.data.height;
    if (typeof height !== 'number' || !Number.isFinite(height) || height < 200 || height > 3000) return;
    iframe.style.height = `${Math.ceil(height) + 4}px`;
    iframe.dataset.autoheight = 'ready';
  });
} else if (new URLSearchParams(location.search).get('autosize') === '1' && window.parent !== window) {
  const main = document.querySelector('main');
  if (main) {
    let pending = false;
    const report = () => {
      if (pending) return;
      pending = true;
      requestAnimationFrame(() => {
        pending = false;
        const body = getComputedStyle(document.body);
        const height = main.getBoundingClientRect().height + parseFloat(body.paddingTop) + parseFloat(body.paddingBottom);
        window.parent.postMessage({type: 'gary-contact-height', height: Math.ceil(height)}, location.origin);
      });
    };
    if (typeof ResizeObserver !== 'undefined') new ResizeObserver(report).observe(main);
    window.addEventListener('resize', report, {passive:true});
    report();
  }
}
