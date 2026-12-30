export const DAYS = [
  { id: 'senin', label: 'Senin', short: 'Sen' },
  { id: 'selasa', label: 'Selasa', short: 'Sel' },
  { id: 'rabu', label: 'Rabu', short: 'Rab' },
  { id: 'kamis', label: 'Kamis', short: 'Kam' },
  { id: 'jumat', label: 'Jumat', short: 'Jum' },
  { id: 'sabtu', label: 'Sabtu', short: 'Sab' },
  { id: 'minggu', label: 'Minggu', short: 'Min' }
];

export const ENGLISH_PHASES = {
  basic: {
    label: 'Fase 1: Basic (A1–A2)',
    days: {
      senin: {
        focus: 'A1–A2: IPA Phonetics, To Be & Simple Present',
        tasks: [
          { id: 'eng-b-sen-1', text: 'Latih IPA Phonetics, Personal Pronouns, & Simple Present Tense', meta: '20 menit' },
          { id: 'eng-b-sen-2', text: 'Buat 5 kalimat pakai Articles (A/An/The) & Prepositions (In/On/At)', meta: '20 menit' },
          { id: 'eng-b-sen-spk', text: 'Speaking: Perkenalkan diri & ceritakan rutinitas harian pakai Simple Present', meta: '10 menit' }
        ]
      },
      selasa: {
        focus: 'A1–A2: Wh-Questions, Adverbs of Frequency & Past Simple',
        tasks: [
          { id: 'eng-b-sel-1', text: 'Latihan Wh-Questions (Who/What) & Adverbs of Frequency (Always/Never)', meta: '20 menit' },
          { id: 'eng-b-sel-2', text: 'Hafal 10 Irregular Verbs & buat 5 kalimat Past Simple', meta: '20 menit' },
          { id: 'eng-b-sel-spk', text: 'Speaking: Ceritakan 1 kejadian kemarin pakai Past Simple (2 menit)', meta: '10 menit' }
        ]
      },
      rabu: {
        focus: 'A2: Present Continuous, Countable/Uncountable & Quantifiers',
        tasks: [
          { id: 'eng-b-rab-1', text: 'Bedakan Countable vs Uncountable Nouns + Much/Many/A lot of', meta: '20 menit' },
          { id: 'eng-b-rab-2', text: 'Tulis 1 paragraf pakai Present Continuous & Basic Conjunctions (And/But/So)', meta: '20 menit' },
          { id: 'eng-b-rab-spk', text: 'Speaking: Baca keras paragrafmu lalu ceritakan ulang tanpa teks', meta: '10 menit' }
        ]
      },
      kamis: {
        focus: 'A2: Comparatives, Superlatives & Future (Going to / Will)',
        tasks: [
          { id: 'eng-b-kam-1', text: 'Buat 5 kalimat perbandingan (Comparatives & Superlatives)', meta: '20 menit' },
          { id: 'eng-b-kam-2', text: 'Latihan Future with "Going to" vs "Will" & Modal Ability (Can/Could)', meta: '20 menit' },
          { id: 'eng-b-kam-spk', text: 'Speaking: Ceritakan rencana akhir pekanmu pakai "Going to" (2 menit)', meta: '10 menit' }
        ]
      },
      jumat: {
        focus: 'Past & Future Tense',
        tasks: [
          { id: 'eng-b-jum-1', text: 'Buat 5 kalimat Past Tense & 5 Future Tense', meta: '25 menit' },
          { id: 'eng-b-jum-2', text: 'Review seluruh kata baru dari Senin–Kamis', meta: '15 menit' },
          { id: 'eng-b-jum-spk', text: 'Speaking: Ceritakan 1 kejadian kemarin & 1 target besok secara lisan', meta: '10 menit' }
        ]
      },
      sabtu: {
        focus: 'Kuis Dasar',
        tasks: [
          { id: 'eng-b-sab-1', text: 'Kerjakan 20 soal grammar dasar (A1–A2)', meta: '25 menit' },
          { id: 'eng-b-sab-2', text: 'Tonton 1 video pendek tanpa terjemahan Indonesia', meta: '20 menit' },
          { id: 'eng-b-sab-spk', text: 'Speaking: Ringkas isi video yang kamu tonton dengan bahasamu sendiri', meta: '10 menit' }
        ]
      },
      minggu: {
        focus: 'Review Ringan',
        tasks: [
          { id: 'eng-b-min-1', text: 'Baca ulang catatan kosakata minggu ini', meta: '20 menit' },
          { id: 'eng-b-min-2', text: 'Siapkan topik belajar untuk minggu depan', meta: '10 menit' },
          { id: 'eng-b-min-spk', text: 'Speaking: Refleksi minggu ini (apa yang berhasil & perlu diperbaiki)', meta: '10 menit' }
        ]
      }
    }
  },
  intermediate: {
    label: 'Fase 2: Intermediate (B1–B2)',
    days: {
      senin: {
        focus: 'B1–B2: Present Perfect vs Past Simple & Passive Voice',
        tasks: [
          { id: 'eng-i-sen-1', text: 'Latihan Present Perfect Simple vs Past Simple & Defining Relative Clauses', meta: '25 menit' },
          { id: 'eng-i-sen-2', text: 'Ubah 5 kalimat aktif ke Passive Voice & pelajari 5 Phrasal Verbs', meta: '20 menit' },
          { id: 'eng-i-sen-spk', text: 'Speaking: Ceritakan pengalaman belajarmu pakai Present Perfect', meta: '10 menit' }
        ]
      },
      selasa: {
        focus: 'B1–B2: Conditionals (Zero/1st/2nd/3rd) & Modals',
        tasks: [
          { id: 'eng-i-sel-1', text: 'Latihan Zero, First, Second, & Third Conditionals + Modals (Must/Should)', meta: '25 menit' },
          { id: 'eng-i-sel-2', text: 'Dengar podcast 15 menit tanpa subtitle & catat Modals of Deduction', meta: '20 menit' },
          { id: 'eng-i-sel-spk', text: 'Speaking: Beri opini pakai "If I were..." (Second Conditional)', meta: '10 menit' }
        ]
      },
      rabu: {
        focus: 'B2: Reported Speech, Collocations & Complex Linkers',
        tasks: [
          { id: 'eng-i-rab-1', text: 'Tulis opini 150 kata pakai Complex Linkers (Despite, Nevertheless)', meta: '30 menit' },
          { id: 'eng-i-rab-2', text: 'Latihan Gerunds vs Infinitives, Used to, & Reported Speech', meta: '15 menit' },
          { id: 'eng-i-rab-spk', text: 'Speaking: Presentasikan esaimu secara lisan tanpa melihat teks', meta: '10 menit' }
        ]
      },
      kamis: {
        focus: 'Speaking Terstruktur',
        tasks: [
          { id: 'eng-i-kam-1', text: 'Jawab 2 pertanyaan umum (alasan + contoh) 3 menit', meta: '20 menit' },
          { id: 'eng-i-kam-2', text: 'Evaluasi rekaman: kurangi jeda "eee/uhh"', meta: '15 menit' },
          { id: 'eng-i-kam-spk', text: 'Speaking: Ulangi jawaban terbaikmu dengan tempo lebih natural', meta: '10 menit' }
        ]
      },
      jumat: {
        focus: 'Grammar B2 (Relative & Modals)',
        tasks: [
          { id: 'eng-i-jum-1', text: 'Latihan 15 soal grammar B1–B2', meta: '25 menit' },
          { id: 'eng-i-jum-2', text: 'Baca dokumentasi teknis berbahasa Inggris', meta: '20 menit' },
          { id: 'eng-i-jum-spk', text: 'Speaking: Jelaskan 1 konsep teknis yang kamu baca secara sederhana', meta: '10 menit' }
        ]
      },
      sabtu: {
        focus: 'Simulasi Mini Test',
        tasks: [
          { id: 'eng-i-sab-1', text: 'Kerjakan 1 paket Reading + Listening singkat', meta: '40 menit' },
          { id: 'eng-i-sab-2', text: 'Catat kesalahan yang paling sering muncul', meta: '15 menit' },
          { id: 'eng-i-sab-spk', text: 'Speaking: Jawab 2 pertanyaan simulasi wawancara kerja/beasiswa', meta: '10 menit' }
        ]
      },
      minggu: {
        focus: 'Immersion',
        tasks: [
          { id: 'eng-i-min-1', text: 'Tonton film/dokumenter dengan subtitle Inggris', meta: '40 menit' },
          { id: 'eng-i-min-2', text: 'Review catatan kosakata mingguan', meta: '15 menit' },
          { id: 'eng-i-min-spk', text: 'Speaking: Ceritakan ulang alur film/dokumenter selama 3 menit', meta: '10 menit' }
        ]
      }
    }
  },
  advanced: {
    label: 'Fase 3: Advanced (C1–C2)',
    days: {
      senin: {
        focus: 'C1–C2: Inversion, Cleft Sentences & Subjunctive Mood',
        tasks: [
          { id: 'eng-a-sen-1', text: 'Latih Inversion with Negative Adverbials & Cleft Sentences (It/What)', meta: '30 menit' },
          { id: 'eng-a-sen-2', text: 'Baca esai Aeon & catat 5 Discourse Markers / Subtle Nuances', meta: '25 menit' },
          { id: 'eng-a-sen-spk', text: 'Speaking: Ringkas argumen esai pakai Inversion & Subjunctive Mood', meta: '10 menit' }
        ]
      },
      selasa: {
        focus: 'C1–C2: Connected Speech, Regional Accents & Hedging',
        tasks: [
          { id: 'eng-a-sel-1', text: 'Dengar debat/kuliah tanpa subtitle (latih Regional Accents)', meta: '25 menit' },
          { id: 'eng-a-sel-2', text: 'Shadowing 15 menit fokus Connected Speech (Elision & Assimilation)', meta: '15 menit' },
          { id: 'eng-a-sel-spk', text: 'Speaking: Beri sanggahan diplomatis pakai Strategic Hedging', meta: '10 menit' }
        ]
      },
      rabu: {
        focus: 'C1–C2: Stylistic Inversion, Ellipsis & Rhetorical Devices',
        tasks: [
          { id: 'eng-a-rab-1', text: 'Tulis esai 250 kata pakai Ellipsis, Substitution & Rhetorical Devices', meta: '35 menit' },
          { id: 'eng-a-rab-2', text: 'Polish Register & Tone Adaptation agar presisi secara akademik', meta: '15 menit' },
          { id: 'eng-a-rab-spk', text: 'Speaking: Real-time Paraphrasing kesimpulan esaimu dalam 2 menit', meta: '10 menit' }
        ]
      },
      kamis: {
        focus: 'Argumen Spontan',
        tasks: [
          { id: 'eng-a-kam-1', text: 'Rekam monolog 5 menit tentang isu global/teknologi', meta: '20 menit' },
          { id: 'eng-a-kam-2', text: 'Audit pronunciation & kohesi argumen', meta: '20 menit' },
          { id: 'eng-a-kam-spk', text: 'Speaking: Latih improvisasi 2 menit untuk topik acak tanpa persiapan', meta: '10 menit' }
        ]
      },
      jumat: {
        focus: 'Collocation & Idiom C2',
        tasks: [
          { id: 'eng-a-jum-1', text: 'Pelajari 10 collocation tingkat lanjut dalam konteks', meta: '25 menit' },
          { id: 'eng-a-jum-2', text: 'Baca paper riset penuh berbahasa Inggris', meta: '30 menit' },
          { id: 'eng-a-jum-spk', text: 'Speaking: Jelaskan temuan paper riset dengan bahasa profesional', meta: '10 menit' }
        ]
      },
      sabtu: {
        focus: 'Full Section Simulation',
        tasks: [
          { id: 'eng-a-sab-1', text: 'Simulasi 1 section IELTS/TOEFL full dengan timer ketat', meta: '45 menit' },
          { id: 'eng-a-sab-2', text: 'Analisis pola error untuk perbaikan', meta: '15 menit' },
          { id: 'eng-a-sab-spk', text: 'Speaking: Simulasi full IELTS Speaking Part 2 & 3', meta: '15 menit' }
        ]
      },
      minggu: {
        focus: 'Konsolidasi C2',
        tasks: [
          { id: 'eng-a-min-1', text: 'Tonton dokumenter panjang tanpa subtitle', meta: '40 menit' },
          { id: 'eng-a-min-2', text: 'Review seluruh catatan frasa C2 minggu ini', meta: '20 menit' },
          { id: 'eng-a-min-spk', text: 'Speaking: Evaluasi diri & target komunikasi global minggu depan', meta: '10 menit' }
        ]
      }
    }
  }
};

export const PENS_PHASES = {
  academic: {
    label: 'Fase 1: Jaga IPK & Dasar Kuliah',
    days: {
      senin: { focus: 'Stabilitas IPK', tasks: [{ id: 'pns-a-sen-1', text: 'Review catatan kuliah hari ini maksimal 24 jam setelah kelas', meta: '35 menit' }, { id: 'pns-a-sen-2', text: 'Catat seluruh deadline tugas minggu ini', meta: '15 menit' }] },
      selasa: { focus: 'Praktikum & Tugas', tasks: [{ id: 'pns-a-sel-1', text: 'Cicil laporan/tugas praktikum PENS minimal 1 bagian', meta: '40 menit' }, { id: 'pns-a-sel-2', text: 'Rapikan folder materi kuliah per mata kuliah', meta: '15 menit' }] },
      rabu: { focus: 'Pendalaman Konsep', tasks: [{ id: 'pns-a-rab-1', text: 'Pelajari ulang 1 topik kuliah yang paling sulit', meta: '40 menit' }, { id: 'pns-a-rab-2', text: 'Buat ringkasan rumus/konsep siap UTS/UAS', meta: '20 menit' }] },
      kamis: { focus: 'Eksekusi Tugas Besar', tasks: [{ id: 'pns-a-kam-1', text: 'Kerjakan proyek/tugas besar H-3 sebelum tenggat', meta: '45 menit' }, { id: 'pns-a-kam-2', text: 'Diskusi dosen jika ada blokir materi', meta: '15 menit' }] },
      jumat: { focus: 'Audit Nilai & Kehadiran', tasks: [{ id: 'pns-a-jum-1', text: 'Cek progres nilai kuis & kehadiran minggu ini', meta: '20 menit' }, { id: 'pns-a-jum-2', text: 'Selesaikan sisa tugas mingguan sebelum akhir pekan', meta: '30 menit' }] },
      sabtu: { focus: 'Proyek Portofolio Kampus', tasks: [{ id: 'pns-a-sab-1', text: 'Kembangkan 1 proyek kuliah agar layak masuk portofolio', meta: '50 menit' }, { id: 'pns-a-sab-2', text: 'Push kode/dokumentasi proyek ke GitHub', meta: '15 menit' }] },
      minggu: { focus: 'Perencanaan Pekan Depan', tasks: [{ id: 'pns-a-min-1', text: 'Susun jadwal belajar & target IPK minggu depan', meta: '25 menit' }, { id: 'pns-a-min-2', text: 'Siapkan materi kuliah untuk hari Senin', meta: '20 menit' }] }
    }
  },
  prep: {
    label: 'Fase 2: Berkas & Motivation Letter',
    days: {
      senin: { focus: 'Riset Double Degree PENS', tasks: [{ id: 'pns-p-sen-1', text: 'Cek syarat IPK, bahasa, dan timeline Double Degree PENS', meta: '25 menit' }, { id: 'pns-p-sen-2', text: 'Review materi kuliah inti agar IPK tetap >3.75', meta: '35 menit' }] },
      selasa: { focus: 'Dokumen Akademik', tasks: [{ id: 'pns-p-sel-1', text: 'Rapikan transkrip, daftar prestasi, dan dokumen identitas', meta: '30 menit' }, { id: 'pns-p-sel-2', text: 'Cicil tugas kuliah PENS tepat waktu', meta: '35 menit' }] },
      rabu: { focus: 'Motivation Letter', tasks: [{ id: 'pns-p-rab-1', text: 'Tulis/revisi 1 paragraf Motivation Letter Double Degree', meta: '35 menit' }, { id: 'pns-p-rab-2', text: 'Baca ulang dengan kritis & perbaiki alur', meta: '20 menit' }] },
      kamis: { focus: 'Study Plan', tasks: [{ id: 'pns-p-kam-1', text: 'Susun poin Study Plan & rencana riset', meta: '35 menit' }, { id: 'pns-p-kam-2', text: 'Pertahankan fokus belajar mata kuliah inti', meta: '30 menit' }] },
      jumat: { focus: 'Surat Rekomendasi', tasks: [{ id: 'pns-p-jum-1', text: 'Siapkan daftar 2 dosen & draf pengantar surat rekomendasi', meta: '25 menit' }, { id: 'pns-p-jum-2', text: 'Audit kelengkapan berkas seleksi', meta: '20 menit' }] },
      sabtu: { focus: 'Deep Work Berkas', tasks: [{ id: 'pns-p-sab-1', text: 'Finalisasi draf CV akademik berbahasa Inggris', meta: '45 menit' }, { id: 'pns-p-sab-2', text: 'Simpan seluruh berkas dalam 1 folder terstruktur', meta: '15 menit' }] },
      minggu: { focus: 'Evaluasi Kesiapan', tasks: [{ id: 'pns-p-min-1', text: 'Cek checklist syarat PENS yang masih kurang', meta: '25 menit' }, { id: 'pns-p-min-2', text: 'Atur jadwal minggu depan', meta: '15 menit' }] }
    }
  },
  interview: {
    label: 'Fase 3: Portofolio & Wawancara',
    days: {
      senin: { focus: 'Pitching Diri & Tujuan', tasks: [{ id: 'pns-i-sen-1', text: 'Latih jawaban "Why Double Degree PENS?" dalam 2 menit', meta: '25 menit' }, { id: 'pns-i-sen-2', text: 'Review materi kuliah inti', meta: '30 menit' }] },
      selasa: { focus: 'Presentasi Proyek', tasks: [{ id: 'pns-i-sel-1', text: 'Siapkan penjelasan singkat 2 proyek terbaikmu', meta: '35 menit' }, { id: 'pns-i-sel-2', text: 'Rapikan slide/portofolio pendukung', meta: '25 menit' }] },
      rabu: { focus: 'Pertanyaan Teknis & Riset', tasks: [{ id: 'pns-i-rab-1', text: 'Jawab 3 pertanyaan seputar rencana studi', meta: '30 menit' }, { id: 'pns-i-rab-2', text: 'Cek kesiapan bahasa Inggris formal', meta: '20 menit' }] },
      kamis: { focus: 'Mock Interview', tasks: [{ id: 'pns-i-kam-1', text: 'Simulasi wawancara 15 menit (rekam & evaluasi)', meta: '30 menit' }, { id: 'pns-i-kam-2', text: 'Perbaiki jawaban yang masih bertele-tele', meta: '20 menit' }] },
      jumat: { focus: 'Kesiapan Administrasi', tasks: [{ id: 'pns-i-jum-1', text: 'Verifikasi ulang seluruh berkas & jadwal seleksi', meta: '25 menit' }, { id: 'pns-i-jum-2', text: 'Pastikan IPK & tugas semester aman', meta: '25 menit' }] },
      sabtu: { focus: 'Simulasi Penuh', tasks: [{ id: 'pns-i-sab-1', text: 'Latihan tanya-jawab lengkap dari awal hingga penutup', meta: '40 menit' }, { id: 'pns-i-sab-2', text: 'Catat poin kuat untuk ditonjolkan', meta: '15 menit' }] },
      minggu: { focus: 'Rest & Final Check', tasks: [{ id: 'pns-i-min-1', text: 'Review ringan ringkasan portofolio', meta: '20 menit' }, { id: 'pns-i-min-2', text: 'Siapkan target minggu depan', meta: '15 menit' }] }
    }
  }
};

export const CLOUD_PHASES = {
  foundations: {
    label: 'Fase 1: Basic (Linux, Terminal, Git & Networking)',
    days: {
      senin: { focus: 'Linux Dasar & Navigasi Terminal', tasks: [{ id: 'cld-f-sen-1', text: 'Kenali perintah dasar Linux (ls, cd, pwd, mkdir, cp, mv, rm)', meta: '30 menit' }, { id: 'cld-f-sen-2', text: 'Pahami hak akses file (chmod, chown) & struktur folder (/etc, /var, /home)', meta: '20 menit' }, { id: 'cld-f-sen-3', text: 'Refresh Harian: Ulangi 5 perintah Linux dasar tanpa melihat catatan', meta: '10 menit' }] },
      selasa: { focus: 'Git & GitHub Dasar', tasks: [{ id: 'cld-f-sel-1', text: 'Pelajari git init, add, commit, push, pull, dan clone ke GitHub', meta: '30 menit' }, { id: 'cld-f-sel-2', text: 'Latihan membuat branch & merge sederhana untuk proyek', meta: '25 menit' }, { id: 'cld-f-sel-3', text: 'Refresh Harian: Simulasikan git status, diff, & commit di repo latihan', meta: '10 menit' }] },
      rabu: { focus: 'Networking Dasar (IP, DNS & HTTP)', tasks: [{ id: 'cld-f-rab-1', text: 'Pahami cara kerja IP Address, Subnet, DNS, dan HTTP/HTTPS', meta: '30 menit' }, { id: 'cld-f-rab-2', text: 'Praktik cek koneksi & DNS dari terminal (ping, curl, dig)', meta: '20 menit' }, { id: 'cld-f-rab-3', text: 'Refresh Harian: Cek port aktif & uji koneksi DNS dari terminal', meta: '10 menit' }] },
      kamis: { focus: 'SSH, Server & Web Server Dasar', tasks: [{ id: 'cld-f-kam-1', text: 'Pahami cara remote server aman pakai SSH & SSH Key', meta: '30 menit' }, { id: 'cld-f-kam-2', text: 'Kenali cara kerja web server sederhana (Nginx) & port 80/443', meta: '25 menit' }, { id: 'cld-f-kam-3', text: 'Refresh Harian: Test config Nginx (nginx -t) & baca error log', meta: '10 menit' }] },
      jumat: { focus: 'Text Editor & Bash Scripting Dasar', tasks: [{ id: 'cld-f-jum-1', text: 'Latihan edit file konfigurasi di terminal pakai Nano/Vim', meta: '20 menit' }, { id: 'cld-f-jum-2', text: 'Buat Bash script pertama untuk cek disk & status sistem', meta: '30 menit' }, { id: 'cld-f-jum-3', text: 'Refresh Harian: Review 1 bash script lama & rapikan komentarnya', meta: '10 menit' }] },
      sabtu: { focus: 'Lab Gabungan Basic', tasks: [{ id: 'cld-f-sab-1', text: 'Jalankan web sederhana di Linux VM/WSL dengan Nginx lokal', meta: '45 menit' }, { id: 'cld-f-sab-2', text: 'Catat error yang ditemui dan cara memperbaikinya', meta: '15 menit' }, { id: 'cld-f-sab-3', text: 'Refresh Harian: Uji restart service & pastikan app tetap berjalan', meta: '10 menit' }] },
      minggu: { focus: 'Review Basic Fase 1', tasks: [{ id: 'cld-f-min-1', text: 'Ringkas perintah Linux, Git, & Networking minggu ini', meta: '25 menit' }, { id: 'cld-f-min-2', text: 'Siapkan topik lanjutan untuk minggu depan', meta: '15 menit' }, { id: 'cld-f-min-3', text: 'Refresh Harian: Push seluruh catatan & skrip minggu ini ke GitHub', meta: '10 menit' }] }
    }
  },
  containers: {
    label: 'Fase 2: Cloud, Docker, Terraform & CI/CD',
    days: {
      senin: { focus: 'Containers (Docker)', tasks: [{ id: 'cld-c-sen-1', text: 'Tulis Dockerfile multi-stage & build image yang ringan', meta: '35 menit' }, { id: 'cld-c-sen-2', text: 'Pahami container networking, volume, dan docker-compose', meta: '25 menit' }] },
      selasa: { focus: 'Cloud Providers (AWS / GCP)', tasks: [{ id: 'cld-c-sel-1', text: 'Pelajari layanan inti AWS (EC2, S3, VPC, IAM) atau GCP', meta: '35 menit' }, { id: 'cld-c-sel-2', text: 'Eksplorasi konsep Serverless (AWS Lambda / Cloudflare)', meta: '20 menit' }] },
      rabu: { focus: 'Provisioning (Terraform)', tasks: [{ id: 'cld-c-rab-1', text: 'Tulis kode Terraform untuk provision VPC/Compute dasar', meta: '35 menit' }, { id: 'cld-c-rab-2', text: 'Pahami terraform plan, apply, dan remote state', meta: '20 menit' }] },
      kamis: { focus: 'Configuration & CI/CD', tasks: [{ id: 'cld-c-kam-1', text: 'Buat pipeline GitHub Actions (lint, test, build Docker)', meta: '35 menit' }, { id: 'cld-c-kam-2', text: 'Pelajari konsep Configuration Management dengan Ansible', meta: '25 menit' }] },
      jumat: { focus: 'Secret Management', tasks: [{ id: 'cld-c-jum-1', text: 'Praktik kelola secret aman (HashiCorp Vault / SOPS / Env)', meta: '30 menit' }, { id: 'cld-c-jum-2', text: 'Audit repo agar tidak ada credential yang bocor', meta: '20 menit' }] },
      sabtu: { focus: 'Mini Project Cloud + CI/CD', tasks: [{ id: 'cld-c-sab-1', text: 'Integrasikan GitHub Actions -> Docker -> Cloud/VM', meta: '50 menit' }, { id: 'cld-c-sab-2', text: 'Dokumentasikan arsitektur di README', meta: '15 menit' }] },
      minggu: { focus: 'Review Fase 2', tasks: [{ id: 'cld-c-min-1', text: 'Review file Terraform, Dockerfile, & YAML minggu ini', meta: '25 menit' }, { id: 'cld-c-min-2', text: 'Siapkan lab Kubernetes untuk fase berikutnya', meta: '15 menit' }] }
    }
  },
  production: {
    label: 'Fase 3: Kubernetes, Observability & GitOps',
    days: {
      senin: { focus: 'Container Orchestration (Kubernetes)', tasks: [{ id: 'cld-p-sen-1', text: 'Deploy Pod, Deployment, & Service di k3s/minikube/EKS', meta: '40 menit' }, { id: 'cld-p-sen-2', text: 'Latihan kubectl describe, logs, & exec untuk debugging', meta: '20 menit' }] },
      selasa: { focus: 'Infrastructure Monitoring', tasks: [{ id: 'cld-p-sel-1', text: 'Setup Prometheus & Grafana untuk pantau metrik cluster', meta: '40 menit' }, { id: 'cld-p-sel-2', text: 'Buat 1 dashboard & alert rule dasar', meta: '20 menit' }] },
      rabu: { focus: 'Logs & App Monitoring', tasks: [{ id: 'cld-p-rab-1', text: 'Pelajari agregasi log (Loki / Elastic Stack)', meta: '35 menit' }, { id: 'cld-p-rab-2', text: 'Pahami tracing & OpenTelemetry untuk aplikasi', meta: '25 menit' }] },
      kamis: { focus: 'GitOps (ArgoCD / FluxCD)', tasks: [{ id: 'cld-p-kam-1', text: 'Pelajari alur GitOps & sinkronisasi manifest dengan ArgoCD', meta: '35 menit' }, { id: 'cld-p-kam-2', text: 'Uji rollback otomatis saat konfigurasi berubah', meta: '20 menit' }] },
      jumat: { focus: 'Cloud Design Patterns', tasks: [{ id: 'cld-p-jum-1', text: 'Pelajari pola High Availability, Auto-scaling, & Data Management', meta: '35 menit' }, { id: 'cld-p-jum-2', text: 'Simulasikan troubleshooting CrashLoopBackOff', meta: '25 menit' }] },
      sabtu: { focus: 'Production Simulation', tasks: [{ id: 'cld-p-sab-1', text: 'Uji rolling update tanpa downtime & cek metrik Grafana', meta: '45 menit' }, { id: 'cld-p-sab-2', text: 'Tulis post-mortem singkat dari simulasi', meta: '15 menit' }] },
      minggu: { focus: 'Arsitektur & Konsolidasi', tasks: [{ id: 'cld-p-min-1', text: 'Gambar 1 diagram arsitektur Cloud Ops end-to-end', meta: '30 menit' }, { id: 'cld-p-min-2', text: 'Review seluruh catatan produksi minggu ini', meta: '20 menit' }] }
    }
  }
};

export const DEFAULT_CERTS = [
  { id: 'c-1', title: 'IELTS / TOEFL iBT (Target C1–C2 untuk Double Degree)', category: 'English', deadline: 'Q3 2027', done: false },
  { id: 'c-2', title: 'AWS Certified Cloud Practitioner / Solutions Architect', category: 'Cloud Ops', deadline: 'Q4 2027', done: false },
  { id: 'c-3', title: 'CKA (Certified Kubernetes Administrator)', category: 'Cloud Ops', deadline: 'Q1 2028', done: false },
  { id: 'c-4', title: 'CV ATS Internasional + Portofolio GitHub Terkurasi', category: 'PENS / Akademik', deadline: 'Q2 2027', done: false }
];

export const CLOUD_PROJECTS = [
  {
    id: 'prj-1',
    month: 'Bulan 1 | Basic',
    level: 'Basic',
    title: 'Linux Server Health Monitor + Alert Script',
    desc: 'Buat Bash/Python script untuk memantau CPU, RAM, dan Disk di Ubuntu, lalu simpan log otomatis.',
    deliverable: 'Repo GitHub + README cara jalanin'
  },
  {
    id: 'prj-2',
    month: 'Bulan 1 | Basic',
    level: 'Basic',
    title: 'Nginx Reverse Proxy + SSL Lokal untuk Web App',
    desc: 'Setup Nginx sebagai reverse proxy di depan aplikasi web sederhana dengan firewall (ufw) aktif.',
    deliverable: 'Konfigurasi Nginx + dokumentasi arsitektur'
  },
  {
    id: 'prj-3',
    month: 'Bulan 1 | Basic',
    level: 'Basic',
    title: 'Dockerize Aplikasi Web + Database (Compose)',
    desc: 'Buat Dockerfile multi-stage yang ringan dan hubungkan app + PostgreSQL/MySQL via Docker Compose.',
    deliverable: 'Dockerfile + docker-compose.yml'
  },
  {
    id: 'prj-4',
    month: 'Bulan 2 | Intermediate',
    level: 'Intermediate',
    title: 'CI/CD Pipeline Otomatis dengan GitHub Actions',
    desc: 'Setiap push ke main otomatis menjalankan test, build Docker image, dan push ke registry.',
    deliverable: '.github/workflows/ci.yml + badge passing'
  },
  {
    id: 'prj-5',
    month: 'Bulan 2 | Intermediate',
    level: 'Intermediate',
    title: 'Infrastructure as Code dengan Terraform (VPC + VM)',
    desc: 'Provision jaringan VPC, subnet, security group, dan 1 server di AWS/GCP menggunakan Terraform.',
    deliverable: 'Kode Terraform modular + diagram'
  },
  {
    id: 'prj-6',
    month: 'Bulan 2 | Intermediate',
    level: 'Intermediate',
    title: 'Automated Server Setup dengan Ansible',
    desc: 'Buat Ansible playbook untuk menginstal Docker, Nginx, dan hardening SSH secara otomatis.',
    deliverable: 'Playbook YAML + inventory'
  },
  {
    id: 'prj-7',
    month: 'Bulan 3 | Advance',
    level: 'Advance',
    title: 'Deploy Aplikasi di Kubernetes + Ingress',
    desc: 'Jalankan aplikasi multi-replica di k3s/minikube/EKS lengkap dengan ConfigMap, Secret, dan Ingress.',
    deliverable: 'Manifest K8s + uji rolling update'
  },
  {
    id: 'prj-8',
    month: 'Bulan 3 | Advance',
    level: 'Advance',
    title: 'Observability Stack: Prometheus, Grafana & Loki',
    desc: 'Pasang monitoring metrik & agregasi log untuk cluster Kubernetes dengan 1 dashboard alert.',
    deliverable: 'Screenshot dashboard Grafana + config'
  },
  {
    id: 'prj-9',
    month: 'Bulan 3 | Advance',
    level: 'Advance',
    title: 'GitOps Deployment dengan ArgoCD',
    desc: 'Hubungkan repo manifest Kubernetes ke ArgoCD agar setiap perubahan di Git otomatis ter-deploy.',
    deliverable: 'Repo GitOps + demo auto-sync'
  }
];

export const DEFAULT_SCHEDULE_BLOCKS = [
  { id: 'blk-1', time: '07:00 – 15:00', title: 'Fokus Kuliah PENS & Tugas Akademik', note: 'Jaga IPK > 3.75, catat deadline' },
  { id: 'blk-2', time: '16:30 – 17:15', title: 'Bahasa Inggris (45 menit)', note: '1 PR harian sesuai fase (Basic → C2)' },
  { id: 'blk-3', time: '19:30 – 20:30', title: 'Cloud Operations / Project Bulanan (60 menit)', note: 'Praktik terminal, lab, atau cicil project' },
  { id: 'blk-4', time: '20:30 – 20:45', title: 'Evaluasi Singkat & Persiapan Besok', note: 'Centang PR hari ini sebelum istirahat' }
];

export const TWELVE_MONTH_PLAN = [
  {
    month: 1,
    title: 'Bulan 1 | Fondasi Dasar',
    steps: [
      'Inggris (A1–A2): Kuasai Simple Present & 150 kata kerja harian',
      'PENS: Rapikan sistem catatan kuliah & jaga IPK > 3.75',
      'Cloud: Instal Linux (Ubuntu/WSL), kuasai Bash dasar & Git',
      'Project: Selesaikan Project 1 (Linux Health Monitor Script)'
    ]
  },
  {
    month: 2,
    title: 'Bulan 2 | Konsistensi Awal',
    steps: [
      'Inggris (A2): Latih listening lambat + ucapkan 10 kalimat/hari',
      'PENS: Cicil laporan praktikum H-3 sebelum tenggat',
      'Cloud: Pahami OSI Model, DNS, HTTP/HTTPS, SSH & Nginx Proxy',
      'Project: Selesaikan Project 2 (Nginx Reverse Proxy + Firewall)'
    ]
  },
  {
    month: 3,
    title: 'Bulan 3 | Transisi Menengah',
    steps: [
      'Inggris (B1): Baca artikel teknologi & pelajari 5 phrasal verbs/hari',
      'PENS: Pilih 1 proyek kuliah terbaik untuk dipoles ke portofolio',
      'Cloud: Kuasai Dockerfile multi-stage & Docker Compose',
      'Project: Selesaikan Project 3 (Dockerize App + Database)'
    ]
  },
  {
    month: 4,
    title: 'Bulan 4 | Otomasi & CI/CD',
    steps: [
      'Inggris (B1+): Rekam speaking terstruktur 3 menit tanpa jeda',
      'PENS: Riset syarat IPK, bahasa & timeline Double Degree PENS',
      'Cloud: Bangun workflow GitHub Actions (lint, test, build image)',
      'Project: Selesaikan Project 4 (CI/CD Pipeline Otomatis)'
    ]
  },
  {
    month: 5,
    title: 'Bulan 5 | Infrastructure as Code',
    steps: [
      'Inggris (B2): Tulis esai opini 150 kata pakai linking words',
      'PENS: Tulis draft awal Motivation Letter & Study Plan',
      'Cloud: Pelajari Terraform (VPC/VM) & Ansible playbook',
      'Project: Selesaikan Project 5 & 6 (Terraform + Ansible)'
    ]
  },
  {
    month: 6,
    title: 'Bulan 6 | Evaluasi Tengah Tahun',
    steps: [
      'Inggris (B2): Simulasi mini test Reading & Listening dengan timer',
      'PENS: Audit IPK semester & hubungi 2 dosen untuk rekomendasi',
      'Cloud: Praktik Secret Management (Vault/SOPS) & IAM least-privilege',
      'Evaluasi: Review 6 bulan pertama & rapikan seluruh repo GitHub'
    ]
  },
  {
    month: 7,
    title: 'Bulan 7 | Masuk Level Lanjut',
    steps: [
      'Inggris (C1): Baca esai The Economist & catat frasa akademik',
      'PENS: Finalisasi CV akademik berbahasa Inggris',
      'Cloud: Deploy Pod, Deployment, Service & Ingress di Kubernetes',
      'Project: Selesaikan Project 7 (Kubernetes + Ingress)'
    ]
  },
  {
    month: 8,
    title: 'Bulan 8 | Observability & Skala',
    steps: [
      'Inggris (C1): Dengarkan debat/kuliah universitas tanpa subtitle',
      'PENS: Latihan wawancara Double Degree PENS (mock interview)',
      'Cloud: Pasang Prometheus, Grafana & Loki untuk monitoring',
      'Project: Selesaikan Project 8 (Observability Stack)'
    ]
  },
  {
    month: 9,
    title: 'Bulan 9 | GitOps & Arsitektur',
    steps: [
      'Inggris (C1+): Tulis esai akademik 250 kata pakai complex clauses',
      'PENS: Lengkapi dan verifikasi seluruh berkas pendaftaran',
      'Cloud: Terapkan GitOps dengan ArgoCD & pola High Availability',
      'Project: Selesaikan Project 9 (ArgoCD GitOps Deployment)'
    ]
  },
  {
    month: 10,
    title: 'Bulan 10 | Simulasi Sertifikasi',
    steps: [
      'Inggris (C2 Prep): Full section IELTS/TOEFL dengan timer ketat',
      'PENS: Submit berkas & ikuti tahapan seleksi Double Degree',
      'Cloud: Simulasi ujian sertifikasi AWS / CKA & troubleshooting',
      'CV: Masukkan seluruh proyek & sertifikasi ke CV ATS'
    ]
  },
  {
    month: 11,
    title: 'Bulan 11 | Polishing Portofolio',
    steps: [
      'Inggris (C2 Prep): Monolog spontan 5 menit & audit pronunciation',
      'PENS: Pertahankan IPK stabil di semester berjalan',
      'Cloud: Rapikan dokumentasi 9+ proyek GitHub agar siap direview HR',
      'Karier: Mulai lamar posisi magang / junior Cloud Ops global'
    ]
  },
  {
    month: 12,
    title: 'Bulan 12 | Evaluasi 365 Hari',
    steps: [
      'Inggris: Ambil tes resmi / evaluasi akhir menuju C2',
      'PENS: Review pencapaian akademik & target studi lanjut',
      'Cloud: Siapkan arsitektur portofolio unggulan untuk wawancara',
      'Keputusan: Evaluasi hasil 1 tahun & tambah durasi jika siap'
    ]
  }
];

export const MUST_MASTER_TOOLS = [
  { id: 'tl-1', cat: 'Cloud | 1. Fondasi', name: 'Linux (Ubuntu/RHEL) & Bash', why: 'Administrasi server, systemd, permissions, dan troubleshooting.' },
  { id: 'tl-2', cat: 'Cloud | 1. Fondasi', name: 'Jaringan, DNS & Cloudflare', why: 'TCP/IP, HTTP/HTTPS, TLS, Load Balancing, CDN, dan WAF.' },
  { id: 'tl-3', cat: 'Cloud | 1. Fondasi', name: 'Git & GitHub / GitLab', why: 'Branching strategy (GitFlow/Trunk-based) dan Pull Request.' },
  { id: 'tl-4', cat: 'Cloud | 2. Cloud & AI', name: 'AWS & GCP (IAM, VPC, EKS/GKE)', why: 'Layanan cloud utama + NVIDIA GPU Operator & KubeRay untuk AI.' },
  { id: 'tl-5', cat: 'Cloud | 3. IaC', name: 'Terraform / OpenTofu & Pulumi', why: 'Provisioning multi-cloud deklaratif, state, dan modules.' },
  { id: 'tl-6', cat: 'Cloud | 3. IaC', name: 'Crossplane & Ansible', why: 'Infra via API Kubernetes (Crossplane) & config OS (Ansible).' },
  { id: 'tl-7', cat: 'Cloud | 4. Containers', name: 'Docker & containerd', why: 'Multi-stage build yang ringan/aman dan standar runtime OCI.' },
  { id: 'tl-8', cat: 'Cloud | 4. Containers', name: 'Kubernetes, Helm & Karpenter', why: 'Orkestrasi produksi, templating manifest, dan autoscaling node.' },
  { id: 'tl-9', cat: 'Cloud | 5. CI/CD & GitOps', name: 'GitHub Actions, ArgoCD & FluxCD', why: 'Pipeline otomatis dan sinkronisasi cluster berbasis GitOps.' },
  { id: 'tl-10', cat: 'Cloud | 6. Observability', name: 'OpenTelemetry, Prometheus & Grafana', why: 'Standar metrik, logs (Loki), traces (Tempo), dan eBPF Hubble.' },
  { id: 'tl-11', cat: 'Cloud | 8. Mesh & Gateway', name: 'NGINX/Traefik & Istio/Linkerd', why: 'Ingress routing HTTP/HTTPS, mTLS otomatis, dan traffic splitting.' },
  { id: 'tl-12', cat: 'Cloud | 9. Platform & FinOps', name: 'Backstage, OpenCost & Infracost', why: 'Internal Developer Portal dan kontrol biaya cloud/K8s.' },
  { id: 'tl-13', cat: 'Cloud | 10. Code & Data', name: 'Python, Go & Ops DB (PostgreSQL/Redis)', why: 'Otomasi Boto3/CLI, backup/restore, replication, & Kafka.' },
  { id: 'tl-14', cat: 'Cloud | 11. SRE', name: 'PagerDuty & Chaos Mesh', why: 'Manajemen on-call insiden produksi dan uji ketahanan sistem.' },
  { id: 'tl-21', cat: 'Security | DevSecOps', name: 'HashiCorp Vault & ESO', why: 'Manajemen secret, API key, dan sertifikat terenkripsi.' },
  { id: 'tl-22', cat: 'Security | DevSecOps', name: 'Trivy, Kyverno / OPA & Falco', why: 'Vulnerability scan, Policy as Code, dan runtime security.' },
  { id: 'tl-23', cat: 'Security | Network', name: 'Cilium (eBPF Zero Trust) & Nmap', why: 'Keamanan jaringan Zero Trust di K8s dan audit port/traffic.' },
  { id: 'tl-24', cat: 'Security | Server', name: 'Linux Hardening (UFW, Fail2Ban, TLS)', why: 'Keamanan server dari brute-force dan enkripsi HTTPS otomatis.' },
  { id: 'tl-15', cat: 'English | Fondasi', name: 'Grammar & Complex Clauses (A1–C2)', why: 'Struktur kalimat akurat untuk komunikasi formal & akademik.' },
  { id: 'tl-16', cat: 'English | Input', name: 'Reading Dokumentasi & Jurnal (C1–C2)', why: 'Membaca paper, RFC, dan dokumentasi teknis tanpa terjemahan.' },
  { id: 'tl-17', cat: 'English | Input', name: 'Listening Native Speed Tanpa Subtitle', why: 'Memahami diskusi tim global, meeting, dan kuliah internasional.' },
  { id: 'tl-18', cat: 'English | Output', name: 'Speaking, Shadowing & Pronunciation', why: 'Menyampaikan argumen teknis dan wawancara kerja dengan percaya diri.' },
  { id: 'tl-19', cat: 'English | Output', name: 'Professional & Academic Writing', why: 'Menulis esai, laporan insiden (post-mortem), dan email profesional.' },
  { id: 'tl-20', cat: 'English | Kredensial', name: 'Simulasi & Tes Resmi (IELTS / TOEFL)', why: 'Bukti terukur kemampuan bahasa Inggris untuk kerja/studi di luar negeri.' }
];

export const LEARNING_RESOURCES = [
  {
    id: 'res-1',
    cat: 'English | Grammar, Listening & Vocab (Basic)',
    title: 'BBC Learning English',
    desc: 'Materi grammar, kosakata, dan listening bertahap dari dasar hingga menengah dengan audio jelas.',
    url: 'https://www.bbc.co.uk/learningenglish'
  },
  {
    id: 'res-2',
    cat: 'English | Pronunciation & Grammar (Intermediate)',
    title: 'English with Lucy (YouTube)',
    desc: 'Belajar pronunciation British, grammar, dan kosakata natural dari dasar hingga tingkat lanjut.',
    url: 'https://www.youtube.com/@EnglishwithLucy'
  },
  {
    id: 'res-2b',
    cat: 'English | Grammar & Speaking (Basic)',
    title: 'Volka English (YouTube)',
    desc: 'Belajar Bahasa Inggris dari nol dengan penjelasan ringan, grammar dasar, dan latihan speaking.',
    url: 'https://www.youtube.com/@VolkaEnglish'
  },
  {
    id: 'res-2c',
    cat: 'English | Vocabulary, Listening & Speaking (Basic)',
    title: 'ELF - Learning Fast (YouTube)',
    desc: 'Latihan kosakata, pengucapan, dan percakapan dasar Bahasa Inggris yang cepat dan mudah diikuti.',
    url: 'https://www.youtube.com/results?search_query=ELF+Learning+Fast'
  },
  {
    id: 'res-3',
    cat: 'English | Speaking & Listening (Intermediate)',
    title: 'Speak English With Vanessa (YouTube)',
    desc: 'Latihan speaking dan listening harian dengan gaya percakapan santai dan mudah diikuti.',
    url: 'https://www.youtube.com/@SpeakEnglishWithVanessa'
  },
  {
    id: 'res-4',
    cat: 'English | Writing & Grammar (Intermediate)',
    title: 'Purdue OWL (Online Writing Lab)',
    desc: 'Panduan resmi terbaik untuk menulis esai akademik, grammar, dan struktur paragraf C1–C2.',
    url: 'https://owl.purdue.edu/owl/purdue_owl.html'
  },
  {
    id: 'res-5',
    cat: 'English | Reading & Vocabulary (C1–C2)',
    title: 'Aeon Essays',
    desc: 'Esai analitis gratis berstandar C1–C2 untuk memperkaya diksi formal dan pemahaman bacaan.',
    url: 'https://aeon.co/essays'
  },
  {
    id: 'res-5b',
    cat: 'English | Reading & Graded Books (Basic)',
    level: 'Basic',
    title: 'English e-Reader',
    desc: 'Kumpulan buku cerita bahasa Inggris gratis sesuai level CEFR (A1–C2) lengkap dengan audio.',
    url: 'https://english-e-reader.net/'
  },
  {
    id: 'res-6',
    cat: 'English | Speaking, Writing, Reading, Listening (C1–C2)',
    title: 'IELTS Advantage (YouTube)',
    desc: 'Panduan lengkap gratis strategi IELTS Speaking, Writing, Reading, dan Listening untuk skor 8.0+.',
    url: 'https://www.youtube.com/@Ieltsadvantage'
  },
  {
    id: 'res-7',
    cat: 'Cloud | Roadmap Utama (Gratis)',
    title: 'roadmap.sh/devops',
    desc: 'Peta jalan standar industri untuk DevOps dan Cloud Operations dari dasar hingga produksi.',
    url: 'https://roadmap.sh/devops'
  },
  {
    id: 'res-8',
    cat: 'Cloud | Linux Basic (Gratis)',
    title: 'Linux Journey',
    desc: 'Belajar dasar terminal Linux, permissions, networking, dan proses secara interaktif dan gratis.',
    url: 'https://linuxjourney.com/'
  },
  {
    id: 'res-9',
    cat: 'Cloud | YouTube (Basic–Advance)',
    title: 'TechWorld with Nana (YouTube)',
    desc: 'Tutorial paling jelas untuk Docker, Kubernetes, Terraform, CI/CD, dan arsitektur DevOps.',
    url: 'https://www.youtube.com/@TechWorldwithNana'
  },
  {
    id: 'res-10',
    cat: 'Cloud | YouTube Networking & Linux',
    title: 'NetworkChuck (YouTube)',
    desc: 'Belajar Networking, Linux, Docker, dan Cloud dari nol dengan penyampaian yang seru.',
    url: 'https://www.youtube.com/@NetworkChuck'
  },
  {
    id: 'res-11',
    cat: 'Cloud | YouTube Full Course',
    title: 'freeCodeCamp.org (YouTube)',
    desc: 'Kursus full-length gratis (AWS, Linux, Docker, Kubernetes, Terraform) berdurasi berjam-jam.',
    url: 'https://www.youtube.com/@freecodecamp'
  },
  {
    id: 'res-12',
    cat: 'Cloud | Kubernetes Lab (Gratis)',
    title: 'KillerCoda (Interactive K8s Labs)',
    desc: 'Lab praktik Kubernetes & Linux gratis langsung di browser tanpa perlu install cluster berat.',
    url: 'https://killercoda.com/'
  },
  {
    id: 'res-13',
    cat: 'Cyber Security | Praktik (Gratis)',
    title: 'TryHackMe (Free Rooms)',
    desc: 'Lab praktik Linux Hardening, Networking, dan Cloud Security step-by-step.',
    url: 'https://tryhackme.com/'
  },
  {
    id: 'res-14',
    cat: 'English | Kamus Resmi (Gratis)',
    title: 'Oxford Learner’s Dictionaries',
    desc: 'Kamus resmi Oxford lengkap dengan level CEFR (A1–C2), audio British/American, dan collocation.',
    url: 'https://www.oxfordlearnersdictionaries.com/'
  },
  {
    id: 'res-15',
    cat: 'Cloud | Dokumentasi Resmi (Gratis)',
    title: 'Kubernetes Official Documentation',
    desc: 'Referensi utama & tutorial resmi langsung dari CNCF untuk Pod, Deployment, Service, hingga Ingress.',
    url: 'https://kubernetes.io/docs/tutorials/'
  },
  {
    id: 'res-16',
    cat: 'Cloud | Dokumentasi Resmi (Gratis)',
    title: 'Docker Official Docs',
    desc: 'Panduan resmi containerization, multi-stage Dockerfile, dan Docker Compose best practices.',
    url: 'https://docs.docker.com/get-started/'
  },
  {
    id: 'res-17',
    cat: 'Cyber Security | Linux Wargame (Gratis)',
    title: 'OverTheWire: Bandit',
    desc: 'Latihan penguasaan Linux CLI & SSH lewat tantangan keamanan nyata dari level 0 hingga 34.',
    url: 'https://overthewire.org/wargames/bandit/'
  },
  {
    id: 'res-18',
    cat: 'Cyber Security | Standar Global (Gratis)',
    title: 'OWASP Top 10',
    desc: 'Standar industri global untuk memahami 10 celah keamanan aplikasi web & cloud paling kritis.',
    url: 'https://owasp.org/www-project-top-ten/'
  },
  {
    id: 'res-19',
    cat: 'Semester 2 | Pemrograman 2 - C (YouTube)',
    level: 'Basic',
    title: 'freeCodeCamp: C Programming Full Course (YouTube)',
    desc: 'Kursus lengkap Bahasa C dari nol (variabel, pointer, struct, file) dalam satu video terstruktur.',
    url: 'https://www.youtube.com/watch?v=KJgsSFOSQv0'
  },
  {
    id: 'res-20',
    cat: 'Semester 2 | Sistem Digital 2 (YouTube)',
    level: 'Basic',
    title: 'Neso Academy: Digital Electronics (YouTube)',
    desc: 'Playlist lengkap flip-flop, counter, register, multiplexer, dan rangkaian sekuensial.',
    url: 'https://www.youtube.com/playlist?list=PLBlnK6fEyqRjMH3mWf6kwqiTbT798eAOm'
  },
  {
    id: 'res-21',
    cat: 'Semester 2 | Komunikasi Data (YouTube)',
    level: 'Basic',
    title: 'Neso Academy: Computer Networks (YouTube)',
    desc: 'Video kuliah lengkap OSI Layer, modulasi, error detection, dan protokol komunikasi data.',
    url: 'https://www.youtube.com/playlist?list=PLBlnK6fEyqRgMCUAG0XRw78UA8qnv6jEx'
  },
  {
    id: 'res-22',
    cat: 'Semester 2 | Arsitektur Jaringan (YouTube)',
    level: 'Basic',
    title: 'Jeremy’s IT Lab: CCNA Networking (YouTube)',
    desc: 'Playlist gratis terbaik untuk arsitektur jaringan, subnetting, routing, dan switching.',
    url: 'https://www.youtube.com/playlist?list=PLxbwE86jKRgMpuZuLBivzlM8s2Dk5lXBQ'
  },
  {
    id: 'res-23',
    cat: 'Semester 2 | Arsitektur Komputer (YouTube)',
    level: 'Basic',
    title: 'Ben Eater & CrashCourse CS (YouTube)',
    desc: 'Memahami cara kerja CPU, ALU, RAM, dan bus komputer secara visual dari nol.',
    url: 'https://www.youtube.com/@BenEater'
  },
  {
    id: 'res-24',
    cat: 'Semester 2 | Matematika 2 (YouTube)',
    level: 'Basic',
    title: '3Blue1Brown: Calculus & Linear Algebra (YouTube)',
    desc: 'Visualisasi intuitif Kalkulus dan Aljabar Linear agar paham konsepnya, bukan sekadar hafal rumus.',
    url: 'https://www.youtube.com/@3blue1brown'
  }
];
