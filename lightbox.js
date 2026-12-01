/* 作品图片灯箱：点击放大查看，支持左右切换与键盘操作 */
(function () {
  const lightbox = document.getElementById('lightbox');
  const cards = Array.from(document.querySelectorAll('.work-card'));
  if (!lightbox || cards.length === 0) return;

  const imgEl = lightbox.querySelector('.lightbox-img');
  const captionEl = lightbox.querySelector('.lightbox-caption');
  const counterEl = lightbox.querySelector('.lightbox-counter');
  const closeBtn = lightbox.querySelector('.lightbox-close');
  const prevBtn = lightbox.querySelector('.lightbox-prev');
  const nextBtn = lightbox.querySelector('.lightbox-next');

  // 收集每张作品的图片与说明
  const items = cards.map(function (card) {
    const img = card.querySelector('.work-thumb img');
    return {
      src: img ? (img.getAttribute('data-full') || img.getAttribute('src')) : '',
      alt: img ? img.getAttribute('alt') : '',
      title: card.querySelector('.work-info h3').textContent.trim(),
      meta: card.querySelector('.work-info p').textContent.trim()
    };
  });

  let current = 0;

  function show(index) {
    current = (index + items.length) % items.length;
    const item = items[current];
    imgEl.classList.remove('loaded');
    const preload = new Image();
    preload.onload = preload.onerror = function () {
      imgEl.src = item.src;
      imgEl.alt = item.alt;
      captionEl.textContent = item.title + '　·　' + item.meta;
      counterEl.textContent = (current + 1) + ' / ' + items.length;
      imgEl.classList.add('loaded');
      // 预加载前后各一张，切换更流畅
      [current - 1, current + 1].forEach(function (i) {
        const neighbor = new Image();
        neighbor.src = items[(i + items.length) % items.length].src;
      });
    };
    preload.src = item.src;
  }

  function open(index) {
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    show(index);
  }

  function close() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // 点击作品卡片打开
  cards.forEach(function (card, index) {
    card.addEventListener('click', function () {
      open(index);
    });
  });

  // 点击遮罩或关闭按钮关闭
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

  // 键盘操作：← → 切换，Esc 关闭
  document.addEventListener('keydown', function (e) {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') show(current - 1);
    else if (e.key === 'ArrowRight') show(current + 1);
  });

  // 移动端滑动切换
  let touchStartX = 0;
  lightbox.addEventListener('touchstart', function (e) {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });
  lightbox.addEventListener('touchend', function (e) {
    const delta = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(delta) > 50) show(delta > 0 ? current - 1 : current + 1);
  }, { passive: true });
})();
