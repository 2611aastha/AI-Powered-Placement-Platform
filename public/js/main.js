const API = '';  // same origin

let currentUser = null;

// ─── Auth ───────────────────────────────────────────────
function switchTab(tab) {
  document.querySelectorAll('.auth-tab').forEach((t, i) => t.classList.toggle('active', (i===0 && tab==='login') || (i===1 && tab==='register')));
  document.getElementById('loginForm').style.display = tab==='login' ? 'block' : 'none';
  document.getElementById('registerForm').style.display = tab==='register' ? 'block' : 'none';
}

async function login() {
  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;
  if (!email || !password) return showToast('Fill all fields', 'error');
  try {
    const res = await fetch(`${API}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if (!res.ok) return showToast(data.msg, 'error');
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    initApp(data.user);
  } catch (e) { showToast('Connection error', 'error'); }
}

async function register() {
  const name = document.getElementById('regName').value;
  const email = document.getElementById('regEmail').value;
  const password = document.getElementById('regPassword').value;
  const role = document.getElementById('regRole').value;
  if (!name || !email || !password) return showToast('Fill all fields', 'error');
  try {
    const res = await fetch(`${API}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password, role })
    });
    const data = await res.json();
    if (!res.ok) return showToast(data.msg, 'error');
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    initApp(data.user);
  } catch (e) { showToast('Connection error', 'error'); }
}

function logout() {
  localStorage.clear();
  currentUser = null;
  document.getElementById('authPage').style.display = 'flex';
  document.getElementById('mainApp').style.display = 'none';
}

function initApp(user) {
  currentUser = user;
  localStorage.setItem('user', JSON.stringify(user));
  if (user.role === 'student') window.location.href = 'student.html';
  else if (user.role === 'company') window.location.href = 'company.html';
  else if (user.role === 'admin') window.location.href = 'admin.html';
}

// ─── Sidebar ────────────────────────────────────────────
function buildSidebar(role) {
  const items = {
    student: [
      { icon: '📊', label: 'Dashboard', fn: 'loadDashboard()' },
      { icon: '💼', label: 'Browse Jobs', fn: 'loadJobs()' },
      { icon: '📋', label: 'My Applications', fn: 'loadMyApplications()' },
      { icon: '👤', label: 'My Profile', fn: 'loadProfile()' },
    ],
    company: [
      { icon: '📊', label: 'Dashboard', fn: 'loadDashboard()' },
      { icon: '➕', label: 'Post Job', fn: 'loadPostJob()' },
      { icon: '📄', label: 'My Postings', fn: 'loadJobs()' },
      { icon: '👥', label: 'Applicants', fn: 'loadApplicants()' },
    ],
    admin: [
      { icon: '📊', label: 'Dashboard', fn: 'loadDashboard()' },
      { icon: '👥', label: 'All Students', fn: 'loadAllStudents()' },
      { icon: '🏢', label: 'Companies', fn: 'loadCompanies()' },
      { icon: '💼', label: 'All Jobs', fn: 'loadJobs()' },
      { icon: '📋', label: 'Applications', fn: 'loadAllApplications()' },
    ]
  };
  const sidebar = document.getElementById('sidebar');
  sidebar.innerHTML = (items[role] || []).map(item => `
    <div class="sidebar-item" onclick="${item.fn}">
      <span class="icon">${item.icon}</span>
      <span>${item.label}</span>
    </div>
  `).join('');
}

// ─── Dashboard ──────────────────────────────────────────
async function loadDashboard() {
  const content = document.getElementById('mainContent');
  if (currentUser.role === 'admin') {
    const res = await apiFetch('/api/admin/stats');
    const s = await res.json();
    content.innerHTML = `
      <h2 style="margin-bottom:1.5rem">Admin Dashboard</h2>
      <div class="stats-grid">
        ${statCard('👥', s.totalStudents, 'Total Students', 'purple')}
        ${statCard('🏢', s.totalJobs, 'Active Jobs', 'cyan')}
        ${statCard('📋', s.totalApplications, 'Applications', 'amber')}
        ${statCard('✅', s.placed, 'Students Placed', 'green')}
      </div>
      <div class="card"><div class="card-header"><span class="card-title">Recent Activity</span></div>
        <p style="color:var(--text-muted);font-size:0.875rem">Platform is running smoothly. All systems operational.</p>
      </div>`;
  } else if (currentUser.role === 'student') {
    const appsRes = await apiFetch('/api/applications/my');
    const apps = await appsRes.json();
    content.innerHTML = `
      <h2 style="margin-bottom:1.5rem">Student Dashboard</h2>
      <div class="stats-grid">
        ${statCard('📋', Array.isArray(apps) ? apps.length : 0, 'Applications Sent', 'purple')}
        ${statCard('✅', Array.isArray(apps) ? apps.filter(a=>a.status==='selected').length : 0, 'Selected', 'green')}
        ${statCard('⏳', Array.isArray(apps) ? apps.filter(a=>a.status==='shortlisted').length : 0, 'Shortlisted', 'amber')}
        ${statCard('💼', '–', 'Jobs Available', 'cyan')}
      </div>
      <div class="card"><div class="card-header"><span class="card-title">Your Applications</span></div>
      ${Array.isArray(apps) && apps.length ? `
        <div class="table-wrap"><table>
          <thead><tr><th>Company</th><th>Role</th><th>Status</th><th>Applied</th></tr></thead>
          <tbody>${apps.map(a => `<tr>
            <td>${a.job?.company?.companyName || '—'}</td>
            <td>${a.job?.title || '—'}</td>
            <td>${statusBadge(a.status)}</td>
            <td>${new Date(a.appliedAt).toLocaleDateString()}</td>
          </tr>`).join('')}</tbody>
        </table></div>` : '<p style="color:var(--text-muted)">No applications yet. <a href="#" onclick="loadJobs()" style="color:var(--primary)">Browse jobs →</a></p>'}
      </div>`;
  } else {
    content.innerHTML = `
      <h2 style="margin-bottom:1.5rem">Company Dashboard</h2>
      <div class="stats-grid">
        ${statCard('💼', '–', 'Jobs Posted', 'purple')}
        ${statCard('👥', '–', 'Total Applicants', 'cyan')}
        ${statCard('✅', '–', 'Hired', 'green')}
      </div>
      <div class="card"><div class="card-header"><span class="card-title">Quick Actions</span></div>
        <button class="btn btn-primary" onclick="loadPostJob()">+ Post New Job</button>
      </div>`;
  }
}

// ─── Jobs ────────────────────────────────────────────────
async function loadJobs() {
  const content = document.getElementById('mainContent');
  content.innerHTML = '<p style="color:var(--text-muted)">Loading jobs...</p>';
  const res = await apiFetch('/api/jobs');
  const jobs = await res.json();
  content.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1.5rem">
      <h2>Job Listings</h2>
      ${currentUser.role === 'company' ? '<button class="btn btn-primary" onclick="loadPostJob()">+ Post Job</button>' : ''}
    </div>
    <div class="job-grid">
      ${Array.isArray(jobs) && jobs.length ? jobs.map(job => `
        <div class="job-card" onclick="viewJob('${job._id}')">
          <div class="company-name">🏢 ${job.company?.companyName || 'Company'}</div>
          <div class="job-title">${job.title}</div>
          <div class="job-meta">
            <span class="badge badge-blue">${job.type}</span>
            <span class="badge badge-green">${job.salary || 'Salary TBD'}</span>
            ${job.location ? `<span class="badge badge-purple">📍 ${job.location}</span>` : ''}
          </div>
          <div class="job-footer">
            <span>Min CGPA: ${job.eligibility?.minCGPA || 'Any'}</span>
            <span>Deadline: ${job.deadline ? new Date(job.deadline).toLocaleDateString() : 'Open'}</span>
          </div>
        </div>`).join('') : '<p style="color:var(--text-muted);grid-column:1/-1">No jobs posted yet.</p>'}
    </div>`;
}

async function viewJob(id) {
  const res = await apiFetch(`/api/jobs/${id}`);
  const job = await res.json();
  const content = document.getElementById('mainContent');
  content.innerHTML = `
    <div style="max-width:700px">
      <button class="btn btn-secondary btn-sm" onclick="loadJobs()" style="margin-bottom:1rem">← Back to Jobs</button>
      <div class="card">
        <h2>${job.title}</h2>
        <p style="color:var(--text-muted);margin:0.25rem 0 1rem">🏢 ${job.company?.companyName || ''} · ${job.location || ''}</p>
        <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-bottom:1rem">
          <span class="badge badge-blue">${job.type}</span>
          <span class="badge badge-green">${job.salary || 'Salary TBD'}</span>
          <span class="badge ${job.status === 'open' ? 'badge-green' : 'badge-red'}">${job.status}</span>
        </div>
        <h4 style="margin-bottom:0.5rem">Description</h4>
        <p style="font-size:0.9rem;color:var(--text-muted);margin-bottom:1rem">${job.description || 'No description provided.'}</p>
        <h4 style="margin-bottom:0.5rem">Eligibility</h4>
        <p style="font-size:0.9rem;color:var(--text-muted);margin-bottom:1rem">
          Min CGPA: ${job.eligibility?.minCGPA || 'Any'}<br>
          Branches: ${job.eligibility?.branches?.join(', ') || 'All branches'}
        </p>
        ${currentUser.role === 'student' ? `<button class="btn btn-primary" onclick="applyJob('${job._id}')">Apply Now</button>` : ''}
      </div>
    </div>`;
}

async function applyJob(jobId) {
  const res = await apiFetch('/api/applications', 'POST', { jobId });
  const data = await res.json();
  if (res.ok) showToast('Applied successfully! ✅', 'success');
  else showToast(data.msg, 'error');
}

// ─── Post Job (Company) ──────────────────────────────────
function loadPostJob() {
  const content = document.getElementById('mainContent');
  content.innerHTML = `
    <div style="max-width:600px">
      <h2 style="margin-bottom:1.5rem">Post a New Job</h2>
      <div class="card">
        <div class="form-row">
          <div class="form-group"><label>Job Title</label><input id="jTitle" placeholder="Software Engineer"></div>
          <div class="form-group"><label>Job Type</label><select id="jType"><option>full-time</option><option>internship</option><option>part-time</option></select></div>
        </div>
        <div class="form-group"><label>Description</label><textarea id="jDesc" rows="4" placeholder="Job description..."></textarea></div>
        <div class="form-row">
          <div class="form-group"><label>Salary / Package</label><input id="jSalary" placeholder="e.g. 6 LPA"></div>
          <div class="form-group"><label>Location</label><input id="jLoc" placeholder="Mumbai / Remote"></div>
        </div>
        <div class="form-row">
          <div class="form-group"><label>Min CGPA</label><input type="number" id="jCGPA" step="0.1" placeholder="7.0"></div>
          <div class="form-group"><label>Application Deadline</label><input type="date" id="jDeadline"></div>
        </div>
        <div class="form-group"><label>Eligible Branches (comma separated)</label><input id="jBranches" placeholder="CSE, IT, ECE"></div>
        <button class="btn btn-primary" onclick="postJob()">Post Job →</button>
      </div>
    </div>`;
}

async function postJob() {
  const body = {
    title: document.getElementById('jTitle').value,
    type: document.getElementById('jType').value,
    description: document.getElementById('jDesc').value,
    salary: document.getElementById('jSalary').value,
    location: document.getElementById('jLoc').value,
    deadline: document.getElementById('jDeadline').value,
    eligibility: {
      minCGPA: parseFloat(document.getElementById('jCGPA').value) || 0,
      branches: document.getElementById('jBranches').value.split(',').map(b => b.trim())
    }
  };
  const res = await apiFetch('/api/jobs', 'POST', body);
  if (res.ok) { showToast('Job posted! ✅', 'success'); loadJobs(); }
  else { const d = await res.json(); showToast(d.msg, 'error'); }
}

// ─── Profile ─────────────────────────────────────────────
async function loadProfile() {
  const content = document.getElementById('mainContent');
  let profile = {};
  if (currentUser.role === 'student') {
    const res = await apiFetch('/api/students/profile');
    if (res.ok) profile = await res.json() || {};
  }
  content.innerHTML = `
    <div style="max-width:600px">
      <h2 style="margin-bottom:1.5rem">My Profile</h2>
      <div class="card">
        <div style="display:flex;align-items:center;gap:1rem;margin-bottom:1.5rem;padding-bottom:1rem;border-bottom:1px solid var(--border)">
          <div style="width:60px;height:60px;background:var(--primary);border-radius:50%;display:flex;align-items:center;justify-content:center;color:white;font-size:1.4rem;font-weight:700">${currentUser.name?.[0]?.toUpperCase()}</div>
          <div><h3>${currentUser.name}</h3><p style="color:var(--text-muted);font-size:0.875rem">${currentUser.email}</p></div>
        </div>
        ${currentUser.role === 'student' ? `
          <div class="form-row">
            <div class="form-group"><label>Roll Number</label><input id="pRoll" value="${profile.rollNo || ''}"></div>
            <div class="form-group"><label>Branch</label><input id="pBranch" value="${profile.branch || ''}"></div>
          </div>
          <div class="form-row">
            <div class="form-group"><label>CGPA</label><input type="number" id="pCGPA" step="0.01" value="${profile.cgpa || ''}"></div>
            <div class="form-group"><label>Placement Status</label>
              <select id="pStatus">
                <option ${profile.placementStatus==='not_placed'?'selected':''}>not_placed</option>
                <option ${profile.placementStatus==='pending'?'selected':''}>pending</option>
                <option ${profile.placementStatus==='placed'?'selected':''}>placed</option>
              </select>
            </div>
          </div>
          <div class="form-group"><label>Skills (comma separated)</label><input id="pSkills" value="${(profile.skills||[]).join(', ')}"></div>
          <button class="btn btn-primary" onclick="saveProfile()">Save Profile</button>
        ` : `<p style="color:var(--text-muted)">Logged in as ${currentUser.role}.</p>`}
      </div>
    </div>`;
}

async function saveProfile() {
  const body = {
    rollNo: document.getElementById('pRoll').value,
    branch: document.getElementById('pBranch').value,
    cgpa: parseFloat(document.getElementById('pCGPA').value),
    placementStatus: document.getElementById('pStatus').value,
    skills: document.getElementById('pSkills').value.split(',').map(s => s.trim())
  };
  const res = await apiFetch('/api/students/profile', 'POST', body);
  if (res.ok) showToast('Profile saved! ✅', 'success');
  else showToast('Error saving profile', 'error');
}

// ─── My Applications ─────────────────────────────────────
async function loadMyApplications() {
  const content = document.getElementById('mainContent');
  const res = await apiFetch('/api/applications/my');
  const apps = await res.json();
  content.innerHTML = `
    <h2 style="margin-bottom:1.5rem">My Applications</h2>
    <div class="card">
      <div class="table-wrap"><table>
        <thead><tr><th>Job Title</th><th>Company</th><th>Status</th><th>Applied On</th></tr></thead>
        <tbody>
          ${Array.isArray(apps) && apps.length ? apps.map(a => `<tr>
            <td>${a.job?.title || '—'}</td>
            <td>${a.job?.company?.companyName || '—'}</td>
            <td>${statusBadge(a.status)}</td>
            <td>${new Date(a.appliedAt).toLocaleDateString()}</td>
          </tr>`).join('') : '<tr><td colspan="4" style="text-align:center;color:var(--text-muted)">No applications yet</td></tr>'}
        </tbody>
      </table></div>
    </div>`;
}

// ─── Admin: All Students ──────────────────────────────────
async function loadAllStudents() {
  const content = document.getElementById('mainContent');
  const res = await apiFetch('/api/students');
  const students = await res.json();
  content.innerHTML = `
    <h2 style="margin-bottom:1.5rem">All Students</h2>
    <div class="card">
      <div class="table-wrap"><table>
        <thead><tr><th>Name</th><th>Email</th><th>Branch</th><th>CGPA</th><th>Status</th></tr></thead>
        <tbody>
          ${Array.isArray(students) && students.length ? students.map(s => `<tr>
            <td>${s.user?.name || '—'}</td>
            <td>${s.user?.email || '—'}</td>
            <td>${s.branch || '—'}</td>
            <td>${s.cgpa || '—'}</td>
            <td>${statusBadge(s.placementStatus)}</td>
          </tr>`).join('') : '<tr><td colspan="5" style="text-align:center;color:var(--text-muted)">No students yet</td></tr>'}
        </tbody>
      </table></div>
    </div>`;
}

// ─── Admin: Companies ────────────────────────────────────
async function loadCompanies() {
  const content = document.getElementById('mainContent');
  const res = await apiFetch('/api/companies');
  const companies = await res.json();
  content.innerHTML = `
    <h2 style="margin-bottom:1.5rem">Companies</h2>
    <div class="card">
      <div class="table-wrap"><table>
        <thead><tr><th>Name</th><th>Industry</th><th>Website</th></tr></thead>
        <tbody>
          ${Array.isArray(companies) && companies.length ? companies.map(c => `<tr>
            <td>${c.companyName}</td>
            <td>${c.industry || '—'}</td>
            <td>${c.website ? `<a href="${c.website}" target="_blank">${c.website}</a>` : '—'}</td>
          </tr>`).join('') : '<tr><td colspan="3" style="text-align:center;color:var(--text-muted)">No companies registered</td></tr>'}
        </tbody>
      </table></div>
    </div>`;
}

// ─── Admin: All Applications ─────────────────────────────
async function loadAllApplications() {
  document.getElementById('mainContent').innerHTML = '<div class="card"><p style="color:var(--text-muted)">Applications view — connect to admin API to populate.</p></div>';
}

async function loadApplicants() {
  document.getElementById('mainContent').innerHTML = '<div class="card"><p style="color:var(--text-muted)">Applicants for your posted jobs will appear here.</p></div>';
}

// ─── Helpers ──────────────────────────────────────────────
async function apiFetch(url, method = 'GET', body = null) {
  const opts = {
    method,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${localStorage.getItem('token')}`
    }
  };
  if (body) opts.body = JSON.stringify(body);
  return fetch(url, opts);
}

function statCard(icon, value, label, color) {
  return `<div class="stat-card">
    <div class="stat-icon ${color}">${icon}</div>
    <div><div class="stat-val">${value}</div><div class="stat-label">${label}</div></div>
  </div>`;
}

function statusBadge(status) {
  const map = {
    applied: 'badge-blue', shortlisted: 'badge-amber',
    interviewed: 'badge-purple', selected: 'badge-green',
    rejected: 'badge-red', placed: 'badge-green',
    not_placed: 'badge-red', pending: 'badge-amber', open: 'badge-green', closed: 'badge-red'
  };
  return `<span class="badge ${map[status] || 'badge-blue'}">${status}</span>`;
}

function showToast(msg, type = '') {
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3000);
}

// Auto-login if token exists
window.onload = () => {
  const user = localStorage.getItem('user');
  const token = localStorage.getItem('token');
  if (user && token) {
    const u = JSON.parse(user);
    if (u.role === 'student') window.location.href = 'student.html';
    else if (u.role === 'company') window.location.href = 'company.html';
    else if (u.role === 'admin') window.location.href = 'admin.html';
  }
};