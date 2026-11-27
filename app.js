/**
 * Chanakya - Consolidated Application Script
 * Single flat file: handles Quotes, LocalStorage, Multi-user Cohort (Sandeep Kumar, Yasaswini, Geethanjali, Harshitha),
 * Member Enrollment, Major Milestones Roadmap, Target Queue, Interactive Calendar, Charts, PDF Export,
 * and Interactive Themes (Royal Obsidian, Ivory Scholar, Midnight Violet, Emerald Zen).
 */

// --- 1. CHANAKYA NEETI WISDOM QUOTES ---
const CHANAKYA_QUOTES = [
  {
    sanskrit: "कामधेनुगुणा विद्या ह्यकाले फलदायिनी। प्रवासे मातृसदृशी विद्या गुप्तं धनं स्मृतम्॥",
    english: "Learning is like a cow of desire (Kamadhenu); it yields fruit in unseasonable times. In foreign lands it protects like a mother; knowledge is hidden treasure.",
    theme: "Value of Knowledge",
    context: "Cultivate knowledge relentlessly, for it is your ultimate refuge."
  },
  {
    sanskrit: "विद्या मित्रं प्रवासेषु भार्या मित्रं गृहेषु च। व्याधितस्यौषधं मित्रं धर्मो मित्रं मृतस्य च॥",
    english: "Knowledge is one's friend during travel, a virtuous companion at home, medicine in sickness, and righteousness in the afterlife.",
    theme: "Friendship with Knowledge",
    context: "Make study your lifelong companion."
  },
  {
    sanskrit: "अलसस्य कुतो विद्या अविद्यस्य कुतो धनम्। अधनस्य कुतो मित्रममित्रस्य कुतः सुखम्॥",
    english: "How can an idle person gain knowledge? Without knowledge, how can one build prosperity? Without prosperity, who finds genuine friends? And without friends, where is happiness?",
    theme: "Discipline & Consistency",
    context: "Eliminate laziness today; consistent effort is the foundation of every success."
  },
  {
    sanskrit: "क्षणशः कणशश्चैव विद्यामर्थं च साधयेत्। क्षणे नष्टे कुतो विद्या कणे नष्टे कुतो धनम्॥",
    english: "Acquire knowledge every single moment, and acquire wealth every single grain. If moments are squandered, how can knowledge be attained?",
    theme: "Time Mastery",
    context: "Every minute spent studying counts towards mastery. Do not waste precious seconds."
  },
  {
    sanskrit: "उद्यमेन हि सिध्यन्ति कार्याणि न मनोरथैः। न हि सुप्तस्य सिंहस्य प्रविशन्ति मुखे मृगाः॥",
    english: "Tasks are accomplished by hard work and determination, not mere wishful thinking. Deer do not enter the mouth of a sleeping lion voluntarily.",
    theme: "Action & Resolution",
    context: "Action cures fear. Sit down, open your notes, and solve the problem."
  },
  {
    sanskrit: "यथा खनन् खनित्रेण नरो वार्यधिगच्छति। तथा गुरुगतां विद्यां शुश्रूषुरधिगच्छति॥",
    english: "Just as a person digging deep with a spade reaches sweet water beneath the earth, an attentive student acquires deep knowledge by dedicated inquiry.",
    theme: "Deep Conceptual Learning",
    context: "Dig deeper into your concepts, whether in VLSI, CAT, or your projects."
  },
  {
    sanskrit: "मनसा चिन्तितं कार्यं वचसा न प्रकाशयेत्। मन्त्रेण रक्षयेद् गूढं कार्ये चापि नियोजयेत्॥",
    english: "Do not prematurely broadcast what you plan to accomplish in your mind. Keep your strategy protected like a sacred counsel and execute it with resolute silence.",
    theme: "Silent Execution",
    context: "Let your study hours and results speak louder than your declarations."
  },
  {
    sanskrit: "यस्य नास्ति स्वयं प्रज्ञा शास्त्रं तस्य करोति किम्। लोचनाभ्यां विहीनस्य दर्पणः किं करिष्यति॥",
    english: "For one who lacks their own discernment and reflection, books alone cannot help. What can a mirror do for someone deprived of eyes?",
    theme: "Active Critical Thinking",
    context: "Do not merely memorize; understand the core intuition and apply it."
  }
];

// --- 2. FOCUS AREAS CATEGORIES ---
const CATEGORIES = [
  { id: 'VLSI', name: 'VLSI', color: '#38bdf8', bgClass: 'badge-vlsi' },
  { id: 'Semester', name: 'Semester', color: '#a855f7', bgClass: 'badge-semester' },
  { id: 'CAT', name: 'CAT', color: '#f97316', bgClass: 'badge-cat' },
  { id: 'Exam Preparation', name: 'Exam Preparation', color: '#eab308', bgClass: 'badge-exam-preparation' },
  { id: 'English', name: 'English', color: '#10b981', bgClass: 'badge-english' },
  { id: 'Project', name: 'Project', color: '#ec4899', bgClass: 'badge-project' },
  { id: 'Others', name: 'Others', color: '#94a3b8', bgClass: 'badge-others' }
];

// --- 3. COHORT TEAM SETUP ---
const DEFAULT_MEMBERS = [
  { id: 'sandeep', name: 'Sandeep Kumar', dept: 'Team Lead • VLSI & CAT', color: '#f59e0b', avatar: 'SK' },
  { id: 'yasaswini', name: 'Yasaswini', dept: 'B.Tech - ECE', color: '#a855f7', avatar: 'YS' },
  { id: 'geethanjali', name: 'Geethanjali', dept: 'Core Subjects', color: '#38bdf8', avatar: 'GG' },
  { id: 'harshitha', name: 'Harshitha', dept: 'Engineering', color: '#ec4899', avatar: 'HK' }
];

const THEMES = {
  royal: { name: 'Royal Obsidian', icon: '👑' },
  light: { name: 'Ivory Scholar', icon: '📜' },
  violet: { name: 'Midnight Violet', icon: '🌌' },
  emerald: { name: 'Emerald Zen', icon: '🌿' }
};

// --- 4. STORAGE & COHORT MANAGER ---
class StorageManager {
  constructor() {
    this.init();
  }

  init() {
    let members = localStorage.getItem('chanakya_members');
    if (!members) {
      localStorage.setItem('chanakya_members', JSON.stringify(DEFAULT_MEMBERS));
      members = DEFAULT_MEMBERS;
    } else {
      try {
        members = JSON.parse(members);
        // Ensure default 4 members are present
        DEFAULT_MEMBERS.forEach(def => {
          if (!members.find(m => m.id === def.id || m.name === def.name)) {
            members.push(def);
          }
        });
        localStorage.setItem('chanakya_members', JSON.stringify(members));
      } catch (e) {
        members = DEFAULT_MEMBERS;
        localStorage.setItem('chanakya_members', JSON.stringify(DEFAULT_MEMBERS));
      }
    }

    if (!localStorage.getItem('chanakya_active_user_id')) {
      localStorage.setItem('chanakya_active_user_id', members[0].id);
    }
  }

  getMembers() {
    try {
      return JSON.parse(localStorage.getItem('chanakya_members')) || DEFAULT_MEMBERS;
    } catch (e) {
      return DEFAULT_MEMBERS;
    }
  }

  getCurrentUser() {
    const currentId = localStorage.getItem('chanakya_active_user_id') || 'sandeep';
    const members = this.getMembers();
    return members.find(m => m.id === currentId) || members[0];
  }

  setCurrentUser(userId) {
    localStorage.setItem('chanakya_active_user_id', userId);
  }

  enrollMember(name, dept, color) {
    const members = this.getMembers();
    const initials = name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() || 'TM';
    const newMember = {
      id: 'mem_' + Date.now(),
      name: name.trim(),
      dept: dept.trim(),
      color: color || '#f59e0b',
      avatar: initials
    };
    members.push(newMember);
    localStorage.setItem('chanakya_members', JSON.stringify(members));
    this.setCurrentUser(newMember.id);
    return newMember;
  }

  // --- USER DATA (LOGS, CALENDAR NOTES, TARGETS) ---
  getUserData(userId) {
    const uid = userId || this.getCurrentUser().id;
    const raw = localStorage.getItem(`chanakya_data_${uid}`);
    if (!raw) return { entries: [], calendarNotes: [], targets: [] };
    try {
      const parsed = JSON.parse(raw);
      return {
        entries: parsed.entries || [],
        calendarNotes: parsed.calendarNotes || [],
        targets: parsed.targets || []
      };
    } catch (e) {
      return { entries: [], calendarNotes: [], targets: [] };
    }
  }

  saveUserData(data, userId) {
    const uid = userId || this.getCurrentUser().id;
    localStorage.setItem(`chanakya_data_${uid}`, JSON.stringify(data));
  }

  // --- STUDY LOGS ---
  getEntries(userId) {
    const data = this.getUserData(userId);
    return data.entries.sort((a, b) => new Date(b.date) - new Date(a.date) || b.createdAt - a.createdAt);
  }

  addEntry(entryData, userId) {
    const data = this.getUserData(userId);
    const newEntry = {
      id: 'entry_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
      date: entryData.date || new Date().toISOString().split('T')[0],
      category: entryData.category || 'VLSI',
      topic: entryData.topic || '',
      hours: parseFloat(entryData.hours) || 0,
      minutes: parseInt(entryData.minutes) || 0,
      status: entryData.status || 'Completed',
      notes: entryData.notes || '',
      rating: parseInt(entryData.rating) || 5,
      createdAt: Date.now()
    };
    data.entries.unshift(newEntry);
    this.saveUserData(data, userId);
    return newEntry;
  }

  deleteEntry(entryId, userId) {
    const data = this.getUserData(userId);
    data.entries = data.entries.filter(e => e.id !== entryId);
    this.saveUserData(data, userId);
  }

  // --- TARGET QUEUE ---
  getTargets(userId) {
    const data = this.getUserData(userId);
    return data.targets || [];
  }

  addTarget(title, userId) {
    const data = this.getUserData(userId);
    if (!data.targets) data.targets = [];
    const newTarget = {
      id: 'tgt_' + Date.now(),
      title: title.trim(),
      completed: false,
      createdAt: Date.now()
    };
    data.targets.unshift(newTarget);
    this.saveUserData(data, userId);
    return newTarget;
  }

  toggleTarget(targetId, userId) {
    const data = this.getUserData(userId);
    const item = (data.targets || []).find(t => t.id === targetId);
    if (item) {
      item.completed = !item.completed;
      this.saveUserData(data, userId);
    }
    return item;
  }

  deleteTarget(targetId, userId) {
    const data = this.getUserData(userId);
    data.targets = (data.targets || []).filter(t => t.id !== targetId);
    this.saveUserData(data, userId);
  }

  // --- MAJOR MILESTONES (SHARED COHORT BENCHMARKS) ---
  getMilestones() {
    const raw = localStorage.getItem('chanakya_milestones');
    if (!raw) return [];
    try {
      return JSON.parse(raw) || [];
    } catch (e) {
      return [];
    }
  }

  saveMilestones(milestones) {
    localStorage.setItem('chanakya_milestones', JSON.stringify(milestones));
  }

  addMilestone(title, ownerId, targetDate, progress = 0) {
    const list = this.getMilestones();
    const newMs = {
      id: 'ms_' + Date.now(),
      title: title.trim(),
      ownerId: ownerId || 'cohort',
      targetDate: targetDate || '',
      progress: parseInt(progress) || 0,
      createdAt: Date.now()
    };
    list.unshift(newMs);
    this.saveMilestones(list);
    return newMs;
  }

  updateMilestoneProgress(msId, newProgress) {
    const list = this.getMilestones();
    const target = list.find(m => m.id === msId);
    if (target) {
      target.progress = Math.min(100, Math.max(0, parseInt(newProgress) || 0));
      this.saveMilestones(list);
    }
    return target;
  }

  deleteMilestone(msId) {
    let list = this.getMilestones();
    list = list.filter(m => m.id !== msId);
    this.saveMilestones(list);
  }

  // --- CALENDAR NOTES & REMINDERS ---
  getCalendarNotes(userId) {
    const data = this.getUserData(userId);
    return data.calendarNotes || [];
  }

  addCalendarNote(noteData, userId) {
    const data = this.getUserData(userId);
    const newNote = {
      id: 'note_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
      date: noteData.date,
      title: noteData.title,
      details: noteData.details || '',
      category: noteData.category || 'General',
      priority: noteData.priority || 'Medium',
      completed: false,
      createdAt: Date.now()
    };
    if (!data.calendarNotes) data.calendarNotes = [];
    data.calendarNotes.push(newNote);
    this.saveUserData(data, userId);
    return newNote;
  }

  toggleCalendarNote(noteId, userId) {
    const data = this.getUserData(userId);
    const note = (data.calendarNotes || []).find(n => n.id === noteId);
    if (note) {
      note.completed = !note.completed;
      this.saveUserData(data, userId);
    }
    return note;
  }

  deleteCalendarNote(noteId, userId) {
    const data = this.getUserData(userId);
    data.calendarNotes = (data.calendarNotes || []).filter(n => n.id !== noteId);
    this.saveUserData(data, userId);
  }

  // --- STATS & STREAK ---
  getStats(userId) {
    const entries = this.getEntries(userId);
    const todayStr = new Date().toISOString().split('T')[0];
    
    let totalMinutes = 0;
    let todayMinutes = 0;
    const categoryMinutes = {};
    const categoryCounts = {};
    const daysStudiedSet = new Set();

    CATEGORIES.forEach(c => {
      categoryMinutes[c.id] = 0;
      categoryCounts[c.id] = 0;
    });

    entries.forEach(e => {
      const mins = (e.hours * 60) + e.minutes;
      totalMinutes += mins;
      daysStudiedSet.add(e.date);

      if (e.date === todayStr) {
        todayMinutes += mins;
      }

      if (categoryMinutes[e.category] !== undefined) {
        categoryMinutes[e.category] += mins;
        categoryCounts[e.category] += 1;
      } else {
        categoryMinutes['Others'] = (categoryMinutes['Others'] || 0) + mins;
        categoryCounts['Others'] = (categoryCounts['Others'] || 0) + 1;
      }
    });

    const streak = this.calculateStreak(Array.from(daysStudiedSet));

    return {
      totalHours: (totalMinutes / 60).toFixed(1),
      todayHours: (todayMinutes / 60).toFixed(1),
      totalEntries: entries.length,
      daysStudied: daysStudiedSet.size,
      currentStreak: streak.current,
      longestStreak: streak.longest,
      categoryMinutes,
      categoryCounts
    };
  }

  calculateStreak(uniqueDates) {
    if (!uniqueDates || uniqueDates.length === 0) return { current: 0, longest: 0 };
    const sorted = uniqueDates.sort((a, b) => new Date(b) - new Date(a));
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    const todayStr = today.toISOString().split('T')[0];
    const yesterdayStr = yesterday.toISOString().split('T')[0];

    let current = 0;
    let longest = 0;

    const hasToday = sorted.includes(todayStr);
    const hasYesterday = sorted.includes(yesterdayStr);

    if (hasToday || hasYesterday) {
      let checkDate = hasToday ? new Date(today) : new Date(yesterday);
      while (true) {
        const dStr = checkDate.toISOString().split('T')[0];
        if (sorted.includes(dStr)) {
          current++;
          checkDate.setDate(checkDate.getDate() - 1);
        } else {
          break;
        }
      }
    }

    const datesAsc = uniqueDates.map(d => new Date(d)).sort((a, b) => a - b);
    if (datesAsc.length > 0) {
      let tempCount = 1;
      longest = 1;
      for (let i = 1; i < datesAsc.length; i++) {
        const diffDays = Math.round((datesAsc[i] - datesAsc[i - 1]) / (1000 * 60 * 60 * 24));
        if (diffDays === 1) {
          tempCount++;
          if (tempCount > longest) longest = tempCount;
        } else if (diffDays > 1) {
          tempCount = 1;
        }
      }
    }

    return { current, longest: Math.max(longest, current) };
  }

  // --- BACKUP & RESTORE ---
  exportAllData() {
    const exportData = {
      version: '2.0',
      exportedAt: new Date().toISOString(),
      members: this.getMembers(),
      milestones: this.getMilestones(),
      userData: {}
    };
    exportData.members.forEach(m => {
      exportData.userData[m.id] = this.getUserData(m.id);
    });
    return JSON.stringify(exportData, null, 2);
  }

  importAllData(jsonString) {
    try {
      const parsed = JSON.parse(jsonString);
      if (parsed.members && parsed.userData) {
        localStorage.setItem('chanakya_members', JSON.stringify(parsed.members));
        if (parsed.milestones) localStorage.setItem('chanakya_milestones', JSON.stringify(parsed.milestones));
        Object.keys(parsed.userData).forEach(uid => {
          localStorage.setItem(`chanakya_data_${uid}`, JSON.stringify(parsed.userData[uid]));
        });
        return true;
      }
      return false;
    } catch (e) {
      return false;
    }
  }
}

// --- 5. INTERACTIVE CALENDAR ---
class StudyCalendar {
  constructor(storage) {
    this.storage = storage;
    this.currentDate = new Date();
    this.selectedDateStr = null;
    this.monthNames = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"
    ];
  }

  init() {
    this.render();
    const prevBtn = document.getElementById('cal-prev-month');
    const nextBtn = document.getElementById('cal-next-month');
    const todayBtn = document.getElementById('cal-today-btn');

    if (prevBtn) prevBtn.onclick = () => { this.currentDate.setMonth(this.currentDate.getMonth() - 1); this.render(); };
    if (nextBtn) nextBtn.onclick = () => { this.currentDate.setMonth(this.currentDate.getMonth() + 1); this.render(); };
    if (todayBtn) todayBtn.onclick = () => { this.currentDate = new Date(); this.render(); };
  }

  render() {
    const year = this.currentDate.getFullYear();
    const month = this.currentDate.getMonth();

    const monthLabel = document.getElementById('cal-month-year-label');
    if (monthLabel) monthLabel.textContent = `${this.monthNames[month]} ${year}`;

    const grid = document.getElementById('calendar-grid');
    if (!grid) return;
    grid.innerHTML = '';

    const firstDayIndex = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();

    const todayStr = new Date().toISOString().split('T')[0];
    const user = this.storage.getCurrentUser();
    const entries = this.storage.getEntries(user.id);
    const notes = this.storage.getCalendarNotes(user.id);

    const entriesByDate = {};
    entries.forEach(e => {
      if (!entriesByDate[e.date]) entriesByDate[e.date] = [];
      entriesByDate[e.date].push(e);
    });

    const notesByDate = {};
    notes.forEach(n => {
      if (!notesByDate[n.date]) notesByDate[n.date] = [];
      notesByDate[n.date].push(n);
    });

    for (let i = firstDayIndex - 1; i >= 0; i--) {
      const dayNum = daysInPrevMonth - i;
      const prevDate = new Date(year, month - 1, dayNum);
      const dateStr = prevDate.toISOString().split('T')[0];
      grid.appendChild(this.createCell(dayNum, dateStr, true, entriesByDate[dateStr], notesByDate[dateStr]));
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const isToday = (dateStr === todayStr);
      grid.appendChild(this.createCell(day, dateStr, false, entriesByDate[dateStr], notesByDate[dateStr], isToday));
    }

    const totalCells = firstDayIndex + daysInMonth;
    const nextDaysCount = (7 - (totalCells % 7)) % 7;
    for (let day = 1; day <= nextDaysCount; day++) {
      const nextDate = new Date(year, month + 1, day);
      const dateStr = nextDate.toISOString().split('T')[0];
      grid.appendChild(this.createCell(day, dateStr, true, entriesByDate[dateStr], notesByDate[dateStr]));
    }
  }

  createCell(dayNum, dateStr, isOtherMonth, dayEntries = [], dayNotes = [], isToday = false) {
    const cell = document.createElement('div');
    cell.className = `calendar-day-cell p-2 rounded-xl border flex flex-col justify-between cursor-pointer transition-all ${
      isOtherMonth ? 'opacity-35' : ''
    } ${isToday ? 'calendar-today ring-2 ring-amber-500/50' : ''}`;

    const top = document.createElement('div');
    top.className = 'flex items-center justify-between mb-1';
    top.innerHTML = `<span class="text-xs font-semibold ${isToday ? 'px-2 py-0.5 rounded-full bg-amber-500 text-gray-950 font-bold' : ''}">${dayNum}</span>`;

    if (dayNotes.length > 0) {
      top.innerHTML += `<span class="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-500 font-bold">🔔 ${dayNotes.length}</span>`;
    }
    cell.appendChild(top);

    const body = document.createElement('div');
    body.className = 'space-y-1';
    if (dayEntries.length > 0) {
      let totalMins = 0;
      dayEntries.forEach(e => totalMins += (e.hours * 60) + e.minutes);
      body.innerHTML = `
        <div class="text-[10px] font-mono-code text-amber-500 font-bold truncate">
          ${(totalMins / 60).toFixed(1)} hrs
        </div>
      `;
      const dots = document.createElement('div');
      dots.className = 'flex flex-wrap gap-1';
      const loggedCats = [...new Set(dayEntries.map(e => e.category))];
      loggedCats.forEach(cId => {
        const cat = CATEGORIES.find(c => c.id === cId) || { color: '#94a3b8' };
        dots.innerHTML += `<span class="w-2 h-2 rounded-full" style="background-color: ${cat.color}" title="${cId}"></span>`;
      });
      body.appendChild(dots);
    } else if (dayNotes.length > 0) {
      body.innerHTML = `<p class="text-[10px] text-amber-500/90 italic truncate">${escapeHtml(dayNotes[0].title)}</p>`;
    }
    cell.appendChild(body);

    cell.onclick = () => this.openDayModal(dateStr, dayEntries, dayNotes);
    return cell;
  }

  openDayModal(dateStr, entries = [], notes = []) {
    this.selectedDateStr = dateStr;
    const modal = document.getElementById('day-detail-modal');
    if (!modal) return;

    const formatted = new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', {
      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    });
    const titleEl = document.getElementById('modal-day-title');
    if (titleEl) titleEl.textContent = formatted;

    const noteDateInput = document.getElementById('new-note-date');
    if (noteDateInput) noteDateInput.value = dateStr;

    this.renderEntriesInModal(entries, dateStr);
    this.renderNotesInModal(notes, dateStr);

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    if (window.lucide) window.lucide.createIcons();
  }

  renderEntriesInModal(entries, dateStr) {
    const list = document.getElementById('modal-day-entries-list');
    if (!list) return;
    list.innerHTML = '';

    if (!entries || entries.length === 0) {
      list.innerHTML = '<div class="p-3 rounded-xl border border-dashed text-center opacity-60 text-xs">No study records logged for this day.</div>';
      return;
    }

    entries.forEach(e => {
      const cat = CATEGORIES.find(c => c.id === e.category) || { bgClass: 'badge-others' };
      const card = document.createElement('div');
      card.className = 'glass-panel p-3 rounded-xl flex items-start justify-between space-x-3';
      card.innerHTML = `
        <div class="flex-1">
          <div class="flex items-center space-x-2 mb-1">
            <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full ${cat.bgClass}">${e.category}</span>
            <span class="text-xs text-amber-500 font-mono-code font-bold">${e.hours}h ${e.minutes}m</span>
            <span class="text-[10px] px-1.5 py-0.2 rounded border opacity-75">${e.status}</span>
          </div>
          <h4 class="text-xs font-semibold">${escapeHtml(e.topic)}</h4>
          ${e.notes ? `<p class="text-[11px] opacity-75 mt-1">${escapeHtml(e.notes)}</p>` : ''}
        </div>
        <button class="delete-day-log-btn opacity-60 hover:opacity-100 hover:text-red-500 p-1 rounded" title="Delete">
          <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
        </button>
      `;

      card.querySelector('.delete-day-log-btn').onclick = () => {
        if (confirm('Delete this study log?')) {
          const user = this.storage.getCurrentUser();
          this.storage.deleteEntry(e.id, user.id);
          window.app.refreshUI();
          this.render();
          const refreshed = this.storage.getEntries(user.id).filter(item => item.date === dateStr);
          const notesRefreshed = this.storage.getCalendarNotes(user.id).filter(item => item.date === dateStr);
          this.openDayModal(dateStr, refreshed, notesRefreshed);
        }
      };

      list.appendChild(card);
    });
  }

  renderNotesInModal(notes, dateStr) {
    const list = document.getElementById('modal-day-notes-list');
    if (!list) return;
    list.innerHTML = '';

    if (!notes || notes.length === 0) {
      list.innerHTML = '<div class="p-3 rounded-xl border border-dashed text-center opacity-60 text-xs">No key reminders or notes added for this date.</div>';
      return;
    }

    notes.forEach(n => {
      const card = document.createElement('div');
      card.className = `glass-panel p-2.5 rounded-xl ${n.completed ? 'opacity-50' : ''} flex items-start justify-between space-x-2.5`;
      card.innerHTML = `
        <div class="flex items-start space-x-2 flex-1">
          <input type="checkbox" class="toggle-cb mt-1 rounded text-amber-500 cursor-pointer" ${n.completed ? 'checked' : ''}>
          <div>
            <span class="text-[10px] font-bold px-1.5 py-0.5 rounded ${n.priority === 'High' ? 'bg-red-500/20 text-red-500' : 'bg-amber-500/20 text-amber-500'}">${n.priority}</span>
            <span class="text-xs font-semibold ml-1 ${n.completed ? 'line-through opacity-50' : ''}">${escapeHtml(n.title)}</span>
            ${n.details ? `<p class="text-[11px] opacity-75 mt-0.5">${escapeHtml(n.details)}</p>` : ''}
          </div>
        </div>
        <button class="delete-note-btn opacity-60 hover:opacity-100 hover:text-red-500 p-1" title="Delete">
          <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
        </button>
      `;

      card.querySelector('.toggle-cb').onchange = () => {
        const user = this.storage.getCurrentUser();
        this.storage.toggleCalendarNote(n.id, user.id);
        this.render();
        const refreshed = this.storage.getCalendarNotes(user.id).filter(item => item.date === dateStr);
        this.renderNotesInModal(refreshed, dateStr);
      };

      card.querySelector('.delete-note-btn').onclick = () => {
        const user = this.storage.getCurrentUser();
        this.storage.deleteCalendarNote(n.id, user.id);
        this.render();
        const refreshed = this.storage.getCalendarNotes(user.id).filter(item => item.date === dateStr);
        this.renderNotesInModal(refreshed, dateStr);
      };

      list.appendChild(card);
    });
  }
}

// --- 6. PDF EXPORT MODULE (INCLUDING MILESTONES & LOGS) ---
class PDFExporter {
  constructor(storage) {
    this.storage = storage;
  }

  init() {
    const exportBtn = document.getElementById('export-pdf-nav-btn');
    const closeBtn = document.getElementById('close-pdf-modal-btn');
    const downloadBtn = document.getElementById('download-pdf-btn');
    const printBtn = document.getElementById('print-pdf-btn');
    const filterCat = document.getElementById('pdf-filter-category');
    const filterRange = document.getElementById('pdf-filter-range');

    if (exportBtn) exportBtn.onclick = () => this.openExportModal();
    if (closeBtn) closeBtn.onclick = () => document.getElementById('pdf-modal').classList.add('hidden');
    if (filterCat) filterCat.onchange = () => this.generatePreview();
    if (filterRange) filterRange.onchange = () => this.generatePreview();
    if (downloadBtn) downloadBtn.onclick = () => this.downloadPDF();
    if (printBtn) printBtn.onclick = () => window.print();
  }

  openExportModal() {
    const modal = document.getElementById('pdf-modal');
    if (modal) {
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      this.generatePreview();
      if (window.lucide) window.lucide.createIcons();
    }
  }

  generatePreview() {
    const container = document.getElementById('pdf-preview-content');
    if (!container) return;

    const user = this.storage.getCurrentUser();
    let entries = this.storage.getEntries(user.id);
    const notes = this.storage.getCalendarNotes(user.id);
    const milestones = this.storage.getMilestones();

    const catVal = document.getElementById('pdf-filter-category')?.value || 'ALL';
    const rangeVal = document.getElementById('pdf-filter-range')?.value || 'ALL';

    if (catVal !== 'ALL') entries = entries.filter(e => e.category === catVal);

    const now = new Date();
    if (rangeVal === '7D') {
      const d7 = new Date(); d7.setDate(d7.getDate() - 7);
      entries = entries.filter(e => e.date >= d7.toISOString().split('T')[0]);
    } else if (rangeVal === '30D') {
      const d30 = new Date(); d30.setDate(d30.getDate() - 30);
      entries = entries.filter(e => e.date >= d30.toISOString().split('T')[0]);
    } else if (rangeVal === 'THIS_MONTH') {
      const ym = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
      entries = entries.filter(e => e.date.startsWith(ym));
    }

    let totalMinutes = 0;
    const catHours = {};
    CATEGORIES.forEach(c => catHours[c.id] = 0);
    entries.forEach(e => {
      const m = (e.hours * 60) + e.minutes;
      totalMinutes += m;
      if (catHours[e.category] !== undefined) catHours[e.category] += m;
    });

    const quote = CHANAKYA_QUOTES[Math.floor(Math.random() * CHANAKYA_QUOTES.length)];

    container.innerHTML = `
      <div id="pdf-document" class="p-8 bg-white text-gray-900 font-sans" style="max-width: 850px; margin: 0 auto; min-height: 900px;">
        <div class="border-b-2 border-amber-500 pb-4 mb-5 flex justify-between items-start">
          <div>
            <div class="flex items-center space-x-2">
              <span class="text-xs uppercase tracking-widest text-amber-600 font-bold">Chanakya Cohort OS</span>
            </div>
            <h1 class="text-2xl font-bold text-gray-900 font-serif mt-1">Study Progress & Milestones Dossier</h1>
            <p class="text-xs text-gray-500">Comprehensive log of conceptual study, problem solving, and project milestones</p>
          </div>
          <div class="text-right">
            <span class="text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200 px-3 py-1 rounded-lg inline-block">
              ${escapeHtml(user.name)} (${escapeHtml(user.dept || 'Cohort Teammate')})
            </span>
            <p class="text-[10px] text-gray-400 mt-1">Generated: ${new Date().toLocaleDateString()}</p>
          </div>
        </div>

        <div class="mb-5 p-3 rounded-lg bg-amber-50/50 border-l-4 border-amber-500">
          <p class="text-xs text-amber-900 font-serif italic mb-1">"${escapeHtml(quote.sanskrit)}"</p>
          <p class="text-[11px] text-gray-700">"${escapeHtml(quote.english)}" — <span class="font-semibold text-amber-800">Chanakya Neeti</span></p>
        </div>

        <div class="grid grid-cols-4 gap-3 mb-5">
          <div class="p-3 bg-gray-50 rounded-lg border border-gray-200 text-center">
            <span class="text-[10px] uppercase font-bold text-gray-500 block">Total Hours</span>
            <span class="text-xl font-bold text-amber-600 font-mono">${(totalMinutes / 60).toFixed(1)} hrs</span>
          </div>
          <div class="p-3 bg-gray-50 rounded-lg border border-gray-200 text-center">
            <span class="text-[10px] uppercase font-bold text-gray-500 block">Sessions</span>
            <span class="text-xl font-bold text-gray-800 font-mono">${entries.length}</span>
          </div>
          <div class="p-3 bg-gray-50 rounded-lg border border-gray-200 text-center">
            <span class="text-[10px] uppercase font-bold text-gray-500 block">Scope</span>
            <span class="text-xs font-bold text-gray-700 block mt-1">${catVal}</span>
          </div>
          <div class="p-3 bg-gray-50 rounded-lg border border-gray-200 text-center">
            <span class="text-[10px] uppercase font-bold text-gray-500 block">Date Range</span>
            <span class="text-xs font-bold text-gray-700 block mt-1">${rangeVal}</span>
          </div>
        </div>

        <!-- Major Milestones Section in PDF -->
        ${milestones.length > 0 ? `
          <div class="mb-5 p-3 bg-gray-50 rounded-lg border border-gray-200">
            <h3 class="text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Major Benchmarks & Milestones</h3>
            <div class="grid grid-cols-2 gap-2 text-xs">
              ${milestones.map(m => `
                <div class="p-2 bg-white rounded border border-gray-200">
                  <div class="flex justify-between items-center mb-1">
                    <span class="font-bold text-gray-900">${escapeHtml(m.title)}</span>
                    <span class="font-mono font-bold text-amber-600">${m.progress}%</span>
                  </div>
                  <div style="background:#e2e8f0; height:5px; border-radius:999px; overflow:hidden;">
                    <div style="background:#f59e0b; width:${m.progress}%; height:100%;"></div>
                  </div>
                  <span class="text-[10px] text-gray-500 mt-1 block">Due: ${m.targetDate || 'Ongoing'}</span>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <div class="mb-5">
          <h3 class="text-xs font-bold text-gray-800 uppercase tracking-wider mb-2">Detailed Study Log</h3>
          <table class="w-full text-left text-xs border border-gray-200 rounded-lg overflow-hidden">
            <thead class="bg-gray-100 text-gray-700 uppercase text-[10px] font-bold">
              <tr>
                <th class="p-2 border-r border-gray-200">Date</th>
                <th class="p-2 border-r border-gray-200">Area</th>
                <th class="p-2 border-r border-gray-200">Topic Covered</th>
                <th class="p-2 border-r border-gray-200 text-center">Duration</th>
                <th class="p-2 border-r border-gray-200">Status</th>
                <th class="p-2">Notes / Formulas</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-200">
              ${entries.length === 0 ? `
                <tr><td colspan="6" class="p-4 text-center text-gray-400">No records found. Add your first study log!</td></tr>
              ` : entries.map((e, idx) => `
                <tr class="${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}">
                  <td class="p-2 font-mono text-[11px] border-r border-gray-200 whitespace-nowrap">${e.date}</td>
                  <td class="p-2 border-r border-gray-200 whitespace-nowrap font-bold text-gray-800">${e.category}</td>
                  <td class="p-2 font-medium border-r border-gray-200 text-gray-900">${escapeHtml(e.topic)}</td>
                  <td class="p-2 text-center font-mono font-semibold border-r border-gray-200 whitespace-nowrap">${e.hours}h ${e.minutes}m</td>
                  <td class="p-2 border-r border-gray-200 whitespace-nowrap text-[10px] font-semibold text-gray-700">${e.status}</td>
                  <td class="p-2 text-gray-600 text-[11px]">${escapeHtml(e.notes) || '-'}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>

        ${notes.length > 0 ? `
          <div class="mb-5 p-3 bg-amber-50/40 rounded-lg border border-amber-200">
            <h3 class="text-xs font-bold text-amber-900 uppercase tracking-wider mb-2">Calendar Reminders & Key Notes</h3>
            <div class="space-y-1 text-xs">
              ${notes.slice(0, 6).map(n => `
                <div class="flex items-center justify-between bg-white p-1.5 rounded border border-amber-200">
                  <span class="font-mono text-amber-800 font-bold">${n.date}</span>
                  <span class="font-semibold text-gray-800">${escapeHtml(n.title)}</span>
                  <span class="text-[10px] font-bold text-amber-700 uppercase px-1.5 py-0.5 rounded bg-amber-100">${n.priority}</span>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <div class="mt-8 pt-3 border-t border-gray-200 flex justify-between text-[10px] text-gray-400">
          <span>Chanakya Study OS</span>
          <span class="font-serif italic">"उद्यमेन हि सिध्यन्ति कार्याणि न मनोरथैः"</span>
        </div>
      </div>
    `;
  }

  downloadPDF() {
    const el = document.getElementById('pdf-document');
    if (!el) return;
    const user = this.storage.getCurrentUser();
    const btn = document.getElementById('download-pdf-btn');
    if (btn) btn.innerText = 'Generating...';

    const opt = {
      margin: 10,
      filename: `Chanakya_Report_${user.name.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    if (window.html2pdf) {
      window.html2pdf().set(opt).from(el).save().then(() => {
        if (btn) btn.innerText = 'Download PDF';
        if (window.app) window.app.showToast('PDF downloaded successfully!', 'success');
      }).catch(() => {
        window.print();
        if (btn) btn.innerText = 'Download PDF';
      });
    } else {
      window.print();
      if (btn) btn.innerText = 'Download PDF';
    }
  }
}

// --- 7. MAIN APP CONTROLLER ---
class App {
  constructor() {
    this.storage = new StorageManager();
    this.calendar = new StudyCalendar(this.storage);
    this.pdf = new PDFExporter(this.storage);
    this.activeFilter = 'ALL';
    this.searchQuery = '';
    this.quoteIdx = Math.floor(Math.random() * CHANAKYA_QUOTES.length);
    this.currentTheme = localStorage.getItem('chanakya_theme') || 'royal';
    this.catChart = null;
    this.weekChart = null;
  }

  init() {
    this.initTheme();
    this.setupTabs();
    this.setupMembers();
    this.setupQuote();
    this.setupForms();
    this.setupFilters();
    this.setupModals();
    this.setupBackup();

    this.calendar.init();
    this.pdf.init();
    this.refreshUI();
  }

  // --- THEME MANAGER ---
  initTheme() {
    this.applyTheme(this.currentTheme, false);

    const themeBtn = document.getElementById('theme-selector-btn');
    const themeMenu = document.getElementById('theme-dropdown-menu');

    if (themeBtn && themeMenu) {
      themeBtn.onclick = (e) => {
        e.stopPropagation();
        themeMenu.classList.toggle('hidden');
      };
      document.addEventListener('click', () => {
        if (!themeMenu.classList.contains('hidden')) themeMenu.classList.add('hidden');
      });
    }

    document.querySelectorAll('.theme-option').forEach(btn => {
      btn.onclick = () => {
        this.applyTheme(btn.dataset.theme, true);
        if (themeMenu) themeMenu.classList.add('hidden');
      };
    });
  }

  applyTheme(themeKey, showToast = true) {
    if (!THEMES[themeKey]) themeKey = 'royal';
    this.currentTheme = themeKey;
    document.documentElement.setAttribute('data-theme', themeKey);
    localStorage.setItem('chanakya_theme', themeKey);

    const theme = THEMES[themeKey];
    const nameEl = document.getElementById('theme-name');
    const iconEl = document.getElementById('theme-icon');
    if (nameEl) nameEl.textContent = theme.name;
    if (iconEl) iconEl.textContent = theme.icon;

    this.renderCharts();
    if (showToast) {
      this.showToast(`Switched to ${theme.icon} ${theme.name} theme!`, 'info');
    }
  }

  // --- MEMBERS & COHORT SWITCHER (DROPDOWN) ---
  // --- MEMBERS & COHORT SWITCHER (DROPDOWN) ---
  setupMembers() {
    const userBtn = document.getElementById('current-user-btn');
    const nameEl = document.getElementById('current-user-name');
    const roleEl = document.getElementById('current-user-role');
    const avatarEl = document.getElementById('current-user-avatar');
    const menu = document.getElementById('user-dropdown-menu');
    const list = document.getElementById('members-dropdown-list');
    const msOwnerSelect = document.getElementById('ms-owner-select');
    const members = this.storage.getMembers();
    const currentUser = this.storage.getCurrentUser();
    // Update Dropdown Header Info
    if (nameEl) nameEl.textContent = currentUser.name;
    if (roleEl) roleEl.textContent = currentUser.dept || 'Team Member';
    if (avatarEl) {
      avatarEl.textContent = currentUser.avatar || currentUser.name.substring(0, 2).toUpperCase();
      avatarEl.style.backgroundColor = currentUser.color || '#f59e0b';
    }
    // Dropdown toggle
    if (userBtn && menu) {
      userBtn.onclick = (e) => {
        e.stopPropagation();
        menu.classList.toggle('hidden');
      };
      document.addEventListener('click', () => {
        if (!menu.classList.contains('hidden')) menu.classList.add('hidden');
      });
    }

    // Dropdown toggle
    if (userBtn && menu) {
      userBtn.onclick = (e) => {
        e.stopPropagation();
        menu.classList.toggle('hidden');
      };
      document.addEventListener('click', () => {
        if (!menu.classList.contains('hidden')) menu.classList.add('hidden');
      });
    }

    // Populate Members Dropdown List
    if (list) {
      list.innerHTML = '';
      members.forEach(m => {
        const item = document.createElement('div');
        const isActive = (m.id === currentUser.id);
        item.className = `flex items-center justify-between p-2 rounded-xl cursor-pointer transition-colors ${
          isActive ? 'bg-amber-500/20 text-amber-500 font-bold' : 'hover:bg-amber-500/10'
        }`;
        item.innerHTML = `
          <div class="flex items-center space-x-2.5">
            <span class="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold text-gray-950 shadow" style="background-color: ${m.color}">
              ${m.avatar || m.name.substring(0, 2).toUpperCase()}
            </span>
            <div class="text-left">
              <p class="text-xs leading-none">${escapeHtml(m.name)}</p>
              <p class="text-[9px] opacity-60 mt-0.5">${escapeHtml(m.dept || 'Member')}</p>
            </div>
          </div>
          ${isActive ? '<span class="text-xs text-amber-500 font-bold">●</span>' : ''}
        `;
        item.onclick = () => {
          this.storage.setCurrentUser(m.id);
          this.setupMembers();
          this.refreshUI();
          if (menu) menu.classList.add('hidden');
          this.showToast(`Active Teammate: ${m.name}`, 'info');
        };
        list.appendChild(item);
      });
    }

    // Populate Milestone Owner Select
    if (msOwnerSelect) {
      msOwnerSelect.innerHTML = `<option value="cohort">Joint Cohort Effort</option>`;
      members.forEach(m => {
        const opt = document.createElement('option');
        opt.value = m.id;
        opt.textContent = m.name;
        msOwnerSelect.appendChild(opt);
      });
    }

    // Update active label
    const activeLabel = document.getElementById('active-member-status-label');
    if (activeLabel) activeLabel.textContent = `Active: ${currentUser.name}`;
  }

  setupTabs() {
    document.querySelectorAll('.nav-tab-btn').forEach(btn => {
      btn.onclick = () => this.switchTab(btn.dataset.tab);
    });
  }

  switchTab(tabName) {
    document.querySelectorAll('.tab-content-panel').forEach(p => p.classList.add('hidden'));
    const panel = document.getElementById(`panel-${tabName}`);
    if (panel) {
      panel.classList.remove('hidden');
      panel.classList.add('animate-fade-in');
    }

    document.querySelectorAll('.nav-tab-btn').forEach(btn => {
      if (btn.dataset.tab === tabName) {
        btn.classList.add('bg-amber-500/20', 'text-amber-500', 'border-amber-500/40');
        btn.classList.remove('border-transparent');
      } else {
        btn.classList.remove('bg-amber-500/20', 'text-amber-500', 'border-amber-500/40');
        btn.classList.add('border-transparent');
      }
    });

    if (tabName === 'calendar') this.calendar.render();
    if (tabName === 'analytics') this.renderCharts();
    if (window.lucide) window.lucide.createIcons();
  }

  setupQuote() {
    this.renderQuote();
    const btn = document.getElementById('next-quote-btn');
    if (btn) {
      btn.onclick = () => {
        this.quoteIdx = (this.quoteIdx + 1) % CHANAKYA_QUOTES.length;
        this.renderQuote();
      };
    }
  }

  renderQuote() {
    const q = CHANAKYA_QUOTES[this.quoteIdx];
    document.getElementById('chanakya-sanskrit').textContent = `"${q.sanskrit}"`;
    document.getElementById('chanakya-english').textContent = `"${q.english}"`;
    document.getElementById('chanakya-context').textContent = q.context;
    document.getElementById('chanakya-theme').textContent = q.theme;
  }

  setupFilters() {
    const chips = document.getElementById('category-filter-chips');
    if (chips) {
      chips.innerHTML = '';
      const allBtn = document.createElement('button');
      allBtn.className = 'filter-chip px-2.5 py-1 rounded-full text-xs font-bold bg-amber-500 text-gray-950';
      allBtn.textContent = 'All Subjects';
      allBtn.onclick = () => { this.activeFilter = 'ALL'; this.updateChips(); this.renderEntries(); };
      chips.appendChild(allBtn);

      CATEGORIES.forEach(c => {
        const b = document.createElement('button');
        b.className = 'filter-chip px-2.5 py-1 rounded-full text-xs font-medium glass-panel';
        b.textContent = c.name;
        b.onclick = () => { this.activeFilter = c.id; this.updateChips(); this.renderEntries(); };
        chips.appendChild(b);
      });
    }

    const search = document.getElementById('entries-search-input');
    if (search) {
      search.oninput = (e) => {
        this.searchQuery = e.target.value.toLowerCase().trim();
        this.renderEntries();
      };
    }
  }

  updateChips() {
    document.querySelectorAll('.filter-chip').forEach(c => {
      const isAll = c.textContent === 'All Subjects' && this.activeFilter === 'ALL';
      const isCat = c.textContent === this.activeFilter;
      if (isAll || isCat) {
        c.className = 'filter-chip px-2.5 py-1 rounded-full text-xs font-bold bg-amber-500 text-gray-950';
      } else {
        c.className = 'filter-chip px-2.5 py-1 rounded-full text-xs font-medium glass-panel';
      }
    });
  }

  setupModals() {
    // Add Entry Modal
    const addModal = document.getElementById('add-entry-modal');
    const openAddBtn = document.getElementById('open-add-entry-btn');
    const closeAddBtn = document.getElementById('close-add-entry-modal-btn');
    const openLog = (date = null) => {
      if (addModal) {
        addModal.classList.remove('hidden');
        addModal.classList.add('flex');
        const dt = document.getElementById('entry-date');
        if (dt) dt.value = date || new Date().toISOString().split('T')[0];
      }
    };
    if (openAddBtn) openAddBtn.onclick = () => openLog();
    if (closeAddBtn && addModal) closeAddBtn.onclick = () => addModal.classList.add('hidden');

    // Calendar Day Detail Modal
    const dayModal = document.getElementById('day-detail-modal');
    const closeDayBtn = document.getElementById('close-day-detail-modal-btn');
    if (closeDayBtn && dayModal) closeDayBtn.onclick = () => dayModal.classList.add('hidden');

    const modalAddLog = document.getElementById('modal-add-entry-for-day-btn');
    if (modalAddLog) {
      modalAddLog.onclick = () => {
        if (dayModal) dayModal.classList.add('hidden');
        openLog(this.calendar.selectedDateStr);
      };
    }

    // Milestone Modal
    const msModal = document.getElementById('milestone-modal');
    const openMsBtn = document.getElementById('open-milestone-modal-btn');
    const closeMsBtn = document.getElementById('close-milestone-modal-btn');
    if (openMsBtn && msModal) openMsBtn.onclick = () => { msModal.classList.remove('hidden'); msModal.classList.add('flex'); };
    if (closeMsBtn && msModal) closeMsBtn.onclick = () => msModal.classList.add('hidden');

    // Enroll Member Modal
    const enrollModal = document.getElementById('enroll-member-modal');
    const openEnrollBtn = document.getElementById('open-enroll-modal-btn');
    const closeEnrollBtn = document.getElementById('close-enroll-modal-btn');
    if (openEnrollBtn && enrollModal) openEnrollBtn.onclick = () => { enrollModal.classList.remove('hidden'); enrollModal.classList.add('flex'); };
    if (closeEnrollBtn && enrollModal) closeEnrollBtn.onclick = () => enrollModal.classList.add('hidden');
  }

  setupForms() {
    // 1. Add Entry Form
    const entryForm = document.getElementById('add-entry-form');
    if (entryForm) {
      entryForm.onsubmit = (e) => {
        e.preventDefault();
        const user = this.storage.getCurrentUser();
        const newEntry = {
          date: document.getElementById('entry-date').value,
          category: document.getElementById('entry-category').value,
          topic: document.getElementById('entry-topic').value,
          hours: parseFloat(document.getElementById('entry-hours').value) || 0,
          minutes: parseInt(document.getElementById('entry-minutes').value) || 0,
          status: document.getElementById('entry-status').value,
          notes: document.getElementById('entry-notes').value,
          rating: parseInt(document.getElementById('entry-rating')?.value) || 5
        };
        this.storage.addEntry(newEntry, user.id);
        entryForm.reset();
        document.getElementById('entry-date').value = new Date().toISOString().split('T')[0];

        const modal = document.getElementById('add-entry-modal');
        if (modal) modal.classList.add('hidden');

        this.refreshUI();
        this.showToast(`Logged ${newEntry.hours}h for ${newEntry.category}!`, 'success');
        if (window.confetti) window.confetti({ particleCount: 35, spread: 50 });
      };
    }

    // 2. Add Milestone Form
    const msForm = document.getElementById('new-milestone-form');
    if (msForm) {
      msForm.onsubmit = (e) => {
        e.preventDefault();
        const title = document.getElementById('ms-title-input').value;
        const owner = document.getElementById('ms-owner-select').value;
        const date = document.getElementById('ms-date-input').value;
        const progress = document.getElementById('ms-progress-range').value;

        this.storage.addMilestone(title, owner, date, progress);
        msForm.reset();
        document.getElementById('ms-progress-val').textContent = '0';
        document.getElementById('milestone-modal').classList.add('hidden');

        this.renderMilestones();
        this.showToast('Major milestone created!', 'success');
      };
    }

    // 3. Add Target Form
    const tgtForm = document.getElementById('add-target-form');
    if (tgtForm) {
      tgtForm.onsubmit = (e) => {
        e.preventDefault();
        const input = document.getElementById('new-target-input');
        if (input && input.value.trim()) {
          const user = this.storage.getCurrentUser();
          this.storage.addTarget(input.value, user.id);
          input.value = '';
          this.renderTargets();
          this.showToast('Goal added to Target Queue', 'info');
        }
      };
    }

    // 4. Enroll Member Form
    const enrollForm = document.getElementById('enroll-member-form');
    if (enrollForm) {
      enrollForm.onsubmit = (e) => {
        e.preventDefault();
        const name = document.getElementById('new-member-name').value;
        const dept = document.getElementById('new-member-dept').value;
        const color = document.querySelector('input[name="memberColor"]:checked')?.value || '#f59e0b';

        const newMem = this.storage.enrollMember(name, dept, color);
        enrollForm.reset();
        document.getElementById('enroll-member-modal').classList.add('hidden');

        this.setupMembers();
        this.refreshUI();
        this.showToast(`Enrolled ${newMem.name} into Cohort!`, 'success');
      };
    }

    // 5. Calendar Note Form
    const noteForm = document.getElementById('add-calendar-note-form');
    if (noteForm) {
      noteForm.onsubmit = (e) => {
        e.preventDefault();
        const user = this.storage.getCurrentUser();
        const date = document.getElementById('new-note-date').value;
        const newNote = {
          date: date,
          title: document.getElementById('new-note-title').value,
          details: document.getElementById('new-note-details').value,
          category: document.getElementById('new-note-category').value,
          priority: document.getElementById('new-note-priority').value
        };
        this.storage.addCalendarNote(newNote, user.id);
        noteForm.reset();
        document.getElementById('new-note-date').value = date;

        this.calendar.render();
        const refreshed = this.storage.getCalendarNotes(user.id).filter(item => item.date === date);
        this.calendar.renderNotesInModal(refreshed, date);
        this.showToast('Note added to calendar!', 'info');
      };
    }
  }

  setupBackup() {
    const backupBtn = document.getElementById('backup-json-btn');
    const importBtn = document.getElementById('import-json-btn');
    const fileInput = document.getElementById('import-json-file-input');

    if (backupBtn) {
      backupBtn.onclick = () => {
        const str = this.storage.exportAllData();
        const blob = new Blob([str], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `Chanakya_Cohort_Backup_${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        this.showToast('Backup JSON downloaded!', 'success');
      };
    }

    if (importBtn && fileInput) {
      importBtn.onclick = () => fileInput.click();
      fileInput.onchange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
          if (this.storage.importAllData(ev.target.result)) {
            this.setupMembers();
            this.refreshUI();
            this.showToast('Backup restored successfully!', 'success');
          } else {
            alert('Invalid backup format.');
          }
        };
        reader.readAsText(file);
        fileInput.value = '';
      };
    }
  }

  refreshUI() {
    const user = this.storage.getCurrentUser();
    const stats = this.storage.getStats(user.id);

    document.getElementById('stat-total-hours').textContent = `${stats.totalHours} hrs`;
    document.getElementById('stat-today-hours').textContent = `${stats.todayHours} hrs`;
    document.getElementById('stat-streak').textContent = `${stats.currentStreak} Days`;
    document.getElementById('stat-total-sessions').textContent = `${stats.totalEntries}`;

    this.renderCategoryCards(stats);
    this.renderMilestones();
    this.renderTargets();
    this.renderEntries();
    this.calendar.render();
    this.renderCharts();

    if (window.lucide) window.lucide.createIcons();
  }

  renderCategoryCards(stats) {
    const container = document.getElementById('category-quick-cards');
    if (!container) return;
    container.innerHTML = '';

    CATEGORIES.forEach(c => {
      const mins = stats.categoryMinutes[c.id] || 0;
      const cnt = stats.categoryCounts[c.id] || 0;
      const card = document.createElement('div');
      card.className = `p-3 rounded-xl border glass-panel hover:border-amber-500/50 cursor-pointer transition-all ${
        this.activeFilter === c.id ? 'ring-2 ring-amber-500' : ''
      }`;
      card.innerHTML = `
        <div class="flex items-center justify-between mb-1.5">
          <span class="text-[11px] font-bold px-2 py-0.5 rounded-md ${c.bgClass}">${c.name}</span>
          <span class="text-[10px] opacity-60">${cnt} logs</span>
        </div>
        <div class="flex items-baseline justify-between">
          <p class="text-base font-bold font-mono-code">${(mins / 60).toFixed(1)} <span class="text-[10px] opacity-60 font-normal">hrs</span></p>
          <span class="w-2 h-2 rounded-full" style="background-color: ${c.color}"></span>
        </div>
      `;
      card.onclick = () => {
        this.activeFilter = (this.activeFilter === c.id) ? 'ALL' : c.id;
        this.updateChips();
        this.renderEntries();
      };
      container.appendChild(card);
    });
  }

  // --- RENDER MAJOR MILESTONES ---
  renderMilestones() {
    const container = document.getElementById('milestones-feed-list');
    if (!container) return;
    container.innerHTML = '';

    const list = this.storage.getMilestones();
    const members = this.storage.getMembers();

    if (list.length === 0) {
      container.innerHTML = `
        <div class="p-4 rounded-xl border border-dashed text-center opacity-60 text-xs">
          No active milestones yet. Click "+ Milestone" to declare your first key benchmark.
        </div>
      `;
      return;
    }

    list.forEach(m => {
      let leadName = 'Joint Cohort';
      if (m.ownerId !== 'cohort') {
        const mem = members.find(mem => mem.id === m.ownerId);
        if (mem) leadName = mem.name.split(' ')[0];
      }

      const card = document.createElement('div');
      card.className = 'glass-panel p-3 rounded-xl space-y-2';
      card.innerHTML = `
        <div class="flex items-center justify-between">
          <span class="text-xs font-bold">${escapeHtml(m.title)}</span>
          <span class="text-xs font-mono-code font-bold text-amber-500">${m.progress}%</span>
        </div>
        <div class="ms-progress-track">
          <div class="ms-progress-fill" style="width: ${m.progress}%;"></div>
        </div>
        <div class="flex items-center justify-between text-[10px] opacity-75 pt-1">
          <span>Lead: <strong class="text-amber-500">${leadName}</strong> • Due: ${m.targetDate || 'TBD'}</span>
          <div class="flex items-center space-x-1.5">
            <button class="edit-ms-btn text-amber-500 font-bold hover:underline" title="Update completion percentage">Update %</button>
            <span>•</span>
            <button class="delete-ms-btn hover:text-red-500 opacity-60 hover:opacity-100" title="Delete milestone">✕</button>
          </div>
        </div>
      `;

      card.querySelector('.edit-ms-btn').onclick = () => {
        const val = prompt(`Enter new completion percentage for "${m.title}" (0 - 100):`, m.progress);
        if (val !== null) {
          this.storage.updateMilestoneProgress(m.id, val);
          this.renderMilestones();
          this.showToast('Milestone progress updated!', 'success');
        }
      };

      card.querySelector('.delete-ms-btn').onclick = () => {
        if (confirm(`Delete milestone "${m.title}"?`)) {
          this.storage.deleteMilestone(m.id);
          this.renderMilestones();
          this.showToast('Milestone removed', 'info');
        }
      };

      container.appendChild(card);
    });
  }

  // --- RENDER TARGET QUEUE ---
  renderTargets() {
    const container = document.getElementById('target-queue-list');
    const badge = document.getElementById('target-count-badge');
    if (!container) return;
    container.innerHTML = '';

    const user = this.storage.getCurrentUser();
    const targets = this.storage.getTargets(user.id);
    if (badge) badge.textContent = `${targets.filter(t => !t.completed).length} Tasks`;

    if (targets.length === 0) {
      container.innerHTML = `<p class="text-xs opacity-50 p-2 text-center">No pledged targets in queue. Add one above!</p>`;
      return;
    }

    targets.forEach(t => {
      const row = document.createElement('div');
      row.className = `flex items-center justify-between p-2 rounded-lg glass-panel ${t.completed ? 'opacity-50' : ''}`;
      row.innerHTML = `
        <label class="flex items-center space-x-2 flex-1 cursor-pointer">
          <input type="checkbox" class="toggle-tgt-cb rounded text-amber-500" ${t.completed ? 'checked' : ''}>
          <span class="text-xs ${t.completed ? 'line-through opacity-60' : 'font-medium'}">${escapeHtml(t.title)}</span>
        </label>
        <button class="delete-tgt-btn opacity-50 hover:opacity-100 hover:text-red-500 text-xs px-1" title="Delete">✕</button>
      `;

      row.querySelector('.toggle-tgt-cb').onchange = () => {
        this.storage.toggleTarget(t.id, user.id);
        this.renderTargets();
      };

      row.querySelector('.delete-tgt-btn').onclick = () => {
        this.storage.deleteTarget(t.id, user.id);
        this.renderTargets();
      };

      container.appendChild(row);
    });
  }

  // --- RENDER STUDY ENTRIES ---
  renderEntries() {
    const list = document.getElementById('study-entries-container');
    if (!list) return;
    list.innerHTML = '';

    const user = this.storage.getCurrentUser();
    let entries = this.storage.getEntries(user.id);

    if (this.activeFilter !== 'ALL') {
      entries = entries.filter(e => e.category === this.activeFilter);
    }
    if (this.searchQuery) {
      entries = entries.filter(e =>
        e.topic.toLowerCase().includes(this.searchQuery) ||
        (e.notes && e.notes.toLowerCase().includes(this.searchQuery)) ||
        e.category.toLowerCase().includes(this.searchQuery)
      );
    }

    const countLabel = document.getElementById('entries-count-label');
    if (countLabel) countLabel.textContent = `Showing ${entries.length} log${entries.length === 1 ? '' : 's'}`;

    if (entries.length === 0) {
      list.innerHTML = `
        <div class="p-8 rounded-2xl border border-dashed text-center">
          <div class="w-10 h-10 rounded-full glass-panel mx-auto flex items-center justify-center opacity-60 mb-2.5">
            <i data-lucide="book-open" class="w-5 h-5"></i>
          </div>
          <h3 class="text-xs font-semibold">No study logs yet for ${escapeHtml(user.name)}</h3>
          <p class="text-[11px] opacity-60 mt-1 max-w-sm mx-auto">Click "Log Check-In" to record what you studied today across VLSI, CAT, Semester, Puranas, English, Project, or Others.</p>
        </div>
      `;
      if (window.lucide) window.lucide.createIcons();
      return;
    }

    entries.forEach(e => {
      const cat = CATEGORIES.find(c => c.id === e.category) || { bgClass: 'badge-others' };
      const card = document.createElement('div');
      card.className = 'glass-panel p-3.5 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3';
      card.innerHTML = `
        <div class="flex-1">
          <div class="flex flex-wrap items-center gap-2 mb-1">
            <span class="text-xs font-bold px-2 py-0.5 rounded-full ${cat.bgClass}">${e.category}</span>
            <span class="text-xs font-mono-code text-amber-500 font-bold">${e.hours}h ${e.minutes}m</span>
            <span class="text-[10px] font-mono opacity-60 border px-2 py-0.5 rounded">${e.date}</span>
            <span class="text-[10px] font-semibold px-2 py-0.5 rounded border opacity-75">${e.status}</span>
          </div>
          <h3 class="text-xs font-semibold">${escapeHtml(e.topic)}</h3>
          ${e.notes ? `<p class="text-[11px] opacity-80 mt-1.5 glass-panel p-2 rounded-lg leading-relaxed">${escapeHtml(e.notes)}</p>` : ''}
        </div>
        <div class="flex items-center space-x-2.5 self-end sm:self-center">
          <div class="text-amber-500 text-xs">${Array.from({ length: e.rating || 5 }).map(() => '★').join('')}</div>
          <button class="delete-log-btn opacity-60 hover:opacity-100 hover:text-red-500 p-1.5 rounded" title="Delete">
            <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
          </button>
        </div>
      `;

      card.querySelector('.delete-log-btn').onclick = () => {
        if (confirm(`Delete log entry: "${e.topic}"?`)) {
          this.storage.deleteEntry(e.id, user.id);
          this.refreshUI();
          this.showToast('Log entry removed', 'info');
        }
      };

      list.appendChild(card);
    });

    if (window.lucide) window.lucide.createIcons();
  }

  renderCharts() {
    if (!window.Chart) return;
    const user = this.storage.getCurrentUser();
    const stats = this.storage.getStats(user.id);
    const entries = this.storage.getEntries(user.id);

    const isLight = (this.currentTheme === 'light');
    const textColor = isLight ? '#475569' : '#94a3b8';
    const gridColor = isLight ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.06)';

    // Doughnut
    const catCanvas = document.getElementById('category-doughnut-chart');
    if (catCanvas) {
      if (this.catChart) this.catChart.destroy();
      this.catChart = new Chart(catCanvas, {
        type: 'doughnut',
        data: {
          labels: CATEGORIES.map(c => c.name),
          datasets: [{
            data: CATEGORIES.map(c => ((stats.categoryMinutes[c.id] || 0) / 60).toFixed(1)),
            backgroundColor: CATEGORIES.map(c => c.color),
            borderColor: isLight ? '#ffffff' : '#0b0f19',
            borderWidth: 2
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: 'bottom', labels: { color: textColor, font: { size: 11 } } }
          },
          cutout: '68%'
        }
      });
    }

    // Weekly Bar
    const weekCanvas = document.getElementById('weekly-bar-chart');
    if (weekCanvas) {
      const days = [];
      const hours = [];
      const today = new Date();
      for (let i = 6; i >= 0; i--) {
        const d = new Date(today);
        d.setDate(d.getDate() - i);
        const dStr = d.toISOString().split('T')[0];
        days.push(d.toLocaleDateString('en-US', { weekday: 'short' }));
        let m = 0;
        entries.filter(e => e.date === dStr).forEach(e => m += (e.hours * 60) + e.minutes);
        hours.push((m / 60).toFixed(1));
      }

      if (this.weekChart) this.weekChart.destroy();
      this.weekChart = new Chart(weekCanvas, {
        type: 'bar',
        data: {
          labels: days,
          datasets: [{
            label: 'Hours',
            data: hours,
            backgroundColor: 'rgba(245, 158, 11, 0.8)',
            borderColor: '#f59e0b',
            borderRadius: 6
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            y: { beginAtZero: true, grid: { color: gridColor }, ticks: { color: textColor } },
            x: { grid: { display: false }, ticks: { color: textColor } }
          },
          plugins: { legend: { display: false } }
        }
      });
    }
  }

  showToast(msg, type = 'info') {
    const t = document.createElement('div');
    const colors = {
      success: 'bg-emerald-950 border-emerald-500/50 text-emerald-200',
      info: 'bg-gray-900 border-amber-500/50 text-amber-200',
      error: 'bg-red-950 border-red-500/50 text-red-200'
    };
    t.className = `fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-xl border shadow-2xl text-xs font-semibold flex items-center space-x-2 animate-fade-in ${colors[type] || colors.info}`;
    t.innerHTML = `<span>${msg}</span>`;
    document.body.appendChild(t);
    setTimeout(() => {
      t.style.opacity = '0';
      t.style.transition = 'opacity 0.3s ease';
      setTimeout(() => t.remove(), 300);
    }, 3000);
  }
}

function escapeHtml(str) {
  if (!str) return '';
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
}

window.addEventListener('DOMContentLoaded', () => {
  window.app = new App();
  window.app.init();
});
