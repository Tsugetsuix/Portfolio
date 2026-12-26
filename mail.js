// The address is stored scrambled, so simple scrapers do not find it. A click puts it together.
document.querySelectorAll('.show').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('.show').forEach(x => {
    const m = x.dataset.m.split('.').map((n, i) => String.fromCharCode((n - 7 - i) / 3)).reverse().join('');
    const a = document.createElement('a');
    a.href = 'mail' + 'to:' + m; a.textContent = m;
    if (x.classList.contains('mail')) a.className = 'mail';
    x.replaceWith(a);
    if (x === b) a.focus();
  });
}));
