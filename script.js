'use strict';
/* =====================================================================
   MyPortal — script.js
   0.  Icons & utilities          6.  Theme Manager
   1.  App State & Constants      7.  Search System
   2.  Storage Manager            8.  Command Palette
   3.  Workspace Manager          9.  Export / Import
   4.  Widget Factory             10. Focus Mode
   5.  Widget Renderers           11. Initialization
   ===================================================================== */

/* ─────────────────────────────────────────────────────────────────────
   0. ICONS & UTILITIES
   ───────────────────────────────────────────────────────────────────── */
const ICONS = {
  drag:'<circle cx="9" cy="6" r="1.3" fill="currentColor" stroke="none"/><circle cx="9" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="9" cy="18" r="1.3" fill="currentColor" stroke="none"/><circle cx="15" cy="6" r="1.3" fill="currentColor" stroke="none"/><circle cx="15" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="15" cy="18" r="1.3" fill="currentColor" stroke="none"/>',
  website:'<circle cx="12" cy="12" r="9"/><line x1="3" y1="12" x2="21" y2="12"/><path d="M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18z"/>',
  notes:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9z"/><polyline points="14 3 14 9 20 9"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/>',
  todo:'<rect x="3" y="3" width="18" height="18" rx="3"/><polyline points="8 12 11 15 16 9"/>',
  bookmark:'<path d="M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4z"/>',
  pomodoro:'<circle cx="12" cy="13" r="8"/><line x1="12" y1="13" x2="12" y2="9"/><line x1="12" y1="13" x2="15" y2="14"/><line x1="9" y1="2" x2="15" y2="2"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><line x1="3" y1="10" x2="21" y2="10"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="16" y1="2" x2="16" y2="6"/>',
  screenshot:'<rect x="3" y="3" width="18" height="14" rx="2"/><polyline points="3 9 21 9"/><circle cx="7" cy="6" r="1" fill="currentColor" stroke="none"/><circle cx="11" cy="6" r="1" fill="currentColor" stroke="none"/><path d="M8 14l3-3 2 2 3-4 3 5"/>',
  pin:'<path d="M12 17v5"/><path d="M8 11V6a4 4 0 0 1 8 0v5l2 3H6z"/>',
  collapseDown:'<polyline points="6 9 12 15 18 9"/>',
  collapseUp:'<polyline points="6 15 12 9 18 15"/>',
  duplicate:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M5 16H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h11a1 1 0 0 1 1 1v1"/>',
  settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 13a7.97 7.97 0 0 0 0-2l2.1-1.6-2-3.4-2.5 1a8 8 0 0 0-1.7-1L14.9 3h-4l-.4 2.9a8 8 0 0 0-1.7 1l-2.5-1-2 3.4L6.4 11a8 8 0 0 0 0 2l-2.1 1.6 2 3.4 2.5-1a8 8 0 0 0 1.7 1l.4 3h4l.4-2.9a8 8 0 0 0 1.7-1l2.5 1 2-3.4z"/>',
  resize:'<polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/>',
  fullscreen:'<path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M16 3h3a2 2 0 0 1 2 2v3"/><path d="M8 21H5a2 2 0 0 1-2-2v-3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/>',
  trash:'<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>',
  check:'<polyline points="20 6 9 17 4 12"/>',
  plus:'<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
  x:'<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
  search:'<circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
  download:'<path d="M12 3v12"/><polyline points="7 10 12 15 17 10"/><path d="M5 19h14"/>',
  upload:'<path d="M12 15V3"/><polyline points="7 8 12 3 17 8"/><path d="M5 19h14"/>',
  activity:'<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>',
  externalLink:'<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',
  palette:'<circle cx="12" cy="12" r="9"/><circle cx="8" cy="10" r="1" fill="currentColor"/><circle cx="9" cy="15" r="1" fill="currentColor"/><circle cx="14" cy="16" r="1" fill="currentColor"/>',
  info:'<circle cx="12" cy="12" r="9"/><line x1="12" y1="11" x2="12" y2="16"/><circle cx="12" cy="8" r="1" fill="currentColor" stroke="none"/>',
  warn:'<path d="M12 3l10 18H2z"/><line x1="12" y1="9" x2="12" y2="14"/><circle cx="12" cy="17" r="1" fill="currentColor" stroke="none"/>',
  play:'<polygon points="6 3 20 12 6 21"/>',
  pause:'<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>',
  reset:'<polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>',
  chevronLeft:'<polyline points="15 18 9 12 15 6"/>',
  chevronRight:'<polyline points="9 18 15 12 9 6"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  focus:'<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="8"/>',
  save:'<path d="M5 3h11l3 3v15H5z"/><path d="M9 3v6h7V3"/><path d="M7 21v-7h10v7"/>',
  rename:'<path d="M12 20h9"/><path d="M16.5 3.5l4 4L7 21H3v-4L16.5 3.5z"/>',
  image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>',
  expand:'<path d="M15 3h6v6"/><path d="M9 21H3v-6"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/>',
  folder:'<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>',
  dock:'<rect x="2" y="14" width="20" height="7" rx="2"/><line x1="6" y1="14" x2="6" y2="21"/><line x1="12" y1="14" x2="12" y2="21"/><line x1="18" y1="14" x2="18" y2="21"/><circle cx="7" cy="7" r="4"/>',
  star:'<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
  eyeOff:'<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/>'
};

function icon(name,cls){return `<svg viewBox="0 0 24 24" class="icon${cls?' '+cls:''}">${ICONS[name]||''}</svg>`}
function escapeHtml(s){return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function generateId(){return(window.crypto&&crypto.randomUUID)?crypto.randomUUID():'id_'+Date.now().toString(36)+Math.random().toString(36).slice(2,8)}
function debounce(fn,wait){let t;return(...a)=>{clearTimeout(t);t=setTimeout(()=>fn(...a),wait)}}
function relativeTime(ts){const s=Math.floor((Date.now()-ts)/1000);if(s<10)return'just now';if(s<60)return`${s}s ago`;const m=Math.floor(s/60);if(m<60)return`${m}m ago`;const h=Math.floor(m/60);if(h<24)return`${h}h ago`;const d=Math.floor(h/24);if(d<7)return`${d}d ago`;return new Date(ts).toLocaleDateString()}
function normalizeUrl(raw){if(!raw)return null;let u=raw.trim();if(!/^https?:\/\//i.test(u))u='https://'+u;try{return new URL(u).toString()}catch{return null}}
function extractHost(url){try{return new URL(url).hostname.replace(/^www\./,'')}catch{return url}}
function formatTime(s){return`${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`}

/* ─────────────────────────────────────────────────────────────────────
   1. APP STATE & CONSTANTS
   ───────────────────────────────────────────────────────────────────── */
const STORAGE_KEY='myportal.v2';
const FOCUS_SECONDS=25*60,BREAK_SECONDS=5*60;
const ACCENT_PALETTE=['#7c6fff','#22d3ee','#34d399','#fbbf24','#f87171','#ec4899'];
const FOCUS_MODE_TYPES=['notes','todo','pomodoro'];

const WIDGET_TYPES={
  website:{label:'Website',       icon:'website',    defaultSize:2,defaultTitle:'New Website',   desc:'Embed any site — Wikipedia, MDN, your college ERP.'},
  notes:  {label:'Notes',         icon:'notes',      defaultSize:1,defaultTitle:'Notes',          desc:'Autosaving notepad with character count.'},
  todo:   {label:'To-do List',    icon:'todo',       defaultSize:1,defaultTitle:'To-do List',     desc:'Tasks with All / Active / Completed filters.'},
  bookmark:{label:'Bookmarks',    icon:'bookmark',   defaultSize:1,defaultTitle:'Bookmarks',      desc:'Save links and open in one click.'},
  pomodoro:{label:'Pomodoro',     icon:'pomodoro',   defaultSize:1,defaultTitle:'Pomodoro',       desc:'Focus in 25-min sprints with a visual ring.'},
  calendar:{label:'Calendar',     icon:'calendar',   defaultSize:1,defaultTitle:'Calendar',       desc:'Monthly calendar with today highlighted.'},
  screenshot:{label:'Screenshots',icon:'screenshot', defaultSize:2,defaultTitle:'Screenshots',    desc:'Paste or drag images, add notes per screenshot.'}
};

/* Workspace color palette — each new workspace cycles through these */
const WS_COLORS=['#7c6fff','#22d3ee','#34d399','#fbbf24','#f87171','#ec4899','#a78bfa','#fb923c'];

const WORKSPACE_PRESETS=[
  {id:'coding',   name:'Coding',      icon:'website',    color:'#22d3ee',desc:'GitHub, Stack Overflow, Notes, To-do',
   widgets:[{type:'website',title:'GitHub',url:'https://github.com'},{type:'website',title:'Stack Overflow',url:'https://stackoverflow.com'},{type:'notes',title:'Notes'},{type:'todo',title:'Tasks'}]},
  {id:'college',  name:'College',     icon:'calendar',   color:'#34d399',desc:'College ERP, Notes, Assignments, Calendar',
   widgets:[{type:'website',title:'College ERP',url:''},{type:'notes',title:'Notes'},{type:'todo',title:'Assignments'},{type:'calendar',title:'Calendar'}]},
  {id:'ai',       name:'AI Research', icon:'website',    color:'#ec4899',desc:'ChatGPT, Claude, Perplexity, Notes',
   widgets:[{type:'website',title:'ChatGPT',url:'https://chatgpt.com'},{type:'website',title:'Claude',url:'https://claude.ai'},{type:'website',title:'Perplexity',url:'https://perplexity.ai'},{type:'notes',title:'Notes'}]},
  {id:'research', name:'Research',    icon:'notes',      color:'#a78bfa',desc:'Wikipedia, Notes, Bookmarks, Screenshots',
   widgets:[{type:'website',title:'Wikipedia',url:'https://en.wikipedia.org'},{type:'notes',title:'Research Notes'},{type:'bookmark',title:'References'},{type:'screenshot',title:'Screenshots'}]},
  {id:'design',   name:'Design',      icon:'image',      color:'#fb923c',desc:'Dribbble, Behance, Notes, Screenshots',
   widgets:[{type:'website',title:'Dribbble',url:'https://dribbble.com'},{type:'website',title:'Behance',url:'https://www.behance.net'},{type:'screenshot',title:'Inspiration'},{type:'notes',title:'Design Notes'}]}
];

// Persistent app state
let AppState={
  theme:'dark',
  background:'aurora',
  focusMode:false,
  activeWorkspaceId:null,
  workspaces:[],
  hiddenBuiltinPresets:[],   // ids of built-in presets the user dismissed
  customPresets:[],           // user-saved presets: {id,name,color,icon,desc,widgets,createdAt}
  activityLog:[]
};

// Runtime only — never serialized
const pomodoroIntervals=new Map();
let draggedWidgetId=null,dropTargetId=null,dropPosition=null,lastFocused=null;
let wsContextMenuTarget=null; // workspace id whose context menu is open

/* ─────────────────────────────────────────────────────────────────────
   2. STORAGE MANAGER
   ───────────────────────────────────────────────────────────────────── */
const StorageManager={
  save(s){try{localStorage.setItem(STORAGE_KEY,JSON.stringify(s))}catch(e){console.error('MyPortal save error',e)}},
  load(){try{const r=localStorage.getItem(STORAGE_KEY);return r?JSON.parse(r):null}catch(e){return null}}
};
const saveStateImmediate=()=>StorageManager.save(AppState);
const saveState=debounce(saveStateImmediate,250);

function logActivity(text,ic='info'){
  AppState.activityLog.unshift({id:generateId(),text,icon:ic,time:Date.now()});
  if(AppState.activityLog.length>50)AppState.activityLog.length=50;
  saveStateImmediate();renderActivityLog();
}

function showToast(msg,type='info'){
  const c=document.getElementById('toast-container');
  const el=document.createElement('div');
  el.className=`toast toast-${type}`;
  const ic=type==='success'?'check':type==='warn'?'warn':'info';
  el.innerHTML=`${icon(ic)}<span>${escapeHtml(msg)}</span>`;
  c.appendChild(el);setTimeout(()=>el.remove(),3100);
}

/* ─────────────────────────────────────────────────────────────────────
   3. WORKSPACE MANAGER
   Each workspace is a full independent widget set. Switching between
   them just changes AppState.activeWorkspaceId and re-renders the grid.
   ───────────────────────────────────────────────────────────────────── */
function activeWorkspace(){return AppState.workspaces.find(w=>w.id===AppState.activeWorkspaceId)||AppState.workspaces[0]||null}
function activeDockTiles(){const ws=activeWorkspace();return ws?ws.dockTiles||(ws.dockTiles=[]):[];}
function getWidgets(){const ws=activeWorkspace();return ws?ws.widgets:[]}

function createWorkspace(name,color,widgets){
  return{id:generateId(),name:name||'Untitled Project',color:color||WS_COLORS[AppState.workspaces.length%WS_COLORS.length],widgets:widgets||[],dockTiles:[],createdAt:Date.now()};
}

function addWorkspace(name,color,widgets,silent){
  const ws=createWorkspace(name,color,widgets);
  AppState.workspaces.push(ws);
  AppState.activeWorkspaceId=ws.id;
  saveStateImmediate();
  renderWorkspaceTabs();
  renderDashboard();
  updateStatsBar();
  renderDock(); // new workspace has its own empty dock
  if(!silent)logActivity(`Project created: "${escapeHtml(ws.name)}"`,  'folder');
  return ws;
}

function switchWorkspace(id){
  if(AppState.activeWorkspaceId===id)return;
  AppState.activeWorkspaceId=id;
  pomodoroIntervals.forEach(clearInterval);pomodoroIntervals.clear();
  saveStateImmediate();
  renderWorkspaceTabs();
  renderDashboard();
  updateStatsBar();
  renderDock(); // dock is per-project — refresh whenever we switch
  const ws=activeWorkspace();
  if(ws)logActivity(`Switched to project: "${escapeHtml(ws.name)}"`, 'folder');
}

function renameWorkspace(id,newName){
  const ws=AppState.workspaces.find(w=>w.id===id);
  if(!ws||!newName.trim())return;
  ws.name=newName.trim().slice(0,40);
  saveStateImmediate();
  renderWorkspaceTabs();
  logActivity(`Project renamed to "${escapeHtml(ws.name)}"`, 'rename');
}

function deleteWorkspace(id){
  if(AppState.workspaces.length<=1){
    showToast("This is your only project — rename it instead of deleting it",'info');return;
  }
  const ws=AppState.workspaces.find(w=>w.id===id);
  if(!ws)return;

  // Show a clear confirmation that explains what will be lost
  const widgetSummary=ws.widgets.length
    ? `This will permanently remove all ${ws.widgets.length} widget${ws.widgets.length>1?'s':''} inside it (notes, tasks, screenshots, etc.).`
    : 'This project is empty so nothing will be lost.';
  const confirmed=window.confirm(
    `Delete project "${ws.name}"?

${widgetSummary}

This cannot be undone. If you want to keep these widgets, cancel and save the workspace as a preset first (Presets → Save as preset).`
  );
  if(!confirmed)return;

  if(id===AppState.activeWorkspaceId){
    const others=AppState.workspaces.filter(w=>w.id!==id);
    AppState.activeWorkspaceId=others[0].id;
  }
  pomodoroIntervals.forEach(clearInterval);pomodoroIntervals.clear();
  AppState.workspaces=AppState.workspaces.filter(w=>w.id!==id);
  saveStateImmediate();
  renderWorkspaceTabs();
  renderDashboard();
  updateStatsBar();
  logActivity(`Project deleted: "${escapeHtml(ws.name)}"`, 'trash');
  showToast(`"${ws.name}" deleted`,'info');
}

function duplicateWorkspace(id){
  const src=AppState.workspaces.find(w=>w.id===id);
  if(!src)return;
  const widgets=JSON.parse(JSON.stringify(src.widgets)).map(normalizeWidget);
  widgets.forEach(w=>{if(w.type==='pomodoro')w.data.running=false});
  addWorkspace(src.name+' copy',src.color,widgets);
  showToast(`Duplicated "${escapeHtml(src.name)}"`, 'success');
}

function applyPresetToWorkspace(presetId,asNew){
  const preset=WORKSPACE_PRESETS.find(p=>p.id===presetId);
  if(!preset)return;
  const widgets=preset.widgets.map(spec=>{
    const w=createWidget(spec.type);
    w.title=spec.title;
    if(spec.type==='website')w.data.url=spec.url||'';
    return w;
  });
  if(asNew){
    addWorkspace(preset.name,preset.color,widgets);
    closeModal('presets-modal');
    showToast(`Created "${preset.name}" workspace`,'success');
  }else{
    const ws=activeWorkspace();
    if(!ws)return;
    if(ws.widgets.length>0&&!window.confirm(`Replace all ${ws.widgets.length} widget${ws.widgets.length>1?'s':''} in "${ws.name}" with the ${preset.name} preset?`))return;
    pomodoroIntervals.forEach(clearInterval);pomodoroIntervals.clear();
    ws.widgets=widgets;
    saveStateImmediate();
    renderDashboard();updateStatsBar();
    closeModal('presets-modal');
    logActivity(`Applied preset "${preset.name}" to "${escapeHtml(ws.name)}"`, 'grid');
    showToast(`Applied ${preset.name} preset`,'success');
  }
}

function renderWorkspaceTabs(){
  const container=document.getElementById('workspace-tabs');
  const canDelete=AppState.workspaces.length>1; // hide × when only one project exists
  container.innerHTML=AppState.workspaces.map(ws=>{
    const isActive=ws.id===AppState.activeWorkspaceId;
    const count=ws.widgets.length;
    return`<div class="ws-tab${isActive?' is-active':''}" role="tab" aria-selected="${isActive}" data-ws-id="${ws.id}" style="--ws-color:${ws.color}" tabindex="0">
      <span class="ws-tab-dot"></span>
      <span class="ws-tab-name">${escapeHtml(ws.name)}</span>
      ${count?`<span class="ws-tab-count">${count}</span>`:''}
      <div class="ws-tab-actions">
        <button class="ws-tab-icon-btn" data-ws-menu="${ws.id}" aria-label="More options for ${escapeHtml(ws.name)}" tabindex="-1" title="Rename or duplicate">${icon('collapseDown')}</button>
        ${canDelete?`<button class="ws-tab-icon-btn ws-tab-close" data-ws-delete="${ws.id}" aria-label="Delete project: ${escapeHtml(ws.name)}" tabindex="-1" title="Delete this project">${icon('x')}</button>`:''}
      </div>
    </div>`;
  }).join('');
  // Update "Add Widget" modal subtitle
  const ws=activeWorkspace();
  const nameEl=document.getElementById('add-widget-ws-name');
  if(nameEl&&ws)nameEl.textContent=ws.name;
}

/* ─────────────────────────────────────────────────────────────────────
   4. WIDGET FACTORY
   ───────────────────────────────────────────────────────────────────── */
function createWidgetData(type){
  switch(type){
    case'website':  return{url:'',notes:'',notesOpen:false};
    case'notes':    return{content:'',updatedAt:null};
    case'todo':     return{tasks:[],filter:'all'};
    case'bookmark': return{links:[]};
    case'pomodoro': return{mode:'focus',remaining:FOCUS_SECONDS,running:false,sessions:0};
    case'calendar': {const n=new Date();return{viewYear:n.getFullYear(),viewMonth:n.getMonth()}}
    case'screenshot':return{shots:[]}; // shots: [{id,dataUrl,note,capturedAt}]
    default:return{};
  }
}

function createWidget(type){
  const meta=WIDGET_TYPES[type];
  return{id:generateId(),type,title:meta.defaultTitle,size:meta.defaultSize,color:null,pinned:false,collapsed:false,height:null,createdAt:Date.now(),data:createWidgetData(type)};
}

function normalizeWorkspace(raw){
  return{
    id:raw.id||generateId(),
    name:raw.name||'Untitled Project',
    color:raw.color||WS_COLORS[0],
    widgets:(raw.widgets||[]).map(normalizeWidget),
    dockTiles:Array.isArray(raw.dockTiles)?raw.dockTiles:[],
    createdAt:raw.createdAt||Date.now()
  };
}

function normalizeWorkspace(raw){
  return{
    id:raw.id||generateId(),
    name:raw.name||'Untitled Project',
    color:raw.color||WS_COLORS[0],
    widgets:(raw.widgets||[]).map(normalizeWidget),
    dockTiles:Array.isArray(raw.dockTiles)?raw.dockTiles:[],
    createdAt:raw.createdAt||Date.now()
  };
}

function normalizeWidget(raw){
  const type=WIDGET_TYPES[raw.type]?raw.type:'notes';
  return{id:raw.id||generateId(),type,title:raw.title||WIDGET_TYPES[type].defaultTitle,size:[1,2,3,4].includes(raw.size)?raw.size:WIDGET_TYPES[type].defaultSize,color:raw.color||null,pinned:!!raw.pinned,collapsed:!!raw.collapsed,height:raw.height||null,createdAt:raw.createdAt||Date.now(),data:{...createWidgetData(type),...(raw.data||{})}};
}

function addWidget(type){
  const ws=activeWorkspace();if(!ws)return;
  const widget=createWidget(type);
  ws.widgets.push(widget);
  saveStateImmediate();renderDashboard();updateStatsBar();
  logActivity(`${WIDGET_TYPES[type].label} widget added`,'plus');
  const card=document.querySelector(`[data-widget-id="${widget.id}"]`);
  if(card){card.scrollIntoView({behavior:'smooth',block:'center'});card.classList.add('flash');setTimeout(()=>card.classList.remove('flash'),1200)}
  return widget;
}

function duplicateWidget(id){
  const ws=activeWorkspace();if(!ws)return;
  const src=ws.widgets.find(w=>w.id===id);if(!src)return;
  const clone=JSON.parse(JSON.stringify(src));
  clone.id=generateId();clone.title=src.title+' copy';clone.pinned=false;
  if(clone.type==='pomodoro')clone.data.running=false;
  const idx=ws.widgets.findIndex(w=>w.id===id);
  ws.widgets.splice(idx+1,0,clone);
  saveStateImmediate();renderDashboard();updateStatsBar();
  logActivity(`Widget duplicated: "${escapeHtml(src.title)}"`, 'duplicate');
}

function removeWidget(id){
  const ws=activeWorkspace();if(!ws)return;
  const widget=ws.widgets.find(w=>w.id===id);if(!widget)return;
  const card=document.querySelector(`[data-widget-id="${id}"]`);
  stopPomodoro(id);
  const finish=()=>{ws.widgets=ws.widgets.filter(w=>w.id!==id);saveStateImmediate();toggleEmptyState();updateStatsBar()};
  if(card){card.classList.add('removing');card.addEventListener('animationend',()=>{card.remove();finish()},{once:true})}else{finish()}
  logActivity(`Widget deleted: "${escapeHtml(widget.title)}"`, 'trash');
}

function findWidget(id){const ws=activeWorkspace();return ws?ws.widgets.find(w=>w.id===id):null}

/* ─────────────────────────────────────────────────────────────────────
   5. WIDGET RENDERERS
   ───────────────────────────────────────────────────────────────────── */
function renderDashboard(){
  const grid=document.getElementById('dashboard-grid');
  grid.innerHTML='';
  const ws=activeWorkspace();
  if(!ws){toggleEmptyState();return}
  const sorted=[...ws.widgets.filter(w=>w.pinned),...ws.widgets.filter(w=>!w.pinned)];
  sorted.forEach(w=>grid.appendChild(createWidgetCard(w)));
  applyFocusModeClasses();
  toggleEmptyState();
}

function toggleEmptyState(){
  const ws=activeWorkspace();
  const empty=document.getElementById('empty-state');
  const stats=document.getElementById('dashboard-stats');
  const grid=document.getElementById('dashboard-grid');
  const isEmpty=!ws||ws.widgets.length===0;
  empty.hidden=!isEmpty;stats.hidden=isEmpty;grid.hidden=isEmpty;
  if(ws){
    document.getElementById('empty-state-heading').textContent=`"${ws.name}" is empty`;
  }
}

function buildSettingsPopoverHTML(widget){
  const swatches=ACCENT_PALETTE.map(c=>`<button type="button" class="color-dot${widget.color===c?' is-selected':''}" style="background:${c}" data-action="color-pick" data-color="${c}" aria-label="Accent ${c}"></button>`).join('');
  return`<label>Rename widget<input type="text" class="rename-input" value="${escapeHtml(widget.title)}" maxlength="40"/></label>
  <div class="popover-title">Accent color</div>
  <div class="color-row">${swatches}<button type="button" class="color-dot${!widget.color?' is-selected':''}" style="background:var(--accent)" data-action="color-pick" data-color="" aria-label="Default color"></button></div>
  ${widget.type==='website'?'<button type="button" class="text-btn" data-action="website-change-url">Change website URL</button>':''}`;
}

function createWidgetCard(widget){
  const card=document.createElement('article');
  card.className=`widget-card widget-resizable size-${widget.size}`;
  if(widget.pinned)card.classList.add('pinned');
  if(widget.collapsed)card.classList.add('collapsed');
  card.dataset.widgetId=widget.id;card.dataset.type=widget.type;
  card.setAttribute('aria-label',`${WIDGET_TYPES[widget.type].label} — ${widget.title}`);
  if(widget.color)card.style.setProperty('--widget-accent',widget.color);
  card.innerHTML=`
    <header class="widget-header">
      <button class="drag-handle" draggable="true" aria-label="Drag to reorder">${icon('drag')}</button>
      <span class="widget-icon">${icon(WIDGET_TYPES[widget.type].icon)}</span>
      <h2 class="widget-title" tabindex="0">${escapeHtml(widget.title)}</h2>
      <div class="widget-controls">
        <button class="widget-btn${widget.pinned?' is-active':''}" data-action="pin" aria-pressed="${widget.pinned}" aria-label="${widget.pinned?'Unpin':'Pin'}">${icon('pin')}</button>
        <button class="widget-btn" data-action="collapse" aria-label="${widget.collapsed?'Expand':'Collapse'}">${icon(widget.collapsed?'collapseUp':'collapseDown')}</button>
        <button class="widget-btn" data-action="duplicate" aria-label="Duplicate">${icon('duplicate')}</button>
        <button class="widget-btn" data-action="settings" aria-haspopup="true" aria-label="Settings">${icon('settings')}</button>
        <button class="widget-btn" data-action="resize" aria-label="Cycle width">${icon('resize')}</button>
        <button class="widget-btn" data-action="fullscreen" aria-label="Fullscreen">${icon('fullscreen')}</button>
        <button class="widget-btn widget-btn-danger" data-action="remove" aria-label="Remove">${icon('trash')}</button>
      </div>
    </header>
    <div class="widget-settings-popover" hidden>${buildSettingsPopoverHTML(widget)}</div>
    <div class="widget-body${widget.type==='pomodoro'?' pomodoro-body':''}"></div>`;
  const bodyEl=card.querySelector('.widget-body');
  if(widget.height)bodyEl.style.height=widget.height+'px';
  renderWidgetBody(widget,bodyEl);
  bodyEl.addEventListener('mouseup',()=>{const h=bodyEl.offsetHeight;if(h!==widget.height){widget.height=h;saveState()}});
  return card;
}

function renderWidgetBody(widget,bodyEl){
  switch(widget.type){
    case'website':   return renderWebsiteBody(widget,bodyEl);
    case'notes':     return renderNotesBody(widget,bodyEl);
    case'todo':      return renderTodoBody(widget,bodyEl);
    case'bookmark':  return renderBookmarkBody(widget,bodyEl);
    case'pomodoro':  return renderPomodoroBody(widget,bodyEl);
    case'calendar':  return renderCalendarBody(widget,bodyEl);
    case'screenshot':return renderScreenshotBody(widget,bodyEl);
  }
}

/* ── Website ─────────────────────────────────────────────────────────── */
const KNOWN_BLOCKED=[
  'github.com','google.com','accounts.google.com','docs.google.com','drive.google.com','mail.google.com','gmail.com',
  'facebook.com','instagram.com','twitter.com','x.com','linkedin.com','amazon.com','netflix.com','paypal.com',
  'youtube.com','whatsapp.com','discord.com','pinterest.com','tiktok.com','reddit.com','spotify.com',
  'chatgpt.com','chat.openai.com','claude.ai'
];
function isBlocked(host){return KNOWN_BLOCKED.some(d=>host===d||host.endsWith('.'+d))}

function renderWebsiteBody(widget,bodyEl){
  if(!widget.data.url){
    bodyEl.innerHTML='';bodyEl.appendChild(document.getElementById('tpl-website-setup').content.cloneNode(true));return;
  }
  const host=extractHost(widget.data.url);
  const notesOpen=!!widget.data.notesOpen;
  const toolbar=`<div class="website-toolbar">
    <span class="website-url-display">${escapeHtml(widget.data.url)}</span>
    <button type="button" class="website-toolbar-btn${notesOpen?' is-active':''}" data-action="toggle-notes" aria-pressed="${notesOpen}" aria-label="Toggle notes" data-tooltip="Notes">${icon('notes')}</button>
    <a class="website-toolbar-btn" href="${escapeHtml(widget.data.url)}" target="_blank" rel="noopener noreferrer" aria-label="Open in new tab" data-tooltip="New tab">${icon('externalLink')}</a>
  </div>`;
  const notesPane=`<div class="website-notes-pane"${notesOpen?'':' hidden'}>
    <textarea class="website-notes-textarea" aria-label="Notes for ${escapeHtml(widget.title)}" placeholder="Notes about this page…" maxlength="4000">${escapeHtml(widget.data.notes||'')}</textarea>
    <div class="website-notes-meta"><span class="char-count">${(widget.data.notes||'').length} chars</span></div>
  </div>`;
  if(isBlocked(host)){
    const alreadyDocked=activeDockTiles().some(t=>extractHost(t.url)===host);
    bodyEl.innerHTML=`${toolbar}<div class="website-content${notesOpen?' has-notes':''}">
      <div class="website-iframe-wrap"><div class="website-fallback is-static">
        ${icon('warn')}
        <p><strong>${escapeHtml(host)} blocks embedding</strong><br>
        This site uses security headers (X-Frame-Options / CSP) that prevent loading inside any iframe. This is intentional on their end.</p>
        <div class="blocked-actions">
          <a class="btn btn-primary" href="${escapeHtml(widget.data.url)}" target="_blank" rel="noopener noreferrer">${icon('externalLink')} Open in new tab</a>
          <button type="button" class="btn${alreadyDocked?' btn-docked':''}" data-action="add-to-dock" data-dock-url="${escapeHtml(widget.data.url)}" data-dock-title="${escapeHtml(widget.title)}" data-dock-color="${escapeHtml(widget.color||'')}">${icon('dock')} ${alreadyDocked?'Already in dock':'Pin to Quick Dock'}</button>
        </div>
        <p class="blocked-tip">${icon('info')} <strong>Quick Dock</strong> pins this site to the bottom bar — one click opens it in a real tab, always visible no matter which project you're in.</p>
      </div></div>${notesPane}</div>`;
    return;
  }
  bodyEl.innerHTML=`${toolbar}<div class="website-content${notesOpen?' has-notes':''}">
    <div class="website-iframe-wrap">
      <iframe src="${escapeHtml(widget.data.url)}" title="${escapeHtml(widget.title)}" referrerpolicy="no-referrer-when-downgrade" sandbox="allow-scripts allow-same-origin allow-popups allow-forms allow-popups-to-escape-sandbox"></iframe>
      <div class="website-fallback">${icon('warn')}<p><strong>This site may not display here.</strong><br>Some sites block embedding. Use "open in new tab" above.</p></div>
    </div>${notesPane}</div>`;
  const iframe=bodyEl.querySelector('iframe'),fb=bodyEl.querySelector('.website-fallback');
  let loaded=false;
  iframe.addEventListener('load',()=>{loaded=true;fb.classList.remove('is-visible')});
  setTimeout(()=>{if(!loaded)fb.classList.add('is-visible')},4000);
}

/* ── Notes ───────────────────────────────────────────────────────────── */
function renderNotesBody(widget,bodyEl){
  bodyEl.innerHTML=`<textarea class="notes-textarea" aria-label="Notes" placeholder="Jot something down…" maxlength="5000">${escapeHtml(widget.data.content)}</textarea>
  <div class="notes-meta"><span class="char-count">${widget.data.content.length} chars</span><span class="last-edited">${widget.data.updatedAt?'Edited '+relativeTime(widget.data.updatedAt):'Not edited yet'}</span></div>`;
}

/* ── Todo ────────────────────────────────────────────────────────────── */
function renderTodoBody(widget,bodyEl){
  bodyEl.innerHTML=`<form class="todo-input-row" data-form="todo-add">
    <input type="text" name="task" placeholder="Add a task and press Enter" maxlength="120" required aria-label="New task"/>
    <button type="submit" class="todo-add-btn" aria-label="Add task">${icon('plus')}</button>
  </form>
  <div class="todo-filters" role="group">
    ${['all','active','completed'].map(f=>`<button type="button" class="filter-btn${widget.data.filter===f?' is-active':''}" data-action="todo-filter" data-filter="${f}">${f.charAt(0).toUpperCase()+f.slice(1)}</button>`).join('')}
  </div>
  <ul class="todo-list"></ul>`;
  renderTodoList(widget,bodyEl.querySelector('.todo-list'));
}

function renderTodoList(widget,listEl){
  const tasks=widget.data.tasks.filter(t=>widget.data.filter==='active'?!t.done:widget.data.filter==='completed'?t.done:true);
  if(!tasks.length){listEl.innerHTML=`<li class="todo-empty">${widget.data.tasks.length?'No tasks match this filter.':'No tasks yet.'}</li>`;return}
  listEl.innerHTML=tasks.map(t=>`<li class="todo-item${t.done?' is-done':''}">
    <button type="button" class="todo-checkbox${t.done?' is-checked':''}" data-action="toggle-task" data-task-id="${t.id}" aria-pressed="${t.done}">${t.done?icon('check'):''}</button>
    <span class="todo-text">${escapeHtml(t.text)}</span>
    <button type="button" class="todo-delete" data-action="delete-task" data-task-id="${t.id}" aria-label="Delete">${icon('x')}</button>
  </li>`).join('');
}

function refreshTodoWidget(widget,card){
  card.querySelectorAll('.filter-btn').forEach(b=>b.classList.toggle('is-active',b.dataset.filter===widget.data.filter));
  renderTodoList(widget,card.querySelector('.todo-list'));
}

/* ── Bookmark ────────────────────────────────────────────────────────── */
function renderBookmarkBody(widget,bodyEl){
  bodyEl.innerHTML=`<div class="bookmark-grid"></div>
  <form class="bookmark-add-form" data-form="bookmark-add">
    <input type="text" name="title" placeholder="Label (optional)" maxlength="30" aria-label="Bookmark label"/>
    <input type="text" name="url" placeholder="example.com" required aria-label="URL"/>
    <button type="submit" class="todo-add-btn" aria-label="Add bookmark">${icon('plus')}</button>
  </form>`;
  renderBookmarkGrid(widget,bodyEl.querySelector('.bookmark-grid'));
}

function renderBookmarkGrid(widget,gridEl){
  if(!widget.data.links.length){gridEl.innerHTML='<p class="bookmark-empty" style="grid-column:1/-1">No bookmarks yet.</p>';return}
  gridEl.innerHTML=widget.data.links.map(l=>`<div class="bookmark-card" data-url="${escapeHtml(l.url)}" tabindex="0" role="link" aria-label="Open ${escapeHtml(l.title)}">
    <span class="bookmark-favicon"><img src="https://www.google.com/s2/favicons?sz=64&domain=${encodeURIComponent(extractHost(l.url))}" alt="" loading="lazy"/></span>
    <span class="bookmark-info"><span class="bookmark-name">${escapeHtml(l.title)}</span><span class="bookmark-host">${escapeHtml(extractHost(l.url))}</span></span>
    <button type="button" class="bookmark-remove" data-action="bookmark-remove" data-link-id="${l.id}" aria-label="Remove">${icon('x')}</button>
  </div>`).join('');
}

/* ── Pomodoro ────────────────────────────────────────────────────────── */
const POMO_R=58,POMO_C=2*Math.PI*58;

function renderPomodoroBody(widget,bodyEl){
  const total=widget.data.mode==='focus'?FOCUS_SECONDS:BREAK_SECONDS;
  const offset=POMO_C*(1-widget.data.remaining/total);
  bodyEl.innerHTML=`<div class="pomodoro-ring-wrap">
    <svg viewBox="0 0 140 140"><circle class="pomodoro-ring-bg" cx="70" cy="70" r="${POMO_R}"/><circle class="pomodoro-ring-fg" cx="70" cy="70" r="${POMO_R}" style="stroke-dasharray:${POMO_C};stroke-dashoffset:${offset}"/></svg>
    <div class="pomodoro-center"><span class="pomodoro-time">${formatTime(widget.data.remaining)}</span><span class="pomodoro-mode">${widget.data.mode==='focus'?'Focus':'Break'}</span></div>
  </div>
  <div class="pomodoro-controls">
    <button type="button" class="pomodoro-btn primary" data-action="pomodoro-toggle">${icon(widget.data.running?'pause':'play')} ${widget.data.running?'Pause':'Start'}</button>
    <button type="button" class="pomodoro-btn" data-action="pomodoro-reset">${icon('reset')} Reset</button>
  </div>
  <p class="pomodoro-sessions">${widget.data.sessions} session${widget.data.sessions===1?'':'s'} completed</p>`;
}

function updatePomodoroDisplay(widget,card){
  const b=card.querySelector('.widget-body');if(!b)return;
  const total=widget.data.mode==='focus'?FOCUS_SECONDS:BREAK_SECONDS;
  b.querySelector('.pomodoro-ring-fg').style.strokeDashoffset=POMO_C*(1-widget.data.remaining/total);
  b.querySelector('.pomodoro-time').textContent=formatTime(widget.data.remaining);
  b.querySelector('.pomodoro-mode').textContent=widget.data.mode==='focus'?'Focus':'Break';
  b.querySelector('.pomodoro-sessions').textContent=`${widget.data.sessions} session${widget.data.sessions===1?'':'s'} completed`;
  b.querySelector('[data-action="pomodoro-toggle"]').innerHTML=`${icon(widget.data.running?'pause':'play')} ${widget.data.running?'Pause':'Start'}`;
}

function startPomodoro(widget,card){
  if(pomodoroIntervals.has(widget.id))return;
  widget.data.running=true;
  const id=setInterval(()=>{
    widget.data.remaining--;
    if(widget.data.remaining<=0){
      stopPomodoro(widget.id);
      if(widget.data.mode==='focus'){widget.data.sessions++;widget.data.mode='break';widget.data.remaining=BREAK_SECONDS;showToast('Focus session complete — take a break!','success');logActivity(`Pomodoro session complete`,'pomodoro')}
      else{widget.data.mode='focus';widget.data.remaining=FOCUS_SECONDS;showToast('Break over — back to focus.','info')}
      saveStateImmediate();updatePomodoroDisplay(widget,card);return;
    }
    updatePomodoroDisplay(widget,card);
    if(widget.data.remaining%5===0)saveState();
  },1000);
  pomodoroIntervals.set(widget.id,id);saveState();updatePomodoroDisplay(widget,card);
}
function stopPomodoro(widgetId){if(pomodoroIntervals.has(widgetId)){clearInterval(pomodoroIntervals.get(widgetId));pomodoroIntervals.delete(widgetId)}const w=findWidget(widgetId);if(w&&w.type==='pomodoro')w.data.running=false}
function togglePomodoro(widget,card){widget.data.running?stopPomodoro(widget.id)&&saveState()&&updatePomodoroDisplay(widget,card)||(stopPomodoro(widget.id),saveState(),updatePomodoroDisplay(widget,card)):startPomodoro(widget,card)}
function resetPomodoroAction(widget,card){stopPomodoro(widget.id);widget.data.mode='focus';widget.data.remaining=FOCUS_SECONDS;saveState();updatePomodoroDisplay(widget,card)}

/* ── Calendar ────────────────────────────────────────────────────────── */
const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
const WDAYS=['S','M','T','W','T','F','S'];

function renderCalendarBody(widget,bodyEl){
  const{viewYear:y,viewMonth:m}=widget.data;
  const first=new Date(y,m,1).getDay(),dim=new Date(y,m+1,0).getDate(),dipm=new Date(y,m,0).getDate();
  const now=new Date();const cells=[];
  for(let i=first-1;i>=0;i--)cells.push({day:dipm-i,other:true});
  for(let d=1;d<=dim;d++)cells.push({day:d,other:false,today:y===now.getFullYear()&&m===now.getMonth()&&d===now.getDate()});
  let nd=1;while(cells.length<42)cells.push({day:nd++,other:true});
  bodyEl.innerHTML=`<div class="calendar-header">
    <button type="button" class="calendar-nav-btn" data-action="cal-prev">${icon('chevronLeft')}</button>
    <span class="calendar-month-label">${MONTHS[m]} ${y}</span>
    <button type="button" class="calendar-nav-btn" data-action="cal-next">${icon('chevronRight')}</button>
  </div>
  <div class="calendar-grid">
    ${WDAYS.map(w=>`<span class="calendar-weekday">${w}</span>`).join('')}
    ${cells.map(c=>`<span class="calendar-day${c.other?' other-month':''}${c.today?' today':''}">${c.day}</span>`).join('')}
  </div>`;
}

function calendarNav(widget,card,delta){
  let{viewYear:y,viewMonth:m}=widget.data;
  m+=delta;if(m<0){m=11;y--}else if(m>11){m=0;y++}
  widget.data.viewYear=y;widget.data.viewMonth=m;saveState();
  renderCalendarBody(widget,card.querySelector('.widget-body'));
}

/* ── Screenshot ──────────────────────────────────────────────────────── */
function renderScreenshotBody(widget,bodyEl){
  bodyEl.classList.add('screenshot-body');
  bodyEl.innerHTML=`<div class="screenshot-drop-zone" id="sdz-${widget.id}">
    <input type="file" accept="image/*" multiple aria-label="Upload screenshots" data-action="screenshot-upload"/>
    ${icon('image','screenshot-drop-icon')}
    <div class="screenshot-drop-title">Drop images here</div>
    <div class="screenshot-drop-sub">or click to choose files</div>
    <span class="screenshot-paste-hint">Ctrl+V to paste a screenshot</span>
  </div>
  <div class="screenshot-images" id="si-${widget.id}"></div>`;
  renderShotList(widget,bodyEl.querySelector('.screenshot-images'));
}

function renderShotList(widget,container){
  if(!container)return;
  if(!widget.data.shots.length){container.innerHTML='';return}
  container.innerHTML=widget.data.shots.map((s,i)=>`<div class="screenshot-entry" data-shot-id="${s.id}">
    <div class="screenshot-entry-header">
      <span class="screenshot-entry-num">#${i+1}</span>
      <span class="screenshot-entry-time">${relativeTime(s.capturedAt)}</span>
      <button type="button" class="screenshot-entry-del" data-action="shot-delete" data-shot-id="${s.id}" aria-label="Delete screenshot">${icon('trash')}</button>
    </div>
    <div class="screenshot-img-wrap" data-action="shot-expand" data-shot-id="${s.id}">
      <img src="${s.dataUrl}" alt="Screenshot ${i+1}" loading="lazy"/>
      <button type="button" class="screenshot-expand-btn" aria-label="View full size">${icon('expand')}</button>
    </div>
    <textarea class="screenshot-note" data-action="shot-note" data-shot-id="${s.id}" placeholder="Add a note about this screenshot…" maxlength="800">${escapeHtml(s.note||'')}</textarea>
  </div>`).join('');
}

function addShot(widget,dataUrl){
  widget.data.shots.push({id:generateId(),dataUrl,note:'',capturedAt:Date.now()});
  saveStateImmediate();
  const card=document.querySelector(`[data-widget-id="${widget.id}"]`);
  if(card)renderShotList(widget,card.querySelector('.screenshot-images'));
  updateStatsBar();
  logActivity(`Screenshot added to "${escapeHtml(widget.title)}"`, 'image');
  showToast('Screenshot added','success');
}

function fileToDataUrl(file){
  return new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=rej;r.readAsDataURL(file)});
}

/* Screenshot lightbox */
function openLightbox(src){
  let lb=document.getElementById('screenshot-lightbox');
  if(!lb){
    lb=document.createElement('div');lb.id='screenshot-lightbox';lb.className='screenshot-lightbox';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');lb.setAttribute('aria-label','Full-size screenshot');
    lb.innerHTML=`<img alt="Full-size screenshot"/><button class="screenshot-lightbox-close" aria-label="Close">&times;</button>`;
    lb.querySelector('.screenshot-lightbox-close').addEventListener('click',()=>lb.hidden=true);
    lb.addEventListener('click',e=>{if(e.target===lb)lb.hidden=true});
    document.body.appendChild(lb);
  }
  lb.querySelector('img').src=src;lb.hidden=false;
}

/* Stats bar */
function updateStatsBar(){
  const ws=activeWorkspace();const statsEl=document.getElementById('dashboard-stats');
  if(!ws){statsEl.innerHTML='';return}
  const widgets=ws.widgets;
  let tasksDone=0,tasksTotal=0,bms=0,shots=0;
  widgets.forEach(w=>{
    if(w.type==='todo'){tasksTotal+=w.data.tasks.length;tasksDone+=w.data.tasks.filter(t=>t.done).length}
    if(w.type==='bookmark')bms+=w.data.links.length;
    if(w.type==='screenshot')shots+=w.data.shots.length;
  });
  const chips=[
    {icon:'folder',value:ws.name,label:`${AppState.workspaces.length} project${AppState.workspaces.length>1?'s':''}`},
    {icon:'grid',value:widgets.length,label:'widgets'},
    {icon:'todo',value:`${tasksDone}/${tasksTotal}`,label:'tasks done'},
    {icon:'image',value:shots,label:'screenshots'},
    {icon:'bookmark',value:bms,label:'bookmarks'}
  ];
  statsEl.innerHTML=chips.map(c=>`<div class="stat-chip"><span class="stat-icon">${icon(c.icon)}</span><span><span class="stat-value">${escapeHtml(String(c.value))}</span><br><span class="stat-label">${c.label}</span></span></div>`).join('');
}

/* ─────────────────────────────────────────────────────────────────────
   DRAG & DROP
   ───────────────────────────────────────────────────────────────────── */
function initDragAndDrop(){
  const grid=document.getElementById('dashboard-grid');
  grid.addEventListener('dragstart',e=>{
    const h=e.target.closest('.drag-handle');if(!h)return;
    const card=h.closest('.widget-card');draggedWidgetId=card.dataset.widgetId;
    e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain',draggedWidgetId);
    try{e.dataTransfer.setDragImage(card,24,24)}catch{}
    requestAnimationFrame(()=>card.classList.add('dragging'));
    grid.classList.add('is-dragging-active');
  });
  grid.addEventListener('dragover',e=>{
    if(!draggedWidgetId)return;e.preventDefault();
    const card=e.target.closest('.widget-card');if(!card||card.dataset.widgetId===draggedWidgetId)return;
    const rect=card.getBoundingClientRect(),before=(e.clientY-rect.top)<rect.height/2;
    grid.querySelectorAll('.widget-card').forEach(c=>c.classList.remove('drag-over-top','drag-over-bottom'));
    card.classList.add(before?'drag-over-top':'drag-over-bottom');
    dropTargetId=card.dataset.widgetId;dropPosition=before?'before':'after';
  });
  grid.addEventListener('drop',e=>{if(draggedWidgetId&&dropTargetId){e.preventDefault();reorderWidgets(draggedWidgetId,dropTargetId,dropPosition)}});
  grid.addEventListener('dragend',()=>{
    grid.querySelectorAll('.widget-card').forEach(c=>c.classList.remove('dragging','drag-over-top','drag-over-bottom'));
    grid.classList.remove('is-dragging-active');draggedWidgetId=null;dropTargetId=null;dropPosition=null;
  });
}

function reorderWidgets(draggedId,targetId,pos){
  const ws=activeWorkspace();if(!ws)return;
  const from=ws.widgets.findIndex(w=>w.id===draggedId);if(from===-1)return;
  const[moved]=ws.widgets.splice(from,1);
  let to=ws.widgets.findIndex(w=>w.id===targetId);if(to===-1)to=ws.widgets.length;
  ws.widgets.splice(pos==='after'?to+1:to,0,moved);
  saveStateImmediate();renderDashboard();
}

/* ─────────────────────────────────────────────────────────────────────
   6. THEME MANAGER
   ───────────────────────────────────────────────────────────────────── */
function setTheme(name){
  document.body.dataset.theme=name;AppState.theme=name;saveStateImmediate();
  document.querySelectorAll('[data-theme-option]').forEach(b=>b.setAttribute('aria-checked',String(b.dataset.themeOption===name)));
  logActivity(`Theme: ${name}`,'palette');
}
function setBackground(name){
  document.body.dataset.bg=name;AppState.background=name;saveStateImmediate();
  document.querySelectorAll('[data-bg-option]').forEach(b=>b.setAttribute('aria-checked',String(b.dataset.bgOption===name)));
}
function initAppearancePopover(){
  const pop=document.getElementById('appearance-popover'),trigger=document.getElementById('btn-appearance');
  trigger.addEventListener('click',e=>{e.stopPropagation();const open=pop.hidden;closeAllOverlays();pop.hidden=!open;trigger.setAttribute('aria-expanded',String(open))});
  pop.addEventListener('click',e=>{
    const t=e.target.closest('[data-theme-option]'),bg=e.target.closest('[data-bg-option]');
    if(t)setTheme(t.dataset.themeOption);if(bg)setBackground(bg.dataset.bgOption);
  });
  document.addEventListener('click',e=>{if(!pop.hidden&&!pop.contains(e.target)&&e.target!==trigger){pop.hidden=true;trigger.setAttribute('aria-expanded','false')}});
}

/* ─────────────────────────────────────────────────────────────────────
   7. SEARCH
   ───────────────────────────────────────────────────────────────────── */
function buildSearchIndex(){
  const idx=[];
  AppState.workspaces.forEach(ws=>{
    ws.widgets.forEach(w=>{
      const wsLabel=`[${ws.name}]`;
      if(w.type==='website'&&w.data.url)idx.push({widgetId:w.id,wsId:ws.id,type:w.type,title:w.title,sub:`${wsLabel} ${w.data.url}`,hay:`${w.title} ${w.data.url}`});
      else if(w.type==='notes'&&w.data.content)idx.push({widgetId:w.id,wsId:ws.id,type:w.type,title:w.title,sub:`${wsLabel} ${w.data.content.slice(0,60)}`,hay:`${w.title} ${w.data.content}`});
      else if(w.type==='todo')w.data.tasks.forEach(t=>idx.push({widgetId:w.id,wsId:ws.id,type:w.type,title:t.text,sub:`${wsLabel} ${w.title}`,hay:t.text}));
      else if(w.type==='bookmark')w.data.links.forEach(l=>idx.push({widgetId:w.id,wsId:ws.id,type:w.type,title:l.title,sub:`${wsLabel} ${l.url}`,hay:`${l.title} ${l.url}`}));
      else if(w.type==='screenshot')w.data.shots.forEach(s=>s.note&&idx.push({widgetId:w.id,wsId:ws.id,type:w.type,title:s.note.slice(0,50),sub:`${wsLabel} Screenshot`,hay:s.note}));
      else idx.push({widgetId:w.id,wsId:ws.id,type:w.type,title:w.title,sub:`${wsLabel} ${WIDGET_TYPES[w.type].label}`,hay:w.title});
    });
  });
  return idx;
}

function openSearch(){
  closeAllOverlays();lastFocused=document.activeElement;
  const m=document.getElementById('search-modal');m.hidden=false;
  const inp=document.getElementById('search-input');inp.value='';inp.focus();
  document.getElementById('search-results').innerHTML=`<li class="command-empty">Start typing to search all projects…</li>`;
}
function closeSearch(){document.getElementById('search-modal').hidden=true;if(lastFocused)lastFocused.focus()}

function initSearch(){
  const inp=document.getElementById('search-input'),list=document.getElementById('search-results');
  inp.addEventListener('input',()=>{
    const q=inp.value.trim().toLowerCase();
    if(!q){list.innerHTML=`<li class="command-empty">Start typing to search all projects…</li>`;return}
    const results=buildSearchIndex().filter(r=>r.hay.toLowerCase().includes(q)).slice(0,25);
    if(!results.length){list.innerHTML=`<li class="command-empty">No matches found.</li>`;return}
    list.innerHTML=results.map(r=>`<li class="command-item" data-widget-id="${r.widgetId}" data-ws-id="${r.wsId}" role="option" tabindex="-1">
      <span class="ci-icon">${icon(WIDGET_TYPES[r.type].icon)}</span>
      <span class="ci-main"><div class="ci-title">${escapeHtml(r.title)}</div><div class="ci-sub">${escapeHtml(r.sub)}</div></span>
    </li>`).join('');
  });
  list.addEventListener('click',e=>{
    const item=e.target.closest('.command-item');if(!item)return;
    const{widgetId,wsId}=item.dataset;
    closeSearch();
    if(wsId&&wsId!==AppState.activeWorkspaceId)switchWorkspace(wsId);
    setTimeout(()=>{const card=document.querySelector(`[data-widget-id="${widgetId}"]`);if(card){card.scrollIntoView({behavior:'smooth',block:'center'});card.classList.add('flash');setTimeout(()=>card.classList.remove('flash'),1200)}},150);
  });
}

/* ─────────────────────────────────────────────────────────────────────
   8. COMMAND PALETTE
   ───────────────────────────────────────────────────────────────────── */
let palIdx=0,palCmds=[];

function getCommands(){
  return[
    ...Object.entries(WIDGET_TYPES).map(([k,m])=>({id:`add-${k}`,icon:m.icon,title:`Add ${m.label} Widget`,sub:m.desc,run:()=>addWidget(k)})),
    ...AppState.workspaces.map(ws=>({id:`ws-${ws.id}`,icon:'folder',title:`Switch to "${ws.name}"`,sub:`${ws.widgets.length} widgets`,run:()=>switchWorkspace(ws.id)})),
    {id:'new-ws',icon:'plus',title:'New Project',sub:'Create a blank workspace',run:()=>promptNewWorkspace()},
    {id:'presets',icon:'grid',title:'Browse Workspace Presets',sub:'Coding, College, AI, Research, Design',run:()=>openModal('presets-modal')},
    {id:'theme-dark',icon:'palette',title:'Theme: Dark',sub:'Deep space navy',run:()=>setTheme('dark')},
    {id:'theme-light',icon:'palette',title:'Theme: Light',sub:'Bright and airy',run:()=>setTheme('light')},
    {id:'theme-cyberpunk',icon:'palette',title:'Theme: Cyberpunk',sub:'Neon magenta',run:()=>setTheme('cyberpunk')},
    {id:'focus',icon:'focus',title:'Toggle Focus Mode',sub:'Show only Notes, To-do and Pomodoro',run:()=>toggleFocusMode()},
    {id:'export',icon:'download',title:'Export Dashboard',sub:'Save as dashboard-config.json',run:()=>exportDashboard()},
    {id:'clear',icon:'trash',title:'Clear Current Project',sub:'Remove all widgets from this project',run:()=>confirmClearDashboard()}
  ];
}

function openPalette(){
  closeAllOverlays();lastFocused=document.activeElement;
  const m=document.getElementById('command-palette');m.hidden=false;
  const inp=document.getElementById('command-input');inp.value='';inp.focus();
  palCmds=getCommands();palIdx=0;renderPaletteList();
}
function closePalette(){document.getElementById('command-palette').hidden=true;if(lastFocused)lastFocused.focus()}

function renderPaletteList(){
  const list=document.getElementById('command-list');
  if(!palCmds.length){list.innerHTML=`<li class="command-empty">No matching commands.</li>`;return}
  list.innerHTML=palCmds.map((c,i)=>`<li class="command-item${i===palIdx?' active':''}" data-index="${i}" role="option" aria-selected="${i===palIdx}">
    <span class="ci-icon">${icon(c.icon)}</span>
    <span class="ci-main"><div class="ci-title">${escapeHtml(c.title)}</div><div class="ci-sub">${escapeHtml(c.sub)}</div></span>
  </li>`).join('');
}

function initCommandPalette(){
  const inp=document.getElementById('command-input'),list=document.getElementById('command-list');
  inp.addEventListener('input',()=>{
    const q=inp.value.trim().toLowerCase();palCmds=getCommands().filter(c=>!q||c.title.toLowerCase().includes(q)||c.sub.toLowerCase().includes(q));palIdx=0;renderPaletteList();
  });
  inp.addEventListener('keydown',e=>{
    if(e.key==='ArrowDown'){e.preventDefault();palIdx=Math.min(palIdx+1,palCmds.length-1);renderPaletteList()}
    else if(e.key==='ArrowUp'){e.preventDefault();palIdx=Math.max(palIdx-1,0);renderPaletteList()}
    else if(e.key==='Enter'){e.preventDefault();if(palCmds[palIdx]){closePalette();palCmds[palIdx].run()}}
  });
  list.addEventListener('mousemove',e=>{const item=e.target.closest('[data-index]');if(item){const i=+item.dataset.index;if(i!==palIdx){palIdx=i;renderPaletteList()}}});
  list.addEventListener('click',e=>{const item=e.target.closest('[data-index]');if(item&&palCmds[+item.dataset.index]){closePalette();palCmds[+item.dataset.index].run()}});
}

/* ─────────────────────────────────────────────────────────────────────
   9. EXPORT / IMPORT
   ───────────────────────────────────────────────────────────────────── */
function exportDashboard(){
  const config={appVersion:'2.1.0',exportedAt:new Date().toISOString(),theme:AppState.theme,background:AppState.background,focusMode:AppState.focusMode,activeWorkspaceId:AppState.activeWorkspaceId,workspaces:AppState.workspaces,hiddenBuiltinPresets:AppState.hiddenBuiltinPresets,customPresets:AppState.customPresets,activityLog:AppState.activityLog};
  const blob=new Blob([JSON.stringify(config,null,2)],{type:'application/json'});
  const url=URL.createObjectURL(blob),a=document.createElement('a');
  a.href=url;a.download='dashboard-config.json';document.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(url);
  logActivity('Dashboard exported','download');showToast('Dashboard exported','success');
}

function importDashboardFile(file){
  const reader=new FileReader();
  reader.onload=()=>{
    try{
      const config=JSON.parse(reader.result);
      if(!Array.isArray(config.workspaces)&&!Array.isArray(config.widgets))throw new Error('Unrecognised format');
      pomodoroIntervals.forEach(clearInterval);pomodoroIntervals.clear();

      // Accept both v1 (single widget array) and v2 (workspaces array) exports
      if(Array.isArray(config.workspaces)){
        AppState.workspaces=config.workspaces.map(normalizeWorkspace);
        AppState.activeWorkspaceId=config.activeWorkspaceId||AppState.workspaces[0]?.id||null;
      }else{
        // v1 compat: wrap single widget list in a default workspace
        AppState.workspaces=[createWorkspace('Imported',WS_COLORS[0],config.widgets.map(normalizeWidget))];
        AppState.activeWorkspaceId=AppState.workspaces[0].id;
      }
      AppState.workspaces.forEach(ws=>ws.widgets.forEach(w=>{if(w.type==='pomodoro')w.data.running=false}));
      AppState.theme=config.theme||'dark';
      AppState.background=config.background||'aurora';
      AppState.focusMode=!!config.focusMode;
      AppState.hiddenBuiltinPresets=Array.isArray(config.hiddenBuiltinPresets)?config.hiddenBuiltinPresets:[];
      AppState.customPresets=Array.isArray(config.customPresets)?config.customPresets:[];
      AppState.activityLog=Array.isArray(config.activityLog)?config.activityLog:[];

      document.body.dataset.theme=AppState.theme;document.body.dataset.bg=AppState.background;
      document.querySelectorAll('[data-theme-option]').forEach(b=>b.setAttribute('aria-checked',String(b.dataset.themeOption===AppState.theme)));
      document.querySelectorAll('[data-bg-option]').forEach(b=>b.setAttribute('aria-checked',String(b.dataset.bgOption===AppState.background)));
      setFocusModeUI(AppState.focusMode);
      renderWorkspaceTabs();renderDashboard();updateStatsBar();renderActivityLog();
      saveStateImmediate();
      logActivity('Dashboard imported','upload');showToast('Dashboard imported','success');
    }catch(err){console.error(err);showToast("Couldn't import — invalid dashboard-config.json",'warn')}
  };
  reader.onerror=()=>showToast('Could not read that file','warn');
  reader.readAsText(file);
}

function confirmClearDashboard(){
  const ws=activeWorkspace();if(!ws||!ws.widgets.length){showToast('This project is already empty','info');return}
  if(!window.confirm(`Remove all ${ws.widgets.length} widget${ws.widgets.length>1?'s':''} from "${ws.name}"?`))return;
  pomodoroIntervals.forEach(clearInterval);pomodoroIntervals.clear();
  ws.widgets=[];saveStateImmediate();renderDashboard();updateStatsBar();
  logActivity(`Project cleared: "${escapeHtml(ws.name)}"`, 'trash');showToast('Project cleared','info');
}

/* ─────────────────────────────────────────────────────────────────────
   10. FOCUS MODE
   ───────────────────────────────────────────────────────────────────── */
function applyFocusModeClasses(){
  document.querySelectorAll('.widget-card').forEach(card=>{
    const w=findWidgetGlobal(card.dataset.widgetId);
    card.classList.toggle('focus-visible-widget',AppState.focusMode&&w&&FOCUS_MODE_TYPES.includes(w.type));
  });
}

function findWidgetGlobal(id){
  for(const ws of AppState.workspaces){const w=ws.widgets.find(w=>w.id===id);if(w)return w}return null;
}

function setFocusModeUI(isOn){
  document.body.classList.toggle('focus-mode',isOn);
  document.getElementById('focus-banner').hidden=!isOn;
  const btn=document.getElementById('btn-focus');
  btn.classList.toggle('is-active',isOn);btn.setAttribute('aria-pressed',String(isOn));
  applyFocusModeClasses();
}

function toggleFocusMode(){
  AppState.focusMode=!AppState.focusMode;setFocusModeUI(AppState.focusMode);saveStateImmediate();
  logActivity(`Focus Mode ${AppState.focusMode?'enabled':'disabled'}`,'focus');
  if(AppState.focusMode){
    const hasFocusWidgets=getWidgets().some(w=>FOCUS_MODE_TYPES.includes(w.type));
    if(!hasFocusWidgets){showToast('Add a Notes, To-do or Pomodoro widget to use Focus Mode','info');return}
    document.getElementById('focus-overlay').hidden=false;
  }
}

/* ─────────────────────────────────────────────────────────────────────
   11. INITIALIZATION
   ───────────────────────────────────────────────────────────────────── */
function promptNewWorkspace(){
  const name=window.prompt('Project name:','New Project');
  if(name&&name.trim())addWorkspace(name.trim().slice(0,40));
}

function buildPresetGrid(){
  const grid=document.getElementById('preset-grid');
  renderPresetGrid(grid);
  grid.addEventListener('click',e=>{
    const nb=e.target.closest('[data-action="preset-new"]');
    const cb=e.target.closest('[data-action="preset-current"]');
    const hb=e.target.closest('[data-action="preset-hide"]');
    const rb=e.target.closest('[data-action="preset-restore"]');
    const db=e.target.closest('[data-action="preset-delete"]');
    const rnb=e.target.closest('[data-action="preset-rename"]');
    const saveBtn=e.target.closest('[data-action="preset-save-current"]');
    if(nb)applyPresetToWorkspace(nb.dataset.preset,true,'builtin');
    else if(cb)applyPresetToWorkspace(cb.dataset.preset,false,'builtin');
    else if(hb){hideBuiltinPreset(hb.dataset.preset);renderPresetGrid(grid)}
    else if(rb){restoreBuiltinPreset(rb.dataset.preset);renderPresetGrid(grid)}
    else if(db){deleteCustomPreset(db.dataset.preset);renderPresetGrid(grid)}
    else if(rnb){renameCustomPreset(rnb.dataset.preset);renderPresetGrid(grid)}
    else if(saveBtn){saveCurrentAsPreset();renderPresetGrid(grid)}
    else{
      const nbCust=e.target.closest('[data-action="preset-new-custom"]');
      const cbCust=e.target.closest('[data-action="preset-current-custom"]');
      if(nbCust)applyPresetToWorkspace(nbCust.dataset.preset,true,'custom');
      else if(cbCust)applyPresetToWorkspace(cbCust.dataset.preset,false,'custom');
    }
  });
}

function renderPresetGrid(grid){
  const visible=WORKSPACE_PRESETS.filter(p=>!AppState.hiddenBuiltinPresets.includes(p.id));
  const hidden=WORKSPACE_PRESETS.filter(p=>AppState.hiddenBuiltinPresets.includes(p.id));
  let html='';
  // Save current workspace as preset CTA
  html+=`<div class="preset-save-row">
    <span class="preset-save-label">${icon('save')} Save current workspace as a preset</span>
    <button type="button" class="btn btn-sm btn-primary" data-action="preset-save-current">Save as preset</button>
  </div>`;
  if(AppState.customPresets.length){
    html+=`<div class="preset-section-label">Your presets</div>`;
    html+=AppState.customPresets.map(p=>`<div class="preset-card" role="listitem">
      <span class="wt-icon" style="background:color-mix(in srgb,${escapeHtml(p.color||'#7c6fff')} 20%,var(--surface));color:${escapeHtml(p.color||'#7c6fff')}">${icon(p.icon||'folder')}</span>
      <span class="preset-info"><div class="wt-name">${escapeHtml(p.name)}</div><div class="wt-desc">${escapeHtml(p.desc||p.widgets.length+' widgets')}</div></span>
      <div class="preset-card-actions">
        <button type="button" class="btn btn-sm btn-primary" data-action="preset-new-custom" data-preset="${p.id}">New project</button>
        <button type="button" class="btn btn-sm" data-action="preset-current-custom" data-preset="${p.id}">Into current</button>
        <button type="button" class="icon-btn" data-action="preset-rename" data-preset="${p.id}" aria-label="Rename preset" data-tooltip="Rename">${icon('rename')}</button>
        <button type="button" class="icon-btn widget-btn-danger" data-action="preset-delete" data-preset="${p.id}" aria-label="Delete preset" data-tooltip="Delete">${icon('trash')}</button>
      </div>
    </div>`).join('');
  }
  if(visible.length){
    html+=`<div class="preset-section-label">Built-in presets</div>`;
    html+=visible.map(p=>`<div class="preset-card" role="listitem">
      <span class="wt-icon" style="background:color-mix(in srgb,${p.color} 20%,var(--surface));color:${p.color}">${icon(p.icon)}</span>
      <span class="preset-info"><div class="wt-name">${p.name}</div><div class="wt-desc">${p.desc}</div></span>
      <div class="preset-card-actions">
        <button type="button" class="btn btn-sm btn-primary" data-action="preset-new" data-preset="${p.id}">New project</button>
        <button type="button" class="btn btn-sm" data-action="preset-current" data-preset="${p.id}">Into current</button>
        <button type="button" class="icon-btn" data-action="preset-hide" data-preset="${p.id}" aria-label="Hide this preset" data-tooltip="Hide">${icon('eyeOff')}</button>
      </div>
    </div>`).join('');
  }
  if(hidden.length){
    html+=`<details class="preset-hidden-section"><summary>${hidden.length} hidden preset${hidden.length>1?'s':''}</summary>`;
    html+=hidden.map(p=>`<div class="preset-card preset-card-dim" role="listitem">
      <span class="wt-icon" style="opacity:.5">${icon(p.icon)}</span>
      <span class="preset-info"><div class="wt-name">${p.name}</div><div class="wt-desc">${p.desc}</div></span>
      <button type="button" class="btn btn-sm" data-action="preset-restore" data-preset="${p.id}">Restore</button>
    </div>`).join('');
    html+=`</details>`;
  }
  grid.innerHTML=html;
}

function hideBuiltinPreset(id){
  if(!AppState.hiddenBuiltinPresets.includes(id)){AppState.hiddenBuiltinPresets.push(id);saveStateImmediate();logActivity(`Preset hidden: ${id}`,'eyeOff')}
}
function restoreBuiltinPreset(id){
  AppState.hiddenBuiltinPresets=AppState.hiddenBuiltinPresets.filter(x=>x!==id);saveStateImmediate();
}
function deleteCustomPreset(id){
  if(!window.confirm('Delete this preset? This cannot be undone.'))return;
  AppState.customPresets=AppState.customPresets.filter(p=>p.id!==id);saveStateImmediate();
  logActivity('Custom preset deleted','trash');
}
function renameCustomPreset(id){
  const p=AppState.customPresets.find(p=>p.id===id);if(!p)return;
  const name=window.prompt('Rename preset:',p.name);
  if(name&&name.trim()){p.name=name.trim().slice(0,40);saveStateImmediate();logActivity(`Preset renamed: "${escapeHtml(p.name)}"`, 'rename')}
}
function saveCurrentAsPreset(){
  const ws=activeWorkspace();if(!ws){showToast('No active project to save','info');return}
  if(!ws.widgets.length){showToast('Add some widgets first','info');return}
  const name=window.prompt('Name for this preset:',ws.name);
  if(!name||!name.trim())return;
  AppState.customPresets.unshift({
    id:generateId(),name:name.trim().slice(0,40),color:ws.color,icon:'folder',
    desc:`${ws.widgets.length} widget${ws.widgets.length>1?'s':''}`,
    widgets:JSON.parse(JSON.stringify(ws.widgets)).map(w=>({type:w.type,title:w.title,...(w.type==='website'?{url:w.data.url}:{})})),
    createdAt:Date.now()
  });
  saveStateImmediate();
  showToast(`Preset "${name}" saved`,'success');
  logActivity(`Preset saved: "${escapeHtml(name)}"`, 'save');
}

function applyPresetToWorkspace(presetId,asNew,source){
  const preset=source==='custom'?AppState.customPresets.find(p=>p.id===presetId):WORKSPACE_PRESETS.find(p=>p.id===presetId);
  if(!preset)return;
  const widgets=(preset.widgets||[]).map(spec=>{
    const w=createWidget(spec.type);w.title=spec.title;
    if(spec.type==='website')w.data.url=spec.url||'';
    return w;
  });
  if(asNew){
    addWorkspace(preset.name,preset.color||WS_COLORS[0],widgets);
    closeModal('presets-modal');showToast(`Created "${preset.name}" workspace`,'success');
  }else{
    const ws=activeWorkspace();if(!ws)return;
    if(ws.widgets.length>0&&!window.confirm(`Replace all ${ws.widgets.length} widget${ws.widgets.length>1?'s':''} in "${ws.name}" with the ${preset.name} preset?`))return;
    pomodoroIntervals.forEach(clearInterval);pomodoroIntervals.clear();
    ws.widgets=widgets;saveStateImmediate();renderDashboard();updateStatsBar();
    closeModal('presets-modal');
    logActivity(`Applied preset "${preset.name}"`,'grid');showToast(`Applied ${preset.name} preset`,'success');
  }
}

function buildWidgetTypeGrid(){
  const grid=document.getElementById('widget-type-grid');
  grid.innerHTML=Object.entries(WIDGET_TYPES).map(([k,m])=>`<button type="button" class="widget-type-card" data-widget-type="${k}" role="listitem">
    <span class="wt-icon">${icon(m.icon)}</span>
    <span><div class="wt-name">${m.label}</div><div class="wt-desc">${m.desc}</div></span>
  </button>`).join('');
}

function renderActivityLog(){
  const list=document.getElementById('activity-list');
  if(!AppState.activityLog.length){list.innerHTML=`<li class="activity-empty">No activity yet.</li>`;return}
  list.innerHTML=AppState.activityLog.map(item=>`<li class="activity-item"><span class="activity-dot"></span><div><div class="activity-text">${escapeHtml(item.text)}</div><div class="activity-time">${relativeTime(item.time)}</div></div></li>`).join('');
}

/* ── Workspace context menu ───────────────────────────────────────── */
let wsCtxMenu=null;

function openWsContextMenu(wsId,anchorEl){
  closeWsContextMenu();
  wsCtxMenu=document.createElement('div');
  wsCtxMenu.className='ws-context-menu';wsCtxMenu.id='ws-ctx-menu';
  wsCtxMenu.innerHTML=`
    <button class="ws-ctx-item" data-ctx="rename"><span>${icon('rename')}</span> Rename</button>
    <button class="ws-ctx-item" data-ctx="duplicate"><span>${icon('duplicate')}</span> Duplicate</button>
    <button class="ws-ctx-item danger" data-ctx="delete"><span>${icon('trash')}</span> Delete project</button>`;
  const rect=anchorEl.getBoundingClientRect();
  wsCtxMenu.style.left=`${Math.min(rect.left,window.innerWidth-180)}px`;
  wsCtxMenu.style.top=`${rect.bottom+4}px`;
  document.body.appendChild(wsCtxMenu);
  wsCtxMenu.addEventListener('click',e=>{
    const btn=e.target.closest('[data-ctx]');if(!btn)return;closeWsContextMenu();
    switch(btn.dataset.ctx){
      case'rename': {
        const m=document.getElementById('rename-ws-modal');
        const ws=AppState.workspaces.find(w=>w.id===wsId);
        if(ws){document.getElementById('rename-ws-input').value=ws.name}
        m._wsId=wsId;openModal('rename-ws-modal');break;
      }
      case'duplicate':duplicateWorkspace(wsId);break;
      case'delete':deleteWorkspace(wsId);break;
    }
  });
  setTimeout(()=>document.addEventListener('click',closeWsContextMenu,{once:true}),50);
}
function closeWsContextMenu(){if(wsCtxMenu){wsCtxMenu.remove();wsCtxMenu=null}}

/* ── Modal helpers ────────────────────────────────────────────────── */
function openModal(id){
  closeAllOverlays();lastFocused=document.activeElement;
  const m=document.getElementById(id);m.hidden=false;
  const f=m.querySelector('button,input,[tabindex]');if(f)f.focus();
}
function closeModal(id){document.getElementById(id).hidden=true;if(lastFocused)lastFocused.focus()}
function closeAllOverlays(){
  ['add-widget-modal','command-palette','search-modal','presets-modal','rename-ws-modal'].forEach(id=>{const el=document.getElementById(id);if(el)el.hidden=true});
  document.getElementById('appearance-popover').hidden=true;
  document.getElementById('btn-appearance').setAttribute('aria-expanded','false');
  document.querySelectorAll('.widget-settings-popover').forEach(p=>p.hidden=true);
  const fs=document.querySelector('.widget-card.fullscreen');if(fs)fs.classList.remove('fullscreen');
  closeWsContextMenu();
}

/* ── Grid-level event delegation ─────────────────────────────────── */
function initGridDelegation(){
  const grid=document.getElementById('dashboard-grid');

  // Paste handler — works anywhere on page, routes to the focused card's screenshot widget
  document.addEventListener('paste',async e=>{
    const items=[...(e.clipboardData?.items||[])];
    const imgItem=items.find(i=>i.type.startsWith('image/'));
    if(!imgItem)return;
    e.preventDefault();
    const file=imgItem.getAsFile();if(!file)return;
    // Find a focused screenshot widget, or the first one in the active workspace
    let targetWidget=null;
    const focused=document.activeElement?.closest('.widget-card');
    if(focused){const w=findWidget(focused.dataset.widgetId);if(w&&w.type==='screenshot')targetWidget=w}
    if(!targetWidget){const ws=activeWorkspace();if(ws)targetWidget=ws.widgets.find(w=>w.type==='screenshot')}
    if(!targetWidget){showToast('Add a Screenshot widget first','info');return}
    const dataUrl=await fileToDataUrl(file);
    addShot(targetWidget,dataUrl);
  });

  grid.addEventListener('click',e=>{
    const bmCard=e.target.closest('.bookmark-card');
    if(bmCard&&!e.target.closest('[data-action]')){window.open(bmCard.dataset.url,'_blank','noopener');return}

    const btn=e.target.closest('[data-action]');if(!btn)return;
    const card=btn.closest('.widget-card');if(!card)return;
    const widget=findWidget(card.dataset.widgetId);if(!widget)return;
    const action=btn.dataset.action;

    if(action==='shot-expand'){const s=widget.data.shots.find(s=>s.id===btn.closest('[data-shot-id]')?.dataset.shotId||btn.dataset.shotId);if(s)openLightbox(s.dataUrl);return}
    if(action==='shot-delete'){
      const id=btn.dataset.shotId;widget.data.shots=widget.data.shots.filter(s=>s.id!==id);
      saveState();renderShotList(widget,card.querySelector('.screenshot-images'));updateStatsBar();return;
    }
    if(action==='screenshot-upload'){
      const files=[...btn.files];
      Promise.all(files.map(fileToDataUrl)).then(urls=>urls.forEach(u=>addShot(widget,u)));
      btn.value='';return;
    }

    switch(action){
      case'pin':widget.pinned=!widget.pinned;saveStateImmediate();renderDashboard();break;
      case'collapse':
        widget.collapsed=!widget.collapsed;card.classList.toggle('collapsed',widget.collapsed);
        btn.innerHTML=icon(widget.collapsed?'collapseUp':'collapseDown');
        btn.setAttribute('aria-label',`${widget.collapsed?'Expand':'Collapse'} widget`);saveState();break;
      case'duplicate':duplicateWidget(widget.id);break;
      case'settings':{const pop=card.querySelector('.widget-settings-popover');const open=pop.hidden;document.querySelectorAll('.widget-settings-popover').forEach(p=>p.hidden=true);pop.hidden=!open;break}
      case'resize':widget.size=widget.size>=4?1:widget.size+1;card.className=card.className.replace(/size-\d/,`size-${widget.size}`);saveState();break;
      case'fullscreen':card.classList.toggle('fullscreen');break;
      case'remove':removeWidget(widget.id);break;
      case'website-change-url':widget.data.url='';renderWebsiteBody(widget,card.querySelector('.widget-body'));card.querySelector('.widget-settings-popover').hidden=true;saveState();break;
      case'toggle-notes':{
        widget.data.notesOpen=!widget.data.notesOpen;
        const content=card.querySelector('.website-content'),pane=card.querySelector('.website-notes-pane');
        if(content)content.classList.toggle('has-notes',widget.data.notesOpen);
        if(pane)pane.hidden=!widget.data.notesOpen;
        btn.classList.toggle('is-active',widget.data.notesOpen);btn.setAttribute('aria-pressed',String(widget.data.notesOpen));
        if(widget.data.notesOpen&&pane)pane.querySelector('.website-notes-textarea').focus();
        saveState();break;
      }
      case'color-pick':
        widget.color=btn.dataset.color||null;
        if(widget.color)card.style.setProperty('--widget-accent',widget.color);else card.style.removeProperty('--widget-accent');
        card.querySelectorAll('.color-dot').forEach(d=>d.classList.toggle('is-selected',d===btn));saveState();break;
      case'add-to-dock':{
        const url=btn.dataset.dockUrl,title=btn.dataset.dockTitle,color=btn.dataset.dockColor||null;
        const ws2=activeWorkspace();if(!ws2)break;
        if(!ws2.dockTiles)ws2.dockTiles=[];
        if(!ws2.dockTiles.some(t=>t.url===url)){
          ws2.dockTiles.push({id:generateId(),title,url,color});
          saveStateImmediate();renderDock();
          logActivity(`Pinned "${escapeHtml(title)}" to ${escapeHtml(ws2.name)} dock`,'dock');
          showToast(`"${title}" pinned to ${ws2.name} dock`,'success');
          renderWebsiteBody(widget,card.querySelector('.widget-body'));
        }else{showToast('Already in this project\'s dock','info')}
        break;
      }
      case'toggle-task':{const t=widget.data.tasks.find(t=>t.id===btn.dataset.taskId);if(t){t.done=!t.done;if(t.done)logActivity(`Task done: "${escapeHtml(t.text)}"`, 'check');saveStateImmediate()}refreshTodoWidget(widget,card);updateStatsBar();break}
      case'delete-task':widget.data.tasks=widget.data.tasks.filter(t=>t.id!==btn.dataset.taskId);saveState();refreshTodoWidget(widget,card);updateStatsBar();break;
      case'todo-filter':widget.data.filter=btn.dataset.filter;saveState();refreshTodoWidget(widget,card);break;
      case'bookmark-remove':widget.data.links=widget.data.links.filter(l=>l.id!==btn.dataset.linkId);saveState();renderBookmarkGrid(widget,card.querySelector('.bookmark-grid'));updateStatsBar();break;
      case'pomodoro-toggle':togglePomodoro(widget,card);break;
      case'pomodoro-reset':resetPomodoroAction(widget,card);break;
      case'cal-prev':calendarNav(widget,card,-1);break;
      case'cal-next':calendarNav(widget,card,1);break;
    }
  });

  grid.addEventListener('submit',e=>{
    const form=e.target;if(!form.dataset.form)return;e.preventDefault();
    const card=form.closest('.widget-card');const widget=findWidget(card.dataset.widgetId);if(!widget)return;
    if(form.dataset.form==='website'){
      const url=normalizeUrl(form.url.value);if(!url){showToast('Enter a valid URL','warn');return}
      const t=form.title.value.trim();if(t)widget.title=t;
      widget.data.url=url;card.querySelector('.widget-title').textContent=widget.title;
      renderWebsiteBody(widget,card.querySelector('.widget-body'));saveStateImmediate();
      logActivity(`Website loaded: "${escapeHtml(widget.title)}"`, 'website');updateStatsBar();
    }else if(form.dataset.form==='bookmark-add'){
      const url=normalizeUrl(form.url.value);if(!url){showToast('Enter a valid URL','warn');return}
      const t=form.title.value.trim()||extractHost(url);
      widget.data.links.push({id:generateId(),title:t,url});form.reset();
      renderBookmarkGrid(widget,card.querySelector('.bookmark-grid'));saveStateImmediate();
      logActivity(`Bookmark: "${escapeHtml(t)}"`, 'bookmark');updateStatsBar();
    }else if(form.dataset.form==='todo-add'){
      const text=form.task.value.trim();if(!text)return;
      widget.data.tasks.push({id:generateId(),text,done:false});form.reset();
      refreshTodoWidget(widget,card);saveState();updateStatsBar();
    }
  });

  grid.addEventListener('input',e=>{
    if(e.target.matches('.notes-textarea')){
      const card=e.target.closest('.widget-card');const w=findWidget(card.dataset.widgetId);
      w.data.content=e.target.value;w.data.updatedAt=Date.now();
      const meta=card.querySelector('.notes-meta');
      meta.querySelector('.char-count').textContent=`${w.data.content.length} chars`;
      meta.querySelector('.last-edited').textContent='Edited just now';saveState();
    }else if(e.target.matches('.website-notes-textarea')){
      const card=e.target.closest('.widget-card');const w=findWidget(card.dataset.widgetId);
      w.data.notes=e.target.value;
      const meta=card.querySelector('.website-notes-meta');if(meta)meta.querySelector('.char-count').textContent=`${w.data.notes.length} chars`;
      saveState();
    }else if(e.target.matches('.screenshot-note')){
      const card=e.target.closest('.widget-card');const w=findWidget(card.dataset.widgetId);
      const shotId=e.target.dataset.shotId;const shot=w.data.shots.find(s=>s.id===shotId);
      if(shot){shot.note=e.target.value;saveState()}
    }
  });

  grid.addEventListener('change',e=>{
    if(e.target.matches('.rename-input')){
      const card=e.target.closest('.widget-card');const w=findWidget(card.dataset.widgetId);
      const v=e.target.value.trim().slice(0,40);if(v){w.title=v;card.querySelector('.widget-title').textContent=v;saveStateImmediate()}
    }
  });

  grid.addEventListener('keydown',e=>{
    if(e.target.matches('.rename-input')&&e.key==='Enter'){e.preventDefault();e.target.blur()}
    if(e.key==='Enter'){const bm=e.target.closest('.bookmark-card');if(bm)window.open(bm.dataset.url,'_blank','noopener')}
  });

  grid.addEventListener('dblclick',e=>{const t=e.target.closest('.widget-title');if(t)startInlineRename(t)});
  grid.addEventListener('dragover',e=>{const dz=e.target.closest('.screenshot-drop-zone');if(dz){e.preventDefault();dz.classList.add('dragover')}});
  grid.addEventListener('dragleave',e=>{const dz=e.target.closest('.screenshot-drop-zone');if(dz)dz.classList.remove('dragover')});
  grid.addEventListener('drop',async e=>{
    const dz=e.target.closest('.screenshot-drop-zone');if(!dz)return;
    dz.classList.remove('dragover');
    const card=dz.closest('.widget-card');const widget=findWidget(card.dataset.widgetId);if(!widget)return;
    const files=[...(e.dataTransfer?.files||[])].filter(f=>f.type.startsWith('image/'));
    if(!files.length)return;e.preventDefault();
    const urls=await Promise.all(files.map(fileToDataUrl));
    urls.forEach(u=>addShot(widget,u));
  });

  document.addEventListener('click',e=>{if(!e.target.closest('.widget-settings-popover')&&!e.target.closest('[data-action="settings"]'))document.querySelectorAll('.widget-settings-popover').forEach(p=>p.hidden=true)});
}

function startInlineRename(titleEl){
  const card=titleEl.closest('.widget-card'),w=findWidget(card.dataset.widgetId);if(!w)return;
  titleEl.contentEditable='true';titleEl.focus();document.execCommand('selectAll',false,null);
  const finish=()=>{
    titleEl.contentEditable='false';const v=titleEl.textContent.trim().slice(0,40)||w.title;
    w.title=v;titleEl.textContent=v;saveStateImmediate();
    titleEl.removeEventListener('blur',finish);titleEl.removeEventListener('keydown',onKey);
  };
  const onKey=e=>{if(e.key==='Enter'){e.preventDefault();titleEl.blur()}else if(e.key==='Escape'){titleEl.textContent=w.title;titleEl.blur()}};
  titleEl.addEventListener('blur',finish);titleEl.addEventListener('keydown',onKey);
}

/* ── Top bar & keyboard shortcuts ────────────────────────────────── */
function initTopbarActions(){
  document.getElementById('btn-add-widget').addEventListener('click',()=>openModal('add-widget-modal'));
  document.getElementById('empty-state-add').addEventListener('click',()=>openModal('add-widget-modal'));
  document.getElementById('empty-state-preset').addEventListener('click',()=>openModal('presets-modal'));
  document.getElementById('btn-search').addEventListener('click',openSearch);
  document.getElementById('btn-export').addEventListener('click',exportDashboard);
  document.getElementById('btn-focus').addEventListener('click',toggleFocusMode);
  document.getElementById('btn-exit-focus').addEventListener('click',toggleFocusMode);
  document.getElementById('focus-overlay-dismiss').addEventListener('click',()=>{document.getElementById('focus-overlay').hidden=true;document.querySelector('.widget-card.focus-visible-widget')?.scrollIntoView({behavior:'smooth',block:'center'})});

  const importInput=document.getElementById('import-file-input');
  document.getElementById('btn-import').addEventListener('click',()=>importInput.click());
  importInput.addEventListener('change',()=>{if(importInput.files[0])importDashboardFile(importInput.files[0]);importInput.value=''});

  document.getElementById('widget-type-grid').addEventListener('click',e=>{const b=e.target.closest('[data-widget-type]');if(b){addWidget(b.dataset.widgetType);closeModal('add-widget-modal')}});
  document.getElementById('btn-ws-presets').addEventListener('click',()=>openModal('presets-modal'));
  document.getElementById('btn-new-workspace').addEventListener('click',promptNewWorkspace);

  // Workspace tab clicks, × delete button, and ⌄ menu button
  document.getElementById('workspace-tabs').addEventListener('click',e=>{
    // × close/delete button — highest priority so it doesn't also trigger switchWorkspace
    const deleteBtn=e.target.closest('[data-ws-delete]');
    if(deleteBtn){e.stopPropagation();deleteWorkspace(deleteBtn.dataset.wsDelete);return}
    // ⌄ options menu
    const menuBtn=e.target.closest('[data-ws-menu]');
    if(menuBtn){e.stopPropagation();openWsContextMenu(menuBtn.dataset.wsMenu,menuBtn);return}
    // Tab click → switch project
    const tab=e.target.closest('.ws-tab');
    if(tab&&tab.dataset.wsId)switchWorkspace(tab.dataset.wsId);
  });
  // Keyboard: Enter/Space on a tab div activates it
  document.getElementById('workspace-tabs').addEventListener('keydown',e=>{
    if(e.key==='Enter'||e.key===' '){
      const tab=e.target.closest('.ws-tab');
      if(tab&&tab.dataset.wsId){e.preventDefault();switchWorkspace(tab.dataset.wsId)}
    }
  });

  // Rename modal form
  document.getElementById('rename-ws-form').addEventListener('submit',e=>{
    e.preventDefault();
    const m=document.getElementById('rename-ws-modal');
    const name=document.getElementById('rename-ws-input').value;
    renameWorkspace(m._wsId,name);closeModal('rename-ws-modal');
  });

  document.querySelectorAll('.modal-overlay').forEach(o=>o.addEventListener('click',e=>{if(e.target===o)o.hidden=true}));
  document.querySelectorAll('[data-close-modal]').forEach(b=>b.addEventListener('click',()=>closeModal(b.dataset.closeModal)));

  document.addEventListener('keydown',e=>{
    const mod=e.ctrlKey||e.metaKey;
    if(mod&&e.key.toLowerCase()==='k'){e.preventDefault();openPalette()}
    else if(mod&&e.key==='/')  {e.preventDefault();openSearch()}
    else if(e.key==='Escape'){closeAllOverlays();closeSearch();closePalette();document.getElementById('focus-overlay').hidden=true}
  });
}

function initActivityPanel(){
  const panel=document.getElementById('activity-panel'),scrim=document.getElementById('activity-scrim');
  const open=()=>{panel.hidden=false;scrim.hidden=false};
  const close=()=>{panel.hidden=true;scrim.hidden=true};
  document.getElementById('btn-activity').addEventListener('click',open);
  document.getElementById('btn-close-activity').addEventListener('click',close);
  scrim.addEventListener('click',close);
  document.getElementById('btn-clear-activity').addEventListener('click',()=>{AppState.activityLog=[];saveStateImmediate();renderActivityLog()});
}

function loadInitialState(){
  const saved=StorageManager.load();if(!saved)return;
  AppState.theme=saved.theme||'dark';
  AppState.background=saved.background||'aurora';
  AppState.focusMode=!!saved.focusMode;
  AppState.activityLog=Array.isArray(saved.activityLog)?saved.activityLog:[];

  // v2: workspaces array; v1 compat: wrap widget array
  if(Array.isArray(saved.workspaces)&&saved.workspaces.length){
    AppState.workspaces=saved.workspaces.map(normalizeWorkspace);
    AppState.activeWorkspaceId=saved.activeWorkspaceId||AppState.workspaces[0].id;
  }else if(Array.isArray(saved.widgets)){
    AppState.workspaces=[createWorkspace('My Workspace',WS_COLORS[0],saved.widgets.map(normalizeWidget))];
    AppState.activeWorkspaceId=AppState.workspaces[0].id;
  }
  AppState.workspaces.forEach(ws=>ws.widgets.forEach(w=>{if(w.type==='pomodoro')w.data.running=false}));
  if(!AppState.workspaces.length)AppState.activeWorkspaceId=null;
  AppState.hiddenBuiltinPresets=Array.isArray(saved.hiddenBuiltinPresets)?saved.hiddenBuiltinPresets:[];
  AppState.customPresets=Array.isArray(saved.customPresets)?saved.customPresets:[];
}

/* ─────────────────────────────────────────────────────────────────────
   QUICK LAUNCH DOCK
   A persistent bar at the bottom of the screen for sites that can't
   be embedded. Tiles are always visible regardless of which project
   is active — making them the perfect home for GitHub, ChatGPT, etc.
   ───────────────────────────────────────────────────────────────────── */
function renderDock(){
  let dock=document.getElementById('quick-dock');
  if(!dock){
    dock=document.createElement('div');dock.id='quick-dock';dock.className='quick-dock';
    dock.setAttribute('role','toolbar');dock.setAttribute('aria-label','Quick launch dock');
    document.body.appendChild(dock);
  }
  const ws=activeWorkspace();
  const tiles=activeDockTiles();

  // Always show the dock — even when empty — so users can add tiles.
  // When empty it shows a compact "add your first tile" prompt.
  dock.hidden=false;

  const wsColor=ws?ws.color:'var(--accent)';
  const tileHTML=tiles.length
    ? tiles.map(t=>`
        <div class="dock-tile-wrap">
          <a class="dock-tile" href="${escapeHtml(t.url)}" target="_blank" rel="noopener noreferrer"
             style="--tile-color:${escapeHtml(t.color||wsColor)}"
             title="${escapeHtml(t.title)} — opens in new tab">
            <img class="dock-tile-favicon" src="https://www.google.com/s2/favicons?sz=64&domain=${encodeURIComponent(extractHost(t.url))}" alt="" loading="lazy"/>
            <span class="dock-tile-name">${escapeHtml(t.title)}</span>
          </a>
          <button type="button" class="dock-tile-remove" data-dock-remove="${t.id}" aria-label="Remove ${escapeHtml(t.title)} from dock" title="Remove from dock">&times;</button>
        </div>`).join('')
    : `<span class="dock-empty-hint">No quick links yet for <strong>${escapeHtml(ws?ws.name:'this project')}</strong></span>`;

  dock.innerHTML=`
    <div class="dock-inner">
      <span class="dock-label" style="--ws-color:${escapeHtml(wsColor)}">
        ${icon('dock')}
        <span class="dock-ws-name">${escapeHtml(ws?ws.name:'')}</span>
      </span>
      <div class="dock-tiles" id="dock-tiles">${tileHTML}</div>
      <button type="button" class="dock-add-tile-btn" id="btn-dock-add-tile" aria-label="Add a quick link to this project's dock" title="Add link to dock">
        ${icon('plus')} <span>Add link</span>
      </button>
      <button type="button" class="dock-manage-btn" id="btn-dock-manage" aria-label="Manage dock" data-tooltip="Manage dock">
        ${icon('settings')}
      </button>
    </div>`;

  // Wire up tile remove buttons (inline × on each tile)
  dock.querySelectorAll('[data-dock-remove]').forEach(btn=>{
    btn.addEventListener('click',e=>{
      e.preventDefault();e.stopPropagation();
      const ws2=activeWorkspace();if(!ws2)return;
      const tile=ws2.dockTiles.find(t=>t.id===btn.dataset.dockRemove);
      ws2.dockTiles=ws2.dockTiles.filter(t=>t.id!==btn.dataset.dockRemove);
      saveStateImmediate();renderDock();
      if(tile){logActivity(`Removed "${escapeHtml(tile.title)}" from dock`,'trash');showToast(`"${tile.title}" removed`,'info')}
    });
  });

  // "+ Add link" inline form — expands in the dock bar itself
  dock.querySelector('#btn-dock-add-tile').addEventListener('click',()=>openQuickDockAddForm());
  dock.querySelector('#btn-dock-manage').addEventListener('click',openDockManager);
}

/* Inline "Add link" form — opens as a small popover above the dock */
function openQuickDockAddForm(){
  const existing=document.getElementById('dock-quick-form');
  if(existing){existing.remove();return}
  const ws=activeWorkspace();
  const form=document.createElement('div');
  form.id='dock-quick-form';
  form.className='dock-quick-form';
  form.setAttribute('role','dialog');
  form.setAttribute('aria-label','Add link to dock');
  form.innerHTML=`
    <div class="dqf-header">
      <span class="dqf-title">${icon('dock')} Add to <strong>${escapeHtml(ws?ws.name:'')}</strong> dock</span>
      <button type="button" class="icon-btn dqf-close" aria-label="Close">${icon('x')}</button>
    </div>
    <p class="dqf-hint">Paste a specific conversation URL (e.g. <code>chatgpt.com/c/abc123</code>) to jump straight into that chat — not just the homepage.</p>
    <form id="dqf-form">
      <label>Label (what is this link?)
        <input type="text" name="title" placeholder="e.g. ChatGPT – AI Research" maxlength="40" required autofocus/>
      </label>
      <label>URL
        <input type="text" inputmode="url" name="url" placeholder="chatgpt.com/c/your-convo-id" required/>
      </label>
      <button type="submit" class="btn btn-primary btn-block">${icon('plus')} Add to this project's dock</button>
    </form>`;
  document.body.appendChild(form);

  // Position above the dock
  const dock=document.getElementById('quick-dock');
  const dockRect=dock.getBoundingClientRect();
  form.style.bottom=(window.innerHeight-dockRect.top+8)+'px';
  form.style.right='24px';

  form.querySelector('.dqf-close').addEventListener('click',()=>form.remove());
  document.addEventListener('keydown',e=>{if(e.key==='Escape')form.remove()},{once:true});

  form.querySelector('#dqf-form').addEventListener('submit',e=>{
    e.preventDefault();
    const f=e.target;
    const url=normalizeUrl(f.url.value);if(!url){showToast('Enter a valid URL','warn');return}
    const title=f.title.value.trim()||extractHost(url);
    const ws2=activeWorkspace();if(!ws2)return;
    if(!ws2.dockTiles)ws2.dockTiles=[];
    if(ws2.dockTiles.some(t=>t.url===url)){showToast('Already in this project dock','info');return}
    ws2.dockTiles.push({id:generateId(),title,url,color:null});
    saveStateImmediate();renderDock();form.remove();
    logActivity(`Dock tile added to "${escapeHtml(ws2.name)}": "${escapeHtml(title)}"`, 'dock');
    showToast(`"${title}" added to ${ws2.name} dock`,'success');
  });
}

function openDockManager(){
  let modal=document.getElementById('dock-manager-modal');
  if(!modal){
    modal=document.createElement('div');modal.id='dock-manager-modal';modal.className='modal-overlay';modal.setAttribute('role','presentation');
    modal.innerHTML=`<div class="modal modal-sm" role="dialog" aria-modal="true" aria-labelledby="dock-mgr-title">
      <header class="modal-header"><h2 id="dock-mgr-title">Manage Quick Dock</h2>
        <button class="icon-btn" id="btn-close-dock-mgr" type="button" aria-label="Close">${icon('x')}</button>
      </header>
      <p class="modal-subtitle">Add any URL as a one-click launcher. Perfect for apps that block embedding.</p>
      <ul class="dock-manager-list" id="dock-manager-list"></ul>
      <form class="dock-add-form" id="dock-add-form">
        <label>Label<input type="text" name="title" placeholder="e.g. ChatGPT" maxlength="30" required/></label>
        <label>URL<input type="text" inputmode="url" name="url" placeholder="chatgpt.com" required/></label>
        <button type="submit" class="btn btn-primary btn-block">${icon('plus')} Add to dock</button>
      </form>
    </div>`;
    document.body.appendChild(modal);
    modal.querySelector('#btn-close-dock-mgr').addEventListener('click',()=>modal.hidden=true);
    modal.addEventListener('click',e=>{if(e.target===modal)modal.hidden=true});
    modal.querySelector('#dock-add-form').addEventListener('submit',e=>{
      e.preventDefault();
      const f=e.target;const url=normalizeUrl(f.url.value);if(!url){showToast('Enter a valid URL','warn');return}
      const title=f.title.value.trim()||extractHost(url);
      if(activeDockTiles().some(t=>t.url===url)){showToast('Already in this project\'s dock','info');return}
      activeDockTiles().push({id:generateId(),title,url,color:null});
      saveStateImmediate();renderDock();renderDockManagerList();f.reset();
      logActivity(`Dock tile added: "${escapeHtml(title)}"`, 'dock');showToast(`"${title}" added to dock`,'success');
    });
  }
  modal.hidden=false;renderDockManagerList();
}

function renderDockManagerList(){
  const listEl=document.getElementById('dock-manager-list');if(!listEl)return;
  const tiles=activeDockTiles();
  const ws=activeWorkspace();
  // Update modal subtitle to show which project's dock is being managed
  const sub=listEl.closest('.modal')?.querySelector('.modal-subtitle');
  if(sub&&ws)sub.innerHTML=`Managing the dock for <strong>${escapeHtml(ws.name)}</strong>. These tiles are only visible when that project is open.`;
  if(!tiles.length){listEl.innerHTML='<li class="dock-empty">No tiles yet — add one below.</li>';return}
  listEl.innerHTML=tiles.map(t=>`<li class="dock-manager-item">
    <img class="dock-tile-favicon" src="https://www.google.com/s2/favicons?sz=64&domain=${encodeURIComponent(extractHost(t.url))}" alt="" loading="lazy"/>
    <span class="dm-info"><span class="dm-title">${escapeHtml(t.title)}</span><span class="dm-url">${escapeHtml(extractHost(t.url))}</span></span>
    <button type="button" class="icon-btn widget-btn-danger" data-dock-delete="${t.id}" aria-label="Remove ${escapeHtml(t.title)}">${icon('trash')}</button>
  </li>`).join('');
  listEl.querySelectorAll('[data-dock-delete]').forEach(btn=>{
    btn.addEventListener('click',()=>{
      const ws2=activeWorkspace();if(!ws2)return;
      const tile=ws2.dockTiles.find(t=>t.id===btn.dataset.dockDelete);
      ws2.dockTiles=ws2.dockTiles.filter(t=>t.id!==btn.dataset.dockDelete);
      saveStateImmediate();renderDock();renderDockManagerList();
      if(tile)logActivity(`Removed "${escapeHtml(tile.title)}" from dock`,'trash');
    });
  });
}

function init(){
  loadInitialState();

  // Ensure at least one workspace always exists
  if(!AppState.workspaces.length){
    const ws=createWorkspace('My Workspace',WS_COLORS[0],[]);
    AppState.workspaces=[ws];AppState.activeWorkspaceId=ws.id;
  }

  document.body.dataset.theme=AppState.theme;
  document.body.dataset.bg=AppState.background;
  document.querySelectorAll('[data-theme-option]').forEach(b=>b.setAttribute('aria-checked',String(b.dataset.themeOption===AppState.theme)));
  document.querySelectorAll('[data-bg-option]').forEach(b=>b.setAttribute('aria-checked',String(b.dataset.bgOption===AppState.background)));

  buildWidgetTypeGrid();
  buildPresetGrid();
  renderWorkspaceTabs();
  renderDashboard();
  updateStatsBar();
  renderActivityLog();
  setFocusModeUI(AppState.focusMode);

  initTopbarActions();
  initAppearancePopover();
  initActivityPanel();
  initGridDelegation();
  initDragAndDrop();
  initSearch();
  initCommandPalette();
  renderDock();

  if(AppState.workspaces.length===1&&!AppState.workspaces[0].widgets.length){
    setTimeout(()=>showToast('Welcome! Click "New Project" to start a workspace, or "Add Widget" to begin.','info'),600);
  }
}

document.addEventListener('DOMContentLoaded',init);
