(function(){
  const nav = '<a href="/">⌂ Beranda</a><a href="/#katalog">🛒 Produk</a><a href="/#supplier">🤝 Supplier</a><a href="/affiliate/">♧ Affiliate</a><a href="/blog/">Blog</a><a href="/nutrisi/tkpi-2017/">Nilai Gizi Makanan</a><a href="/#tentang">Tentang Kami</a><a href="/#kontak">Hubungi Kami</a>';
  const header = '<header class="site-header"><div class="header-inner"><div class="header-top"><a class="brand" href="/" aria-label="Bos Pangan - Beranda"><img src="/assets/bos-pangan-logo.webp" alt="Logo resmi Bos Pangan"><span class="brand-copy"><span class="brand-name">BOS PANGAN</span><span class="brand-slogan">Juara Pangan Lokal</span></span></a><form class="header-search" id="headerSearch" action="/" role="search"><input type="search" name="q" id="searchTop" placeholder="Cari produk atau kategori..." aria-label="Cari produk atau kategori"><button type="submit" aria-label="Cari">⌕</button></form><div class="header-actions"><a href="/#katalog" aria-label="Keranjang">🛒 <span class="count" id="basketCount">0</span></a><a href="/#katalog" aria-label="Favorit">♥ <span class="count" id="favoriteCount">0</span></a><a href="/?login=1" class="login-button" id="accountTop">Masuk / Daftar</a></div></div><nav class="main-nav" aria-label="Navigasi utama">'+nav+'</nav></div></header>';
  const run = function(){
    const old = document.querySelector('body > header');
    if (location.pathname === '/' || location.pathname === '/index.html') {
      if (old) {
        const n = old.querySelector('.main-nav');
        if (n) n.innerHTML = nav;
        old.classList.add('site-header');
      }
    } else if (old) {
      old.outerHTML = header;
    } else {
      document.body.insertAdjacentHTML('afterbegin', header);
    }
    try {
      const basket = localStorage.getItem('bp_cart');
      const fav = localStorage.getItem('bp_favorites');
      const b = document.getElementById('basketCount');
      const f = document.getElementById('favoriteCount');
      if (b && basket) { const v=JSON.parse(basket); b.textContent=Array.isArray(v)?v.length:'0'; }
      if (f && fav) { const v=JSON.parse(fav); f.textContent=Array.isArray(v)?v.length:'0'; }
    } catch(e) {}
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',run,{once:true}); else run();
})();