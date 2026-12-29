import { useEffect, useMemo, useState } from 'react';
import {
  CLOUD_PHASES,
  CLOUD_PROJECTS,
  DAYS,
  DEFAULT_CERTS,
  DEFAULT_SCHEDULE_BLOCKS,
  ENGLISH_PHASES,
  LEARNING_RESOURCES,
  MUST_MASTER_TOOLS,
  PENS_PHASES,
  TWELVE_MONTH_PLAN
} from './data/roadmap';

const STATE_KEY = 'mimpi_react_state_v1';
const PHASE_KEY = 'mimpi_react_phases_v1';
const CERT_KEY = 'mimpi_react_certs_v1';
const PROJ_KEY = 'mimpi_react_projects_v1';
const WHY_KEY = 'mimpi_react_why_v1';
const YEAR_KEY = 'mimpi_react_year_v1';
const ACTIVE_MONTH_KEY = 'mimpi_react_active_month_v1';
const NOTES_KEY = 'mimpi_react_notes_v1';
const TOOLS_KEY = 'mimpi_react_tools_v1';
const ACTIVE_WEEK_KEY = 'mimpi_react_active_week_v1';
const IBADAH_KEY = 'mimpi_react_ibadah_v1';
const CERT_GOAL_KEY = 'mimpi_react_cert_goal_v1';

const IBADAH_ITEMS = [
  { id: 'ib-subuh', cat: 'Sholat Wajib', title: 'Sholat Subuh', note: 'Tepat waktu di awal waktu' },
  { id: 'ib-dzuhur', cat: 'Sholat Wajib', title: 'Sholat Dzuhur', note: 'Jeda sejenak dari aktivitas' },
  { id: 'ib-ashar', cat: 'Sholat Wajib', title: 'Sholat Ashar', note: 'Jaga konsistensi sore hari' },
  { id: 'ib-maghrib', cat: 'Sholat Wajib', title: 'Sholat Maghrib', note: 'Tepat waktu saat petang' },
  { id: 'ib-isya', cat: 'Sholat Wajib', title: 'Sholat Isya', note: 'Penutup hari sebelum istirahat' },
  { id: 'ib-ngaji', cat: 'Al-Qur’an', title: 'Ngaji / Tilawah Harian', note: 'Minimal 1 halaman atau 10 menit hari ini' },
  { id: 'ib-doa', cat: 'Doa & Dzikir', title: 'Doa untuk Kedua Orang Tua', note: 'Dzikir singkat & doakan kesehatan orang tua' }
];

function getPhasesForMonth(monthNum) {
  if (monthNum <= 2) {
    return { english: 'basic', pens: 'academic', cloud: 'foundations' };
  }
  if (monthNum <= 6) {
    return { english: 'intermediate', pens: 'prep', cloud: 'containers' };
  }
  return { english: 'advanced', pens: 'interview', cloud: 'production' };
}

const WEEK_THEMES = {
  1: { label: 'Minggu 1 | Bangun Fondasi', hint: 'Pahami konsep inti & catat poin penting hari ini.' },
  2: { label: 'Minggu 2 | Perkuat Minggu 1', hint: 'Ulangi materi minggu lalu tanpa catatan, lalu tambah variasi baru.' },
  3: { label: 'Minggu 3 | Uji Kecepatan', hint: 'Gabungkan materi minggu 1–2 dan kerjakan dengan target waktu.' },
  4: { label: 'Minggu 4 | Evaluasi & Audit', hint: 'Simulasikan tanpa bantuan, rapikan hasil, & siap naik level.' }
};

function getTodayId() {
  const map = ['minggu', 'senin', 'selasa', 'rabu', 'kamis', 'jumat', 'sabtu'];
  return map[new Date().getDay()] || 'senin';
}

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [view, setView] = useState('daily');
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDay, setActiveDay] = useState(getTodayId);
  const [checkedMap, setCheckedMap] = useState(() => loadJSON(STATE_KEY, {}));
  const [phases, setPhases] = useState(() =>
    loadJSON(PHASE_KEY, {
      english: 'basic',
      pens: 'academic',
      cloud: 'foundations'
    })
  );
  const [certs, setCerts] = useState(() => loadJSON(CERT_KEY, DEFAULT_CERTS));
  const [newCert, setNewCert] = useState({ title: '', category: 'Cloud Ops', deadline: '' });
  const [projDone, setProjDone] = useState(() => loadJSON(PROJ_KEY, {}));
  const [projFilter, setProjFilter] = useState('Semua');
  const [resFilter, setResFilter] = useState('Semua');
  const [toolsFilter, setToolsFilter] = useState('Semua');
  const [monthDone, setMonthDone] = useState(() => loadJSON(YEAR_KEY, {}));
  const [toolsDone, setToolsDone] = useState(() => loadJSON(TOOLS_KEY, {}));
  const [ibadahDone, setIbadahDone] = useState(() => loadJSON(IBADAH_KEY, {}));
  const [certGoal, setCertGoal] = useState(() => Number(localStorage.getItem(CERT_GOAL_KEY)) || 2);
  const [activeMonth, setActiveMonth] = useState(() => {
    const saved = Number(localStorage.getItem(ACTIVE_MONTH_KEY));
    return saved >= 1 && saved <= 12 ? saved : 1;
  });
  const [activeWeek, setActiveWeek] = useState(() => {
    const saved = Number(localStorage.getItem(ACTIVE_WEEK_KEY));
    return saved >= 1 && saved <= 4 ? saved : 1;
  });
  const [notes, setNotes] = useState(() =>
    loadJSON(NOTES_KEY, [
      { id: 'n-1', cat: 'Kosakata', title: 'Ubiquitous', body: 'Ada di mana-mana (contoh: Cloud computing has become ubiquitous).' },
      { id: 'n-2', cat: 'Perintah Cloud', title: 'kubectl logs -f <pod>', body: 'Memantau log container Kubernetes secara real-time.' }
    ])
  );
  const [newNote, setNewNote] = useState({ cat: 'Kosakata', title: '', body: '' });
  const [whyText, setWhyText] = useState(() =>
    localStorage.getItem(WHY_KEY) ||
    'Semua usaha harian ini untuk membahagiakan kedua orang tua: lulus Double Degree PENS, kuasai Bahasa Inggris C2, dan berkarier di Cloud Operations.'
  );

  useEffect(() => {
    localStorage.setItem(STATE_KEY, JSON.stringify(checkedMap));
  }, [checkedMap]);

  useEffect(() => {
    localStorage.setItem(PHASE_KEY, JSON.stringify(phases));
  }, [phases]);

  useEffect(() => {
    localStorage.setItem(CERT_KEY, JSON.stringify(certs));
  }, [certs]);

  useEffect(() => {
    localStorage.setItem(PROJ_KEY, JSON.stringify(projDone));
  }, [projDone]);

  useEffect(() => {
    localStorage.setItem(WHY_KEY, whyText);
  }, [whyText]);

  useEffect(() => {
    localStorage.setItem(YEAR_KEY, JSON.stringify(monthDone));
  }, [monthDone]);

  useEffect(() => {
    localStorage.setItem(ACTIVE_MONTH_KEY, String(activeMonth));
  }, [activeMonth]);

  useEffect(() => {
    localStorage.setItem(ACTIVE_WEEK_KEY, String(activeWeek));
  }, [activeWeek]);

  const goPrevWeek = () => {
    if (activeWeek > 1) {
      setActiveWeek((w) => w - 1);
      return;
    }
    if (activeMonth > 1) {
      const prevMonth = activeMonth - 1;
      setActiveMonth(prevMonth);
      setPhases(getPhasesForMonth(prevMonth));
      setActiveWeek(4);
    }
  };

  const goPrevMonth = () => {
    if (activeMonth <= 1) return;
    const prevMonth = activeMonth - 1;
    setActiveMonth(prevMonth);
    setPhases(getPhasesForMonth(prevMonth));
    setActiveWeek(1);
  };
  const advanceWeekOrMonth = () => {
    setCheckedMap({});
    if (activeWeek < 4) {
      setActiveWeek((w) => w + 1);
      return;
    }
    setMonthDone((prev) => ({ ...prev, [activeMonth]: true }));
    if (activeMonth < 12) {
      const nextMonth = activeMonth + 1;
      setActiveMonth(nextMonth);
      setPhases(getPhasesForMonth(nextMonth));
      setActiveWeek(1);
    }
  };

  useEffect(() => {
    localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    localStorage.setItem(TOOLS_KEY, JSON.stringify(toolsDone));
  }, [toolsDone]);

  useEffect(() => {
    localStorage.setItem(IBADAH_KEY, JSON.stringify(ibadahDone));
  }, [ibadahDone]);

  useEffect(() => {
    localStorage.setItem(CERT_GOAL_KEY, String(certGoal));
  }, [certGoal]);

  const advanceToNextMonth = () => {
    setMonthDone((prev) => ({ ...prev, [activeMonth]: true }));
    if (activeMonth < 12) {
      const nextMonth = activeMonth + 1;
      setActiveMonth(nextMonth);
      setPhases(getPhasesForMonth(nextMonth));
      setCheckedMap({});
    }
  };

  const getDayTasks = (dayId) => {
    const eng = ENGLISH_PHASES[phases.english].days[dayId].tasks;
    const cloud = CLOUD_PHASES[phases.cloud].days[dayId].tasks;
    return [...eng, ...cloud];
  };

  const getDayStats = (dayId) => {
    const tasks = getDayTasks(dayId);
    const done = tasks.filter((t) => Boolean(checkedMap[t.id])).length;
    return {
      done,
      total: tasks.length,
      pct: tasks.length ? Math.round((done / tasks.length) * 100) : 0
    };
  };

  const weeklySummary = useMemo(() => {
    let weekDone = 0;
    let weekTotal = 0;
    let completedDays = 0;

    DAYS.forEach((d) => {
      const s = getDayStats(d.id);
      weekDone += s.done;
      weekTotal += s.total;
      if (s.done === s.total && s.total > 0) completedDays += 1;
    });

    return {
      pct: weekTotal ? Math.round((weekDone / weekTotal) * 100) : 0,
      completedDays
    };
  }, [checkedMap, phases]);

  const activeStats = getDayStats(activeDay);
  const activeDayLabel = DAYS.find((d) => d.id === activeDay)?.label || 'Hari Ini';

  const toggleTask = (taskId) => {
    setCheckedMap((prev) => ({ ...prev, [taskId]: !prev[taskId] }));
  };

  const resetActiveDay = () => {
    const ids = new Set(getDayTasks(activeDay).map((t) => t.id));
    setCheckedMap((prev) => {
      const next = { ...prev };
      ids.forEach((id) => delete next[id]);
      return next;
    });
  };

  const handleAddCert = (e) => {
    e.preventDefault();
    if (!newCert.title.trim() || !newCert.deadline.trim()) return;
    setCerts((prev) => [
      ...prev,
      {
        id: `c-${Date.now()}`,
        title: newCert.title.trim(),
        category: newCert.category,
        deadline: newCert.deadline.trim(),
        done: false
      }
    ]);
    setNewCert({ title: '', category: 'Cloud Ops', deadline: '' });
  };

  const pillars = [
    {
      key: 'english',
      tag: 'Target 1 | Luar Negeri',
      tagClass: 'tag-eng',
      title: 'Bahasa Inggris (Basic → C2)',
      phaseValue: phases.english,
      phaseOptions: Object.entries(ENGLISH_PHASES).map(([k, v]) => ({ value: k, label: v.label })),
      onPhaseChange: (val) => setPhases((p) => ({ ...p, english: val })),
      data: ENGLISH_PHASES[phases.english].days[activeDay]
    },
    {
      key: 'cloud',
      tag: 'Target 2 | Infrastruktur',
      tagClass: 'tag-cloud',
      title: 'Cloud Operations',
      phaseValue: phases.cloud,
      phaseOptions: Object.entries(CLOUD_PHASES).map(([k, v]) => ({ value: k, label: v.label })),
      onPhaseChange: (val) => setPhases((p) => ({ ...p, cloud: val })),
      data: CLOUD_PHASES[phases.cloud].days[activeDay]
    }
  ];

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand">
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              style={{ flexShrink: 0 }}
            >
              <rect width="24" height="24" rx="6" fill="#2563EB" />
              <path
                d="M7.5 15.5C5.84 15.5 4.5 14.16 4.5 12.5C4.5 10.97 5.65 9.7 7.13 9.52C7.68 7.5 9.52 6 11.7 6C14.3 6 16.4 8.1 16.4 10.7C16.4 10.82 16.39 10.94 16.38 11.06C17.85 11.33 19 12.62 19 14.18C19 15.92 17.58 17.34 15.84 17.34H8.5"
                stroke="#FFFFFF"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M12 10.5L14.5 13M14.5 13H12.5M14.5 13V11"
                stroke="#FFFFFF"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Mimpi Konsisten</span>
          </div>

          <nav className="nav-segmented" aria-label="Navigasi Utama">
            <button
              type="button"
              className={`nav-btn ${view === 'daily' ? 'active' : ''}`}
              onClick={() => setView('daily')}
            >
              Rutinitas
            </button>
            <button
              type="button"
              className={`nav-btn ${view === 'projects' ? 'active' : ''}`}
              onClick={() => setView('projects')}
            >
              Proyek Cloud
            </button>
            <button
              type="button"
              className={`nav-btn ${view === 'cert' ? 'active' : ''}`}
              onClick={() => setView('cert')}
            >
              Sertifikasi &amp; CV
            </button>
            <button
              type="button"
              className={`nav-btn ${view === 'year' ? 'active' : ''}`}
              onClick={() => setView('year')}
            >
              Peta 12 Bulan
            </button>
            <button
              type="button"
              className={`nav-btn ${view === 'tools' ? 'active' : ''}`}
              onClick={() => setView('tools')}
            >
              Tools Wajib
            </button>
            <button
              type="button"
              className={`nav-btn ${view === 'resources' ? 'active' : ''}`}
              onClick={() => setView('resources')}
            >
              Sumber Belajar
            </button>
            <button
              type="button"
              className={`nav-btn ${view === 'vision' ? 'active' : ''}`}
              onClick={() => setView('vision')}
            >
              Visi Masa Depan
            </button>
            <button
              type="button"
              className={`nav-btn ${view === 'ibadah' ? 'active' : ''}`}
              onClick={() => setView('ibadah')}
            >
              Ibadah
            </button>
            <button
              type="button"
              className={`nav-btn ${view === 'schedule' ? 'active' : ''}`}
              onClick={() => setView('schedule')}
            >
              Jadwal &amp; Alasan
            </button>
          </nav>

          <div className="topbar-right">
            <div className="streak-badge">
              <span className="streak-indicator" aria-hidden="true" />
              <span className="mono">{weeklySummary.completedDays}</span>
              <span>hari tuntas</span>
            </div>

            <button
              type="button"
              className="hamburger-btn"
              aria-label={menuOpen ? 'Tutup menu' : 'Buka menu navigasi'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((o) => !o)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                {menuOpen ? (
                  <>
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </>
                ) : (
                  <>
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <line x1="3" y1="18" x2="21" y2="18" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="mobile-drawer" aria-label="Menu Mobile">
            {[
              { id: 'daily', label: 'Rutinitas' },
              { id: 'projects', label: 'Proyek Cloud' },
              { id: 'cert', label: 'Sertifikasi & CV' },
              { id: 'year', label: 'Peta 12 Bulan' },
              { id: 'tools', label: 'Tools Wajib' },
              { id: 'resources', label: 'Sumber Belajar' },
              { id: 'vision', label: 'Visi Masa Depan' },
              { id: 'ibadah', label: 'Ibadah' },
              { id: 'schedule', label: 'Jadwal & Alasan' }
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                className={`mobile-nav-item ${view === item.id ? 'active' : ''}`}
                onClick={() => {
                  setView(item.id);
                  setMenuOpen(false);
                }}
              >
                {item.label}
              </button>
            ))}
          </nav>
        )}
      </header>

      <main className="container">
        {view === 'daily' ? (
          <>
            <section className="hero">
              <div className="hero-copy">
                <p className="eyebrow">ROADMAP HARIAN | SENIN–MINGGU</p>
                <h1 className="hero-title">Mulai dari dasar, naik bertahap, kerjakan setiap hari.</h1>
                <p className="hero-sub">
                  Pilih hari dan sesuaikan fase materi di setiap pilar agar PR harian selalu pas dengan levelmu.
                </p>
              </div>

              <div className="progress-box">
                <div className="progress-head">
                  <span>Progres {activeDayLabel}</span>
                  <span className="progress-pct mono">{activeStats.pct}%</span>
                </div>
                <div
                  className="track"
                  role="progressbar"
                  aria-valuenow={activeStats.pct}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div className="fill" style={{ width: `${activeStats.pct}%` }} />
                </div>
                <div className="progress-foot mono">
                  <span>
                    {activeStats.done}/{activeStats.total} PR selesai
                  </span>
                  <span>Minggu ini: {weeklySummary.pct}%</span>
                </div>
              </div>
            </section>

            <div className="schedule-row" style={{ justifyContent: 'space-between', gap: 12 }}>
              <div>
                <div className="schedule-title">
                  {TWELVE_MONTH_PLAN[activeMonth - 1]?.title}
                </div>
                <div className="schedule-note">
                  Target Bulan Ini: {TWELVE_MONTH_PLAN[activeMonth - 1]?.steps[3] || TWELVE_MONTH_PLAN[activeMonth - 1]?.steps[2]}
                </div>
              </div>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
                <div className="nav-segmented" aria-label="Kontrol Minggu">
                  <button
                    type="button"
                    className="nav-btn"
                    onClick={goPrevWeek}
                    disabled={activeMonth === 1 && activeWeek === 1}
                    title="Mundur 1 minggu"
                  >
                    ‹
                  </button>
                  <span className="nav-btn active mono" style={{ cursor: 'default' }}>
                    Minggu {activeWeek}/4
                  </span>
                  <button
                    type="button"
                    className="nav-btn"
                    onClick={advanceWeekOrMonth}
                    disabled={activeMonth >= 12 && activeWeek >= 4 && monthDone[12]}
                    title="Selesai minggu ini & lanjut"
                  >
                    ›
                  </button>
                </div>

                <div className="nav-segmented" aria-label="Kontrol Bulan">
                  <button
                    type="button"
                    className="nav-btn"
                    onClick={goPrevMonth}
                    disabled={activeMonth <= 1}
                    title="Mundur 1 bulan"
                  >
                    ‹
                  </button>
                  <span className="nav-btn active mono" style={{ cursor: 'default' }}>
                    Bulan {activeMonth}/12
                  </span>
                  <button
                    type="button"
                    className="nav-btn"
                    onClick={advanceToNextMonth}
                    disabled={activeMonth >= 12 && monthDone[12]}
                    title="Selesai bulan ini & lanjut"
                  >
                    ›
                  </button>
                </div>
              </div>
            </div>

            <div className="day-strip" role="tablist" aria-label="Pilih Hari">
              {DAYS.map((d) => {
                const s = getDayStats(d.id);
                const isDone = s.done === s.total && s.total > 0;
                return (
                  <button
                    key={d.id}
                    type="button"
                    role="tab"
                    aria-selected={d.id === activeDay}
                    className={`day-pill ${d.id === activeDay ? 'active' : ''} ${isDone ? 'done' : ''}`}
                    onClick={() => setActiveDay(d.id)}
                  >
                    <span className="day-name">{d.label}</span>
                    <span className="day-meta mono">{isDone ? 'Tuntas' : `${s.done}/${s.total} PR`}</span>
                  </button>
                );
              })}
            </div>

            <section className="pillars-grid" aria-label="Daftar PR Harian">
              {pillars.map((p) => {
                const doneCount = p.data.tasks.filter((t) => Boolean(checkedMap[t.id])).length;
                return (
                  <article key={p.key} className="pillar-col">
                    <div className="pillar-top">
                      <span className={`tag ${p.tagClass}`}>{p.tag}</span>
                      <span className="count-label mono">
                        {doneCount}/{p.data.tasks.length} selesai
                      </span>
                    </div>

                    <h2 className="pillar-title">{p.title}</h2>

                    <select
                      aria-label={`Pilih fase ${p.title}`}
                      className="phase-select"
                      value={p.phaseValue}
                      onChange={(e) => p.onPhaseChange(e.target.value)}
                    >
                      {p.phaseOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>

                    <p className="focus-line">
                      <strong>{WEEK_THEMES[activeWeek]?.label}:</strong> {WEEK_THEMES[activeWeek]?.hint}
                    </p>
                    <p className="focus-line">Fokus Hari Ini: {p.data.focus}</p>

                    <ul className="task-list">
                      {p.data.tasks.map((task) => {
                        const checked = Boolean(checkedMap[task.id]);
                        return (
                          <li key={task.id}>
                            <label className={`task-item ${checked ? 'checked' : ''}`}>
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleTask(task.id)}
                              />
                              <div>
                                <span className="task-text">{task.text}</span>
                                <span className="task-meta mono">Estimasi: {task.meta}</span>
                              </div>
                            </label>
                          </li>
                        );
                      })}
                    </ul>
                  </article>
                );
              })}
            </section>

            <div className="reset-row">
              <button type="button" className="btn-ghost" onClick={resetActiveDay}>
                Reset Centang {activeDayLabel}
              </button>
            </div>
          </>
        ) : view === 'projects' ? (
          <>
            <section className="hero">
              <div className="hero-copy">
                <p className="eyebrow">PR PROYEK BULANAN | CLOUD OPERATIONS</p>
                <h1 className="hero-title">Bangun 3–4 proyek nyata per bulan dari Basic hingga Advance.</h1>
                <p className="hero-sub">
                  Setiap proyek menghasilkan deliverable konkret untuk GitHub dan CV-mu.
                </p>
              </div>
              <div className="progress-box">
                <div className="progress-head">
                  <span>Proyek Selesai</span>
                  <span className="progress-pct mono">
                    {CLOUD_PROJECTS.filter((p) => projDone[p.id]).length}/{CLOUD_PROJECTS.length}
                  </span>
                </div>
                <div className="track">
                  <div
                    className="fill"
                    style={{
                      width: `${Math.round(
                        (CLOUD_PROJECTS.filter((p) => projDone[p.id]).length / CLOUD_PROJECTS.length) * 100
                      )}%`
                    }}
                  />
                </div>
              </div>
            </section>

            <div className="filter-row" role="group" aria-label="Filter Level Proyek">
              {['Semua', 'Basic', 'Intermediate', 'Advance'].map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  className={`filter-btn ${projFilter === lvl ? 'active' : ''}`}
                  onClick={() => setProjFilter(lvl)}
                >
                  {lvl}
                </button>
              ))}
            </div>

            <section className="cert-grid" aria-label="Daftar Proyek Cloud Operations">
              {CLOUD_PROJECTS.filter((p) => projFilter === 'Semua' || p.level === projFilter).map((p) => (
                <article key={p.id} className="cert-card">
                  <div className="cert-top">
                    <span className="cert-cat">{p.month}</span>
                    <span className="cert-deadline">{p.level}</span>
                  </div>
                  <h2 className="cert-title">{p.title}</h2>
                  <p className="proj-desc">{p.desc}</p>
                  <p className="proj-deliverable mono">Output: {p.deliverable}</p>
                  <label className="cert-check">
                    <input
                      type="checkbox"
                      checked={Boolean(projDone[p.id])}
                      onChange={() => setProjDone((prev) => ({ ...prev, [p.id]: !prev[p.id] }))}
                    />
                    <span>{projDone[p.id] ? 'Proyek Selesai & Masuk Portofolio' : 'Tandai proyek selesai'}</span>
                  </label>
                </article>
              ))}
            </section>
          </>
        ) : view === 'year' ? (
          <>
            <section className="hero">
              <div className="hero-copy">
                <p className="eyebrow">KOMITMEN 365 HARI | 12 BULAN PERTAMA</p>
                <h1 className="hero-title">Peta Perjalanan 1 Tahun (Bulan 1–12)</h1>
                <p className="hero-sub">
                  Setiap bulan punya target berbeda. Selesaikan 12 bulan pertama ini, lalu evaluasi sebelum menambah durasi.
                </p>
              </div>
              <div className="progress-box">
                <div className="progress-head">
                  <span>Bulan Tuntas</span>
                  <span className="progress-pct mono">
                    {TWELVE_MONTH_PLAN.filter((m) => monthDone[m.month]).length}/12
                  </span>
                </div>
                <div className="track">
                  <div
                    className="fill"
                    style={{
                      width: `${Math.round(
                        (TWELVE_MONTH_PLAN.filter((m) => monthDone[m.month]).length / 12) * 100
                      )}%`
                    }}
                  />
                </div>
              </div>
            </section>

            <section className="cert-grid" aria-label="Roadmap 12 Bulan">
              {TWELVE_MONTH_PLAN.map((m) => (
                <article key={m.month} className="cert-card">
                  <div className="cert-top">
                    <span className="cert-cat">Bulan {m.month} / 12</span>
                    <span className="cert-deadline mono">{monthDone[m.month] ? 'Tuntas' : 'Aktif'}</span>
                  </div>
                  <h2 className="cert-title">{m.title}</h2>
                  <ol className="step-list">
                    {m.steps.map((st, idx) => (
                      <li key={idx} className="step-item">
                        {st}
                      </li>
                    ))}
                  </ol>
                  <label className="cert-check">
                    <input
                      type="checkbox"
                      checked={Boolean(monthDone[m.month])}
                      onChange={() =>
                        setMonthDone((prev) => ({ ...prev, [m.month]: !prev[m.month] }))
                      }
                    />
                    <span>{monthDone[m.month] ? 'Bulan ini tuntas' : 'Tandai bulan selesai'}</span>
                  </label>
                </article>
              ))}
            </section>
          </>
        ) : view === 'tools' ? (
          <>
            <section className="hero">
              <div className="hero-copy">
                <p className="eyebrow">STANDAR INDUSTRI MASA DEPAN</p>
                <h1 className="hero-title">Tools yang Wajib Dikuasai</h1>
                <p className="hero-sub">
                  Daftar tools inti yang paling dicari di industri Cloud Operations &amp; DevOps global.
                </p>
              </div>
              <div className="progress-box">
                <div className="progress-head">
                  <span>Tools Dikuasai</span>
                  <span className="progress-pct mono">
                    {MUST_MASTER_TOOLS.filter((t) => toolsDone[t.id]).length}/{MUST_MASTER_TOOLS.length}
                  </span>
                </div>
                <div className="track">
                  <div
                    className="fill"
                    style={{
                      width: `${Math.round(
                        (MUST_MASTER_TOOLS.filter((t) => toolsDone[t.id]).length / MUST_MASTER_TOOLS.length) * 100
                      )}%`
                    }}
                  />
                </div>
              </div>
            </section>

            <div className="filter-row" role="group" aria-label="Filter Tools Wajib">
              {['Semua', 'Cloud Operations', 'Cyber Security', 'Bahasa Inggris'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`filter-btn ${toolsFilter === cat ? 'active' : ''}`}
                  onClick={() => setToolsFilter(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            {(toolsFilter === 'Semua' || toolsFilter === 'Cloud Operations') && (
              <>
                <h2 className="cert-form-title">Cloud Operations (Tools Wajib Industri)</h2>
                <section className="cert-grid" aria-label="Daftar Tools Cloud Operations">
                  {MUST_MASTER_TOOLS.filter((t) => t.cat.startsWith('Cloud')).map((t) => (
                    <article key={t.id} className="cert-card">
                      <div className="cert-top">
                        <span className="cert-cat">{t.cat.replace('Cloud | ', '')}</span>
                        <span className="cert-deadline mono">{toolsDone[t.id] ? 'Dikuasai' : 'Target'}</span>
                      </div>
                      <h3 className="cert-title">{t.name}</h3>
                      <p className="proj-desc">{t.why}</p>
                      <label className="cert-check">
                        <input
                          type="checkbox"
                          checked={Boolean(toolsDone[t.id])}
                          onChange={() =>
                            setToolsDone((prev) => ({ ...prev, [t.id]: !prev[t.id] }))
                          }
                        />
                        <span>{toolsDone[t.id] ? 'Sudah dikuasai' : 'Tandai jika sudah paham'}</span>
                      </label>
                    </article>
                  ))}
                </section>
              </>
            )}

            {(toolsFilter === 'Semua' || toolsFilter === 'Cyber Security') && (
              <>
                <h2 className="cert-form-title">Cyber Security (Keamanan Cloud)</h2>
                <section className="cert-grid" aria-label="Daftar Tools Cyber Security">
                  {MUST_MASTER_TOOLS.filter((t) => t.cat.startsWith('Security')).map((t) => (
                    <article key={t.id} className="cert-card">
                      <div className="cert-top">
                        <span className="cert-cat">{t.cat.replace('Security | ', '').replace('Security • ', '')}</span>
                        <span className="cert-deadline mono">{toolsDone[t.id] ? 'Dikuasai' : 'Target'}</span>
                      </div>
                      <h3 className="cert-title">{t.name}</h3>
                      <p className="proj-desc">{t.why}</p>
                      <label className="cert-check">
                        <input
                          type="checkbox"
                          checked={Boolean(toolsDone[t.id])}
                          onChange={() =>
                            setToolsDone((prev) => ({ ...prev, [t.id]: !prev[t.id] }))
                          }
                        />
                        <span>{toolsDone[t.id] ? 'Sudah dikuasai' : 'Tandai jika sudah paham'}</span>
                      </label>
                    </article>
                  ))}
                </section>
              </>
            )}

            {(toolsFilter === 'Semua' || toolsFilter === 'Bahasa Inggris') && (
              <>
                <h2 className="cert-form-title">Bahasa Inggris (Checklist Umum A1–C2)</h2>
                <section className="cert-grid" aria-label="Checklist Bahasa Inggris">
                  {MUST_MASTER_TOOLS.filter((t) => t.cat.startsWith('English')).map((t) => (
                    <article key={t.id} className="cert-card">
                      <div className="cert-top">
                        <span className="cert-cat">{t.cat.replace('English | ', '')}</span>
                        <span className="cert-deadline mono">{toolsDone[t.id] ? 'Dikuasai' : 'Target'}</span>
                      </div>
                      <h3 className="cert-title">{t.name}</h3>
                      <p className="proj-desc">{t.why}</p>
                      <label className="cert-check">
                        <input
                          type="checkbox"
                          checked={Boolean(toolsDone[t.id])}
                          onChange={() =>
                            setToolsDone((prev) => ({ ...prev, [t.id]: !prev[t.id] }))
                          }
                        />
                        <span>{toolsDone[t.id] ? 'Sudah dikuasai' : 'Tandai jika sudah paham'}</span>
                      </label>
                    </article>
                  ))}
                </section>
              </>
            )}
          </>
        ) : view === 'notes' ? (
          <>
            <section className="hero">
              <div className="hero-copy">
                <p className="eyebrow">BRANKAS BELAJAR</p>
                <h1 className="hero-title">Catatan Kosakata C2, Perintah Cloud &amp; PENS</h1>
                <p className="hero-sub">
                  Simpan kosakata baru, perintah terminal penting, atau catatan kuliah agar tidak lupa.
                </p>
              </div>
            </section>

            <section className="cert-form-box">
              <h2 className="cert-form-title">Tambah Catatan Baru</h2>
              <form
                className="cert-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newNote.title.trim() || !newNote.body.trim()) return;
                  setNotes((prev) => [{ id: `n-${Date.now()}`, ...newNote }, ...prev]);
                  setNewNote({ cat: 'Kosakata', title: '', body: '' });
                }}
              >
                <select
                  className="phase-select"
                  style={{ width: 'auto', minWidth: 150 }}
                  value={newNote.cat}
                  onChange={(e) => setNewNote((s) => ({ ...s, cat: e.target.value }))}
                >
                  <option value="Kosakata">Kosakata</option>
                  <option value="Perintah Cloud">Perintah Cloud</option>
                  <option value="Catatan PENS">Catatan PENS</option>
                </select>
                <input
                  type="text"
                  className="input-field"
                  placeholder="Judul / Kata / Perintah"
                  value={newNote.title}
                  onChange={(e) => setNewNote((s) => ({ ...s, title: e.target.value }))}
                  required
                />
                <input
                  type="text"
                  className="input-field"
                  placeholder="Arti / Fungsi / Penjelasan singkat"
                  value={newNote.body}
                  onChange={(e) => setNewNote((s) => ({ ...s, body: e.target.value }))}
                  required
                />
                <button type="submit" className="btn-primary">
                  Simpan
                </button>
              </form>
            </section>

            <section className="cert-grid" aria-label="Daftar Catatan">
              {notes.map((n) => (
                <article key={n.id} className="cert-card">
                  <div className="cert-top">
                    <span className="cert-cat">{n.cat}</span>
                    <button
                      type="button"
                      className="btn-ghost"
                      style={{ padding: '2px 8px', fontSize: 11 }}
                      onClick={() => setNotes((prev) => prev.filter((item) => item.id !== n.id))}
                    >
                      Hapus
                    </button>
                  </div>
                  <h2 className="cert-title">{n.title}</h2>
                  <p className="proj-desc">{n.body}</p>
                </article>
              ))}
            </section>
          </>
        ) : view === 'resources' ? (
          <>
            <section className="hero">
              <div className="hero-copy">
                <p className="eyebrow">REFERENSI TERKURASI | GRATIS &amp; RESMI</p>
                <h1 className="hero-title">Sumber Belajar Terpercaya</h1>
                <p className="hero-sub">
                  Kumpulan platform terbaik dan relevan dengan industri untuk Bahasa Inggris (Basic–C2), Cloud Operations, dan Cyber Security.
                </p>
              </div>
            </section>

            <div className="filter-row" role="group" aria-label="Filter Sumber Belajar">
              {['Semua', 'Bahasa Inggris', 'Cloud & Security', 'Semester 2'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`filter-btn ${resFilter === cat ? 'active' : ''}`}
                  onClick={() => setResFilter(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <section className="cert-grid" aria-label="Daftar Sumber Belajar">
              {LEARNING_RESOURCES.filter((r) => {
                if (resFilter === 'Bahasa Inggris') return r.cat.startsWith('English');
                if (resFilter === 'Cloud & Security') return r.cat.startsWith('Cloud') || r.cat.startsWith('Cyber Security');
                if (resFilter === 'Semester 2') return r.cat.startsWith('Semester 2');
                return true;
              }).map((res) => (
                <article key={res.id} className="cert-card">
                  <div className="cert-top">
                    <span className="cert-cat">
                      {res.cat.replace('English | ', '').replace('Cloud | ', '').replace('Cyber Security | ', 'Security | ')}
                    </span>
                    <span className="cert-deadline mono">
                      {res.level || (res.cat.includes('Basic') ? 'Basic' : res.cat.includes('C1–C2') || res.cat.includes('Kubernetes') ? 'Advance' : 'Intermediate')}
                    </span>
                  </div>
                  <h2 className="cert-title">{res.title}</h2>
                  <p className="proj-desc">{res.desc}</p>
                  <a
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost"
                    style={{ textAlign: 'center', textDecoration: 'none', marginTop: 'auto' }}
                  >
                    Buka Platform ↗
                  </a>
                </article>
              ))}
            </section>
          </>
        ) : view === 'vision' ? (
          <>
            <section className="hero">
              <div className="hero-copy">
                <p className="eyebrow">GAMBARAN MASA DEPAN | BUKTI KONSISTENSI</p>
                <h1 className="hero-title">Ini yang sedang kamu perjuangkan setiap hari.</h1>
                <p className="hero-sub">
                  Rasa malas hanya bertahan beberapa jam, tapi penyesalan karena tidak mencoba bertahan bertahun-tahun. Kerjakan PR hari ini demi berdiri di tempat-tempat ini dan membahagiakan kedua orang tuamu.
                </p>
              </div>
            </section>

            <section className="cert-grid" aria-label="Visi Masa Depan">
              <article className="cert-card" style={{ padding: 0, overflow: 'hidden' }}>
                <img
                  src="/graduation-taiwan.png"
                  alt="Wisuda di Taiwan"
                  style={{ width: '100%', height: 190, objectFit: 'cover', display: 'block' }}
                />
                <div style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <span className="cert-cat">TAIWAN | MILESTONE</span>
                  <h2 className="cert-title">Berdiri di Panggung Wisuda &amp; Riset Global</h2>
                  <p className="proj-desc">
                    Hari di mana seluruh malam yang kamu habiskan belajar Inggris dan Cloud terbayar lunas di depan orang tuamu.
                  </p>
                </div>
              </article>

              <article className="cert-card" style={{ padding: 0, overflow: 'hidden' }}>
                <div style={{ width: '100%', height: 190, overflow: 'hidden', background: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <img
                    src="/cloudops-badge.png"
                    alt="AWS Certified CloudOps Engineer"
                    style={{ width: '100%', height: '100%', objectFit: 'contain', transform: 'scale(1.45)', display: 'block' }}
                  />
                </div>
                <div style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <span className="cert-cat">CLOUD OPERATIONS | KREDENSIAL</span>
                  <h2 className="cert-title">AWS Certified CloudOps Engineer</h2>
                  <p className="proj-desc">
                    Bukti nyata keahlian infrastruktur, otomasi, dan reliabilitas sistem berstandar industri global.
                  </p>
                </div>
              </article>

              <article className="cert-card" style={{ padding: 0, overflow: 'hidden' }}>
                <img
                  src="/australia.png"
                  alt="Sydney Australia"
                  style={{ width: '100%', height: 190, objectFit: 'cover', display: 'block' }}
                />
                <div style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <span className="cert-cat">AUSTRALIA | GLOBAL CAREER</span>
                  <h2 className="cert-title">Hidup Mandiri &amp; Berkarier di Luar Negeri</h2>
                  <p className="proj-desc">
                    Disiplin 60 menit Cloud + 45 menit Inggris setiap hari adalah harga yang sangat murah untuk masa depan ini.
                  </p>
                </div>
              </article>
            </section>
          </>
        ) : view === 'ibadah' ? (
          <>
            <section className="hero">
              <div className="hero-copy">
                <p className="eyebrow">PONDASI SPIRITUAL | SHOLAT &amp; NGAJI</p>
                <h1 className="hero-title">Jaga hubungan dengan Allah, maka urusan dunia dimudahkan.</h1>
                <p className="hero-sub">
                  Terpisah dari jadwal belajar agar hatimu tetap tenang, sholat 5 waktu terjaga, dan ngaji tidak terlewat setiap hari.
                </p>
              </div>
              <div className="progress-box">
                <div className="progress-head">
                  <span>Ibadah Hari Ini</span>
                  <span className="progress-pct mono">
                    {IBADAH_ITEMS.filter((i) => ibadahDone[i.id]).length}/{IBADAH_ITEMS.length}
                  </span>
                </div>
                <div className="track">
                  <div
                    className="fill"
                    style={{
                      width: `${Math.round(
                        (IBADAH_ITEMS.filter((i) => ibadahDone[i.id]).length / IBADAH_ITEMS.length) * 100
                      )}%`
                    }}
                  />
                </div>
              </div>
            </section>

            <section className="cert-grid" aria-label="Checklist Ibadah Harian">
              {IBADAH_ITEMS.map((item) => (
                <article key={item.id} className="cert-card">
                  <div className="cert-top">
                    <span className="cert-cat">{item.cat}</span>
                    <span className="cert-deadline mono">{ibadahDone[item.id] ? 'Selesai' : 'Wajib'}</span>
                  </div>
                  <h2 className="cert-title">{item.title}</h2>
                  <p className="proj-desc">{item.note}</p>
                  <label className="cert-check">
                    <input
                      type="checkbox"
                      checked={Boolean(ibadahDone[item.id])}
                      onChange={() =>
                        setIbadahDone((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                      }
                    />
                    <span>{ibadahDone[item.id] ? 'Alhamdulillah, sudah dikerjakan' : 'Tandai sudah dikerjakan'}</span>
                  </label>
                </article>
              ))}
            </section>

            <div className="reset-row">
              <button type="button" className="btn-ghost" onClick={() => setIbadahDone({})}>
                Reset Ibadah Hari Ini
              </button>
            </div>
          </>
        ) : view === 'schedule' ? (
          <>
            <section className="hero">
              <div className="hero-copy">
                <p className="eyebrow">KOMPAS &amp; MANAJEMEN WAKTU</p>
                <h1 className="hero-title">Jadwal Harian &amp; Alasan Terbesar</h1>
                <p className="hero-sub">
                  Atur blok waktu agar kuliah PENS, Bahasa Inggris, dan Cloud Ops berjalan beriringan tanpa bentrok.
                </p>
              </div>
            </section>

            <section className="why-card">
              <label htmlFor="why-input" className="why-label">
                Alasan Utama (Jangkar Saat Malas Melanda)
              </label>
              <textarea
                id="why-input"
                className="why-textarea"
                rows={3}
                value={whyText}
                onChange={(e) => setWhyText(e.target.value)}
              />
            </section>

            <section className="schedule-list" aria-label="Blok Waktu Harian">
              {DEFAULT_SCHEDULE_BLOCKS.map((blk) => (
                <div key={blk.id} className="schedule-row">
                  <span className="schedule-time mono">{blk.time}</span>
                  <div>
                    <div className="schedule-title">{blk.title}</div>
                    <div className="schedule-note">{blk.note}</div>
                  </div>
                </div>
              ))}
            </section>
          </>
        ) : (
          <>
            <section className="hero">
              <div className="hero-copy">
                <p className="eyebrow">PORTOFOLIO &amp; KREDENSIAL</p>
                <h1 className="hero-title">Reminder Sertifikasi &amp; Pembentuk CV</h1>
                <p className="hero-sub">
                  Tetapkan target 1–3 sertifikasi per bulan agar progres CV-mu terus naik dan terukur.
                </p>
              </div>
              <div className="progress-box">
                <div className="progress-head">
                  <span>Target Bulan Ini</span>
                  <span className="progress-pct mono">
                    {certs.filter((c) => c.done).length}/{certGoal}
                  </span>
                </div>
                <div className="track">
                  <div
                    className="fill"
                    style={{
                      width: `${Math.min(
                        100,
                        Math.round((certs.filter((c) => c.done).length / certGoal) * 100)
                      )}%`
                    }}
                  />
                </div>
                <div className="progress-foot" style={{ alignItems: 'center', marginTop: 4 }}>
                  <span>Pilih target/bulan:</span>
                  <div style={{ display: 'flex', gap: 4 }}>
                    {[1, 2, 3].map((n) => (
                      <button
                        key={n}
                        type="button"
                        className={`filter-btn ${certGoal === n ? 'active' : ''}`}
                        style={{ padding: '2px 10px', fontSize: 12 }}
                        onClick={() => setCertGoal(n)}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            <section className="cert-grid" aria-label="Target Sertifikasi">
              {certs.map((c) => (
                <article key={c.id} className="cert-card">
                  <div className="cert-top">
                    <span className="cert-cat">{c.category}</span>
                    <span className="cert-deadline mono">{c.deadline}</span>
                  </div>
                  <h2 className="cert-title">{c.title}</h2>
                  <label className="cert-check">
                    <input
                      type="checkbox"
                      checked={Boolean(c.done)}
                      onChange={() =>
                        setCerts((prev) =>
                          prev.map((item) => (item.id === c.id ? { ...item, done: !item.done } : item))
                        )
                      }
                    />
                    <span>{c.done ? 'Tercapai' : 'Tandai jika sudah lulus / selesai'}</span>
                  </label>
                </article>
              ))}
            </section>

            <section className="cert-form-box">
              <h2 className="cert-form-title">Tambah Target Sertifikasi / Pencapaian CV</h2>
              <form className="cert-form" onSubmit={handleAddCert}>
                <input
                  type="text"
                  className="input-field"
                  placeholder="Contoh: AWS Certified Solutions Architect"
                  value={newCert.title}
                  onChange={(e) => setNewCert((s) => ({ ...s, title: e.target.value }))}
                  required
                />
                <select
                  className="phase-select"
                  style={{ width: 'auto', minWidth: 160 }}
                  value={newCert.category}
                  onChange={(e) => setNewCert((s) => ({ ...s, category: e.target.value }))}
                >
                  <option value="English">Bahasa Inggris</option>
                  <option value="Cloud Ops">Cloud Operations</option>
                  <option value="PENS / Akademik">PENS / Akademik</option>
                </select>
                <input
                  type="text"
                  className="input-field"
                  style={{ maxWidth: 180 }}
                  placeholder="Target (mis: Q4 2027)"
                  value={newCert.deadline}
                  onChange={(e) => setNewCert((s) => ({ ...s, deadline: e.target.value }))}
                  required
                />
                <button type="submit" className="btn-primary">
                  Tambah
                </button>
              </form>
            </section>
          </>
        )}
      </main>
    </div>
  );
}
