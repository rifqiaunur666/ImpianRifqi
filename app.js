const STATE_KEY = 'mimpi_konsisten_state_v3';
const PHASE_KEY = 'mimpi_konsisten_phases_v3';
const CERT_KEY = 'mimpi_konsisten_certs_v3';

const DAYS = [
  { id: 'senin', label: 'Senin' },
  { id: 'selasa', label: 'Selasa' },
  { id: 'rabu', label: 'Rabu' },
  { id: 'kamis', label: 'Kamis' },
  { id: 'jumat', label: 'Jumat' },
  { id: 'sabtu', label: 'Sabtu' },
  { id: 'minggu', label: 'Minggu' }
];

// Materi bertahap: Inggris (Basic -> Intermediate -> C2), Cloud Ops (3 Fase), PENS (3 Fase)
const ENGLISH_PHASES = {
  basic: {
    label: 'Fase 1: Basic (A1–A2)',
    days: {
      senin: { focus: 'Kosakata Dasar & Tenses Harian', tasks: [{ id: 'eng-b-sen-1', text: 'Hafal & buat 5 kalimat pakai Simple Present Tense', meta: '20 menit' }, { id: 'eng-b-sen-2', text: 'Baca 1 teks pendek level A2 & catat 5 kata baru', meta: '20 menit' }] },
      selasa: { focus: 'Listening Perlahan & Pronunciation', tasks: [{ id: 'eng-b-sel-1', text: 'Dengar audio/video Inggris lambat dengan subtitle Inggris', meta: '20 menit' }, { id: 'eng-b-sel-2', text: 'Ucapkan ulang 10 kalimat dasar dengan jelas', meta: '15 menit' }] },
      rabu: { focus: 'Kalimat Sederhana (Writing)', tasks: [{ id: 'eng-b-rab-1', text: 'Tulis 1 paragraf (60 kata) tentang kegiatan hari ini', meta: '20 menit' }, { id: 'eng-b-rab-2', text: 'Cek penggunaan to be, a/an/the, dan plural', meta: '15 menit' }] },
      kamis: { focus: 'Speaking Dasar', tasks: [{ id: 'eng-b-kam-1', text: 'Perkenalkan diri & ceritakan hobi dalam 2 menit (rekam suara)', meta: '15 menit' }, { id: 'eng-b-kam-2', text: 'Latih 10 frasa percakapan sehari-hari', meta: '15 menit' }] },
      jumat: { focus: 'Past & Future Tense', tasks: [{ id: 'eng-b-jum-1', text: 'Buat 5 kalimat Past Tense (kejadian kemarin) & 5 Future', meta: '25 menit' }, { id: 'eng-b-jum-2', text: 'Review seluruh kata baru dari Senin–Kamis', meta: '15 menit' }] },
      sabtu: { focus: 'Kuis Dasar', tasks: [{ id: 'eng-b-sab-1', text: 'Kerjakan 20 soal grammar dasar (A1–A2)', meta: '25 menit' }, { id: 'eng-b-sab-2', text: 'Tonton 1 video pendek tanpa terjemahan Indonesia', meta: '20 menit' }] },
      minggu: { focus: 'Review Ringan', tasks: [{ id: 'eng-b-min-1', text: 'Baca ulang catatan kosakata minggu ini', meta: '20 menit' }, { id: 'eng-b-min-2', text: 'Siapkan topik belajar untuk minggu depan', meta: '10 menit' }] }
    }
  },
  intermediate: {
    label: 'Fase 2: Intermediate (B1–B2)',
    days: {
      senin: { focus: 'Reading Artikel & Phrasal Verbs', tasks: [{ id: 'eng-i-sen-1', text: 'Baca 1 artikel berita teknologi/kampus & rangkum 3 poin', meta: '25 menit' }, { id: 'eng-i-sen-2', text: 'Pelajari 5 phrasal verbs & buat contoh kalimatnya', meta: '20 menit' }] },
      selasa: { focus: 'Listening Tanpa Subtitle', tasks: [{ id: 'eng-i-sel-1', text: 'Dengar podcast/TED Talk 15 menit tanpa subtitle', meta: '20 menit' }, { id: 'eng-i-sel-2', text: 'Shadowing 10 menit mengikuti intonasi pembicara', meta: '15 menit' }] },
      rabu: { focus: 'Paragraph & Linking Words', tasks: [{ id: 'eng-i-rab-1', text: 'Tulis opini 150 kata pakai however, although, therefore', meta: '30 menit' }, { id: 'eng-i-rab-2', text: 'Perbaiki struktur kalimat pasif & conditional', meta: '15 menit' }] },
      kamis: { focus: 'Speaking Terstruktur', tasks: [{ id: 'eng-i-kam-1', text: 'Jawab 2 pertanyaan umum (alasan + contoh) selama 3 menit', meta: '20 menit' }, { id: 'eng-i-kam-2', text: 'Evaluasi rekaman: kurangi jeda "eee/uhh"', meta: '15 menit' }] },
      jumat: { focus: 'Grammar B2 (Relative & Modals)', tasks: [{ id: 'eng-i-jum-1', text: 'Latihan 15 soal grammar B1–B2', meta: '25 menit' }, { id: 'eng-i-jum-2', text: 'Baca dokumentasi teknis berbahasa Inggris', meta: '20 menit' }] },
      sabtu: { focus: 'Simulasi Mini Test', tasks: [{ id: 'eng-i-sab-1', text: 'Kerjakan 1 paket Reading + Listening singkat dengan timer', meta: '40 menit' }, { id: 'eng-i-sab-2', text: 'Catat kesalahan yang paling sering muncul', meta: '15 menit' }] },
      minggu: { focus: 'Immersion', tasks: [{ id: 'eng-i-min-1', text: 'Tonton film/dokumenter dengan subtitle Inggris', meta: '40 menit' }, { id: 'eng-i-min-2', text: 'Review catatan kosakata mingguan', meta: '15 menit' }] }
    }
  },
  advanced: {
    label: 'Fase 3: Advanced (C1–C2)',
    days: {
      senin: { focus: 'Teks Akademik Kompleks', tasks: [{ id: 'eng-a-sen-1', text: 'Baca 1 esai The Economist / jurnal & catat 5 frasa C2', meta: '30 menit' }, { id: 'eng-a-sen-2', text: 'Latihan 15 soal Reading C1/C2', meta: '25 menit' }] },
      selasa: { focus: 'Native Speed & Nuance', tasks: [{ id: 'eng-a-sel-1', text: 'Dengar debat/kuliah universitas tanpa subtitle', meta: '25 menit' }, { id: 'eng-a-sel-2', text: 'Shadowing 15 menit dengan penekanan stres kata', meta: '15 menit' }] },
      rabu: { focus: 'Academic Writing C2', tasks: [{ id: 'eng-a-rab-1', text: 'Tulis esai 250 kata pakai inversion & complex clauses', meta: '35 menit' }, { id: 'eng-a-rab-2', text: 'Polish diksi agar ringkas dan presisi', meta: '15 menit' }] },
      kamis: { focus: 'Argumen Spontan', tasks: [{ id: 'eng-a-kam-1', text: 'Rekam monolog 5 menit tentang isu global/teknologi', meta: '20 menit' }, { id: 'eng-a-kam-2', text: 'Audit pronunciation & kohesi argumen', meta: '20 menit' }] },
      jumat: { focus: 'Collocation & Idiom C2', tasks: [{ id: 'eng-a-jum-1', text: 'Pelajari 10 collocation tingkat lanjut dalam konteks', meta: '25 menit' }, { id: 'eng-a-jum-2', text: 'Baca paper riset penuh berbahasa Inggris', meta: '30 menit' }] },
      sabtu: { focus: 'Full Section Simulation', tasks: [{ id: 'eng-a-sab-1', text: 'Simulasi 1 section IELTS/TOEFL full dengan timer ketat', meta: '45 menit' }, { id: 'eng-a-sab-2', text: 'Analisis pola error untuk perbaikan', meta: '15 menit' }] },
      minggu: { focus: 'Konsolidasi C2', tasks: [{ id: 'eng-a-min-1', text: 'Tonton dokumenter panjang tanpa subtitle', meta: '40 menit' }, { id: 'eng-a-min-2', text: 'Review seluruh catatan frasa C2 minggu ini', meta: '20 menit' }] }
    }
  }
};

const CLOUD_PHASES = {
  foundations: {
    senin: { focus: 'Linux CLI & File System', tasks: [{ id: 'cld-f-sen-1', text: 'Praktik chmod, chown, grep, dan pipe di terminal', meta: '30 menit' }, { id: 'cld-f-sen-2', text: 'Pahami struktur direktori Linux (/etc, /var, /usr)', meta: '20 menit' }] },
    selasa: { focus: 'Git & Version Control', tasks: [{ id: 'cld-f-sel-1', text: 'Latihan branch, merge, rebase, dan resolve conflict', meta: '30 menit' }, { id: 'cld-f-sel-2', text: 'Rapikan 1 repo proyek dengan README yang jelas', meta: '20 menit' }] },
    rabu: { focus: 'Networking Dasar', tasks: [{ id: 'cld-f-rab-1', text: 'Pahami IP, Subnetting, DNS, dan HTTP/HTTPS', meta: '30 menit' }, { id: 'cld-f-rab-2', text: 'Coba perintah curl, dig, ping, dan ss/netstat', meta: '20 menit' }] },
    kamis: { focus: 'Process & Service Linux', tasks: [{ id: 'cld-f-kam-1', text: 'Kelola service dengan systemctl & cek log journalctl', meta: '30 menit' }, { id: 'cld-f-kam-2', text: 'Buat 1 bash script sederhana untuk backup folder', meta: '25 menit' }] },
    jumat: { focus: 'Web Server & Reverse Proxy', tasks: [{ id: 'cld-f-jum-1', text: 'Konfigurasi Nginx dasar sebagai static server', meta: '35 menit' }, { id: 'cld-f-jum-2', text: 'Pahami konsep port forwarding & firewall (ufw)', meta: '20 menit' }] },
    sabtu: { focus: 'Lab Gabungan', tasks: [{ id: 'cld-f-sab-1', text: 'Deploy aplikasi sederhana di VM/WSL dengan Nginx', meta: '45 menit' }, { id: 'cld-f-sab-2', text: 'Catat langkah troubleshooting yang ditemui', meta: '15 menit' }] },
    minggu: { focus: 'Review Fondasi', tasks: [{ id: 'cld-f-min-1', text: 'Ringkas perintah Linux & Networking minggu ini', meta: '25 menit' }, { id: 'cld-f-min-2', text: 'Tentukan materi lanjutan untuk minggu depan', meta: '15 menit' }] }
  },
  containers: {
    senin: { focus: 'Docker Dasar', tasks: [{ id: 'cld-c-sen-1', text: 'Buat Dockerfile untuk 1 aplikasi & build image', meta: '35 menit' }, { id: 'cld-c-sen-2', text: 'Pahami perbedaan image, container, dan volume', meta: '20 menit' }] },
    selasa: { focus: 'Docker Compose', tasks: [{ id: 'cld-c-sel-1', text: 'Hubungkan app + database pakai docker-compose.yml', meta: '35 menit' }, { id: 'cld-c-sel-2', text: 'Cek logs & resource container (docker stats)', meta: '20 menit' }] },
    rabu: { focus: 'CI/CD GitHub Actions', tasks: [{ id: 'cld-c-rab-1', text: 'Buat workflow YAML untuk auto-test saat push', meta: '35 menit' }, { id: 'cld-c-rab-2', text: 'Tambahkan step build Docker image di pipeline', meta: '20 menit' }] },
    kamis: { focus: 'Terraform Dasar', tasks: [{ id: 'cld-c-kam-1', text: 'Tulis konfigurasi Terraform sederhana (provider & resource)', meta: '35 menit' }, { id: 'cld-c-kam-2', text: 'Pahami terraform plan, apply, dan state file', meta: '20 menit' }] },
    jumat: { focus: 'Multi-Stage Build & Optimasi', tasks: [{ id: 'cld-c-jum-1', text: 'Perkecil ukuran Docker image dengan multi-stage build', meta: '35 menit' }, { id: 'cld-c-jum-2', text: 'Audit .dockerignore & keamanan env variable', meta: '20 menit' }] },
    sabtu: { focus: 'Mini Project CI/CD', tasks: [{ id: 'cld-c-sab-1', text: 'Integrasikan repo app -> GitHub Actions -> Docker', meta: '50 menit' }, { id: 'cld-c-sab-2', text: 'Dokumentasikan arsitektur di README', meta: '15 menit' }] },
    minggu: { focus: 'Review Container & IaC', tasks: [{ id: 'cld-c-min-1', text: 'Review file YAML & Terraform yang dibuat minggu ini', meta: '25 menit' }, { id: 'cld-c-min-2', text: 'Siapkan skenario lab berikutnya', meta: '15 menit' }] }
  },
  production: {
    senin: { focus: 'Kubernetes Core', tasks: [{ id: 'cld-p-sen-1', text: 'Deploy Pod, Deployment, dan Service di k3s/minikube', meta: '40 menit' }, { id: 'cld-p-sen-2', text: 'Latihan kubectl describe & logs untuk debugging', meta: '20 menit' }] },
    selasa: { focus: 'Ingress & Config', tasks: [{ id: 'cld-p-sel-1', text: 'Pisahkan konfigurasi pakai ConfigMap & Secret', meta: '35 menit' }, { id: 'cld-p-sel-2', text: 'Routing traffic dengan Ingress controller', meta: '25 menit' }] },
    rabu: { focus: 'Monitoring & Metrics', tasks: [{ id: 'cld-p-rab-1', text: 'Setup Prometheus/Grafana dasar untuk pantau CPU/RAM', meta: '40 menit' }, { id: 'cld-p-rab-2', text: 'Pahami konsep SLI, SLO, dan Alerting', meta: '20 menit' }] },
    kamis: { focus: 'IAM & Cloud Security', tasks: [{ id: 'cld-p-kam-1', text: 'Terapkan prinsip least-privilege pada role/policy', meta: '35 menit' }, { id: 'cld-p-kam-2', text: 'Review manajemen secret & rotasi credential', meta: '20 menit' }] },
    jumat: { focus: 'Troubleshooting', tasks: [{ id: 'cld-p-jum-1', text: 'Simulasikan & perbaiki CrashLoopBackOff / ImagePullBackOff', meta: '40 menit' }, { id: 'cld-p-jum-2', text: 'Catat checklist debugging produksi', meta: '20 menit' }] },
    sabtu: { focus: 'High Availability Lab', tasks: [{ id: 'cld-p-sab-1', text: 'Uji rolling update & rollback deployment tanpa downtime', meta: '45 menit' }, { id: 'cld-p-sab-2', text: 'Tulis post-mortem singkat dari simulasi', meta: '15 menit' }] },
    minggu: { focus: 'Arsitektur Cloud', tasks: [{ id: 'cld-p-min-1', text: 'Gambar 1 diagram arsitektur cloud lengkap', meta: '30 menit' }, { id: 'cld-p-min-2', text: 'Review seluruh catatan Cloud Ops minggu ini', meta: '20 menit' }] }
  }
};

const PENS_PHASES = {
  academic: {
    senin: { focus: 'Stabilitas IPK', tasks: [{ id: 'pns-a-sen-1', text: 'Review catatan kuliah hari ini maksimal 24 jam setelah kelas', meta: '35 menit' }, { id: 'pns-a-sen-2', text: 'Catat seluruh deadline tugas minggu ini', meta: '15 menit' }] },
    selasa: { focus: 'Praktikum & Tugas', tasks: [{ id: 'pns-a-sel-1', text: 'Cicil laporan/tugas praktikum PENS minimal 1 bagian', meta: '40 menit' }, { id: 'pns-a-sel-2', text: 'Rapikan folder materi kuliah per mata kuliah', meta: '15 menit' }] },
    rabu: { focus: 'Pendalaman Konsep', tasks: [{ id: 'pns-a-rab-1', text: 'Pelajari ulang 1 topik kuliah yang paling sulit', meta: '40 menit' }, { id: 'pns-a-rab-2', text: 'Buat ringkasan rumus/konsep siap UTS/UAS', meta: '20 menit' }] },
    kamis: { focus: 'Eksekusi Tugas Besar', tasks: [{ id: 'pns-a-kam-1', text: 'Kerjakan proyek/tugas besar H-3 sebelum tenggat', meta: '45 menit' }, { id: 'pns-a-kam-2', text: 'Diskusi/tanya dosen jika ada blokir materi', meta: '15 menit' }] },
    jumat: { focus: 'Audit Nilai & Kehadiran', tasks: [{ id: 'pns-a-jum-1', text: 'Cek progres nilai kuis & kehadiran minggu ini', meta: '20 menit' }, { id: 'pns-a-jum-2', text: 'Selesaikan sisa tugas mingguan sebelum akhir pekan', meta: '30 menit' }] },
    sabtu: { focus: 'Proyek Portofolio Kampus', tasks: [{ id: 'pns-a-sab-1', text: 'Kembangkan 1 proyek kuliah agar layak masuk portofolio', meta: '50 menit' }, { id: 'pns-a-sab-2', text: 'Push kode/dokumentasi proyek ke GitHub', meta: '15 menit' }] },
    minggu: { focus: 'Perencanaan Pekan Depan', tasks: [{ id: 'pns-a-min-1', text: 'Susun jadwal belajar & target IPK minggu depan', meta: '25 menit' }, { id: 'pns-a-min-2', text: 'Siapkan materi kuliah untuk hari Senin', meta: '20 menit' }] }
  },
  prep: {
    senin: { focus: 'Riset Program Double Degree PENS', tasks: [{ id: 'pns-p-sen-1', text: 'Cek syarat IPK, bahasa, dan timeline Double Degree PENS', meta: '25 menit' }, { id: 'pns-p-sen-2', text: 'Review materi kuliah inti agar IPK tetap >3.75', meta: '35 menit' }] },
    selasa: { focus: 'Dokumen Akademik', tasks: [{ id: 'pns-p-sel-1', text: 'Rapikan transkrip, daftar prestasi, dan dokumen identitas', meta: '30 menit' }, { id: 'pns-p-sel-2', text: 'Cicil tugas kuliah PENS tepat waktu', meta: '35 menit' }] },
    rabu: { focus: 'Motivation Letter', tasks: [{ id: 'pns-p-rab-1', text: 'Tulis/revisi 1 paragraf Motivation Letter Double Degree', meta: '35 menit' }, { id: 'pns-p-rab-2', text: 'Minta feedback atau baca ulang dengan kritis', meta: '20 menit' }] },
    kamis: { focus: 'Study Plan', tasks: [{ id: 'pns-p-kam-1', text: 'Susun poin Study Plan & rencana riset di kampus tujuan', meta: '35 menit' }, { id: 'pns-p-kam-2', text: 'Pertahankan fokus belajar mata kuliah inti', meta: '30 menit' }] },
    jumat: { focus: 'Surat Rekomendasi', tasks: [{ id: 'pns-p-jum-1', text: 'Siapkan daftar 2 dosen & draf pengantar surat rekomendasi', meta: '25 menit' }, { id: 'pns-p-jum-2', text: 'Audit seluruh kelengkapan berkas seleksi', meta: '20 menit' }] },
    sabtu: { focus: 'Deep Work Berkas', tasks: [{ id: 'pns-p-sab-1', text: 'Finalisasi draf CV akademik berbahasa Inggris', meta: '45 menit' }, { id: 'pns-p-sab-2', text: 'Simpan seluruh berkas dalam 1 folder terstruktur', meta: '15 menit' }] },
    minggu: { focus: 'Evaluasi Kesiapan', tasks: [{ id: 'pns-p-min-1', text: 'Cek checklist syarat PENS yang masih kurang', meta: '25 menit' }, { id: 'pns-p-min-2', text: 'Atur jadwal minggu depan', meta: '15 menit' }] }
  },
  interview: {
    senin: { focus: 'Pitching Diri & Tujuan', tasks: [{ id: 'pns-i-sen-1', text: 'Latih jawaban "Why Double Degree PENS?" dalam 2 menit', meta: '25 menit' }, { id: 'pns-i-sen-2', text: 'Review materi kuliah inti', meta: '30 menit' }] },
    selasa: { focus: 'Presentasi Proyek', tasks: [{ id: 'pns-i-sel-1', text: 'Siapkan penjelasan singkat 2 proyek terbaikmu', meta: '35 menit' }, { id: 'pns-i-sel-2', text: 'Rapikan slide/portofolio pendukung', meta: '25 menit' }] },
    rabu: { focus: 'Pertanyaan Teknis & Riset', tasks: [{ id: 'pns-i-rab-1', text: 'Jawab 3 pertanyaan seputar rencana studi & kontribusi', meta: '30 menit' }, { id: 'pns-i-rab-2', text: 'Cek kesiapan mental & bahasa Inggris formal', meta: '20 menit' }] },
    kamis: { focus: 'Mock Interview', tasks: [{ id: 'pns-i-kam-1', text: 'Simulasi wawancara 15 menit (rekam & evaluasi)', meta: '30 menit' }, { id: 'pns-i-kam-2', text: 'Perbaiki jawaban yang masih bertele-tele', meta: '20 menit' }] },
    jumat: { focus: 'Kesiapan Administrasi', tasks: [{ id: 'pns-i-jum-1', text: 'Verifikasi ulang seluruh berkas & jadwal seleksi', meta: '25 menit' }, { id: 'pns-i-jum-2', text: 'Pastikan IPK & tugas semester aman', meta: '25 menit' }] },
    sabtu: { focus: 'Simulasi Penuh', tasks: [{ id: 'pns-i-sab-1', text: 'Latihan tanya-jawab lengkap dari perkenalan hingga penutup', meta: '40 menit' }, { id: 'pns-i-sab-2', text: 'Catat poin kuat untuk ditonjolkan', meta: '15 menit' }] },
    minggu: { focus: 'Rest & Final Check', tasks: [{ id: 'pns-i-min-1', text: 'Review ringan ringkasan portofolio', meta: '20 menit' }, { id: 'pns-i-min-2', text: 'Siapkan target minggu depan', meta: '15 menit' }] }
  }
};

const DEFAULT_CERTS = [
  { id: 'c-1', title: 'IELTS / TOEFL iBT (Target C1–C2 untuk Double Degree)', category: 'English', deadline: 'Q3 2027', done: false },
  { id: 'c-2', title: 'AWS Certified Cloud Practitioner / Solutions Architect', category: 'Cloud Ops', deadline: 'Q4 2027', done: false },
  { id: 'c-3', title: 'CKA (Certified Kubernetes Administrator) / Linux Foundation', category: 'Cloud Ops', deadline: 'Q1 2028', done: false },
  { id: 'c-4', title: 'CV ATS Internasional + Portofolio GitHub Terkurasi', category: 'PENS / Akademik', deadline: 'Q2 2027', done: false }
];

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

function saveJSON(key, val) {
  localStorage.setItem(key, JSON.stringify(val));
}

let activeDay = getTodayId();

function getPhases() {
  return loadJSON(PHASE_KEY, {
    english: 'basic',
    cloud: 'foundations',
    pens: 'academic'
  });
}

function getDayData(dayId, phases) {
  return {
    english: ENGLISH_PHASES[phases.english].days[dayId],
    pens: PENS_PHASES[phases.pens][dayId],
    cloud: CLOUD_PHASES[phases.cloud][dayId]
  };
}

function getDayTasks(dayId, phases) {
  const d = getDayData(dayId, phases);
  return [...d.english.tasks, ...d.pens.tasks, ...d.cloud.tasks];
}

function getDayStats(dayId, state, phases) {
  const tasks = getDayTasks(dayId, phases);
  const done = tasks.filter((t) => Boolean(state[t.id])).length;
  return { done, total: tasks.length, pct: tasks.length ? Math.round((done / tasks.length) * 100) : 0 };
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    el.hidden = true;
  }, 2600);
}

function renderTabs(state, phases) {
  const container = document.getElementById('day-tabs');
  container.innerHTML = '';

  DAYS.forEach((d) => {
    const stats = getDayStats(d.id, state, phases);
    const isAllDone = stats.done === stats.total && stats.total > 0;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `day-tab ${d.id === activeDay ? 'active' : ''} ${isAllDone ? 'done' : ''}`;
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', d.id === activeDay ? 'true' : 'false');

    const name = document.createElement('span');
    name.className = 'day-tab-name';
    name.textContent = d.label;

    const status = document.createElement('span');
    status.className = 'day-tab-status mono';
    status.textContent = isAllDone ? 'Tuntas' : `${stats.done}/${stats.total} PR`;

    btn.appendChild(name);
    btn.appendChild(status);
    btn.addEventListener('click', () => {
      activeDay = d.id;
      renderDaily();
    });

    container.appendChild(btn);
  });
}

function createPillarCard(badgeText, badgeClass, title, data, state) {
  const card = document.createElement('article');
  card.className = 'pillar-card';

  const doneCount = data.tasks.filter((t) => Boolean(state[t.id])).length;

  const header = document.createElement('div');
  header.className = 'pillar-header';

  const badge = document.createElement('span');
  badge.className = `pillar-badge ${badgeClass}`;
  badge.textContent = badgeText;

  const count = document.createElement('span');
  count.className = 'pillar-count mono';
  count.textContent = `${doneCount}/${data.tasks.length} selesai`;

  header.appendChild(badge);
  header.appendChild(count);

  const h3 = document.createElement('h3');
  h3.className = 'pillar-title';
  h3.textContent = title;

  const focus = document.createElement('p');
  focus.className = 'pillar-focus';
  focus.textContent = `Fokus: ${data.focus}`;

  const list = document.createElement('ul');
  list.className = 'pr-list';

  data.tasks.forEach((task) => {
    const li = document.createElement('li');
    const isChecked = Boolean(state[task.id]);

    const label = document.createElement('label');
    label.className = `pr-item ${isChecked ? 'checked' : ''}`;

    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.checked = isChecked;
    cb.addEventListener('change', () => {
      const next = loadJSON(STATE_KEY, {});
      next[task.id] = cb.checked;
      saveJSON(STATE_KEY, next);
      renderDaily();
    });

    const textWrap = document.createElement('div');
    const textSpan = document.createElement('span');
    textSpan.className = 'pr-text';
    textSpan.textContent = task.text;

    const metaSpan = document.createElement('span');
    metaSpan.className = 'pr-meta mono';
    metaSpan.textContent = `Estimasi: ${task.meta}`;

    textWrap.appendChild(textSpan);
    textWrap.appendChild(metaSpan);
    label.appendChild(cb);
    label.appendChild(textWrap);
    li.appendChild(label);
    list.appendChild(li);
  });

  card.appendChild(header);
  card.appendChild(h3);
  card.appendChild(focus);
  card.appendChild(list);
  return card;
}

function renderSummary(state, phases) {
  const dayObj = DAYS.find((d) => d.id === activeDay);
  const stats = getDayStats(activeDay, state, phases);

  document.getElementById('active-day-label').textContent = dayObj.label;
  document.getElementById('day-pct').textContent = `${stats.pct}%`;
  const bar = document.getElementById('day-bar');
  bar.style.width = `${stats.pct}%`;
  bar.parentElement.setAttribute('aria-valuenow', String(stats.pct));
  document.getElementById('day-fraction').textContent = `${stats.done} / ${stats.total} PR selesai`;

  let weekDone = 0;
  let weekTotal = 0;
  let completedDays = 0;

  DAYS.forEach((d) => {
    const s = getDayStats(d.id, state, phases);
    weekDone += s.done;
    weekTotal += s.total;
    if (s.done === s.total && s.total > 0) completedDays += 1;
  });

  const weekPct = weekTotal ? Math.round((weekDone / weekTotal) * 100) : 0;
  document.getElementById('week-fraction').textContent = `Minggu ini: ${weekPct}%`;
  document.getElementById('streak-count').textContent = String(completedDays);
}

function renderDaily() {
  const state = loadJSON(STATE_KEY, {});
  const phases = getPhases();

  document.getElementById('english-level').value = phases.english;
  document.getElementById('cloud-phase').value = phases.cloud;
  document.getElementById('pens-phase').value = phases.pens;

  renderTabs(state, phases);
  renderSummary(state, phases);

  const grid = document.getElementById('pillars-grid');
  grid.innerHTML = '';
  const dayData = getDayData(activeDay, phases);

  grid.appendChild(
    createPillarCard(ENGLISH_PHASES[phases.english].label, 'badge-c2', 'Bahasa Inggris (Bertahap ke C2)', dayData.english, state)
  );
  grid.appendChild(
    createPillarCard('PENS DOUBLE DEGREE', 'badge-pens', 'Double Degree PENS', dayData.pens, state)
  );
  grid.appendChild(
    createPillarCard('CLOUD OPERATIONS', 'badge-cloud', 'Cloud Operations', dayData.cloud, state)
  );
}

function renderCerts() {
  const certs = loadJSON(CERT_KEY, DEFAULT_CERTS);
  const grid = document.getElementById('cert-grid');
  grid.innerHTML = '';

  certs.forEach((c) => {
    const card = document.createElement('article');
    card.className = 'cert-card';

    const top = document.createElement('div');
    top.className = 'cert-top';

    const cat = document.createElement('span');
    cat.className = 'cert-cat';
    cat.textContent = c.category;

    const deadline = document.createElement('span');
    deadline.className = 'cert-deadline mono';
    deadline.textContent = c.deadline;

    top.appendChild(cat);
    top.appendChild(deadline);

    const title = document.createElement('h3');
    title.className = 'cert-title';
    title.textContent = c.title;

    const label = document.createElement('label');
    label.className = 'cert-check';

    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.checked = Boolean(c.done);
    cb.addEventListener('change', () => {
      const updated = loadJSON(CERT_KEY, DEFAULT_CERTS).map((item) =>
        item.id === c.id ? { ...item, done: cb.checked } : item
      );
      saveJSON(CERT_KEY, updated);
      renderCerts();
    });

    const span = document.createElement('span');
    span.textContent = c.done ? 'Sertifikasi / CV Tercapai' : 'Tandai jika sudah lulus / selesai';

    label.appendChild(cb);
    label.appendChild(span);

    card.appendChild(top);
    card.appendChild(title);
    card.appendChild(label);
    grid.appendChild(card);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderDaily();
  renderCerts();

  // Navigation
  document.querySelectorAll('.nav-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const view = btn.dataset.view;
      document.querySelectorAll('.nav-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('view-daily').hidden = view !== 'daily';
      document.getElementById('view-cert').hidden = view !== 'cert';
    });
  });

  // Phase / Material Switchers
  ['english-level', 'cloud-phase', 'pens-phase'].forEach((id) => {
    document.getElementById(id).addEventListener('change', () => {
      const next = {
        english: document.getElementById('english-level').value,
        cloud: document.getElementById('cloud-phase').value,
        pens: document.getElementById('pens-phase').value
      };
      saveJSON(PHASE_KEY, next);
      renderDaily();
      showToast('Materi & level diperbarui.');
    });
  });

  // Reset Day
  document.getElementById('btn-reset-day').addEventListener('click', () => {
    const state = loadJSON(STATE_KEY, {});
    const phases = getPhases();
    getDayTasks(activeDay, phases).forEach((t) => {
      delete state[t.id];
    });
    saveJSON(STATE_KEY, state);
    renderDaily();
    showToast('Centang PR hari ini direset.');
  });

  // Add Certification
  document.getElementById('cert-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('cert-title').value.trim();
    const category = document.getElementById('cert-category').value;
    const deadline = document.getElementById('cert-deadline').value.trim();
    if (!title || !deadline) return;

    const certs = loadJSON(CERT_KEY, DEFAULT_CERTS);
    certs.push({ id: `c-${Date.now()}`, title, category, deadline, done: false });
    saveJSON(CERT_KEY, certs);
    e.target.reset();
    renderCerts();
    showToast('Target sertifikasi ditambahkan.');
  });
});
