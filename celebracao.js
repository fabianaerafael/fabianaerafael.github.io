(() => {
  const shots = [...document.querySelectorAll('.gallery-shot')];
  if (!shots.length || typeof HTMLDialogElement === 'undefined') return;
  const dialog = document.createElement('dialog');
  dialog.className = 'photo-dialog';
  dialog.setAttribute('aria-label', 'Fotos da Vila Entre Chaves');
  dialog.innerHTML = '<div class="photo-toolbar"><button type="button" data-prev>Anterior</button><span data-counter aria-live="polite"></span><button type="button" data-next>Próxima</button><button type="button" data-close>Fechar</button></div><figure><img alt=""><figcaption></figcaption></figure>';
  document.body.append(dialog);
  const image = dialog.querySelector('img');
  let index = 0;
  let trigger;
  let oldOverflow;
  function show(next) {
    index = (next + shots.length) % shots.length;
    const source = shots[index].querySelector('img');
    image.src = source.currentSrc || source.src;
    image.alt = source.alt;
    dialog.querySelector('figcaption').textContent = source.alt;
    dialog.querySelector('[data-counter]').textContent = `${index + 1} de ${shots.length}`;
  }
  shots.forEach((shot, i) => shot.addEventListener('click', event => {
    event.preventDefault();
    trigger = shot;
    show(i);
    oldOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialog.showModal();
    dialog.querySelector('[data-close]').focus();
  }));
  dialog.querySelector('[data-prev]').addEventListener('click', () => show(index - 1));
  dialog.querySelector('[data-next]').addEventListener('click', () => show(index + 1));
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight') { event.preventDefault(); show(index + 1); }
    if (event.key === 'ArrowLeft') { event.preventDefault(); show(index - 1); }
  });
  dialog.addEventListener('click', event => { if (event.target === dialog) { const r = dialog.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close(); } });
  dialog.addEventListener('close', () => { document.body.style.overflow = oldOverflow; trigger?.focus({preventScroll:true}); });
})();
