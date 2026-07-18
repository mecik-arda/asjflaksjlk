"use client";

import { useMemo, useState } from "react";

type Exam = {
  name: string;
  grade: string;
  date: string;
  average: string;
};

type Course = {
  code: string;
  title: string;
  average: string;
  letter: string;
  status: string;
  exams: Exam[];
};

const courses: Course[] = [
  {
    code: "BLM121(A)",
    title: "PROGRAMLAMA DİLLERİNE GİRİŞ",
    average: "0",
    letter: "FF",
    status: "Kaldı",
    exams: [
      { name: "Vize", grade: "G", date: "20.04.2026", average: "35.85" },
      { name: "Ödev", grade: "0", date: "23.06.2026", average: "57.53" },
      { name: "Final", grade: "G", date: "26.06.2026", average: "42.91" },
      { name: "Büt", grade: "G", date: "14.07.2026", average: "45.13" },
    ],
  },
  {
    code: "BLM122(A)",
    title: "AYRIK MATEMATİK",
    average: "55",
    letter: "DD",
    status: "Kaldı",
    exams: [
      { name: "Vize", grade: "55", date: "17.04.2026", average: "71.17" },
      { name: "Final", grade: "35", date: "29.06.2026", average: "57.90" },
      { name: "Büt", grade: "55", date: "10.07.2026", average: "52.38" },
    ],
  },
  {
    code: "BLM221(1)",
    title: "İSTATİSTİĞE GİRİŞ VE OLASILIK",
    average: "6",
    letter: "FF",
    status: "Kaldı",
    exams: [
      { name: "Vize", grade: "17", date: "17.04.2026", average: "43.64" },
      { name: "Final", grade: "1", date: "26.06.2026", average: "50.58" },
      { name: "Büt", grade: "G", date: "13.07.2026", average: "46.91" },
    ],
  },
  {
    code: "BLM222(A)",
    title: "NESNEYE YÖNELİK PROGRAMLAMA",
    average: "24",
    letter: "FF",
    status: "Kaldı",
    exams: [
      { name: "Vize", grade: "4", date: "16.04.2026", average: "43.94" },
      { name: "Ödev", grade: "65", date: "15.06.2026", average: "73.47" },
      { name: "Final", grade: "24", date: "27.06.2026", average: "61.72" },
      { name: "Büt", grade: "19", date: "16.07.2026", average: "57.07" },
    ],
  },
  {
    code: "BLM223(1)",
    title: "SAYISAL BİLGİSAYAR TASARIMI",
    average: "0",
    letter: "FF",
    status: "Kaldı",
    exams: [
      { name: "Vize", grade: "0", date: "06.05.2026", average: "53.34" },
      { name: "Final", grade: "0", date: "26.06.2026", average: "27.02" },
      { name: "Büt", grade: "G", date: "16.07.2026", average: "73.50" },
    ],
  },
  {
    code: "BLM224(A)",
    title: "VERİ YAPILARI VE ALGORİTMALAR",
    average: "0",
    letter: "FF",
    status: "Kaldı",
    exams: [
      { name: "Vize", grade: "1", date: "11.05.2026", average: "47.13" },
      { name: "Ödev", grade: "G", date: "05.06.2026", average: "93.06" },
      { name: "Final", grade: "G", date: "28.06.2026", average: "61.79" },
      { name: "Büt", grade: "G", date: "13.07.2026", average: "51.77" },
    ],
  },
  {
    code: "BLM225(A)",
    title: "ELEKTRONİK",
    average: "15",
    letter: "FF",
    status: "Kaldı",
    exams: [
      { name: "Vize", grade: "5", date: "18.04.2026", average: "69.00" },
      { name: "Ödev", grade: "100", date: "26.06.2026", average: "94.59" },
      { name: "Final", grade: "5", date: "29.06.2026", average: "57.26" },
      { name: "Büt", grade: "G", date: "16.07.2026", average: "49.65" },
    ],
  },
  {
    code: "BLM226(1)",
    title: "NÜMERİK ANALİZ",
    average: "8",
    letter: "FF",
    status: "Kaldı",
    exams: [
      { name: "Vize", grade: "25", date: "18.04.2026", average: "56.90" },
      { name: "Final", grade: "0", date: "26.06.2026", average: "51.02" },
      { name: "Büt", grade: "G", date: "13.07.2026", average: "62.72" },
    ],
  },
  {
    code: "MAD2550(1)",
    title: "Fikri Mülkiyet Uygulamaları",
    average: "55",
    letter: "DD",
    status: "Kaldı",
    exams: [
      { name: "Vize", grade: "50", date: "19.04.2026", average: "62.28" },
      { name: "Ödev", grade: "G", date: "26.06.2026", average: "98.00" },
      { name: "Final", grade: "35", date: "26.06.2026", average: "65.56" },
      { name: "Büt", grade: "67", date: "12.07.2026", average: "59.33" },
    ],
  },
  {
    code: "MAT102(1)",
    title: "MATEMATİK-II",
    average: "25",
    letter: "FF",
    status: "Kaldı",
    exams: [
      { name: "Vize", grade: "6", date: "26.06.2026", average: "45.94" },
      { name: "Final", grade: "1", date: "26.06.2026", average: "55.37" },
      { name: "Büt", grade: "37", date: "10.07.2026", average: "60.21" },
    ],
  },
];

const courseMenuItems = [
  "Ders Kayıt",
  "Dönem Ortalamaları",
  "Not Listesi",
  "Transkript",
  "Transkript Senaryosu",
  "Diğer Belgeler",
  "Müfredat Durum",
  "Müfredat Bilgi Paketi",
  "Staj Başvurusu",
  "Devamsızlık Durumu",
];

export default function Home() {
  const [semester, setSemester] = useState("2025 - 2026 Bahar");
  const [collapsed, setCollapsed] = useState(false);
  const [menuQuery, setMenuQuery] = useState("");
  const visibleCourses = useMemo(() => semester === "2025 - 2026 Bahar" ? courses : [], [semester]);
  const visibleMenuItems = useMemo(() => courseMenuItems.filter((item) => item.toLocaleLowerCase("tr-TR").includes(menuQuery.toLocaleLowerCase("tr-TR"))), [menuQuery]);

  return (
    <div className={collapsed ? "app-shell collapsed" : "app-shell expanded"}>
      <header className="topbar">
        <button className="menu-button" type="button" aria-label="Menü" onClick={() => setCollapsed((value) => !value)}>
          <span />
          <span />
          <span />
        </button>
        <div className="university-name">Trakya Üniversitesi</div>
        <div className="top-semester">2025 - 2026 Bahar</div>
        <div className="top-actions" aria-hidden="true">
          <span className="top-action-icon fa-light">{"\uf015"}</span>
          <span className="top-action-icon announcement-icon fa-light">{"\uf0a1"}</span>
          <span className="notification-count">0</span>
          <div className="profile-chip">
            <img src="/File.jpg" alt="Göktuğ Berke Kuzucu" />
            <span className="user-name">1241602031 - GÖKTUĞ BERKE KUZUCU</span>
          </div>
        </div>
      </header>

      <aside className="sidebar">
        <img className="university-logo" src="/university-logo.gif" alt="Trakya Üniversitesi" />
        <div className="system-title">Öğrenci Bilgi Sistemi</div>
        <label className="menu-search">
          <span className="visually-hidden">Menüde ara</span>
          <input value={menuQuery} onChange={(event) => setMenuQuery(event.target.value)} placeholder="Menüde Ara..." />
        </label>
        <nav aria-label="Öğrenci menüsü">
          <div className="menu-group-title">Genel</div>
          <button className="sidebar-item parent-item" type="button">
            <span className="fa-light">{"\uf233"}</span>
            <span className="menu-label">Genel İşlemler</span>
            <span className="menu-chevron">›</span>
          </button>
          <button className="sidebar-item parent-item" type="button">
            <span className="fa-light">{"\uf279"}</span>
            <span className="menu-label">Ders ve Dönem İşlemleri</span>
            <span className="menu-chevron">⌄</span>
          </button>
          <div className="submenu">
            {visibleMenuItems.map((item) => (
              <button className={item === "Not Listesi" ? "submenu-item active" : "submenu-item"} type="button" key={item}>
                <span className="submenu-square" />
                <span>{item}</span>
              </button>
            ))}
          </div>
          <button className="sidebar-item parent-item" type="button">
            <span className="fa-light">{"\uf1d8"}</span>
            <span className="menu-label">Form İşlemleri</span>
            <span className="menu-chevron">›</span>
          </button>
          <button className="sidebar-item parent-item" type="button">
            <span className="fa-light">{"\uf574"}</span>
            <span className="menu-label">Belge Talebi</span>
            <span className="menu-chevron">›</span>
          </button>
          <div className="menu-group-title academic-title">Akademik</div>
          <button className="sidebar-item parent-item" type="button">
            <span className="fa-light">{"\uf1b3"}</span>
            <span className="menu-label">YÖKSİS İşlemleri</span>
            <span className="menu-chevron">›</span>
          </button>
        </nav>
      </aside>

      <main className="content">
        <section className="period-panel">
          <label htmlFor="semester">Dönem</label>
          <div className="select-wrap">
            <select id="semester" value={semester} onChange={(event) => setSemester(event.target.value)}>
              <option>2025 - 2026 Bahar</option>
              <option>2025-2026 Güz</option>
              <option>2024-2025 Bahar</option>
              <option>2024-2025 Güz</option>
              <option>2024 - 2025 Muaf</option>
            </select>
          </div>
        </section>

        <div className="tabs" role="tablist" aria-label="Not ekranı sekmeleri">
          <button className="active-tab" type="button" role="tab" aria-selected="true">Özet Not Durumu</button>
        </div>

        <section className="grade-list" aria-live="polite">
          {visibleCourses.length > 0 ? visibleCourses.map((course) => (
            <article className="course" key={course.code}>
              <div className="course-heading">
                <span className="course-name">{course.code} - {course.title}</span>
                <span className="separator">|</span>
                <span>Ort:</span>
                <span className="average-pill">{course.average}</span>
                <span>Not:</span>
                <span className="letter-pill">{course.letter}</span>
                <span>Durumu: {course.status}</span>
              </div>
              <div className="table-scroll">
                <table>
                  <thead>
                    <tr>
                      <th>Sınav Adı</th>
                      <th>Not</th>
                      <th>İlan Tarihi</th>
                      <th>Sınıf Ort.</th>
                      <th>Detay</th>
                    </tr>
                  </thead>
                  <tbody>
                    {course.exams.map((exam) => (
                      <tr key={`${course.code}-${exam.name}`}>
                        <td>{exam.name}</td>
                        <td>{exam.grade}</td>
                        <td>{exam.date}</td>
                        <td>{exam.average}</td>
                        <td />
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </article>
          )) : (
            <div className="empty-state">Bu dönem için not bilgisi bulunmuyor.</div>
          )}
        </section>

        <section className="notes">
          <button className="notes-close" type="button" aria-label="Notları kapat">×</button>
          <h2>Notlar</h2>
          <h3>(Ders Sonuçlandırılmadı olarak görüntülenmesi ) Ne anlama geliyor :</h3>
          <ol>
            <li>Yarıyıl sonu sınavı notu henüz girilmedi</li>
            <li>Tüm sınav notları girildi fakat harf notu henüz hesaplanmadı</li>
            <li>Not girişi tamamlanmayan bütünleme sınavı mevcut</li>
            <li>Bütünleme sınav notları girildi fakat henüz harf notu hesaplanmadı</li>
          </ol>
          <h3>Harf Notunun "--" olarak görünmesi ne anlama geliyor:</h3>
          <ol>
            <li>Akademik takvime göre harf notlarının ilan tarihi bekleniyor (Akademik takvimden ilgili tarihleri kontrol edebilirsiniz)</li>
            <li>Ders sonuçlandırılmamış/ilan edilmemiş olabilir</li>
            <li>Derse ait bütünleme sınavı tanımlanmış ise Akademik Takvimde yer alan bütünleme ilan tarihi beklenir</li>
          </ol>
        </section>
      </main>
      <div className="session-bar"><span className="fa-light">{"\uf017"}</span><span>90:00</span></div>
    </div>
  );
}
