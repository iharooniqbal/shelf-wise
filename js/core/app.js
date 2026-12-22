const SW = window.SW || {};
SW.app = {
  init() {
    this.applyTheme();
    document.addEventListener('click', e => {
      if (e.target.closest('#nav-toggle')) document.body.classList.toggle('nav-open');
      if (e.target.closest('.nav-link')) document.body.classList.remove('nav-open');
    });
    SW.router.init();
  },
  applyTheme() {
    let t = SW.storage.getSettings().theme || 'system';
    if (t === 'system') t = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t);
  },
  setTheme(theme) {
    const s = SW.storage.getSettings(); s.theme = theme; SW.storage.saveSettings(s); this.applyTheme();
  },
  loadSample() {
    SW.storage.saveItems([
      { id: 'i1', name: 'Sample Entry 1', category: 'demo', status: 'active', notes: 'Demo data for ShelfWise' },
      { id: 'i2', name: 'Sample Entry 2', category: 'demo', status: 'active', notes: '' }
    ]);
    SW.storage.saveLogs([
      { id: 'l1', title: 'Sample log entry', date: new Date().toISOString().slice(0,10), notes: 'Loaded from sample' }
    ]);
    SW.utils.toast('Sample data loaded', 'success');
    SW.router.navigate('dashboard');
  }
};
window.SW = SW;
