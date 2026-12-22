const SW = window.SW || {}; SW.modules = SW.modules || {};
SW.modules.logs = {
  render(c) {
    const logs = SW.storage.getLogs().slice().sort((a,b) => new Date(b.date) - new Date(a.date));
    c.innerHTML = `
      <div class="page-header flex-between"><div><h1>Reading Log</h1><p class="subtitle">${logs.length} records</p></div>
      <button class="btn btn-primary" id="add">+ Add Log</button></div>
      <div id="list">${logs.length === 0 ? '<div class="empty-state full"><p>No logs yet.</p></div>' :
        '<table class="data-table"><thead><tr><th>Date</th><th>Title</th><th>Notes</th><th></th></tr></thead><tbody>' +
        logs.map(l => '<tr><td>' + SW.utils.formatDate(l.date) + '</td><td>' + SW.utils.escapeHtml(l.title) + '</td><td class="muted">' + SW.utils.escapeHtml(l.notes||'') + '</td><td><button class="btn btn-danger btn-sm" data-del="' + l.id + '">Delete</button></td></tr>').join('') +
        '</tbody></table>'}</div>
      <div id="modal" class="modal hidden"><div class="modal-backdrop"></div><div class="modal-content">
        <h2>Add Log</h2>
        <form id="form">
          <div class="form-row"><label>Title *</label><input class="input" id="title" required></div>
          <div class="form-row"><label>Date</label><input type="date" class="input" id="date"></div>
          <div class="form-row"><label>Notes</label><textarea class="input" id="notes" rows="2"></textarea></div>
          <div class="form-actions"><button type="button" class="btn btn-ghost" id="cancel">Cancel</button><button type="submit" class="btn btn-primary">Save</button></div>
        </form></div></div>`;
    const modal = c.querySelector('#modal');
    const dateEl = c.querySelector('#date'); if (dateEl) dateEl.value = new Date().toISOString().slice(0,10);
    c.querySelector('#add').onclick = () => modal.classList.remove('hidden');
    c.querySelector('#cancel').onclick = () => modal.classList.add('hidden');
    modal.querySelector('.modal-backdrop').onclick = () => modal.classList.add('hidden');
    c.querySelector('#form').onsubmit = e => {
      e.preventDefault();
      SW.storage.addLog({ id: SW.utils.uid('l'), title: c.querySelector('#title').value.trim(), date: c.querySelector('#date').value || null, notes: c.querySelector('#notes').value.trim() });
      SW.utils.toast('Logged', 'success'); modal.classList.add('hidden'); this.render(c);
    };
    c.querySelector('#list').onclick = e => {
      const del = e.target.closest('[data-del]')?.dataset.del;
      if (del && confirm('Delete?')) { SW.storage.deleteLog(del); this.render(c); }
    };
  }
};
window.SW = SW;
