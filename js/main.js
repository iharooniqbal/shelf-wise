document.addEventListener('DOMContentLoaded', () => {
  SW.router.register('dashboard', el => SW.modules.dashboard.render(el));
  SW.router.register('items', el => SW.modules.items.render(el));
  SW.router.register('logs', el => SW.modules.logs.render(el));
  SW.router.register('settings', el => SW.modules.settings.render(el));
  SW.app.init();
});
