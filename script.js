const validUserIds = [
  "10589", "10591", "10644", "10645", "10646", "10752", "11871", "11873", "11875", "10604",
  "10656", "10659", "10663", "10671", "10674", "10679", "10746", "11206", "11876", "11877",
  "11878", "11879", "11880", "11881", "11883", "11884", "11886", "11887", "11888", "11889", "11890",
  "10920", "10922", "10923", "10924", "10925", "10926", "10947", "10974", "11050", "12252",
  "12254", "12255", "12730", "10931", "10932", "10938", "10940", "10980", "10987", "10990",
  "10993", "11066", "11572", "11603", "12256", "12257", "12258", "12260", "12261", "12262",
  "12263", "12264", "12265", "12266", "12386", "12403", "12412", "12420", "12444"
];

const initialYellowMatches = [
  { id: 'bask-m-1', sport: 'บาสเกตบอล', category: 'ชาย รวม ม.ต้น-ม.ปลาย', match: 1, date: '20 ส.ค. 69', t1: 'สีเหลือง', t2: 'สีชมพู', s1: '', s2: '', status: 'รอแข่งขัน', stage: 'รอบแรก', isDirect: true, nextMatchId: 'bask-m-4' },
  { id: 'bask-m-4', sport: 'บาสเกตบอล', category: 'ชาย รวม ม.ต้น-ม.ปลาย', match: 4, date: '21 ส.ค. 69', t1: 'ผู้ชนะคู่ที่ 1 (สีเหลือง/สีชมพู)', t2: 'สีฟ้า', s1: '', s2: '', status: 'รอแข่งขัน', stage: 'รอบรองชนะเลิศ', isDirect: false, nextMatchId: 'bask-m-8' },
  { id: 'bask-m-8', sport: 'บาสเกตบอล', category: 'ชาย รวม ม.ต้น-ม.ปลาย', match: 8, date: '27 ส.ค. 69', t1: 'ผู้ชนะคู่ที่ 3', t2: 'ผู้ชนะคู่ที่ 4', s1: '', s2: '', status: 'รอแข่งขัน', stage: 'รอบชิงชนะเลิศ', isDirect: false, nextMatchId: null },
  { id: 'bask-f-2', sport: 'บาสเกตบอล', category: 'หญิง รวม ม.ต้น-ม.ปลาย', match: 2, date: '20 ส.ค. 69', t1: 'สีเขียว', t2: 'สีเหลือง', s1: '', s2: '', status: 'รอแข่งขัน', stage: 'รอบแรก', isDirect: true, nextMatchId: 'bask-f-6' },
  { id: 'bask-f-6', sport: 'บาสเกตบอล', category: 'หญิง รวม ม.ต้น-ม.ปลาย', match: 6, date: '21 ส.ค. 69', t1: 'ผู้ชนะคู่ที่ 2 (สีเขียว/สีเหลือง)', t2: 'สีฟ้า', s1: '', s2: '', status: 'รอแข่งขัน', stage: 'รอบรองชนะเลิศ', isDirect: false, nextMatchId: 'bask-f-7' },
  { id: 'foot-mh-1', sport: 'ฟุตบอล', category: 'ชาย ม.ปลาย', match: 1, date: '24 ส.ค. 69', t1: 'สีฟ้า', t2: 'สีเหลือง', s1: '', s2: '', status: 'รอแข่งขัน', stage: 'รอบแรก', isDirect: true, nextMatchId: 'foot-mh-6' },
  { id: 'foot-mh-6', sport: 'ฟุตบอล', category: 'ชาย ม.ปลาย', match: 6, date: '26 ส.ค. 69', t1: 'ผู้ชนะคู่ที่ 1 (สีฟ้า/สีเหลือง)', t2: 'สีชมพู', s1: '', s2: '', status: 'รอแข่งขัน', stage: 'รอบรองชนะเลิศ', isDirect: false, nextMatchId: 'foot-mh-8' },
  { id: 'foot-mm-3', sport: 'ฟุตบอล', category: 'ชาย ม.ต้น', match: 3, date: '25 ส.ค. 69', t1: 'สีเหลือง', t2: 'สีแสด', s1: '', s2: '', status: 'รอแข่งขัน', stage: 'รอบแรก', isDirect: true, nextMatchId: 'foot-mm-5' },
  { id: 'futs-mm-5', sport: 'ฟุตซอล', category: 'ชาย ม.ต้น', match: 5, date: '14 ส.ค. 69', t1: 'ผู้ชนะคู่ที่ 1', t2: 'สีเหลือง', s1: '', s2: '', status: 'รอแข่งขัน', stage: 'รอบรองชนะเลิศ', isDirect: true, nextMatchId: 'futs-mm-15' },
  { id: 'futs-mh-6', sport: 'ฟุตซอล', category: 'ชาย ม.ปลาย', match: 6, date: '14 ส.ค. 69', t1: 'ผู้ชนะคู่ที่ 2', t2: 'สีเหลือง', s1: '', s2: '', status: 'รอแข่งขัน', stage: 'รอบรองชนะเลิศ', isDirect: true, nextMatchId: 'futs-mh-16' },
  { id: 'futs-fm-10', sport: 'ฟุตซอล', category: 'หญิง ม.ต้น', match: 10, date: '20 ส.ค. 69', t1: 'สีเหลือง', t2: 'สีแสด', s1: '', s2: '', status: 'รอแข่งขัน', stage: 'รอบแรก', isDirect: true, nextMatchId: 'futs-fm-13' },
  { id: 'futs-fh-9', sport: 'ฟุตซอล', category: 'หญิง ม.ปลาย', match: 9, date: '20 ส.ค. 69', t1: 'สีเหลือง', t2: 'สีเขียว', s1: '', s2: '', status: 'รอแข่งขัน', stage: 'รอบแรก', isDirect: true, nextMatchId: 'futs-fh-14' },
  { id: 'vol-mm-6', sport: 'วอลเลย์บอล', category: 'ชาย ม.ต้น', match: 6, date: '13 ส.ค. 69', t1: 'ผู้ชนะคู่ที่ 1', t2: 'สีเหลือง', s1: '', s2: '', status: 'รอแข่งขัน', stage: 'รอบรองชนะเลิศ', isDirect: true, nextMatchId: 'vol-mm-13' },
  { id: 'vol-mh-7', sport: 'วอลเลย์บอล', category: 'ชาย ม.ปลาย', match: 7, date: '14 ส.ค. 69', t1: 'สีเหลือง', t2: 'สีชมพู', s1: '', s2: '', status: 'รอแข่งขัน', stage: 'รอบแรก', isDirect: true, nextMatchId: 'vol-mh-14' },
  { id: 'vol-fm-9', sport: 'วอลเลย์บอล', category: 'หญิง ม.ต้น', match: 9, date: '14 ส.ค. 69', t1: 'สีแสด', t2: 'สีเหลือง', s1: '', s2: '', status: 'รอแข่งขัน', stage: 'รอบแรก', isDirect: true, nextMatchId: 'vol-fm-15' },
  { id: 'vol-fh-4', sport: 'วอลเลย์บอล', category: 'หญิง ม.ปลาย', match: 4, date: '13 ส.ค. 69', t1: 'สีเขียว', t2: 'สีเหลือง', s1: '', s2: '', status: 'รอแข่งขัน', stage: 'รอบแรก', isDirect: true, nextMatchId: null },
  { id: 'sep-fh-1', sport: 'เซปักตะกร้อ', category: 'หญิง ม.ปลาย', match: 1, date: '10 ส.ค. 69', t1: 'สีเหลือง', t2: 'สีเขียว', s1: '', s2: '', status: 'รอแข่งขัน', stage: 'รอบแรก', isDirect: true, nextMatchId: 'sep-fh-9' },
  { id: 'sep-fm-2', sport: 'เซปักตะกร้อ', category: 'หญิง ม.ต้น', match: 2, date: '10 ส.ค. 69', t1: 'สีเหลือง', t2: 'สีแสด', s1: '', s2: '', status: 'รอแข่งขัน', stage: 'รอบแรก', isDirect: true, nextMatchId: 'sep-fm-10' },
  { id: 'sep-mh-3', sport: 'เซปักตะกร้อ', category: 'ชาย ม.ปลาย', match: 3, date: '13 ส.ค. 69', t1: 'สีเหลือง', t2: 'สีแสด', s1: '', s2: '', status: 'รอแข่งขัน', stage: 'รอบแรก', isDirect: true, nextMatchId: 'sep-mh-11' },
  { id: 'sep-mm-8', sport: 'เซปักตะกร้อ', category: 'ชาย ม.ต้น', match: 8, date: '17 ส.ค. 69', t1: 'สีฟ้า', t2: 'สีเหลือง', s1: '', s2: '', status: 'รอแข่งขัน', stage: 'รอบแรก', isDirect: true, nextMatchId: 'sep-mm-16' },
  { id: 'pet-m-2', sport: 'เปตอง', category: 'ชาย ม.ปลาย (สนาม 1)', match: 2, date: '10 ส.ค. 69', t1: 'สีเหลือง', t2: 'สีชมพู', s1: '', s2: '', status: 'รอแข่งขัน', stage: 'รอบแรก', isDirect: true, nextMatchId: 'pet-m-6' },
  { id: 'pet-m-3', sport: 'เปตอง', category: 'ชาย ม.ต้น (สนาม 1)', match: 3, date: '13 ส.ค. 69', t1: 'สีแสด', t2: 'สีเหลือง', s1: '', s2: '', status: 'รอแข่งขัน', stage: 'รอบแรก', isDirect: true, nextMatchId: 'pet-m-7' },
  { id: 'pet-f-1', sport: 'เปตอง', category: 'หญิง ม.ต้น (สนาม 2)', match: 1, date: '10 ส.ค. 69', t1: 'สีชมพู', t2: 'สีเหลือง', s1: '', s2: '', status: 'รอแข่งขัน', stage: 'รอบแรก', isDirect: true, nextMatchId: 'pet-f-5' },
  { id: 'pet-f-6', sport: 'เปตอง', category: 'หญิง ม.ปลาย (สนาม 2)', match: 6, date: '14 ส.ค. 69', t1: 'ผู้ชนะคู่ที่ 2', t2: 'สีเหลือง', s1: '', s2: '', status: 'รอแข่งขัน', stage: 'รอบรองชนะเลิศ', isDirect: true, nextMatchId: 'pet-f-8' }
];

const STORAGE_KEYS = {
  matches: 'yellow-team-matches',
  currentUser: 'yellow-team-current-user'
};

const state = {
  matches: loadMatches(),
  selectedSport: 'ทั้งหมด',
  selectedDate: 'ทั้งหมด',
  statusFilter: 'ทั้งหมด',
  currentUser: loadCurrentUser(),
  editingMatch: null
};

const sportsList = ['ทั้งหมด', ...new Set(initialYellowMatches.map((m) => m.sport))];
const datesList = ['ทั้งหมด', ...new Set(initialYellowMatches.map((m) => m.date))].sort((a, b) => getDayFromDateStr(a) - getDayFromDateStr(b));

function loadMatches() {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.matches);
    if (!saved) return [...initialYellowMatches];
    const parsed = JSON.parse(saved);
    if (Array.isArray(parsed) && parsed.length) return parsed;
  } catch (error) {
    console.warn('Unable to load saved matches, falling back to default data:', error);
  }
  return [...initialYellowMatches];
}

function saveMatches() {
  localStorage.setItem(STORAGE_KEYS.matches, JSON.stringify(state.matches));
}

function loadCurrentUser() {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.currentUser);
    return saved || null;
  } catch (error) {
    console.warn('Unable to load current user:', error);
    return null;
  }
}

function saveCurrentUser() {
  if (state.currentUser) {
    localStorage.setItem(STORAGE_KEYS.currentUser, state.currentUser);
  } else {
    localStorage.removeItem(STORAGE_KEYS.currentUser);
  }
}

function getDayFromDateStr(dateStr) {
  if (!dateStr || dateStr === 'ทั้งหมด') return 0;
  const parts = dateStr.trim().split(' ');
  return parseInt(parts[0], 10) || 0;
}

function getFilteredMatches() {
  return state.matches
    .filter((m) => {
      const sportMatch = state.selectedSport === 'ทั้งหมด' || m.sport === state.selectedSport;
      const dateMatch = state.selectedDate === 'ทั้งหมด' || m.date === state.selectedDate;
      const statusMatch = state.statusFilter === 'ทั้งหมด'
        || (state.statusFilter === 'รอแข่งขัน' && m.status === 'รอแข่งขัน')
        || (state.statusFilter === 'แข่งจบแล้ว' && m.status === 'แข่งจบแล้ว');
      return sportMatch && dateMatch && statusMatch;
    })
    .sort((a, b) => getDayFromDateStr(a.date) - getDayFromDateStr(b.date) || a.match - b.match);
}

function renderOverview() {
  let played = 0;
  let won = 0;
  let lost = 0;
  let upcoming = 0;

  state.matches.forEach((m) => {
    if (m.status === 'แข่งจบแล้ว') {
      played += 1;
      const isTeam1Yellow = m.t1.includes('สีเหลือง');
      const isTeam2Yellow = m.t2.includes('สีเหลือง');

      if ((isTeam1Yellow && Number(m.s1) > Number(m.s2)) || (isTeam2Yellow && Number(m.s2) > Number(m.s1))) {
        won += 1;
      } else {
        lost += 1;
      }
    } else {
      upcoming += 1;
    }
  });

  const winRate = played > 0 ? Math.round((won / played) * 100) : 0;
  const cards = [
    { label: 'โปรแกรมทั้งหมด', value: state.matches.length, sub: 'แมตช์', icon: '📅', tone: 'yellow', selected: state.statusFilter === 'ทั้งหมด', type: 'ทั้งหมด' },
    { label: 'รอแข่งขัน (Upcoming)', value: upcoming, sub: 'แมตช์', icon: '🕒', tone: 'amber', selected: state.statusFilter === 'รอแข่งขัน', type: 'รอแข่งขัน' },
    { label: 'แข่งจบแล้ว / ชนะ', value: `${won} / ${played}`, sub: 'แมตช์', icon: '✅', tone: 'green', selected: state.statusFilter === 'แข่งจบแล้ว', type: 'แข่งจบแล้ว' },
    { label: 'อัตราการชนะ (Win Rate)', value: `${winRate}%`, sub: '', icon: '🏅', tone: 'gold', selected: false, type: '' }
  ];

  const cardMarkup = cards.map((card) => {
    const accent = card.tone === 'yellow' ? '#fef3c7' : card.tone === 'amber' ? '#fef3c7' : card.tone === 'green' ? '#dcfce7' : '#fef3c7';
    const border = card.selected ? '3px solid rgba(245, 158, 11, 0.8)' : '1px solid rgba(251, 191, 36, 0.25)';
    const clickable = card.type ? 'clickable' : '';
    const action = card.type ? `data-filter="${card.type}"` : '';
    const sub = card.sub ? `<span class="subtext">${card.sub}</span>` : '';
    return `
      <article class="stat-card ${clickable}" style="border:${border}; background: var(--surface);" ${action}>
        <div class="stat-icon" style="background:${accent};">${card.icon}</div>
        <div>
          <div class="label">${card.label}</div>
          <strong>${card.value}</strong>
          ${sub}
        </div>
      </article>
    `;
  }).join('');

  document.getElementById('overviewCards').innerHTML = cardMarkup;
  document.querySelectorAll('[data-filter]').forEach((button) => {
    button.addEventListener('click', () => {
      const next = button.getAttribute('data-filter');
      state.statusFilter = next;
      render();
    });
  });
}

function renderFilters() {
  const sportEl = document.getElementById('sportFilter');
  const dateEl = document.getElementById('dateFilter');
  const statusEl = document.getElementById('statusFilter');

  sportEl.innerHTML = sportsList.map((sport) => `<option value="${sport}">${sport}</option>`).join('');
  sportEl.value = state.selectedSport;

  dateEl.innerHTML = datesList.map((date) => `<option value="${date}">${date === 'ทั้งหมด' ? 'ทุกวัน' : date}</option>`).join('');
  dateEl.value = state.selectedDate;

  const statusOptions = ['ทั้งหมด', 'รอแข่งขัน', 'แข่งจบแล้ว'];
  statusEl.innerHTML = statusOptions.map((status) => `
    <button type="button" class="filter-btn ${state.statusFilter === status ? 'active' : ''}" data-status="${status}">${status}</button>
  `).join('');

  statusEl.querySelectorAll('[data-status]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.statusFilter = btn.getAttribute('data-status');
      render();
    });
  });

  document.getElementById('resetFiltersBtn').classList.toggle('hidden', state.selectedSport === 'ทั้งหมด' && state.selectedDate === 'ทั้งหมด' && state.statusFilter === 'ทั้งหมด');
}

function renderMatches() {
  const filtered = getFilteredMatches();
  const list = document.getElementById('matchList');
  const countLabel = document.getElementById('matchCountLabel');
  countLabel.textContent = `(${filtered.length} แมตช์)`;

  if (filtered.length === 0) {
    list.innerHTML = `
      <div class="empty-state">
        <div class="icon">🔎</div>
        <h3>ไม่พบรายการแข่งขันตามเงื่อนไขที่เลือก</h3>
        <div>ลองเปลี่ยนตัวกรอง หรือกดล้างตัวกรองเพื่อดูรายการทั้งหมด</div>
        <button type="button" class="primary-btn" id="emptyResetBtn">ล้างตัวกรองทั้งหมด</button>
      </div>
    `;
    document.getElementById('emptyResetBtn').addEventListener('click', resetFilters);
    return;
  }

  list.innerHTML = filtered.map((m) => {
    const isYellow = m.t1.includes('สีเหลือง') || m.t2.includes('สีเหลือง');
    const scoreText = m.status === 'แข่งจบแล้ว' ? `${m.s1} - ${m.s2}` : '<span class="vs">VS</span>';
    const badgeClass = m.status === 'แข่งจบแล้ว' ? 'played' : 'pending';
    const scoreBtnClass = state.currentUser ? 'score-btn' : 'score-btn locked';
    const icon = state.currentUser ? '✏️' : '🔒';
    const rowClass = isYellow ? '' : 'dimmed';

    return `
      <div class="match-row ${rowClass}" data-id="${m.id}">
        <div class="match-meta">
          <div class="match-tags">
            <span class="tag-sport">${m.sport}</span>
            <span class="tag-category">${m.category}</span>
            <span class="tag-stage">${m.stage}</span>
          </div>
          <div class="match-id">คู่ที่ ${m.match}</div>
          <div class="date-pill">📅 ${m.date}</div>
        </div>

        <div class="match-center">
          <div class="team-name ${m.t1.includes('สีเหลือง') ? 'yellow' : ''}">${m.t1.includes('สีเหลือง') ? '🟡 สีเหลือง' : m.t1}</div>
          <div class="score-box">${scoreText}</div>
          <div class="team-name ${m.t2.includes('สีเหลือง') ? 'yellow' : ''}">${m.t2.includes('สีเหลือง') ? '🟡 สีเหลือง' : m.t2}</div>
        </div>

        <div class="match-action">
          <span class="status-badge ${badgeClass}">${m.status === 'แข่งจบแล้ว' ? '✅ แข่งแล้ว' : '🕒 รอยืนยันผล'}</span>
          <button type="button" class="${scoreBtnClass}" data-match-id="${m.id}">${icon} บันทึกสกอร์</button>
        </div>
      </div>
    `;
  }).join('');

  document.querySelectorAll('[data-match-id]').forEach((button) => {
    const matchId = button.getAttribute('data-match-id');
    button.addEventListener('click', () => {
      const match = state.matches.find((item) => item.id === matchId);
      if (!state.currentUser) {
        openLoginModal();
        return;
      }
      openScoreModal(match);
    });
  });
}

function renderLoginStatus() {
  const loginStatus = document.getElementById('loginStatus');
  const sessionBadge = document.getElementById('sessionBadge');

  if (state.currentUser) {
    loginStatus.innerHTML = `
      <div class="login-pill">
        <div>
          <div style="font-size:0.62rem; color:#fcd34d; font-weight:800;">แอดมินเข้าสู่ระบบแล้ว</div>
          <strong>ID: ${state.currentUser}</strong>
        </div>
        <button type="button" class="logout-btn" id="logoutBtn">↩</button>
      </div>
    `;
    sessionBadge.textContent = 'คลิก "บันทึกสกอร์" เพื่ออัปเดตผล';
    document.getElementById('logoutBtn').addEventListener('click', logout);
    return;
  }

  loginStatus.innerHTML = `
    <button type="button" class="login-btn" id="openLoginBtn">🔐 เข้าสู่ระบบแอดมิน</button>
  `;
  sessionBadge.textContent = 'กรุณาเข้าสู่ระบบแอดมินเพื่อกรอกคะแนน';
  document.getElementById('openLoginBtn').addEventListener('click', openLoginModal);
}

function resetFilters() {
  state.selectedSport = 'ทั้งหมด';
  state.selectedDate = 'ทั้งหมด';
  state.statusFilter = 'ทั้งหมด';
  render();
}

function render() {
  renderOverview();
  renderFilters();
  renderMatches();
  renderLoginStatus();
}

function openLoginModal() {
  document.getElementById('loginModal').classList.remove('hidden');
  document.getElementById('loginUsername').focus();
  const errorBox = document.getElementById('loginError');
  const usernameInput = document.getElementById('loginUsername');
  const passwordInput = document.getElementById('loginPassword');
  errorBox.classList.add('hidden');
  errorBox.textContent = '';
  usernameInput.value = '';
  passwordInput.value = '';
}

function closeLoginModal() {
  document.getElementById('loginModal').classList.add('hidden');
}

function openScoreModal(match) {
  state.editingMatch = match;
  document.getElementById('scoreHeaderText').textContent = `${match.sport} (${match.category}) - คู่ที่ ${match.match}`;
  document.getElementById('teamOneLabel').textContent = match.t1;
  document.getElementById('teamTwoLabel').textContent = match.t2;
  document.getElementById('score1Input').value = match.s1 !== '' ? match.s1 : '';
  document.getElementById('score2Input').value = match.s2 !== '' ? match.s2 : '';
  document.getElementById('scoreModal').classList.remove('hidden');
}

function closeScoreModal() {
  state.editingMatch = null;
  document.getElementById('scoreModal').classList.add('hidden');
}

function handleLogin(event) {
  event.preventDefault();
  const username = document.getElementById('loginUsername').value.trim();
  const password = document.getElementById('loginPassword').value.trim();
  const errorBox = document.getElementById('loginError');

  if (!validUserIds.includes(username)) {
    errorBox.textContent = 'ไม่พบเลขประจำตัวแอดมินนี้ในระบบ';
    errorBox.classList.remove('hidden');
    return;
  }

  const expectedPassword = `000${username}`;
  if (password !== expectedPassword) {
    errorBox.textContent = 'รหัสผ่านไม่ถูกต้อง (รหัสคือ 000 ตามด้วยเลขประจำตัว)';
    errorBox.classList.remove('hidden');
    return;
  }

  state.currentUser = username;
  saveCurrentUser();
  closeLoginModal();
  render();
}

function logout() {
  state.currentUser = null;
  saveCurrentUser();
  render();
}

function handleSaveScore() {
  if (!state.editingMatch) return;

  const score1 = document.getElementById('score1Input').value;
  const score2 = document.getElementById('score2Input').value;
  if (score1 === '' || score2 === '') return;

  const s1Num = Number(score1);
  const s2Num = Number(score2);
  const isZeroZero = s1Num === 0 && s2Num === 0;

  state.matches = state.matches.map((m) => {
    if (m.id !== state.editingMatch.id) return m;
    return {
      ...m,
      s1: isZeroZero ? '' : s1Num,
      s2: isZeroZero ? '' : s2Num,
      status: isZeroZero ? 'รอแข่งขัน' : 'แข่งจบแล้ว'
    };
  });

  saveMatches();
  closeScoreModal();
  render();
}

function attachEvents() {
  document.getElementById('sportFilter').addEventListener('change', (e) => {
    state.selectedSport = e.target.value;
    render();
  });

  document.getElementById('dateFilter').addEventListener('change', (e) => {
    state.selectedDate = e.target.value;
    render();
  });

  document.getElementById('resetFiltersBtn').addEventListener('click', resetFilters);
  document.getElementById('cancelLoginBtn').addEventListener('click', closeLoginModal);
  document.getElementById('loginForm').addEventListener('submit', handleLogin);
  document.getElementById('cancelScoreBtn').addEventListener('click', closeScoreModal);
  document.getElementById('saveScoreBtn').addEventListener('click', handleSaveScore);
}

window.addEventListener('DOMContentLoaded', () => {
  attachEvents();
  render();
});
