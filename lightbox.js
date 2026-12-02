/* 作品图片灯箱：点击放大查看，支持左右切换、键盘与滑动
   - gallery.html：缩略图（.work-thumb img[data-full]）点击放大
   - index.html：详情页大图（img.zoomable）点击放大 */
(function () {
  const lightbox = document.getElementById('lightbox');
  if (!lightbox) return;

  const imgEl = lightbox.querySelector('.lightbox-img');
  const captionEl = lightbox.querySelector('.lightbox-caption');
  const counterEl = lightbox.querySelector('.lightbox-counter');
  const closeBtn = lightbox.querySelector('.lightbox-close');
  const prevBtn = lightbox.querySelector('.lightbox-prev');
  const nextBtn = lightbox.querySelector('.lightbox-next');

  // 收集可放大的图片：所有 data-full 图 + 详情页大图（动态渲染时重新收集）
  function collectItems() {
    const all = Array.from(document.querySelectorAll('img[data-full], img.zoomable'));
    const unique = all.filter(function (img, i) { return all.indexOf(img) === i; });
    return unique.map(function (img) {
      const card = img.closest('.work-card');
      const fig = img.closest('figure');
      const title = img.getAttribute('data-cap')
        || (card && card.querySelector('.work-info h3') ? card.querySelector('.work-info h3').textContent.trim() : '')
        || (fig && fig.querySelector('figcaption') ? fig.querySelector('figcaption').textContent.trim() : '')
        || img.getAttribute('alt') || '';
      const meta = card && card.querySelector('.work-info p') ? card.querySelector('.work-info p').textContent.trim() : '';
      return {
        src: img.getAttribute('data-full') || img.getAttribute('src'),
        title: title,
        meta: meta
      };
    });
  }

  let items = collectItems();
  let current = 0;

  function show(index) {
    if (!items.length) return;
    current = (index + items.length) % items.length;
    const item = items[current];
    imgEl.classList.remove('loaded');
    const preload = new Image();
    preload.onload = preload.onerror = function () {
      imgEl.src = item.src;
      imgEl.alt = item.title;
      captionEl.textContent = item.title + (item.meta ? '　·　' + item.meta : '');
      counterEl.textContent = (current + 1) + ' / ' + items.length;
      imgEl.classList.add('loaded');
      [current - 1, current + 1].forEach(function (i) {
        const n = new Image();
        n.src = items[(i + items.length) % items.length].src;
      });
    };
    preload.src = item.src;
  }

  function open(src) {
    items = collectItems();
    let idx = items.findIndex(function (it) { return it.src === src; });
    if (idx < 0) idx = 0;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    show(idx);
  }

  function close() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // 事件委托：点击可放大的图片打开（兼容动态渲染的详情页大图）
  document.addEventListener('click', function (e) {
    const img = e.target.closest('img[data-full], img.zoomable');
    if (!img) return;
    // 首页作品卡片点击进入详情，不放大大图；只有详情页大图才放大
    if (img.closest('.work-cover')) return;
    e.preventDefault();
    e.stopPropagation();
    open(img.getAttribute('data-full') || img.getAttribute('src'));
  });

  lightbox.querySelectorAll('[data-close]').forEach(function (el) {
    el.addEventListener('click', close);
  });
  closeBtn.addEventListener('click', close);

  prevBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    show(current - 1);
  });
  nextBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    show(current + 1);
  });

  document.addEventListener('keydown', function (e) {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') show(current - 1);
    else if (e.key === 'ArrowRight') show(current + 1);
  });

  let touchStartX = 0;
  lightbox.addEventListener('touchstart', function (e) {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });
  lightbox.addEventListener('touchend', function (e) {
    const delta = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(delta) > 50) show(delta > 0 ? current - 1 : current + 1);
  }, { passive: true });
})();
