const SW = window.SW || {};
SW.storage = {
  KEYS: { items: 'sw_items', logs: 'sw_logs', settings: 'sw_settings' },
  get(k, fb = []) { try { const r = localStorage.getItem(k); return r === null ? fb : JSON.parse(r); } catch { return fb; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } },
  getItems() { return this.get(this.KEYS.items); },
  saveItems(l) { return this.set(this.KEYS.items, l); },
  addItem(i) { const l = this.getItems(); l.push(i); this.saveItems(l); return i; },
  updateItem(id, p) { const l = this.getItems(); const i = l.findIndex(x => x.id === id); if (i < 0) return null; l[i] = {...l[i], ...p}; this.saveItems(l); return l[i]; },
  deleteItem(id) { this.saveItems(this.getItems().filter(x => x.id !== id)); },
  getLogs() { return this.get(this.KEYS.logs); },
  saveLogs(l) { return this.set(this.KEYS.logs, l); },
  addLog(log) { const l = this.getLogs(); l.push(log); this.saveLogs(l); return log; },
  deleteLog(id) { this.saveLogs(this.getLogs().filter(x => x.id !== id)); },
  getSettings() { return this.get(this.KEYS.settings, { theme: 'system' }); },
  saveSettings(s) { return this.set(this.KEYS.settings, s); },
  exportAll() { return { version: '1.0', items: this.getItems(), logs: this.getLogs(), settings: this.getSettings() }; },
  importAll(d) { if (d.items) this.saveItems(d.items); if (d.logs) this.saveLogs(d.logs); if (d.settings) this.saveSettings(d.settings); },
  clearAll() { Object.values(this.KEYS).forEach(k => localStorage.removeItem(k)); }
};
window.SW = SW;
