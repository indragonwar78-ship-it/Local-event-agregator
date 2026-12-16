/* =========================================================
   Utsav — Admin dashboard logic
   ========================================================= */

if(!localStorage.getItem('adminAuth')){
  window.location.href = 'index.html';
}

const getEvents = ()=>JSON.parse(localStorage.getItem('events')||'[]');
const saveEvents = e=>localStorage.setItem('events',JSON.stringify(e));
const getUsers = ()=>JSON.parse(localStorage.getItem('users')||'[]');
const getFeedback = ()=>JSON.parse(localStorage.getItem('feedback')||'[]');
const getCategories = ()=>JSON.parse(localStorage.getItem('categories')||'[]');
const saveCategories = c=>localStorage.setItem('categories',JSON.stringify(c));

const fmtDate = d=>new Date(d).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'});
const catName = id=>(getCategories().find(c=>c.id===id)||{}).name||id;

let adminCityFilter = '';

document.querySelectorAll('.sidebar-nav a').forEach(a=>{
  a.addEventListener('click',e=>{
    e.preventDefault();
    document.querySelectorAll('.sidebar-nav a').forEach(x=>x.classList.remove('active'));
    a.classList.add('active');
    const tab = a.dataset.tab;
    document.querySelectorAll('.admin-tab').forEach(t=>t.classList.toggle('active',t.dataset.panel===tab));
    document.getElementById('tabTitle').textContent = a.textContent.trim();
    if(tab==='overview') renderOverview();
    if(tab==='events') renderEventsTable();
    if(tab==='pending') renderPendingTable();
    if(tab==='categories') renderCategoriesTable();
    if(tab==='users') renderUsersTable();
    if(tab==='feedback') renderFeedbackTable();
    if(tab==='add') resetAddForm();
  });
});

document.getElementById('adminLogout').addEventListener('click',e=>{
  e.preventDefault();
  localStorage.removeItem('adminAuth');
  window.location.href = 'index.html';
});

document.getElementById('adminCityFilter').addEventListener('change',e=>{
  adminCityFilter = e.target.value;
  const activeTab = document.querySelector('.admin-tab.active').dataset.panel;
  if(activeTab==='overview') renderOverview();
  if(activeTab==='events') renderEventsTable();
  if(activeTab==='pending') renderPendingTable();
});

function filteredEvents(){
  const all = getEvents();
  return adminCityFilter ? all.filter(e=>e.city===adminCityFilter) : all;
}

function renderOverview(){
  const all = filteredEvents();
  const full = getEvents();
  document.getElementById('sTotal').textContent = all.length;
  document.getElementById('sApproved').textContent = all.filter(e=>e.status==='approved').length;
  document.getElementById('sPending').textContent = all.filter(e=>e.status==='pending').length;
  document.getElementById('sRejected').textContent = all.filter(e=>e.status==='rejected').length;
  document.getElementById('sBengaluru').textContent = full.filter(e=>e.city==='Bengaluru').length;
  document.getElementById('sMysuru').textContent = full.filter(e=>e.city==='Mysuru').length;

  const recent = [...all].sort((a,b)=>(b.date||'').localeCompare(a.date||'')).slice(0,5);
  document.getElementById('recentActivity').innerHTML = recent.length
    ? recent.map(e=>`<div class="activity-item">
        <div><strong>${e.name}</strong><br><small>${fmtDate(e.date)} • ${e.city}</small></div>
        <span class="status-pill status-${e.status}">${e.status}</span>
      </div>`).join('')
    : '<p>No events yet.</p>';
}

function renderEventsTable(){
  const q = (document.getElementById('adminSearchEvent').value||'').toLowerCase();
  let events = filteredEvents();
  if(q) events = events.filter(e=>(e.name+' '+e.organizer+' '+e.city).toLowerCase().includes(q));
  events.sort((a,b)=>(b.date||'').localeCompare(a.date||''));
  const tb = document.getElementById('eventsTable');
  tb.innerHTML = events.length ? events.map(e=>`
    <tr>
      <td><strong>${e.name}</strong><br><small>${e.organizer}</small></td>
      <td>${fmtDate(e.date)}</td>
      <td>${e.city}</td>
      <td>${catName(e.category)}</td>
      <td><span class="status-pill status-${e.status}">${e.status}</span></td>
      <td>
        <button class="btn btn-sm btn-outline" onclick="editEvent('${e.id}')"><i class="fa-solid fa-pen"></i></button>
        <button class="btn btn-sm btn-danger" onclick="deleteEvent('${e.id}')"><i class="fa-solid fa-trash"></i></button>
      </td>
    </tr>`).join('') : '<tr><td colspan="6" style="text-align:center;padding:2rem">No events</td></tr>';
}
document.getElementById('adminSearchEvent').addEventListener('input',renderEventsTable);

window.editEvent = function(id){
  const ev = getEvents().find(e=>e.id===id);
  if(!ev) return;
  document.querySelector('.sidebar-nav a[data-tab="add"]').click();
  const form = document.getElementById('adminEventForm');
  form.id.value = ev.id;
  form.name.value = ev.name||'';
  form.organizer.value = ev.organizer||'';
  form.contact.value = ev.contact||'';
  form.category.value = ev.category||'';
  form.city.value = ev.city||'Bengaluru';
  form.date.value = ev.date||'';
  form.time.value = ev.time||'';
  form.venue.value = ev.venue||'';
  form.fee.value = ev.fee||'';
  form.image.value = ev.image||'';
  form.regLink.value = ev.regLink||'';
  form.status.value = ev.status||'approved';
  form.description.value = ev.description||'';
  document.getElementById('addEventTitle').textContent = 'Edit Event';
};

window.deleteEvent = function(id){
  if(!confirm('Delete this event permanently?')) return;
  saveEvents(getEvents().filter(e=>e.id!==id));
  renderEventsTable();
  renderOverview();
};

window.setStatus = function(id,status){
  const evs = getEvents();
  const ev = evs.find(e=>e.id===id);
  if(ev){ev.status = status; saveEvents(evs);}
  renderPendingTable();
  renderOverview();
};

function renderPendingTable(){
  const pending = filteredEvents().filter(e=>e.status==='pending');
  const tb = document.getElementById('pendingTable');
  tb.innerHTML = pending.length ? pending.map(e=>`
    <tr>
      <td><strong>${e.name}</strong><br><small>${catName(e.category)}</small></td>
      <td>${e.organizer}<br><small>${e.contact||''}</small></td>
      <td>${fmtDate(e.date)}</td>
      <td>${e.city}</td>
      <td>
        <button class="btn btn-sm btn-success" onclick="setStatus('${e.id}','approved')"><i class="fa-solid fa-check"></i> Approve</button>
        <button class="btn btn-sm btn-outline" onclick="editEvent('${e.id}')"><i class="fa-solid fa-pen"></i></button>
        <button class="btn btn-sm btn-danger" onclick="setStatus('${e.id}','rejected')"><i class="fa-solid fa-xmark"></i> Reject</button>
      </td>
    </tr>`).join('') : '<tr><td colspan="5" style="text-align:center;padding:2rem">No pending submissions 🎉</td></tr>';
}

function resetAddForm(){
  document.getElementById('adminEventForm').reset();
  document.getElementById('adminEventForm').id.value = '';
  document.getElementById('addEventTitle').textContent = 'Add New Event';
  populateAdminCategories();
}

function populateAdminCategories(){
  const sel = document.getElementById('adminCatSelect');
  sel.innerHTML = '<option value="">Select category</option>' + getCategories().map(c=>`<option value="${c.id}">${c.name}</option>`).join('');
}

document.getElementById('adminEventForm').addEventListener('submit',e=>{
  e.preventDefault();
  const fd = new FormData(e.target);
  const data = Object.fromEntries(fd);
  const msg = document.getElementById('adminEventMsg');
  const evs = getEvents();
  if(data.id){
    const idx = evs.findIndex(x=>x.id===data.id);
    if(idx>=0) evs[idx] = {...evs[idx],...data};
    msg.className='form-msg show success';
    msg.textContent='✅ Event updated!';
  } else {
    data.id = 'adm'+Date.now();
    if(!data.status) data.status='approved';
    evs.push(data);
    msg.className='form-msg show success';
    msg.textContent='✅ Event added!';
  }
  saveEvents(evs);
  setTimeout(()=>{msg.classList.remove('show');resetAddForm()},2000);
});

function renderCategoriesTable(){
  const cats = getCategories();
  const events = filteredEvents();
  const tb = document.getElementById('categoriesTable');
  tb.innerHTML = cats.map(c=>`
    <tr>
      <td><i class="fa-solid ${c.icon}"></i></td>
      <td>${c.name}</td>
      <td>${events.filter(e=>e.category===c.id).length}</td>
      <td><button class="btn btn-sm btn-danger" onclick="deleteCategory('${c.id}')"><i class="fa-solid fa-trash"></i></button></td>
    </tr>`).join('');
}
window.deleteCategory = function(id){
  if(!confirm('Delete this category?')) return;
  saveCategories(getCategories().filter(c=>c.id!==id));
  renderCategoriesTable();
  populateAdminCategories();
};
document.getElementById('addCatForm').addEventListener('submit',e=>{
  e.preventDefault();
  const name = document.getElementById('newCatName').value.trim();
  const icon = document.getElementById('newCatIcon').value.trim() || 'fa-calendar';
  if(!name) return;
  const cats = getCategories();
  cats.push({id:'cat'+Date.now(),name,icon});
  saveCategories(cats);
  e.target.reset();
  renderCategoriesTable();
  populateAdminCategories();
});

function renderUsersTable(){
  const users = getUsers();
  const tb = document.getElementById('usersTable');
  tb.innerHTML = users.length ? users.map(u=>`
    <tr>
      <td>${u.name}</td>
      <td>${u.email}</td>
      <td>${u.phone||'-'}</td>
      <td>${u.city||'-'}</td>
      <td>${(u.interests||[]).join(', ')||'-'}</td>
    </tr>`).join('') : '<tr><td colspan="5" style="text-align:center;padding:2rem">No users yet</td></tr>';
}

function renderFeedbackTable(){
  const fb = getFeedback();
  const tb = document.getElementById('feedbackTable');
  tb.innerHTML = fb.length ? fb.map(f=>`
    <tr>
      <td>${f.name}</td>
      <td>${f.email}</td>
      <td>${'★'.repeat(+f.rating||0)}${'☆'.repeat(5-(+f.rating||0))}</td>
      <td>${f.message}</td>
      <td>${f.date?new Date(f.date).toLocaleDateString():'-'}</td>
    </tr>`).join('') : '<tr><td colspan="5" style="text-align:center;padding:2rem">No feedback yet</td></tr>';
}

populateAdminCategories();
renderOverview();
