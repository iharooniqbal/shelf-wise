const SW = window.SW || {}; SW.modules = SW.modules || {};
SW.modules.dashboard = {
  render(c) {
    const items = SW.storage.getItems();
    const logs = SW.storage.getLogs();
    c.innerHTML = `
      <div class="page-header"><h1>Dashboard</h1><p class="subtitle">Personal Library Fitness & Workout Tracker Reading Tracker</p></div>
      <div class="stats-grid">
        <div class="stat-card"><div class="stat-value">${items.length}</div><div class="stat-label">Books</div></div>
        <div class="stat-card"><div class="stat-value">${logs.length}</div><div class="stat-label">Reading Log</div></div>
      </div>
      <div class="dashboard-grid">
        <section class="panel"><div class="panel-header"><h2>Books</h2><a href="#items" class="text-link">Manage</a></div>
          <div class="panel-body">${items.length === 0 ? '<div class="empty-state"><p>No entries yet.</p><button class="btn btn-primary btn-sm" id="ls">Load sample</button></div>' :
            '<ul class="mini-plant-list">' + items.slice(0,6).map(i => '<li><strong>' + SW.utils.escapeHtml(i.name) + '</strong><span class="muted">' + SW.utils.escapeHtml(i.category||'') + '</span></li>').join('') + '</ul>'}</div></section>
        <section class="panel"><div class="panel-header"><h2>Recent Reading Log</h2><a href="#logs" class="text-link">All</a></div>
          <div class="panel-body">${logs.length === 0 ? '<p class="muted">No logs yet.</p>' :
            '<ul class="task-list">' + logs.slice().reverse().slice(0,5).map(l => '<li class="task-item"><div class="task-info"><div class="task-title">' + SW.utils.escapeHtml(l.title) + '</div><div class="task-meta">' + SW.utils.formatDate(l.date) + '</div></div></li>').join('') + '</ul>'}</div></section>
      </div>`;
    c.querySelector('#ls')?.addEventListener('click', () => SW.app.loadSample());
  }
};
window.SW = SW;
