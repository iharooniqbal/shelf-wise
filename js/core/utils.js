const SW = window.SW || {};
SW.utils = {
  uid(prefix='id'){return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,7)}`},
  formatDate(iso){if(!iso)return'—';const d=new Date(iso);return isNaN(d)?iso:d.toLocaleDateString(undefined,{year:'numeric',month:'short',day:'numeric'})},
  escapeHtml(str){if(str==null)return'';const d=document.createElement('div');d.textContent=String(str);return d.innerHTML},
  capitalize(s){return s?s.charAt(0).toUpperCase()+s.slice(1):''},
  toast(msg,type='info',ms=3000){const el=document.createElement('div');el.className=`gg-toast gg-toast-${type}`;el.textContent=msg;document.body.appendChild(el);requestAnimationFrame(()=>el.classList.add('show'));setTimeout(()=>{el.classList.remove('show');setTimeout(()=>el.remove(),300)},ms)},
  downloadJSON(data,filename){const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=filename;a.click();URL.revokeObjectURL(a.href)}
};
window.SW = SW;
