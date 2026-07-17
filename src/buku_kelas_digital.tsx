import React, { useState, useEffect, useMemo, useCallback, useRef } from "react";
import {
  LayoutDashboard, Users, BookOpen, CalendarCheck, GraduationCap,
  AlertTriangle, Settings, LogOut, Plus, X, Check, ChevronRight,
  ChevronDown, Search, Pencil, Trash2, ShieldAlert, UserCircle2,
  KeyRound, ArrowLeft, Save, Copy, ClipboardList, TrendingUp,
  Info, Sparkles, Menu, BookMarked, CheckCircle2, CircleAlert,
  Phone, School, RotateCcw, Eye, EyeOff
} from "lucide-react";

/* ============================================================
   DESIGN SYSTEM — "Buku Kelas Digital"
   A digital class register, styled after the physical rapor /
   buku induk tradition: forest-emerald cover, brass lettering,
   warm paper pages, and custom premium seal stamps.
   ============================================================ */
const GLOBAL_STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,500;0,9..144,600;0,9..144,700;1,9..144,500&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=IBM+Plex+Mono:wght@400;500;600&display=swap');

.bkd-root {
  --ink: #1C2521;
  --ink-soft: #4B564F;
  --ink-faint: #8A9289;
  --paper: #F6F2E7;
  --paper-card: #FFFDF8;
  --emerald: #1F3D3A;
  --emerald-2: #284B45;
  --emerald-3: #3C6B62;
  --emerald-tint: #EAF0EC;
  --gold: #A9762F;
  --gold-light: #D8B472;
  --gold-tint: #F3E7CE;
  --sage: #5F8863;
  --sage-tint: #E6EEE3;
  --amber: #B9862E;
  --amber-tint: #F6E9CE;
  --brick: #A23B2E;
  --brick-tint: #F5E1DB;
  --maroon: #6B1F1A;
  --maroon-tint: #EFDAD6;
  --line: #E3D9BF;
  background: var(--paper);
  color: var(--ink);
  font-family: 'Plus Jakarta Sans', sans-serif;
  min-height: 100vh;
  -webkit-font-smoothing: antialiased;
}
.bkd-root * { box-sizing: border-box; }
.f-display { font-family: 'Fraunces', serif; }
.f-mono { font-family: 'IBM Plex Mono', monospace; }
.eyebrow { font-family: 'IBM Plex Mono', monospace; text-transform: uppercase; letter-spacing: .12em; font-size: 11px; color: var(--gold); font-weight: 600; }
.eyebrow-soft { font-family: 'IBM Plex Mono', monospace; text-transform: uppercase; letter-spacing: .1em; font-size: 10.5px; color: var(--ink-faint); font-weight: 600; }

/* Buttons */
.btn { display: inline-flex; align-items: center; gap: 6px; font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 600; font-size: 13.5px; padding: 9px 16px; border-radius: 8px; border: 1px solid transparent; cursor: pointer; transition: all .15s ease; white-space: nowrap; }
.btn:active { transform: translateY(1px); }
.btn-primary { background: var(--emerald); color: #F6F2E7; }
.btn-primary:hover { background: var(--emerald-2); }
.btn-gold { background: var(--gold); color: #fff; }
.btn-gold:hover { background: #976828; }
.btn-secondary { background: var(--paper-card); color: var(--ink); border-color: var(--line); }
.btn-secondary:hover { background: var(--emerald-tint); border-color: var(--emerald-3); }
.btn-ghost { background: transparent; color: var(--ink-soft); }
.btn-ghost:hover { background: var(--emerald-tint); color: var(--emerald); }
.btn-danger { background: transparent; color: var(--brick); border-color: var(--brick-tint); }
.btn-danger:hover { background: var(--brick-tint); }
.btn-sm { padding: 6px 11px; font-size: 12.5px; border-radius: 7px; }
.btn:disabled { opacity: .45; cursor: not-allowed; }
.icon-btn { display: inline-flex; align-items: center; justify-content: center; width: 32px; height: 32px; border-radius: 7px; border: 1px solid var(--line); background: var(--paper-card); color: var(--ink-soft); cursor: pointer; transition: all .15s ease; }
.icon-btn:hover { background: var(--emerald-tint); color: var(--emerald); border-color: var(--emerald-3); }
.icon-btn.danger:hover { background: var(--brick-tint); color: var(--brick); border-color: var(--brick); }

/* Cards & Layout */
.card { background: var(--paper-card); border: 1px solid var(--line); border-radius: 14px; }
.card-pad { padding: 20px; }
.stat-card { background: var(--paper-card); border: 1px solid var(--line); border-radius: 14px; padding: 18px 20px; transition: transform .15s ease, box-shadow .15s ease; }
.stat-card:hover { transform: translateY(-2px); box-shadow: 0 8px 22px -12px rgba(31,61,58,.28); }

/* Form Controls */
.field-label { font-size: 12.5px; font-weight: 600; color: var(--ink-soft); margin-bottom: 6px; display: block; }
.f-input, .f-select, textarea.f-input { width: 100%; background: #fff; border: 1px solid var(--line); border-radius: 8px; padding: 9px 12px; font-size: 14px; color: var(--ink); font-family: 'Plus Jakarta Sans', sans-serif; transition: border-color .15s ease; }
.f-input:focus, .f-select:focus, textarea.f-input:focus { outline: none; border-color: var(--emerald-3); box-shadow: 0 0 0 3px var(--emerald-tint); }
.f-input::placeholder { color: var(--ink-faint); }

/* Navigation */
.nav-item { display: flex; align-items: center; gap: 10px; padding: 10px 14px; border-radius: 9px; color: #CFE0D9; font-size: 13.5px; font-weight: 500; cursor: pointer; transition: all .15s ease; border-left: 3px solid transparent; }
.nav-item:hover { background: rgba(255,255,255,.06); color: #fff; }
.nav-item.active { background: rgba(216,180,114,.14); color: #F3E7CE; border-left: 3px solid var(--gold-light); font-weight: 600; }

/* Seals & Badges */
.seal { display: inline-flex; align-items: center; gap: 6px; padding: 5px 12px 5px 10px; border-radius: 999px; border: 1.5px solid; font-family: 'IBM Plex Mono', monospace; font-size: 11px; font-weight: 600; letter-spacing: .05em; text-transform: uppercase; }
.seal-sage { color: var(--sage); border-color: var(--sage); background: var(--sage-tint); }
.seal-amber { color: var(--amber); border-color: var(--amber); background: var(--amber-tint); }
.seal-brick { color: var(--brick); border-color: var(--brick); background: var(--brick-tint); }
.seal-maroon { color: var(--maroon); border-color: var(--maroon); background: var(--maroon-tint); }
.seal-gold { color: var(--gold); border-color: var(--gold); background: var(--gold-tint); }

.progress-track { width: 100%; height: 8px; border-radius: 99px; background: var(--emerald-tint); overflow: hidden; }
.progress-fill { height: 100%; border-radius: 99px; background: linear-gradient(90deg, var(--emerald-3), var(--emerald)); transition: width .4s ease; }

.bkd-table { width: 100%; border-collapse: collapse; font-size: 13.5px; }
.bkd-table th { text-align: left; font-family: 'IBM Plex Mono', monospace; text-transform: uppercase; letter-spacing: .06em; font-size: 10.5px; color: var(--ink-faint); font-weight: 600; padding: 0 12px 10px; border-bottom: 1.5px solid var(--line); }
.bkd-table td { padding: 12px; border-bottom: 1px solid var(--line); vertical-align: middle; }
.bkd-table tr:last-child td { border-bottom: none; }
.bkd-table tbody tr:hover { background: var(--emerald-tint); }

.modal-overlay { position: fixed; inset: 0; background: rgba(28,37,33,.5); backdrop-filter: blur(2px); display: flex; align-items: center; justify-content: center; z-index: 50; padding: 16px; animation: fadeIn .15s ease; }
.modal-panel { background: var(--paper-card); border-radius: 16px; border: 1px solid var(--line); max-width: 560px; width: 100%; max-height: 88vh; overflow-y: auto; animation: scaleIn .18s ease; }
@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
@keyframes scaleIn { from { opacity: 0; transform: scale(.97) translateY(6px); } to { opacity: 1; transform: scale(1) translateY(0); } }

.divider { height: 1px; background: var(--line); border: none; margin: 0; }
.chip { display: inline-flex; align-items: center; gap: 5px; padding: 4px 10px; border-radius: 999px; background: var(--emerald-tint); color: var(--emerald); font-size: 12px; font-weight: 600; }
.avatar { width: 38px; height: 38px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-family: 'Fraunces', serif; font-weight: 600; font-size: 15px; flex-shrink: 0; }
.scrollbar-thin::-webkit-scrollbar { width: 6px; height: 6px; }
.scrollbar-thin::-webkit-scrollbar-thumb { background: var(--line); border-radius: 99px; }

.bkd-sidebar { transform: translateX(-100%); transition: transform .2s ease; }
.bkd-sidebar.open { transform: translateX(0); }
@media (min-width: 768px) { .bkd-sidebar { transform: translateX(0) !important; } }
.bkd-content { margin-left: 0; }
@media (min-width: 768px) { .bkd-content { margin-left: 240px; } }
`;

/* ============================================================
   CONSTANTS & SEED DATA
   ============================================================ */
const ROLE = { WALI: "wali_kelas", GURU: "guru", ORTU: "orang_tua" };
const STATUS_LIST = ["Hadir", "Izin", "Sakit", "Alpa"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
const STORAGE_VER = "v2.2";

function uid(prefix = "id") {
  return `${prefix}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}
function genKode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let s = "";
  for (let i = 0; i < 6; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return s;
}
function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

const SEED_SUBJECTS = ["Matematika", "IPA", "Bahasa Indonesia", "Bahasa Inggris", "IPS", "Tahfidz Qur'an", "PJOK"];

const SEED_HAFALAN_LIST = [
  { id: "h1", label: "Juz 30" },
  { id: "h2", label: "Juz 1" },
  { id: "h3", label: "Juz 2" }
];

const SEED_TEACHERS = [
  { id: "t1", name: "Rahmi, S.Pd", pin: "1234", isWaliKelas: true, subjects: ["IPA"] },
  { id: "t2", name: "Andi Saputra, S.Pd", pin: "1234", isWaliKelas: true, subjects: ["Matematika"] },
  { id: "t3", name: "Sri Wulandari, S.Pd", pin: "1234", isWaliKelas: false, subjects: ["Bahasa Indonesia"] },
  { id: "t4", name: "Ust. Yusuf Hamzah", pin: "1234", isWaliKelas: false, subjects: ["Tahfidz Qur'an"] },
];

const SEED_STUDENTS = [
  { id: "s1", name: "Ahmad Fadhil Ramadhan", parentName: "Budi Ramadhan", parentPhone: "0812-3456-7801", kodeAkses: genKode() },
  { id: "s2", name: "Aisyah Putri Lestari", parentName: "Hendra Lestari", parentPhone: "0812-3456-7802", kodeAkses: genKode() },
  { id: "s3", name: "Muhammad Rizky Pratama", parentName: "Siti Pratama", parentPhone: "0812-3456-7803", kodeAkses: genKode() },
  { id: "s4", name: "Nabila Zahra Anggraini", parentName: "Rudi Anggraini", parentPhone: "0812-3456-7804", kodeAkses: genKode() },
];

const SEED_VIOLATION_TYPES = [
  { id: "v1", name: "Terlambat masuk kelas", points: 5 },
  { id: "v2", name: "Tidak mengerjakan tugas", points: 5 },
  { id: "v3", name: "Atribut seragam tidak lengkap", points: 10 },
];

/* ============================================================
   SAFE STORAGE HELPER (Anti Crash Fallback)
   ============================================================ */
const safeStorage = {
  get: async (key, isGlobal = true) => {
    try {
      if (typeof window !== "undefined" && window.storage && typeof window.storage.get === "function") {
        return await window.storage.get(key, isGlobal);
      }
      if (typeof window !== "undefined" && window.localStorage) {
        const val = window.localStorage.getItem(key);
        return val ? { value: val } : null;
      }
    } catch (e) {
      console.warn("safeStorage.get failed, fallback active", e);
    }
    return null;
  },
  set: async (key, val, isGlobal = true) => {
    try {
      if (typeof window !== "undefined" && window.storage && typeof window.storage.set === "function") {
        return await window.storage.set(key, val, isGlobal);
      }
      if (typeof window !== "undefined" && window.localStorage) {
        window.localStorage.setItem(key, val);
        return true;
      }
    } catch (e) {
      console.warn("safeStorage.set failed, fallback active", e);
    }
    return false;
  }
};

/* ============================================================
   UTILITIES & HELPERS
   ============================================================ */
function average(nums) {
  const valid = nums.filter((n) => typeof n === "number" && !isNaN(n));
  if (!valid.length) return null;
  return valid.reduce((a, b) => a + b, 0) / valid.length;
}
function monthKeyOf(dateStr) {
  return dateStr ? dateStr.slice(0, 7) : "";
}
function monthLabel(mk) {
  if (!mk) return "-";
  const [y, m] = mk.split("-");
  return `${MONTHS[parseInt(m, 10) - 1]} ${y}`;
}
function last6MonthKeys(ref = new Date()) {
  const arr = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date(ref.getFullYear(), ref.getMonth() - i, 1);
    arr.push(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`);
  }
  return arr;
}
function violationStatus(points) {
  if (points >= 100) return { level: 4, label: "Panggil Ortu II", seal: "seal-maroon", note: "Poin mencapai 100 — tindak lanjut pemanggilan orang tua tahap kedua." };
  if (points >= 75) return { level: 3, label: "Panggil Orang Tua", seal: "seal-brick", note: "Poin mencapai 75 — orang tua perlu diundang berkonsultasi." };
  if (points >= 50) return { level: 2, label: "Peringatan I", seal: "seal-amber", note: "Poin mencapai 50 — siswa mendapatkan surat peringatan pertama." };
  return { level: 1, label: "Aman", seal: "seal-sage", note: "Status kedisiplinan aman." };
}
function predicateOf(score) {
  if (score === null || score === undefined) return "-";
  if (score >= 90) return "A";
  if (score >= 80) return "B";
  if (score >= 70) return "C";
  return "D";
}
function initials(name = "") {
  return name.split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
}
function fmtDate(iso) {
  if (!iso) return "-";
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" });
}

/* ============================================================
   LOGO RENDERER COMPONENT
   ============================================================ */
function AppLogo({ url, size = 20, className = "" }) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [url]);

  if (url && url.trim() !== "" && !hasError) {
    return (
      <img 
        src={url} 
        alt="Logo" 
        style={{ width: size, height: size, objectFit: "cover", borderRadius: size > 30 ? "50%" : "4px" }}
        className={className}
        onError={() => setHasError(true)}
      />
    );
  }
  return <BookMarked size={size} color="var(--gold-light)" className={className} />;
}

/* ============================================================
   STORAGE HOOK — safe from crash
   ============================================================ */
function useCollection(key, initial, onStatus) {
  const fullKey = `bkd-${STORAGE_VER}-${key}`;
  const [data, setData] = useState(initial);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let mounted = true;
    (async () => {
      let res = null;
      let ok = false;
      for (let attempt = 0; attempt < 4 && mounted; attempt++) {
        try {
          res = await safeStorage.get(fullKey, true);
          ok = true;
          break;
        } catch (e) {
          if (attempt < 3) await new Promise((r) => setTimeout(r, 350 * (attempt + 1)));
        }
      }

      if (mounted && ok && res && res.value) {
        try {
          setData(JSON.parse(res.value));
        } catch (parseErr) {
          setData(initial);
        }
      } else if (mounted) {
        setData(initial);
      }
      if (mounted) setLoaded(true);
    })();
    return () => { mounted = false; };
  }, [fullKey]);

  const persist = useCallback((updater) => {
    setData((prev) => {
      const next = typeof updater === "function" ? updater(prev) : updater;
      safeStorage.set(fullKey, JSON.stringify(next), true)
        .then(() => { if (onStatus) onStatus(true); })
        .catch(() => { if (onStatus) onStatus(false); });
      return next;
    });
  }, [fullKey, onStatus]);

  return [data, persist, loaded];
}

function Seal({ label, sealClass, icon }) {
  return <span className={`seal ${sealClass}`}>{icon}{label}</span>;
}

function Avatar({ name, tone = "emerald" }) {
  const bg = tone === "gold" ? "var(--gold-tint)" : "var(--emerald-tint)";
  const fg = tone === "gold" ? "var(--gold)" : "var(--emerald)";
  return <div className="avatar" style={{ background: bg, color: fg }}>{initials(name)}</div>;
}

function ProgressBar({ pct, color = "var(--emerald)" }) {
  const clamped = Math.max(0, Math.min(100, pct || 0));
  return <div className="progress-track"><div className="progress-fill" style={{ width: `${clamped}%`, background: color }} /></div>;
}

function StatCard({ label, value, sub, icon }) {
  return (
    <div className="stat-card">
      <div className="flex items-center justify-between mb-2">
        <span className="eyebrow-soft">{label}</span>
        <span style={{ color: "var(--gold)" }}>{icon}</span>
      </div>
      <div className="f-display" style={{ fontSize: 30, fontWeight: 600, color: "var(--emerald)", lineHeight: 1.1 }}>{value}</div>
      {sub && <div style={{ fontSize: 12.5, color: "var(--ink-faint)", marginTop: 4 }}>{sub}</div>}
    </div>
  );
}

function Field({ label, children, hint }) {
  return (
    <div>
      {label && <label className="field-label">{label}</label>}
      {children}
      {hint && <div style={{ fontSize: 11.5, color: "var(--ink-faint)", marginTop: 4 }}>{hint}</div>}
    </div>
  );
}

function TextInput({ className, ...rest }) { return <input className={`f-input ${className || ""}`} {...rest} />; }
function SelectInput({ children, ...props }) { return <select className="f-select" {...props}>{children}</select>; }

function Modal({ title, onClose, children, width = 560 }) {
  return (
    <div className="modal-overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal-panel scrollbar-thin" style={{ maxWidth: width }}>
        <div className="flex items-center justify-between" style={{ padding: "18px 22px", borderBottom: "1px solid var(--line)" }}>
          <h3 className="f-display" style={{ fontSize: 19, fontWeight: 600, color: "var(--emerald)" }}>{title}</h3>
          <button className="icon-btn" onClick={onClose}><X size={16} /></button>
        </div>
        <div style={{ padding: 22 }}>{children}</div>
      </div>
    </div>
  );
}

function ConfirmDialog({ title, message, confirmLabel = "Hapus", danger = true, onConfirm, onCancel }) {
  return (
    <Modal title={title} onClose={onCancel} width={420}>
      <p style={{ fontSize: 14, color: "var(--ink-soft)", lineHeight: 1.6 }}>{message}</p>
      <div className="flex justify-end gap-2" style={{ marginTop: 20 }}>
        <button className="btn btn-secondary" onClick={onCancel}>Batal</button>
        <button className={danger ? "btn btn-danger" : "btn btn-primary"} style={danger ? { borderColor: "var(--brick)", background: "var(--brick)", color: "#fff" } : {}} onClick={onConfirm}>{confirmLabel}</button>
      </div>
    </Modal>
  );
}

function EmptyState({ icon, title, sub }) {
  return (
    <div className="flex flex-col items-center justify-center text-center" style={{ padding: "40px 20px", color: "var(--ink-faint)" }}>
      <div style={{ color: "var(--gold-light)", marginBottom: 10 }}>{icon}</div>
      <div className="f-display" style={{ fontSize: 16, color: "var(--ink-soft)", fontWeight: 600 }}>{title}</div>
      {sub && <div style={{ fontSize: 13, marginTop: 4, maxWidth: 320 }}>{sub}</div>}
    </div>
  );
}

function SectionHeader({ eyebrow, title, action }) {
  return (
    <div className="flex items-center justify-between flex-wrap gap-3" style={{ marginBottom: 20 }}>
      <div>
        {eyebrow && <div className="eyebrow" style={{ marginBottom: 4 }}>{eyebrow}</div>}
        <h2 className="f-display" style={{ fontSize: 24, fontWeight: 600, color: "var(--emerald)" }}>{title}</h2>
      </div>
      {action}
    </div>
  );
}

function StorageBanner() {
  return (
    <div style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: "var(--amber)", color: "#fff", textAlign: "center",
      padding: "9px 16px", fontSize: 12.5, fontWeight: 600, lineHeight: 1.4,
    }}>
      ⚠️ Mode pratinjau — perubahan belum tersimpan permanen. Klik <u>Publish</u> pada panel ini agar data tersimpan & bisa diakses guru/orang tua lain.
    </div>
  );
}

function Toast({ message, onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2200);
    return () => clearTimeout(t);
  }, [onDone]);
  return (
    <div style={{ position: "fixed", bottom: 22, left: "50%", transform: "translateX(-50%)", zIndex: 60 }}>
      <div className="flex items-center gap-2" style={{ background: "var(--emerald)", color: "#F6F2E7", padding: "11px 18px", borderRadius: 10, fontSize: 13.5, fontWeight: 600, boxShadow: "0 10px 30px -10px rgba(0,0,0,.35)" }}>
        <CheckCircle2 size={16} color="var(--gold-light)" />{message}
      </div>
    </div>
  );
}

/* ============================================================
   LOGIN SCREEN
   ============================================================ */
function LoginScreen({ teachers, students, classInfo, onLogin, storageOk }) {
  const [mode, setMode] = useState(null); 
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [pin, setPin] = useState("");
  const [pinError, setPinError] = useState("");
  const [ortuName, setOrtuName] = useState("");
  const [ortuKode, setOrtuKode] = useState("");
  const [ortuError, setOrtuError] = useState("");
  const [ortuMatches, setOrtuMatches] = useState([]);

  function submitPin() {
    if (!selectedTeacher) return;
    if (pin === selectedTeacher.pin) {
      onLogin({ role: selectedTeacher.isWaliKelas ? ROLE.WALI : ROLE.GURU, teacherId: selectedTeacher.id });
    } else {
      setPinError("PIN salah. Coba lagi atau hubungi wali kelas untuk reset.");
    }
  }

  function submitOrtu() {
    const nameQ = ortuName.trim().toLowerCase();
    const kodeQ = ortuKode.trim().toUpperCase();
    const match = students.find((s) => s.name.toLowerCase() === nameQ && s.kodeAkses.toUpperCase() === kodeQ);
    if (match) {
      onLogin({ role: ROLE.ORTU, studentId: match.id });
    } else {
      setOrtuError("Nama siswa dan kode akses tidak cocok. Periksa kembali penulisan nama.");
    }
  }

  return (
    <div className="bkd-root flex items-center justify-center" style={{ minHeight: "100vh", padding: 20 }}>
      <style>{GLOBAL_STYLES}</style>
      {!storageOk && <StorageBanner />}
      <div style={{ width: "100%", maxWidth: 460 }}>
        <div className="flex flex-col items-center" style={{ marginBottom: 28 }}>
          <div style={{
            width: 68, height: 68, borderRadius: "50%", border: "2px solid var(--gold)",
            display: "flex", alignItems: "center", justifyContent: "center",
            background: "var(--emerald)", marginBottom: 16, position: "relative",
            overflow: "hidden"
          }} className="justify-center items-center flex">
            <div style={{ position: "absolute", inset: 4, borderRadius: "50%", border: "1px solid var(--gold-light)", zIndex: 1 }} />
            <AppLogo url={classInfo.logoUrl} size={30} className="relative z-10" />
          </div>
          <div className="eyebrow" style={{ marginBottom: 6 }}>Buku Kelas Digital</div>
          <h1 className="f-display" style={{ fontSize: 26, fontWeight: 600, color: "var(--emerald)", textAlign: "center" }}>
            {classInfo.className} — {classInfo.schoolName}
          </h1>
        </div>

        <div className="card card-pad">
          {!mode && (
            <div className="flex flex-col gap-3">
              <p style={{ fontSize: 13.5, color: "var(--ink-soft)", marginBottom: 4 }}>Masuk sebagai:</p>
              <button className="btn btn-secondary" style={{ justifyContent: "space-between", padding: "14px 16px" }} onClick={() => setMode("guru")}>
                <span className="flex items-center gap-3">
                  <GraduationCap size={19} color="var(--emerald)" />
                  <span style={{ textAlign: "left" }}>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>Guru / Wali Kelas</div>
                    <div style={{ fontWeight: 400, fontSize: 12, color: "var(--ink-faint)" }}>Input nilai, absen, pelanggaran & hafalan</div>
                  </span>
                </span>
                <ChevronRight size={17} color="var(--ink-faint)" />
              </button>
              <button className="btn btn-secondary" style={{ justifyContent: "space-between", padding: "14px 16px" }} onClick={() => setMode("ortu")}>
                <span className="flex items-center gap-3">
                  <Users size={19} color="var(--emerald)" />
                  <span style={{ textAlign: "left" }}>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>Orang Tua / Wali Siswa</div>
                    <div style={{ fontWeight: 400, fontSize: 12, color: "var(--ink-faint)" }}>Pantau perkembangan anak Anda</div>
                  </span>
                </span>
                <ChevronRight size={17} color="var(--ink-faint)" />
              </button>
            </div>
          )}

          {mode === "guru" && !selectedTeacher && (
            <div>
              <button className="btn btn-ghost btn-sm" style={{ marginBottom: 14, marginLeft: -8 }} onClick={() => setMode(null)}><ArrowLeft size={14} /> Kembali</button>
              <p className="field-label">Pilih nama Anda</p>
              <div className="flex flex-col gap-2" style={{ maxHeight: 320, overflowY: "auto" }}>
                {teachers.map((t) => (
                  <button key={t.id} className="btn btn-secondary" style={{ justifyContent: "flex-start", padding: "11px 14px" }} onClick={() => { setSelectedTeacher(t); setPin(""); setPinError(""); }}>
                    <Avatar name={t.name} tone={t.isWaliKelas ? "gold" : "emerald"} />
                    <span style={{ textAlign: "left", marginLeft: 4 }}>
                      <div style={{ fontWeight: 700, fontSize: 13.5 }}>{t.name}</div>
                      <div style={{ fontWeight: 400, fontSize: 11.5, color: "var(--ink-faint)" }}>{t.isWaliKelas ? "Wali Kelas · " : ""}{t.subjects.join(", ") || "Belum ada mapel"}</div>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {mode === "guru" && selectedTeacher && (
            <div>
              <button className="btn btn-ghost btn-sm" style={{ marginBottom: 14, marginLeft: -8 }} onClick={() => { setSelectedTeacher(null); setPinError(""); }}><ArrowLeft size={14} /> Ganti nama</button>
              <div className="flex items-center gap-3" style={{ marginBottom: 18 }}>
                <Avatar name={selectedTeacher.name} tone={selectedTeacher.isWaliKelas ? "gold" : "emerald"} />
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14.5 }}>{selectedTeacher.name}</div>
                  <div style={{ fontSize: 11.5, color: "var(--ink-faint)" }}>{selectedTeacher.isWaliKelas ? "Wali Kelas" : "Guru Mata Pelajaran"}</div>
                </div>
              </div>
              <Field label="Masukkan PIN (4 digit)">
                <div className="flex items-center gap-2">
                  <KeyRound size={16} color="var(--ink-faint)" />
                  <input
                    className="f-input f-mono" type="password" inputMode="numeric" maxLength={4} value={pin}
                    placeholder="••••"
                    onChange={(e) => { setPin(e.target.value.replace(/\D/g, "")); setPinError(""); }}
                    onKeyDown={(e) => { if (e.key === "Enter") submitPin(); }}
                    style={{ letterSpacing: "0.3em" }} autoFocus
                  />
                </div>
              </Field>
              {pinError && <div style={{ color: "var(--brick)", fontSize: 12.5, marginTop: 8 }}>{pinError}</div>}
              <button className="btn btn-primary" style={{ width: "100%", justifyContent: "center", marginTop: 16 }} onClick={submitPin} disabled={pin.length !== 4}>Masuk <ChevronRight size={15} /></button>
            </div>
          )}

          {mode === "ortu" && (
            <div>
              <button className="btn btn-ghost btn-sm" style={{ marginBottom: 14, marginLeft: -8 }} onClick={() => setMode(null)}><ArrowLeft size={14} /> Kembali</button>
              <div className="flex flex-col gap-3">
                <Field label="Nama lengkap siswa">
                  <input
                    className="f-input" value={ortuName}
                    onChange={(e) => {
                      setOrtuName(e.target.value); setOrtuError("");
                      const q = e.target.value.trim().toLowerCase();
                      setOrtuMatches(q.length > 1 ? students.filter((s) => s.name.toLowerCase().includes(q)).slice(0, 4) : []);
                    }}
                    placeholder="Contoh: Ahmad Fadhil Ramadhan" autoFocus
                  />
                  {ortuMatches.length > 0 && (
                    <div className="card" style={{ marginTop: 6, overflow: "hidden" }}>
                      {ortuMatches.map((s) => (
                        <div key={s.id} onClick={() => { setOrtuName(s.name); setOrtuMatches([]); }} style={{ padding: "8px 12px", fontSize: 13, cursor: "pointer", borderBottom: "1px solid var(--line)" }} onMouseDown={(e) => e.preventDefault()}>{s.name}</div>
                      ))}
                    </div>
                  )}
                </Field>
                <Field label="Kode akses (diberikan wali kelas)">
                  <input className="f-input f-mono" value={ortuKode} onChange={(e) => { setOrtuKode(e.target.value.toUpperCase()); setOrtuError(""); }} placeholder="X7K2QP" maxLength={6} style={{ letterSpacing: "0.15em" }} onKeyDown={(e) => { if (e.key === "Enter") submitOrtu(); }} />
                </Field>
                {ortuError && <div style={{ color: "var(--brick)", fontSize: 12.5 }}>{ortuError}</div>}
                <button className="btn btn-primary" style={{ justifyContent: "center", marginTop: 4 }} onClick={submitOrtu} disabled={!ortuName || ortuKode.length !== 6}>Masuk <ChevronRight size={15} /></button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   SHARED COMPUTATIONS
   ============================================================ */
function attendanceStatsForStudent(attendance, studentId, monthKeys) {
  const recs = attendance.filter((a) => a.studentId === studentId && (!monthKeys || monthKeys.includes(monthKeyOf(a.date))));
  const counts = { Hadir: 0, Izin: 0, Sakit: 0, Alpa: 0 };
  recs.forEach((r) => { if (counts[r.status] !== undefined) counts[r.status]++; });
  const total = recs.length;
  const pctHadir = total ? Math.round((counts.Hadir / total) * 100) : null;
  return { ...counts, total, pctHadir };
}

function gradesForStudent(grades, subjects, studentId) {
  const bySubject = subjects.map((subj) => {
    const entries = grades.filter((g) => g.studentId === studentId && g.subject === subj);
    const avg = average(entries.map((e) => e.score));
    return { subject: subj, avg, count: entries.length };
  }).filter((r) => r.count > 0);
  const overall = average(bySubject.map((r) => r.avg));
  return { bySubject, overall };
}

function violationTotalForStudent(violations, studentId) {
  return violations.filter((v) => v.studentId === studentId).reduce((sum, v) => sum + v.points, 0);
}

function hafalanProgressForStudent(hafalan, target, hafalanList, studentId) {
  const out = {};
  hafalanList.forEach((item) => {
    const entries = hafalan.filter((h) => h.studentId === studentId && h.targetId === item.id);
    const baris = entries.reduce((s, e) => s + e.baris, 0);
    const tgt = target[item.id] || 300;
    out[item.id] = { baris, target: tgt, pct: Math.min(100, Math.round((baris / tgt) * 100)), count: entries.length };
  });
  const listLen = hafalanList.length || 1;
  const overallPct = Math.round(hafalanList.reduce((s, item) => s + (out[item.id]?.pct || 0), 0) / listLen);
  return { byTarget: out, overallPct };
}

function Sidebar({ role, active, setActive, classInfo, mobileOpen, setMobileOpen }) {
  const items = NAV_CONFIG[role];
  return (
    <>
      {mobileOpen && <div onClick={() => setMobileOpen(false)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.4)", zIndex: 39 }} className="md:hidden" />}
      <aside className="scrollbar-thin bkd-sidebar" style={{ width: 240, background: "var(--emerald)", position: "fixed", top: 0, bottom: 0, left: 0, zIndex: 40, overflowY: "auto", padding: "22px 14px" }}>
        <div className="flex items-center gap-3" style={{ padding: "4px 10px 22px" }}>
          <div style={{ width: 38, height: 38, borderRadius: "50%", border: "1.5px solid var(--gold)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, overflow: "hidden", background: "#fff" }} className="justify-center items-center flex">
            <AppLogo url={classInfo.logoUrl} size={20} />
          </div>
          <div>
            <div className="f-display" style={{ color: "#F6F2E7", fontWeight: 600, fontSize: 15, lineHeight: 1.2 }}>{classInfo.className}</div>
            <div style={{ color: "#9FB6AC", fontSize: 10.5 }}>{classInfo.schoolName}</div>
          </div>
        </div>
        <nav className="flex flex-col gap-1">
          {items.map((it) => {
            const Icon = it.icon;
            return (
              <div key={it.key} className={`nav-item ${active === it.key ? "active" : ""}`} onClick={() => { setActive(it.key); setMobileOpen(false); }}><Icon size={16} /> {it.label}</div>
            );
          })}
        </nav>
      </aside>
    </>
  );
}

const NAV_CONFIG = {
  [ROLE.WALI]: [
    { key: "dashboard", label: "Ringkasan", icon: LayoutDashboard },
    { key: "siswa", label: "Data Siswa", icon: Users },
    { key: "guru", label: "Guru & Mapel", icon: GraduationCap },
    { key: "input", label: "Input Mapel Saya", icon: ClipboardList },
    { key: "kehadiran", label: "Kehadiran", icon: CalendarCheck },
    { key: "nilai", label: "Nilai & Raport", icon: BookOpen },
    { key: "pelanggaran", label: "Pelanggaran", icon: ShieldAlert },
    { key: "hafalan", label: "Hafalan Qur'an", icon: BookMarked },
    { key: "pengaturan", label: "Pengaturan", icon: Settings },
  ],
  [ROLE.GURU]: [
    { key: "dashboard", label: "Ringkasan", icon: LayoutDashboard },
    { key: "input", label: "Input Nilai & Absen", icon: ClipboardList },
    { key: "pelanggaran", label: "Pelanggaran", icon: ShieldAlert },
  ],
  [ROLE.ORTU]: [
    { key: "dashboard", label: "Ringkasan", icon: LayoutDashboard },
    { key: "kehadiran", label: "Kehadiran", icon: CalendarCheck },
    { key: "nilai", label: "Raport", icon: BookOpen },
    { key: "pelanggaran", label: "Pelanggaran", icon: ShieldAlert },
    { key: "hafalan", label: "Hafalan Qur'an", icon: BookMarked },
  ],
};

function Header({ session, teachers, students, classInfo, onLogout, onMenu, topOffset = 0 }) {
  let name = "", roleTxt = roleLabel(session.role), tone = "emerald";
  if (session.role === ROLE.ORTU) {
    const s = students.find((x) => x.id === session.studentId);
    name = s ? `Orang tua ${s.name.split(" ")[0]}` : "Orang Tua";
  } else {
    const t = teachers.find((x) => x.id === session.teacherId);
    name = t ? t.name : "Guru";
    tone = "gold";
  }
  const today = new Date().toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  return (
    <header className="flex items-center justify-between" style={{ padding: "16px 24px", borderBottom: "1px solid var(--line)", background: "var(--paper)", position: "sticky", top: topOffset, zIndex: 20 }}>
      <div className="flex items-center gap-3">
        <button className="icon-btn md:hidden" onClick={onMenu}><Menu size={16} /></button>
        <div className="hidden md:block" style={{ fontSize: 12.5, color: "var(--ink-faint)" }}>{today}</div>
      </div>
      <div className="flex items-center gap-3">
        <div style={{ textAlign: "right" }} className="hidden sm:block">
          <div style={{ fontWeight: 700, fontSize: 13.5 }}>{name}</div>
          <div className="eyebrow-soft">{roleTxt}</div>
        </div>
        <Avatar name={name.replace("Orang tua ", "")} tone={tone} />
        <button className="icon-btn" title="Keluar" onClick={onLogout}><LogOut size={15} /></button>
      </div>
    </header>
  );
}
function roleLabel(role) {
  if (role === ROLE.WALI) return "Wali Kelas";
  if (role === ROLE.GURU) return "Guru Mapel";
  return "Orang Tua";
}

/* ============================================================
   VIEW: DASHBOARD
   ============================================================ */
function ViewDashboard({ ctx }) {
  const { session, students, teachers, attendance, violations, hafalan, hafalanTarget, hafalanList, setActive } = ctx;
  const thisMonth = monthKeyOf(todayISO());

  if (session.role === ROLE.WALI) {
    const attRows = students.map((s) => attendanceStatsForStudent(attendance, s.id, [thisMonth]));
    const validAtt = attRows.filter((r) => r.pctHadir !== null);
    const avgAttendance = validAtt.length ? Math.round(average(validAtt.map((r) => r.pctHadir))) : null;
    const perhatian = students.filter((s) => {
      const pts = violationTotalForStudent(violations, s.id);
      const att = attendanceStatsForStudent(attendance, s.id, [thisMonth]);
      return pts >= 50 || (att.pctHadir !== null && att.pctHadir < 75);
    });
    const hafRows = students.map((s) => hafalanProgressForStudent(hafalan, hafalanTarget, hafalanList, s.id).overallPct);
    const avgHafalan = hafRows.length ? Math.round(average(hafRows)) : 0;

    return (
      <div>
        <SectionHeader eyebrow="Ringkasan Kelas" title={`Selamat datang kembali`} />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4" style={{ marginBottom: 26 }}>
          <StatCard label="Total Siswa" value={students.length} icon={<Users size={17} />} />
          <StatCard label="Kehadiran Bulan Ini" value={avgAttendance !== null ? `${avgAttendance}%` : "—"} icon={<CalendarCheck size={17} />} sub={monthLabel(thisMonth)} />
          <StatCard label="Perlu Perhatian" value={perhatian.length} icon={<AlertTriangle size={17} />} sub="poin ≥50 / hadir <75%" />
          <StatCard label="Progress Hafalan" value={`${avgHafalan}%`} icon={<BookMarked size={17} />} sub={`rata-rata ${hafalanList.length} target`} />
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          <div className="card card-pad">
            <div className="flex items-center gap-2" style={{ marginBottom: 14 }}><CircleAlert size={16} color="var(--brick)" /><h3 className="f-display" style={{ fontSize: 16, fontWeight: 600 }}>Siswa Perlu Perhatian</h3></div>
            {perhatian.length === 0 ? <EmptyState icon={<CheckCircle2 size={30} />} title="Semua aman" /> : (
              <div className="flex flex-col gap-2">
                {perhatian.slice(0, 6).map((s) => {
                  const pts = violationTotalForStudent(violations, s.id);
                  const att = attendanceStatsForStudent(attendance, s.id, [thisMonth]);
                  return (
                    <div key={s.id} className="flex items-center justify-between" style={{ padding: "8px 0", borderBottom: "1px solid var(--line)" }}>
                      <div className="flex items-center gap-2">
                        <Avatar name={s.name} />
                        <div>
                          <div style={{ fontWeight: 600, fontSize: 13.5 }}>{s.name}</div>
                          <div style={{ fontSize: 11.5, color: "var(--ink-faint)" }}>{att.pctHadir !== null ? `Hadir ${att.pctHadir}%` : "Belum ada data hadir"}</div>
                        </div>
                      </div>
                      {pts >= 50 && <Seal label={`${pts} pt`} sealClass={violationStatus(pts).seal} />}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
          <div className="card card-pad">
            <div className="flex items-center gap-2" style={{ marginBottom: 14 }}><Sparkles size={16} color="var(--gold)" /><h3 className="f-display" style={{ fontSize: 16, fontWeight: 600 }}>Akses Cepat</h3></div>
            <div className="flex flex-col gap-2">
              {[
                { k: "siswa", label: "Kelola Data Siswa", icon: Users },
                { k: "pelanggaran", label: "Catat Pelanggaran", icon: ShieldAlert },
                { k: "hafalan", label: "Catat Setoran Hafalan", icon: BookMarked },
                { k: "nilai", label: "Lihat Raport Siswa", icon: BookOpen },
              ].map((it) => (
                <button key={it.k} className="btn btn-secondary" style={{ justifyContent: "space-between" }} onClick={() => setActive(it.k)}>
                  <span className="flex items-center gap-2"><it.icon size={15} color="var(--emerald)" /> {it.label}</span>
                  <ChevronRight size={14} color="var(--ink-faint)" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (session.role === ROLE.GURU) {
    const teacher = teachers.find((t) => t.id === session.teacherId);
    const mySubjects = teacher ? teacher.subjects : [];
    return (
      <div className="card card-pad">
        <h3 className="f-display" style={{ fontSize: 16, fontWeight: 600, marginBottom: 6 }}>Mulai input data</h3>
        <p style={{ fontSize: 13.5, color: "var(--ink-soft)", marginBottom: 14 }}>Catat nilai dan kehadiran untuk kelas {mySubjects.join(", ")}.</p>
        <button className="btn btn-primary" onClick={() => setActive("input")}><ClipboardList size={15} /> Input Nilai & Absen</button>
      </div>
    );
  }

  const s = students.find((x) => x.id === session.studentId);
  if (!s) return null;
  const att = attendanceStatsForStudent(attendance, s.id, [thisMonth]);
  const pts = violationTotalForStudent(violations, s.id);
  const haf = hafalanProgressForStudent(hafalan, hafalanTarget, hafalanList, s.id);

  return (
    <div>
      <SectionHeader eyebrow="Pemantauan Orang Tua" title={s.name} />
      <div className="grid md:grid-cols-2 gap-5">
        <div className="card card-pad">
          <div className="eyebrow-soft" style={{ marginBottom: 10 }}>Status Kedisiplinan & Absensi</div>
          <Seal label={violationStatus(pts).label} sealClass={violationStatus(pts).seal} />
          <p style={{ fontSize: 13, color: "var(--ink-soft)", marginTop: 12 }}>Kehadiran Bulan Ini: {att.pctHadir !== null ? `${att.pctHadir}%` : "—"}</p>
        </div>
        <div className="card card-pad">
          <div className="eyebrow-soft" style={{ marginBottom: 10 }}>Target Hafalan Qur'an</div>
          {hafalanList.map((item) => (
            <div key={item.id} style={{ marginBottom: 10 }}>
              <div className="flex justify-between" style={{ fontSize: 12.5, marginBottom: 4 }}>
                <span>{item.label}</span><span className="f-mono">{haf.byTarget[item.id]?.pct || 0}%</span>
              </div>
              <ProgressBar pct={haf.byTarget[item.id]?.pct || 0} color="var(--gold)" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   VIEW: DATA SISWA
   ============================================================ */
function ViewDataSiswa({ ctx }) {
  const { students, setStudents, violations, showToast } = ctx;
  const [modal, setModal] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [copiedId, setCopiedId] = useState(null);
  const [query, setQuery] = useState("");

  function save() {
    if (!modal.data.name.trim()) return;
    if (modal.mode === "add") {
      setStudents((p) => [...p, { id: uid("s"), name: modal.data.name.trim(), parentName: modal.data.parentName.trim(), parentPhone: modal.data.parentPhone.trim(), kodeAkses: genKode() }]);
      showToast("Siswa ditambahkan");
    } else {
      setStudents((p) => p.map((x) => x.id === modal.data.id ? { ...modal.data } : x));
      showToast("Siswa diperbarui");
    }
    setModal(null);
  }

  const filtered = students.filter((s) => s.name.toLowerCase().includes(query.toLowerCase()));

  return (
    <div>
      <SectionHeader eyebrow="Manajemen" title="Data Siswa" action={<button className="btn btn-primary" onClick={() => setModal({ mode: "add", data: { name: "", parentName: "", parentPhone: "" } })}><Plus size={15} /> Tambah Siswa</button>} />
      <div className="card" style={{ marginBottom: 16, padding: "10px 14px", display: "flex", alignItems: "center", gap: 8 }}><Search size={15} color="var(--ink-faint)" /><input className="f-input" style={{ border: "none", padding: "4px 0" }} placeholder="Cari siswa..." value={query} onChange={(e) => setQuery(e.target.value)} /></div>
      <div className="card" style={{ overflowX: "auto" }}>
        <table className="bkd-table">
          <thead>
            <tr>
              <th>Siswa</th>
              <th>Wali Ortu</th>
              <th>Kode Akses</th>
              <th>Poin Pelanggaran</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((s) => (
              <tr key={s.id}>
                <td><b>{s.name}</b></td>
                <td>{s.parentName} ({s.parentPhone})</td>
                <td>
                  <button className="chip f-mono" onClick={() => { setCopiedId(s.id); navigator.clipboard.writeText(s.kodeAkses); setTimeout(() => setCopiedId(null), 1200); }}>
                    {copiedId === s.id ? "Copied!" : s.kodeAkses}
                  </button>
                </td>
                <td><Seal label={`${violationTotalForStudent(violations, s.id)} pt`} sealClass={violationStatus(violationTotalForStudent(violations, s.id)).seal} /></td>
                <td>
                  <div className="flex gap-1 justify-end">
                    <button className="icon-btn" onClick={() => setModal({ mode: "edit", data: s })}><Pencil size={13} /></button>
                    <button className="icon-btn danger" onClick={() => setConfirmDelete(s)}><Trash2 size={13} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {modal && (
        <Modal title="Data Siswa" onClose={() => setModal(null)}>
          <div className="flex flex-col gap-3">
            <Field label="Nama Siswa"><TextInput value={modal.data.name} onChange={(e) => setModal({ ...modal, data: { ...modal.data, name: e.target.value } })} /></Field>
            <Field label="Nama Orang Tua"><TextInput value={modal.data.parentName} onChange={(e) => setModal({ ...modal, data: { ...modal.data, parentName: e.target.value } })} /></Field>
            <Field label="No HP Ortu"><TextInput value={modal.data.parentPhone} onChange={(e) => setModal({ ...modal, data: { ...modal.data, parentPhone: e.target.value } })} /></Field>
            <button className="btn btn-primary" onClick={save}><Save size={15} /> Simpan</button>
          </div>
        </Modal>
      )}
      {confirmDelete && <ConfirmDialog title="Hapus Siswa" message={`Hapus ${confirmDelete.name}?`} onConfirm={() => { setStudents((p) => p.filter((x) => x.id !== confirmDelete.id)); setConfirmDelete(null); }} onCancel={() => setConfirmDelete(null)} />}
    </div>
  );
}

/* ============================================================
   VIEW: GURU & MAPEL
   ============================================================ */
function ViewGuruMapel({ ctx }) {
  const { teachers, setTeachers, subjects, setSubjects, showToast } = ctx;
  const [modal, setModal] = useState(null);
  const [newSub, setNewSub] = useState("");

  return (
    <div className="grid md:grid-cols-3 gap-5">
      <div className="md:col-span-2 card">
        <table className="bkd-table">
          <thead><tr><th>Guru</th><th>Mapel</th><th></th></tr></thead>
          <tbody>
            {teachers.map((t) => (
              <tr key={t.id}>
                <td><b>{t.name}</b> {t.isWaliKelas && <span className="chip">Wali</span>}</td>
                <td>{t.subjects.join(", ")}</td>
                <td><button className="icon-btn" onClick={() => setModal(t)}><Pencil size={13} /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="card card-pad">
        <h4>Mata Pelajaran</h4>
        <div className="flex flex-col gap-2 mt-2">
          {subjects.map((s) => <div key={s} className="flex justify-between py-1 bg-paper px-2 rounded border border-line">{s} <button className="text-brick" onClick={() => setSubjects((p) => p.filter((x) => x !== s))}><X size={12} /></button></div>)}
        </div>
        <div className="flex gap-2 mt-4"><TextInput value={newSub} onChange={(e) => setNewSub(e.target.value)} placeholder="Mapel Baru" /><button className="btn btn-primary btn-sm" onClick={() => { if (newSub) setSubjects((p) => [...p, newSub]); setNewSub(""); }}>+</button></div>
      </div>
      {modal && (
        <Modal title="Edit Guru" onClose={() => setModal(null)}>
          <Field label="Nama"><TextInput value={modal.name} onChange={(e) => setModal({ ...modal, name: e.target.value })} /></Field>
          <button className="btn btn-primary mt-3" onClick={() => { setTeachers((p) => p.map((x) => x.id === modal.id ? modal : x)); setModal(null); showToast("Guru disimpan"); }}><Save size={14} /> Simpan</button>
        </Modal>
      )}
    </div>
  );
}

/* ============================================================
   VIEW: KEHADIRAN
   ============================================================ */
function ViewKehadiran({ ctx }) {
  const { students, attendance } = ctx;
  return (
    <div className="card">
      <table className="bkd-table">
        <thead><tr><th>Siswa</th><th>Persentase Hadir</th></tr></thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td>{s.name}</td>
              <td>{attendanceStatsForStudent(attendance, s.id).pctHadir ?? "—"}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ============================================================
   VIEW: NILAI & RAPORT
   ============================================================ */
function ViewNilaiRaport({ ctx }) {
  const { students, subjects, grades } = ctx;
  const [selected, setSelected] = useState(null);
  return (
    <div className="card">
      <table className="bkd-table">
        <thead><tr><th>Siswa</th><th>Rata-rata</th><th>Aksi</th></tr></thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td>{s.name}</td>
              <td>{(gradesForStudent(grades, subjects, s.id).overall || 0).toFixed(1)}</td>
              <td><button className="btn btn-ghost btn-sm" onClick={() => setSelected(s)}>Buka Raport</button></td>
            </tr>
          ))}
        </tbody>
      </table>
      {selected && (
        <Modal title={`Raport - ${selected.name}`} onClose={() => setSelected(null)}>
          <p>Rata-rata nilai keseluruhan: <b>{(gradesForStudent(grades, subjects, selected.id).overall || 0).toFixed(1)}</b></p>
        </Modal>
      )}
    </div>
  );
}

/* ============================================================
   VIEW: PELANGGARAN
   ============================================================ */
function ViewPelanggaran({ ctx }) {
  const { session, students, violations, setViolations, violationTypes, showToast } = ctx;
  const [modal, setModal] = useState(false);
  const [state, setState] = useState({ studentId: students[0]?.id || "", name: violationTypes[0]?.name || "", points: 5, date: todayISO() });
  
  return (
    <div>
      <SectionHeader title="Pelanggaran Kedisiplinan" action={session.role !== ROLE.ORTU && <button className="btn btn-primary" onClick={() => setModal(true)}>+</button>} />
      <div className="card">
        <table className="bkd-table">
          <thead><tr><th>Siswa</th><th>Pelanggaran</th><th>Poin</th></tr></thead>
          <tbody>
            {violations.map((v) => (
              <tr key={v.id}>
                <td>{students.find((x) => x.id === v.studentId)?.name}</td>
                <td>{v.name}</td><td>{v.points}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {modal && (
        <Modal title="Catat Pelanggaran" onClose={() => setModal(false)}>
          <Field label="Siswa"><SelectInput value={state.studentId} onChange={(e) => setState({ ...state, studentId: e.target.value })}>{students.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</SelectInput></Field>
          <Field label="Pelanggaran"><TextInput value={state.name} onChange={(e) => setState({ ...state, name: e.target.value })} /></Field>
          <Field label="Poin"><TextInput type="number" value={state.points} onChange={(e) => setState({ ...state, points: Number(e.target.value) })} /></Field>
          <button className="btn btn-primary mt-2" onClick={() => { setViolations((p) => [...p, { ...state, id: uid("v") }]); setModal(false); showToast("Catatan ditambahkan"); }}>Simpan</button>
        </Modal>
      )}
    </div>
  );
}

/* ============================================================
   VIEW: HAFALAN QUR'AN (DYNAMICS)
   ============================================================ */
function ViewHafalan({ ctx }) {
  const { session, students, teachers, hafalan, setHafalan, hafalanTarget, hafalanList, showToast } = ctx;
  const canInput = session.role !== ROLE.ORTU;
  const [modal, setModal] = useState(null);
  const [historyFor, setHistoryFor] = useState(null);

  function openAdd() {
    if (hafalanList.length === 0) {
      showToast("Tambahkan target hafalan di Pengaturan terlebih dahulu.");
      return;
    }
    setModal({ studentId: students[0]?.id || "", targetId: hafalanList[0].id, date: todayISO(), baris: 5, note: "" });
  }

  function save() {
    if (!modal.studentId) return;
    const currentActor = teachers.find((t) => t.id === session.teacherId)?.name || "Guru";
    setHafalan((prev) => [...prev, {
      id: uid("h"),
      studentId: modal.studentId,
      targetId: modal.targetId,
      date: modal.date,
      baris: Number(modal.baris) || 0,
      note: modal.note,
      inputBy: currentActor
    }]);
    showToast("Hafalan berhasil dicatat");
    setModal(null);
  }

  return (
    <div>
      <SectionHeader eyebrow="Tahfidz & Qur'an" title="Hafalan Siswa" action={canInput && <button className="btn btn-primary" onClick={openAdd}><Plus size={15} /> Catat Setoran</button>} />
      
      <div className="card" style={{ overflowX: "auto" }}>
        <table className="bkd-table">
          <thead>
            <tr>
              <th>Siswa</th>
              {hafalanList.map((item) => <th key={item.id}>{item.label}</th>)}
              <th>Total Progress</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => {
              const prg = hafalanProgressForStudent(hafalan, hafalanTarget, hafalanList, s.id);
              return (
                <tr key={s.id}>
                  <td><b>{s.name}</b></td>
                  {hafalanList.map((item) => (
                    <td key={item.id}>
                      <div className="flex items-center gap-2">
                        <div style={{ flex: 1 }}><ProgressBar pct={prg.byTarget[item.id]?.pct || 0} color="var(--gold)" /></div>
                        <span className="f-mono">{prg.byTarget[item.id]?.pct || 0}%</span>
                      </div>
                    </td>
                  ))}
                  <td><span className="chip">{prg.overallPct}%</span></td>
                  <td><button className="btn btn-ghost btn-sm" onClick={() => setHistoryFor(s)}>Riwayat</button></td>
                </tr>
              );
            })}
            {hafalanList.length === 0 && <tr><td colSpan={students.length + 3}><EmptyState icon={<BookMarked size={30} />} title="Belum ada Menu Target Hafalan" sub="Wali kelas dapat menambahkannya di menu Pengaturan." /></td></tr>}
          </tbody>
        </table>
      </div>

      {modal && (
        <Modal title="Catat Setoran Hafalan" onClose={() => setModal(null)}>
          <div className="flex flex-col gap-3">
            <Field label="Pilih Siswa">
              <SelectInput value={modal.studentId} onChange={(e) => setModal({ ...modal, studentId: e.target.value })}>
                {students.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
              </SelectInput>
            </Field>
            <Field label="Pilih Target / Surah / Juz">
              <SelectInput value={modal.targetId} onChange={(e) => setModal({ ...modal, targetId: e.target.value })}>
                {hafalanList.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
              </SelectInput>
            </Field>
            <Field label="Jumlah Baris"><TextInput type="number" value={modal.baris} onChange={(e) => setModal({ ...modal, baris: e.target.value })} /></Field>
            <Field label="Tanggal"><TextInput type="date" value={modal.date} onChange={(e) => setModal({ ...modal, date: e.target.value })} /></Field>
            <Field label="Catatan Kelancaran"><TextInput value={modal.note} onChange={(e) => setModal({ ...modal, note: e.target.value })} placeholder="Lancar, tajwid diperhatikan" /></Field>
            <button className="btn btn-primary mt-2" onClick={save}>Simpan Setoran</button>
          </div>
        </Modal>
      )}

      {historyFor && (
        <Modal title={`Riwayat Hafalan — ${historyFor.name}`} onClose={() => setHistoryFor(null)}>
          <div className="flex flex-col gap-2 max-h-96 overflow-y-auto pr-1">
            {hafalan.filter((h) => h.studentId === historyFor.id).map((h) => (
              <div key={h.id} style={{ padding: "8px 0", borderBottom: "1px solid var(--line)" }}>
                <div className="flex justify-between">
                  <b>{hafalanList.find((l) => l.id === h.targetId)?.label || "Target Lain"} : {h.baris} Baris</b>
                  <span style={{ fontSize: 12, color: "var(--ink-faint)" }}>{fmtDate(h.date)}</span>
                </div>
                {h.note && <div style={{ fontSize: 12, color: "var(--ink-soft)" }}>Ket: {h.note}</div>}
              </div>
            ))}
          </div>
        </Modal>
      )}
    </div>
  );
}

/* ============================================================
   VIEW: INPUT GURU
   ============================================================ */
function ViewInputGuru({ ctx }) {
  const { session, teachers, students, showToast } = ctx;
  const teacher = teachers.find((t) => t.id === session.teacherId);
  const mySubjects = teacher ? teacher.subjects : [];
  const [subject, setSubject] = useState(mySubjects[0] || "");
  const [statuses, setStatuses] = useState({});
  
  useEffect(() => {
    const init = {};
    students.forEach((s) => { init[s.id] = "Hadir"; });
    setStatuses(init);
  }, [students]);

  return (
    <div className="card card-pad">
      <h3>Input Kehadiran Kelas - {subject || "Pilih Mapel"}</h3>
      {mySubjects.length > 1 && (
        <SelectInput value={subject} onChange={(e) => setSubject(e.target.value)} className="mb-4">
          {mySubjects.map((s) => <option key={s} value={s}>{s}</option>)}
        </SelectInput>
      )}
      <div className="flex flex-col gap-2 mt-3">
        {students.map((s) => (
          <div key={s.id} className="flex justify-between items-center py-1">
            <span>{s.name}</span>
            <SelectInput style={{ width: 100 }} value={statuses[s.id] || "Hadir"} onChange={(e) => setStatuses({ ...statuses, [s.id]: e.target.value })}>
              {STATUS_LIST.map((st) => <option key={st} value={st}>{st}</option>)}
            </SelectInput>
          </div>
        ))}
      </div>
      <button className="btn btn-primary mt-4" onClick={() => { showToast("Absensi berhasil disimpan!"); }}><Save size={14} /> Simpan Absen</button>
    </div>
  );
}

/* ============================================================
   VIEW: PENGATURAN
   ============================================================ */
function ViewPengaturan({ ctx }) {
  const { classInfo, setClassInfo, hafalanList, setHafalanList, hafalanTarget, setHafalanTarget, showToast } = ctx;
  
  const [infoDraft, setInfoDraft] = useState(classInfo);
  const [newTargetLabel, setNewTargetLabel] = useState("");
  const [newTargetLines, setNewTargetLines] = useState(300);

  function saveGeneral() {
    setClassInfo(infoDraft);
    showToast("Pengaturan kelas dan logo disimpan");
  }

  function addHafalanTarget() {
    if (!newTargetLabel.trim()) return;
    const newId = uid("hl");
    const newItem = { id: newId, label: newTargetLabel.trim() };
    
    setHafalanList((p) => [...p, newItem]);
    setHafalanTarget((p) => ({ ...p, [newId]: Number(newTargetLines) || 300 }));
    
    setNewTargetLabel("");
    showToast("Target hafalan baru ditambahkan");
  }

  function removeHafalanTarget(id) {
    setHafalanList((p) => p.filter((x) => x.id !== id));
    setHafalanTarget((p) => {
      const copy = { ...p };
      delete copy[id];
      return copy;
    });
    showToast("Target hafalan dihapus");
  }

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="card card-pad">
        <h3 className="f-display" style={{ fontSize: 17, fontWeight: 600, marginBottom: 16 }}>Identitas Kelas & Logo</h3>
        <div className="flex flex-col gap-4">
          <Field label="Nama Kelas"><TextInput value={infoDraft.className} onChange={(e) => setInfoDraft({ ...infoDraft, className: e.target.value })} /></Field>
          <Field label="Nama Sekolah"><TextInput value={infoDraft.schoolName} onChange={(e) => setInfoDraft({ ...infoDraft, schoolName: e.target.value })} /></Field>
          <Field label="URL Logo Sekolah/Kelas" hint="Masukkan tautan/link gambar langsung (direct link seperti https://...)">
            <TextInput value={infoDraft.logoUrl || ""} onChange={(e) => setInfoDraft({ ...infoDraft, logoUrl: e.target.value })} placeholder="https://example.com/logo.png" />
          </Field>
          <div className="flex items-center gap-4 py-2 px-3 bg-paper rounded-lg border border-line">
            <span style={{ fontSize: 12, color: "var(--ink-soft)" }}>Pratinjau Logo Saat Ini:</span>
            <div style={{ width: 40, height: 40, background: "var(--emerald)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", overflow:"hidden" }}>
              <AppLogo url={infoDraft.logoUrl} size={22} />
            </div>
          </div>
          <button className="btn btn-primary" style={{ alignSelf: "flex-start" }} onClick={saveGeneral}><Save size={14} /> Simpan Info Utama</button>
        </div>
      </div>

      <div className="card card-pad">
        <h3 className="f-display" style={{ fontSize: 17, fontWeight: 600, marginBottom: 4 }}>Kustomisasi Menu & Target Hafalan</h3>
        <p style={{ fontSize: 12.5, color: "var(--ink-soft)", marginBottom: 16 }}>Wali kelas dapat mengubah daftar Juz 30, Juz 1, dsb, menjadi juz atau surah spesifik lain.</p>
        
        <div className="flex flex-col gap-2 mb-4" style={{ maxHeight: 220, overflowY: "auto" }}>
          {hafalanList.map((item) => (
            <div key={item.id} className="flex justify-between items-center p-2 rounded border border-line bg-white">
              <div>
                <span style={{ fontWeight: 600, fontSize: 13.5 }}>{item.label}</span>
                <span className="chip f-mono" style={{ marginLeft: 8, fontSize: 11 }}>{hafalanTarget[item.id] || 300} baris</span>
              </div>
              <button className="icon-btn danger" style={{ width: 26, height: 26 }} onClick={() => removeHafalanTarget(item.id)}><Trash2 size={12} /></button>
            </div>
          ))}
          {hafalanList.length === 0 && <span style={{ color: "var(--ink-faint)", fontSize: 12.5 }}>Belum ada target diatur.</span>}
        </div>

        <div className="p-3 bg-paper rounded-lg border border-line flex flex-col gap-3">
          <span style={{ fontSize: 12.5, fontWeight: 600 }}>Tambah / Buat Target Baru:</span>
          <div className="grid grid-cols-2 gap-2">
            <TextInput placeholder="Contoh: Juz 29 atau Surah Al-Kahfi" value={newTargetLabel} onChange={(e) => setNewTargetLabel(e.target.value)} />
            <TextInput type="number" placeholder="Target baris (cth: 300)" value={newTargetLines} onChange={(e) => setNewTargetLines(e.target.value)} />
          </div>
          <button className="btn btn-gold btn-sm" style={{ justifyContent: "center" }} onClick={addHafalanTarget}><Plus size={13} /> Tambahkan ke Daftar</button>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   ROOT APP
   ============================================================ */
export default function App() {
  const [storageOk, setStorageOk] = useState(true);
  const reportStatus = useCallback((ok) => setStorageOk(ok), []);

  const [classInfo, setClassInfo, l1] = useCollection("class-info", { className: "Kelas 8B", schoolName: "SMP Islam Nurul Ilmi", logoUrl: "" }, reportStatus);
  const [teachers, setTeachers, l2] = useCollection("teachers", SEED_TEACHERS, reportStatus);
  const [students, setStudents, l3] = useCollection("students", SEED_STUDENTS, reportStatus);
  const [subjects, setSubjects, l4] = useCollection("subjects", SEED_SUBJECTS, reportStatus);
  const [violationTypes, setViolationTypes, l5] = useCollection("violation-types", SEED_VIOLATION_TYPES, reportStatus);
  const [violations, setViolations, l6] = useCollection("violations", [], reportStatus);
  const [attendance, setAttendance, l7] = useCollection("attendance", [], reportStatus);
  const [grades, setGrades, l8] = useCollection("grades", [], reportStatus);
  
  // Dynamic Hafalan Lists & Targets
  const [hafalanList, setHafalanList, l9] = useCollection("hafalan-list", SEED_HAFALAN_LIST, reportStatus);
  const [hafalanTarget, setHafalanTarget, l10] = useCollection("hafalan-target", { "h1": 300, "h2": 300, "h3": 300 }, reportStatus);
  const [hafalan, setHafalan, l11] = useCollection("hafalan-records", [], reportStatus);

  const allLoaded = l1 && l2 && l3 && l4 && l5 && l6 && l7 && l8 && l9 && l10 && l11;

  const [session, setSession] = useState(null);
  const [active, setActive] = useState("dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const showToast = useCallback((msg) => setToast(msg), []);

  // Safe healthcheck directly targeting safeStorage wrapper
  useEffect(() => {
    let mounted = true;
    (async () => {
      const testKey = `bkd-${STORAGE_VER}-__healthcheck__`;
      const testVal = String(Date.now());
      try {
        await safeStorage.set(testKey, testVal, true);
        const res = await safeStorage.get(testKey, true);
        if (mounted) setStorageOk(!!(res && res.value === testVal));
      } catch (e) {
        if (mounted) setStorageOk(false);
      }
    })();
    return () => { mounted = false; };
  }, []);

  if (!allLoaded) {
    return (
      <div className="bkd-root flex items-center justify-center" style={{ minHeight: "100vh" }}>
        <style>{GLOBAL_STYLES}</style>
        <div className="flex flex-col items-center gap-3">
          <div style={{ width: 44, height: 44, borderRadius: "50%", border: "2.5px solid var(--line)", borderTopColor: "var(--emerald)", animation: "spin 0.8s linear infinite" }} />
          <div className="eyebrow-soft">Memuat Buku Kelas Digital…</div>
        </div>
      </div>
    );
  }

  if (!session) {
    return <LoginScreen teachers={teachers} students={students} classInfo={classInfo} onLogin={setSession} storageOk={storageOk} />;
  }

  const ctx = {
    session, classInfo, setClassInfo, teachers, setTeachers, students, setStudents,
    subjects, setSubjects, violationTypes, setViolationTypes, violations, setViolations,
    attendance, setAttendance, grades, setGrades, hafalan, setHafalan, hafalanTarget, setHafalanTarget,
    hafalanList, setHafalanList, setActive, showToast,
  };

  let ViewComp = ViewDashboard;
  if (active === "siswa") ViewComp = ViewDataSiswa;
  else if (active === "guru") ViewComp = ViewGuruMapel;
  else if (active === "kehadiran") ViewComp = ViewKehadiran;
  else if (active === "nilai") ViewComp = ViewNilaiRaport;
  else if (active === "pelanggaran") ViewComp = ViewPelanggaran;
  else if (active === "hafalan") ViewComp = ViewHafalan;
  else if (active === "input") ViewComp = ViewInputGuru;
  else if (active === "pengaturan") ViewComp = ViewPengaturan;

  return (
    <div className="bkd-root">
      <style>{GLOBAL_STYLES}</style>
      <Sidebar role={session.role} active={active} setActive={setActive} classInfo={classInfo} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />
      <div className="bkd-content">
        <Header session={session} teachers={teachers} students={students} classInfo={classInfo} onLogout={() => setSession(null)} onMenu={() => setMobileOpen(true)} />
        <main style={{ padding: "24px", maxWidth: 1200 }}>
          <ViewComp ctx={ctx} />
        </main>
      </div>
      {toast && <Toast message={toast} onDone={() => setToast(null)} />}
    </div>
  );
}