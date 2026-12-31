(() => {
  const root = document.documentElement;
  let m = 'auto';
  try { m = localStorage.getItem('theme') || 'auto'; } catch (e) {}
  if (m !== 'auto') root.setAttribute('data-theme', m);
})();
