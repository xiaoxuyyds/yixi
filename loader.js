/* 一息 · CDN 加速加载器
   GitHub Pages 在国内下载 39MB wasm 太慢；wasm 被切成 3 段放在 jsDelivr，
   这里在引擎 fetch 之前拼接回去。pck 也走 jsDelivr。 */
(function () {
  const CDN = 'https://cdn.jsdelivr.net/gh/xiaoxuyyds/yixi@master/';
  const PARTS = [CDN + 'wasm.part0', CDN + 'wasm.part1', CDN + 'wasm.part2'];
  const PCK = CDN + 'index.pck';
  const origFetch = window.fetch.bind(window);

  async function fetchBytes(url) {
    const r = await origFetch(url, { mode: 'cors', credentials: 'omit' });
    if (!r.ok) throw new Error('fetch ' + url + ' -> ' + r.status);
    return new Uint8Array(await r.arrayBuffer());
  }

  window.fetch = async function (input, init) {
    let url;
    try {
      url = new URL(typeof input === 'string' ? input : (input && input.url) || String(input), location.href);
    } catch (e) {
      return origFetch(input, init);
    }
    if (url.pathname.endsWith('/index.wasm')) {
      const chunks = await Promise.all(PARTS.map(fetchBytes));
      const total = chunks.reduce((n, b) => n + b.length, 0);
      const out = new Uint8Array(total);
      let off = 0;
      for (const b of chunks) { out.set(b, off); off += b.length; }
      return new Response(out, {
        status: 200,
        headers: { 'Content-Type': 'application/wasm', 'Content-Length': String(total) }
      });
    }
    if (url.pathname.endsWith('/index.pck')) {
      return origFetch(PCK, { mode: 'cors', credentials: 'omit' });
    }
    return origFetch(input, init);
  };
})();