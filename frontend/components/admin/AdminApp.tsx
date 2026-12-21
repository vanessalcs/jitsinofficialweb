import React, { useEffect, useMemo, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  Briefcase,
  Users,
  LogOut,
  ShieldAlert,
  FileText,
  Download,
  Trash2,
  Pencil,
  Plus,
  Search,
  X,
  RefreshCw,
  FileDown,
  Newspaper,
} from 'lucide-react';
import { SchoolLogo } from '../SchoolLogo';
import { NewsPanel } from './ContentPanels';
import { RECRUITMENT_LIST } from '../../constants';
import { subscribeToVacancies, PublicVacancy, ApplicationDocument } from '../../services/firebaseService';
import {
  ADMIN_EMAIL_DOMAIN,
  AdminAccess,
  AdminApplication,
  ApplicationStatus,
  VacancyInput,
  adminSignIn,
  adminSignOut,
  deleteApplication,
  deleteApplicationDocument,
  deleteVacancy,
  getAdminAccess,
  getDocumentUrl,
  importVacancies,
  saveVacancy,
  subscribeToApplications,
  updateApplication,
  watchAuth,
} from '../../services/adminService';

// ---------------------------------------------------------------- helpers
const STATUS_LABEL: Record<ApplicationStatus, string> = {
  received: '新申请',
  shortlisted: '入围',
  rejected: '不适合',
};
const STATUS_STYLE: Record<ApplicationStatus, string> = {
  received: 'bg-blue-100 text-blue-800',
  shortlisted: 'bg-emerald-100 text-emerald-800',
  rejected: 'bg-stone-200 text-stone-600',
};

const fmtDate = (d: Date | null) =>
  d ? d.toLocaleString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }) : '—';

const fmtSize = (n: number) => (n >= 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB');

// Prevent spreadsheet formula injection from applicant-typed text.
const csvCell = (v: string) => {
  let s = String(v ?? '');
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return '"' + s.replace(/"/g, '""') + '"';
};

function downloadCsv(rows: AdminApplication[]) {
  const head = ['提交时间', '应聘职位', '组别', '姓名', '电话', '电邮', '学历/主修', '自我介绍', '状态', '内部备注', '附件数', '参考流水号'];
  const lines = [head.map(csvCell).join(',')];
  for (const a of rows) {
    lines.push(
      [
        fmtDate(a.createdAt),
        a.jobTitle,
        a.department,
        a.applicantName,
        a.applicantPhone,
        a.applicantEmail,
        a.applicantMajor,
        a.applicantMessage,
        STATUS_LABEL[a.status],
        a.adminNote,
        String(a.documents.length),
        a.id,
      ]
        .map(csvCell)
        .join(',')
    );
  }
  // BOM so Excel opens Chinese text correctly
  const blob = new Blob(['﻿' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'job-applications-' + new Date().toISOString().slice(0, 10) + '.csv';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const inputCls =
  'w-full px-3 py-2 rounded-lg border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-jitsin-red/20 focus:border-jitsin-red';

// ---------------------------------------------------------------- root
// Defined at module level so it is not re-created (and its children remounted) on every render.
const Shell: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="min-h-screen bg-stone-100 text-stone-800">{children}</div>
);

export default function AdminApp() {
  const [user, setUser] = useState<User | null>(null);
  const [access, setAccess] = useState<AdminAccess | 'loading'>('loading');
  const [signInError, setSignInError] = useState('');
  const [tab, setTab] = useState<'applications' | 'vacancies' | 'news'>('applications');

  // Keep the admin area out of search engines.
  useEffect(() => {
    const prevTitle = document.title;
    document.title = '管理后台 | 日新独中';
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex,nofollow';
    document.head.appendChild(meta);
    return () => {
      meta.remove();
      document.title = prevTitle;
    };
  }, []);

  useEffect(
    () =>
      watchAuth(async (u) => {
        setUser(u);
        setAccess('loading');
        try {
          setAccess(await getAdminAccess(u));
        } catch {
          setAccess('signed-out');
        }
      }),
    []
  );

  const handleSignIn = async () => {
    setSignInError('');
    try {
      await adminSignIn();
    } catch (err: any) {
      if (err?.code !== 'auth/popup-closed-by-user' && err?.code !== 'auth/cancelled-popup-request') {
        setSignInError('登录失败：' + (err?.message || err?.code || '未知错误'));
      }
    }
  };

  if (access === 'loading') {
    return (
      <Shell>
        <div className="p-10 text-center text-sm text-stone-500">载入中…</div>
      </Shell>
    );
  }

  if (access !== 'ok') {
    return (
      <Shell>
        <div className="max-w-md mx-auto pt-20 px-4">
          <div className="bg-white rounded-3xl shadow-xl border border-stone-200 p-8 text-center space-y-5">
            <div className="flex justify-center">
              <SchoolLogo size="xl" />
            </div>
            <h1 className="text-xl font-bold font-serif">网站管理后台</h1>

            {access === 'signed-out' && (
              <>
                <p className="text-sm text-stone-600">请使用学校 Google 账号（@{ADMIN_EMAIL_DOMAIN}）登录。</p>
                <button
                  onClick={handleSignIn}
                  className="w-full py-3 rounded-xl bg-jitsin-red hover:bg-jitsin-deepred text-white text-sm font-bold shadow"
                >
                  使用学校 Google 账号登录
                </button>
              </>
            )}

            {access === 'wrong-domain' && (
              <>
                <div className="flex items-start gap-2 text-left text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl p-3">
                  <ShieldAlert className="w-5 h-5 flex-shrink-0" />
                  <span>
                    {user?.email} 不是 @{ADMIN_EMAIL_DOMAIN} 的已验证学校账号，无法进入后台。
                  </span>
                </div>
                <button onClick={adminSignOut} className="text-sm text-jitsin-red underline">
                  换一个账号
                </button>
              </>
            )}

            {access === 'pending' && (
              <>
                <div className="text-left text-sm text-amber-900 bg-amber-50 border border-amber-200 rounded-xl p-3 space-y-1">
                  <p>
                    已登录为 <strong>{user?.email}</strong>，但尚未获得后台权限。
                  </p>
                  <p>招聘资料含个人隐私，需由系统管理员单独授权。请联系管理员为此邮箱开通权限，完成后点击下方按钮。</p>
                </div>
                <div className="flex gap-2 justify-center">
                  <button
                    onClick={async () => setAccess(await getAdminAccess(user, true))}
                    className="px-4 py-2 rounded-xl bg-jitsin-red text-white text-sm font-semibold flex items-center gap-1.5"
                  >
                    <RefreshCw className="w-4 h-4" />
                    我已获授权，重新检查
                  </button>
                  <button onClick={adminSignOut} className="px-4 py-2 rounded-xl text-sm text-stone-600 hover:bg-stone-100">
                    退出
                  </button>
                </div>
              </>
            )}

            {signInError && <p className="text-xs text-red-600">{signInError}</p>}
          </div>
          <p className="text-center text-xs text-stone-400 mt-4">
            <a href="/" className="underline">
              返回学校网站
            </a>
          </p>
        </div>
      </Shell>
    );
  }

  return (
    <Shell>
      <header className="bg-white border-b border-stone-200">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <SchoolLogo size="sm" />
            <div>
              <div className="font-bold font-serif leading-tight">日新独中 · 网站管理后台</div>
              <div className="text-[11px] text-stone-500">{user?.email}</div>
            </div>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <a href="/" className="text-stone-500 hover:text-stone-800">
              查看网站
            </a>
            <button onClick={adminSignOut} className="flex items-center gap-1 text-stone-500 hover:text-red-700">
              <LogOut className="w-4 h-4" />
              退出
            </button>
          </div>
        </div>
        <nav className="max-w-6xl mx-auto px-4 flex gap-1">
          {(
            [
              ['applications', '应聘资料', Users],
              ['vacancies', '招聘职位', Briefcase],
              ['news', '校内新闻', Newspaper],
            ] as const
          ).map(([id, label, Icon]) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`px-4 py-2.5 text-sm font-semibold border-b-2 flex items-center gap-1.5 ${
                tab === id ? 'border-jitsin-red text-jitsin-red' : 'border-transparent text-stone-500 hover:text-stone-800'
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </nav>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6">
        {tab === 'applications' && <ApplicationsPanel />}
        {tab === 'vacancies' && <VacanciesPanel />}
        {tab === 'news' && <NewsPanel />}
      </main>
    </Shell>
  );
}

// ---------------------------------------------------------------- applications
function ApplicationsPanel() {
  const [items, setItems] = useState<AdminApplication[] | null>(null);
  const [error, setError] = useState('');
  const [vacancies, setVacancies] = useState<PublicVacancy[]>([]);
  const [jobFilter, setJobFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState<'' | ApplicationStatus>('');
  const [search, setSearch] = useState('');
  const [openId, setOpenId] = useState<string | null>(null);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [deleting, setDeleting] = useState(false);
  const [actionMsg, setActionMsg] = useState('');

  useEffect(() => subscribeToApplications(setItems, (e) => setError(e.message)), []);
  useEffect(() => subscribeToVacancies(setVacancies), []);

  const jobOptions = useMemo(() => {
    const map = new Map<string, string>();
    (items || []).forEach((a) => map.set(a.jobId, a.jobTitle));
    vacancies.forEach((v) => map.set(v.id, v.title));
    return Array.from(map.entries());
  }, [items, vacancies]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return (items || []).filter(
      (a) =>
        (!jobFilter || a.jobId === jobFilter) &&
        (!statusFilter || a.status === statusFilter) &&
        (!q ||
          [a.applicantName, a.applicantEmail, a.applicantPhone, a.applicantMajor, a.jobTitle].some((f) =>
            f.toLowerCase().includes(q)
          ))
    );
  }, [items, jobFilter, statusFilter, search]);

  const open = (items || []).find((a) => a.id === openId) || null;

  // Only candidates currently visible (after filters) count as selected.
  const selectedInView = filtered.filter((a) => selected.has(a.id));
  const allSelected = filtered.length > 0 && selectedInView.length === filtered.length;

  const toggleOne = (id: string) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  const toggleAll = () =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (allSelected) filtered.forEach((a) => next.delete(a.id));
      else filtered.forEach((a) => next.add(a.id));
      return next;
    });

  const removeMany = async (list: AdminApplication[]) => {
    if (list.length === 0 || deleting) return;
    const label = list.length === 1 ? '「' + list[0].applicantName + '」' : '所选的 ' + list.length + ' 位应聘者';
    if (!window.confirm('确定永久删除' + label + '的应聘资料及其全部附件吗？\n此操作无法恢复。')) return;
    setDeleting(true);
    setActionMsg('');
    const done = new Set<string>();
    const failed: string[] = [];
    for (const a of list) {
      try {
        await deleteApplication(a);
        done.add(a.id);
      } catch {
        failed.push(a.applicantName);
      }
    }
    setSelected((prev) => {
      const next = new Set(prev);
      done.forEach((id) => next.delete(id));
      return next;
    });
    if (openId && done.has(openId)) setOpenId(null);
    setActionMsg(
      (done.size ? '已删除 ' + done.size + ' 位。' : '') + (failed.length ? '删除失败：' + failed.join('、') : '')
    );
    setDeleting(false);
  };

  if (error) {
    return <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl p-4">无法读取应聘资料：{error}</div>;
  }
  if (!items) return <div className="text-sm text-stone-500">载入中…</div>;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="搜索姓名、电邮、电话、学历…"
            className={inputCls + ' pl-9'}
          />
        </div>
        <select value={jobFilter} onChange={(e) => setJobFilter(e.target.value)} className={inputCls + ' w-auto max-w-[260px]'}>
          <option value="">全部职位</option>
          {jobOptions.map(([id, title]) => (
            <option key={id} value={id}>
              {title}
            </option>
          ))}
        </select>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as '' | ApplicationStatus)}
          className={inputCls + ' w-auto'}
        >
          <option value="">全部状态</option>
          {(Object.keys(STATUS_LABEL) as ApplicationStatus[]).map((s) => (
            <option key={s} value={s}>
              {STATUS_LABEL[s]}
            </option>
          ))}
        </select>
        <button
          onClick={() => downloadCsv(filtered)}
          disabled={filtered.length === 0}
          className="px-3 py-2 rounded-lg bg-white border border-stone-300 text-sm font-semibold flex items-center gap-1.5 hover:bg-stone-50 disabled:opacity-40"
        >
          <FileDown className="w-4 h-4" />
          导出 CSV（{filtered.length}）
        </button>
        {selectedInView.length > 0 && (
          <button
            onClick={() => removeMany(selectedInView)}
            disabled={deleting}
            className="px-3 py-2 rounded-lg bg-red-600 text-white text-sm font-semibold flex items-center gap-1.5 hover:bg-red-700 disabled:opacity-50"
          >
            <Trash2 className="w-4 h-4" />
            {deleting ? '删除中…' : '删除所选（' + selectedInView.length + '）'}
          </button>
        )}
      </div>
      {actionMsg && <div className="text-xs text-stone-600">{actionMsg}</div>}

      <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-10 text-center text-sm text-stone-500">
            {items.length === 0 ? '还没有收到任何应聘。' : '没有符合筛选条件的应聘。'}
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-stone-50 text-xs text-stone-500 text-left">
              <tr>
                <th className="pl-4 pr-2 py-2.5 w-8">
                  <input
                    type="checkbox"
                    checked={allSelected}
                    onChange={toggleAll}
                    aria-label="全选"
                    className="w-4 h-4 accent-red-700"
                  />
                </th>
                <th className="px-4 py-2.5 font-semibold">提交时间</th>
                <th className="px-4 py-2.5 font-semibold">姓名</th>
                <th className="px-4 py-2.5 font-semibold hidden md:table-cell">应聘职位</th>
                <th className="px-4 py-2.5 font-semibold">附件</th>
                <th className="px-4 py-2.5 font-semibold">状态</th>
                <th className="px-4 py-2.5 font-semibold text-right">操作</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((a) => (
                <tr
                  key={a.id}
                  onClick={() => setOpenId(a.id)}
                  className="border-t border-stone-100 hover:bg-amber-50/50 cursor-pointer"
                >
                  <td className="pl-4 pr-2 py-3" onClick={(e) => e.stopPropagation()}>
                    <input
                      type="checkbox"
                      checked={selected.has(a.id)}
                      onChange={() => toggleOne(a.id)}
                      aria-label={'选择 ' + a.applicantName}
                      className="w-4 h-4 accent-red-700"
                    />
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-stone-500">{fmtDate(a.createdAt)}</td>
                  <td className="px-4 py-3 font-semibold">{a.applicantName}</td>
                  <td className="px-4 py-3 hidden md:table-cell text-stone-600 max-w-[320px] truncate">{a.jobTitle}</td>
                  <td className="px-4 py-3">
                    {a.documents.length > 0 ? (
                      <span className="inline-flex items-center gap-1 text-stone-600">
                        <FileText className="w-4 h-4" />
                        {a.documents.length}
                      </span>
                    ) : (
                      <span className="text-stone-300">—</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${STATUS_STYLE[a.status]}`}>
                      {STATUS_LABEL[a.status]}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        removeMany([a]);
                      }}
                      disabled={deleting}
                      title="永久删除此应聘者"
                      aria-label={'删除 ' + a.applicantName}
                      className="p-1.5 rounded-lg text-red-700 hover:bg-red-50 disabled:opacity-40"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {open && <ApplicationDetail app={open} onClose={() => setOpenId(null)} />}
    </div>
  );
}

function ApplicationDetail({ app, onClose }: { app: AdminApplication; onClose: () => void }) {
  const [status, setStatus] = useState<ApplicationStatus>(app.status);
  const [note, setNote] = useState(app.adminNote);
  const [busy, setBusy] = useState('');
  const [msg, setMsg] = useState('');

  useEffect(() => {
    setStatus(app.status);
    setNote(app.adminNote);
  }, [app.id]);

  const dirty = status !== app.status || note !== app.adminNote;

  const save = async () => {
    setBusy('save');
    setMsg('');
    try {
      await updateApplication(app.id, { status, adminNote: note });
      setMsg('已保存');
    } catch (e: any) {
      setMsg('保存失败：' + (e?.message || e));
    }
    setBusy('');
  };

  const openDoc = async (path: string) => {
    setBusy(path);
    setMsg('');
    try {
      window.open(await getDocumentUrl(path), '_blank', 'noopener');
    } catch (e: any) {
      setMsg('无法打开文件：' + (e?.message || e));
    }
    setBusy('');
  };

  const remove = async () => {
    if (
      !window.confirm(
        '确定永久删除「' + app.applicantName + '」的应聘资料及其全部附件吗？\n此操作无法恢复。'
      )
    )
      return;
    setBusy('delete');
    try {
      await deleteApplication(app);
      onClose();
    } catch (e: any) {
      setMsg('删除失败：' + (e?.message || e));
      setBusy('');
    }
  };

  const removeFile = async (d: ApplicationDocument) => {
    if (!window.confirm('确定永久删除文件「' + d.name + '」吗？\n此操作无法恢复。')) return;
    setBusy('del:' + d.path);
    setMsg('');
    try {
      await deleteApplicationDocument(app, d);
      setMsg('文件已删除');
    } catch (e: any) {
      setMsg('删除文件失败：' + (e?.message || e));
    }
    setBusy('');
  };

  const Row = ({ label, value }: { label: string; value: string }) => (
    <div>
      <div className="text-[11px] text-stone-500">{label}</div>
      <div className="text-sm whitespace-pre-wrap break-words">{value || '—'}</div>
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/60 flex justify-end" onClick={onClose}>
      <aside
        className="bg-white w-full max-w-xl h-full overflow-y-auto shadow-2xl p-6 space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold font-serif">{app.applicantName}</h2>
            <p className="text-xs text-stone-500">{app.jobTitle}</p>
            <p className="text-[11px] text-stone-400">
              {fmtDate(app.createdAt)} · 流水号 {app.id}
            </p>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-stone-100">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Row label="电话" value={app.applicantPhone} />
          <Row label="电邮" value={app.applicantEmail} />
        </div>
        <Row label="最高学历及主修" value={app.applicantMajor} />
        <Row label="自我介绍" value={app.applicantMessage} />

        <div>
          <div className="text-[11px] text-stone-500 mb-1.5">上传的文件（{app.documents.length}）</div>
          {app.documents.length === 0 ? (
            <div className="text-sm text-stone-400">申请人没有上传文件。</div>
          ) : (
            <ul className="space-y-1.5">
              {app.documents.map((d) => (
                <li key={d.path} className="flex items-center justify-between gap-3 p-2.5 rounded-lg border border-stone-200">
                  <div className="min-w-0 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-stone-400 flex-shrink-0" />
                    <span className="text-sm truncate">{d.name}</span>
                    <span className="text-[11px] text-stone-400 flex-shrink-0">{fmtSize(d.size)}</span>
                  </div>
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <button
                      onClick={() => openDoc(d.path)}
                      disabled={busy === d.path}
                      className="text-xs font-semibold text-jitsin-red flex items-center gap-1 disabled:opacity-50"
                    >
                      <Download className="w-3.5 h-3.5" />
                      {busy === d.path ? '打开中…' : '打开'}
                    </button>
                    <button
                      onClick={() => removeFile(d)}
                      disabled={!!busy}
                      title="永久删除此文件"
                      className="text-xs font-semibold text-red-700 flex items-center gap-1 disabled:opacity-50"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      {busy === 'del:' + d.path ? '删除中…' : '删除'}
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="space-y-3 pt-3 border-t border-stone-200">
          <div>
            <label className="text-[11px] text-stone-500">状态</label>
            <select value={status} onChange={(e) => setStatus(e.target.value as ApplicationStatus)} className={inputCls}>
              {(Object.keys(STATUS_LABEL) as ApplicationStatus[]).map((s) => (
                <option key={s} value={s}>
                  {STATUS_LABEL[s]}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-[11px] text-stone-500">内部备注（申请人看不到）</label>
            <textarea rows={3} value={note} maxLength={2000} onChange={(e) => setNote(e.target.value)} className={inputCls} />
          </div>
          <div className="flex items-center justify-between">
            <button
              onClick={remove}
              disabled={!!busy}
              className="px-3 py-2 rounded-xl border border-red-300 text-red-700 text-xs font-semibold hover:bg-red-50 flex items-center gap-1.5 disabled:opacity-50"
            >
              <Trash2 className="w-3.5 h-3.5" />
              {busy === 'delete' ? '删除中…' : '删除此应聘者'}
            </button>
            <div className="flex items-center gap-3">
              {msg && <span className="text-xs text-stone-500">{msg}</span>}
              <button
                onClick={save}
                disabled={!dirty || busy === 'save'}
                className="px-5 py-2 rounded-xl bg-jitsin-red text-white text-sm font-bold disabled:opacity-40"
              >
                {busy === 'save' ? '保存中…' : '保存'}
              </button>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}

// ---------------------------------------------------------------- vacancies
const emptyVacancy = (order: number): VacancyInput => ({
  title: '',
  department: '',
  type: '全职 (Full-time)',
  requirements: [],
  responsibilities: [],
  deadline: '',
  urgent: false,
  status: 'open',
  order,
});

function VacanciesPanel() {
  const [items, setItems] = useState<PublicVacancy[] | null>(null);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState<VacancyInput | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => subscribeToVacancies(setItems, (e) => setError(e.message)), []);

  const run = async (fn: () => Promise<void>) => {
    setBusy(true);
    setError('');
    try {
      await fn();
    } catch (e: any) {
      setError(e?.message || String(e));
    }
    setBusy(false);
  };

  if (!items) return <div className="text-sm text-stone-500">载入中…</div>;
  const nextOrder = items.reduce((m, v) => Math.max(m, v.order), 0) + 1;

  return (
    <div className="space-y-4">
      {error && <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl p-3">{error}</div>}

      <div className="flex items-center justify-between">
        <p className="text-sm text-stone-500">这里的职位会实时显示在学校网站的“诚聘贤才”栏位。已关闭的职位不会显示。</p>
        <button
          onClick={() => setEditing(emptyVacancy(nextOrder))}
          className="px-4 py-2 rounded-xl bg-jitsin-red text-white text-sm font-bold flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" />
          新增职位
        </button>
      </div>

      {items.length === 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 text-sm text-amber-900 space-y-3">
          <p>
            后台还没有职位，网站目前显示的是原有的 {RECRUITMENT_LIST.length} 个内置职位。点击下面按钮，把它们导入后台后即可编辑、关闭或删除。
          </p>
          <button
            disabled={busy}
            onClick={() => run(() => importVacancies(RECRUITMENT_LIST))}
            className="px-4 py-2 rounded-xl bg-amber-600 text-white font-semibold disabled:opacity-50"
          >
            {busy ? '导入中…' : '导入现有 ' + RECRUITMENT_LIST.length + ' 个职位'}
          </button>
        </div>
      )}

      <div className="space-y-2">
        {items.map((v) => (
          <div key={v.id} className="bg-white rounded-xl border border-stone-200 p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <span
                  className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                    v.status === 'open' ? 'bg-emerald-100 text-emerald-800' : 'bg-stone-200 text-stone-600'
                  }`}
                >
                  {v.status === 'open' ? '开放中' : '已关闭'}
                </span>
                {v.urgent && <span className="text-xs font-bold text-red-600">急聘</span>}
                <span className="text-xs text-stone-500">{v.department}</span>
              </div>
              <div className="font-semibold truncate">{v.title}</div>
              <div className="text-xs text-stone-500">
                {v.type} · 截止 {v.deadline || '—'}
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <button
                disabled={busy}
                onClick={() =>
                  run(() =>
                    saveVacancy({ ...v, requirements: v.requirements, responsibilities: v.responsibilities, urgent: !!v.urgent, status: v.status === 'open' ? 'closed' : 'open' })
                  )
                }
                className="px-3 py-1.5 rounded-lg border border-stone-300 hover:bg-stone-50 disabled:opacity-50"
              >
                {v.status === 'open' ? '关闭' : '重新开放'}
              </button>
              <button
                onClick={() => setEditing({ ...v, urgent: !!v.urgent })}
                className="px-3 py-1.5 rounded-lg border border-stone-300 hover:bg-stone-50 flex items-center gap-1"
              >
                <Pencil className="w-3.5 h-3.5" />
                编辑
              </button>
              <button
                disabled={busy}
                onClick={() => {
                  if (window.confirm('确定删除职位「' + v.title + '」吗？（已收到的应聘资料不受影响）')) run(() => deleteVacancy(v.id));
                }}
                className="p-2 rounded-lg text-red-700 hover:bg-red-50 disabled:opacity-50"
                aria-label="删除职位"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <VacancyForm
          value={editing}
          onCancel={() => setEditing(null)}
          onSave={async (v) => {
            await saveVacancy(v);
            setEditing(null);
          }}
        />
      )}
    </div>
  );
}

function VacancyForm({
  value,
  onCancel,
  onSave,
}: {
  value: VacancyInput;
  onCancel: () => void;
  onSave: (v: VacancyInput) => Promise<void>;
}) {
  const [v, setV] = useState(value);
  const [reqText, setReqText] = useState(value.requirements.join('\n'));
  const [respText, setRespText] = useState(value.responsibilities.join('\n'));
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState('');

  const lines = (t: string) =>
    t
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setErr('');
    try {
      await onSave({ ...v, title: v.title.trim(), department: v.department.trim(), requirements: lines(reqText), responsibilities: lines(respText) });
    } catch (e2: any) {
      setErr('保存失败：' + (e2?.message || e2));
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/60 flex items-center justify-center p-4">
      <form onSubmit={submit} className="bg-white rounded-2xl w-full max-w-2xl max-h-[92vh] overflow-y-auto p-6 space-y-4 shadow-2xl">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold font-serif">{v.id ? '编辑职位' : '新增职位'}</h2>
          <button type="button" onClick={onCancel} className="p-2 rounded-full hover:bg-stone-100">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div>
          <label className="text-xs text-stone-500">职位名称 *</label>
          <input required maxLength={300} value={v.title} onChange={(e) => setV({ ...v, title: e.target.value })} className={inputCls} />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="text-xs text-stone-500">所属组别</label>
            <input value={v.department} onChange={(e) => setV({ ...v, department: e.target.value })} className={inputCls} />
          </div>
          <div>
            <label className="text-xs text-stone-500">类型</label>
            <select value={v.type} onChange={(e) => setV({ ...v, type: e.target.value as VacancyInput['type'] })} className={inputCls}>
              <option value="全职 (Full-time)">全职 (Full-time)</option>
              <option value="兼职 (Part-time)">兼职 (Part-time)</option>
            </select>
          </div>
          <div>
            <label className="text-xs text-stone-500">申请截止日期</label>
            <input type="date" value={v.deadline} onChange={(e) => setV({ ...v, deadline: e.target.value })} className={inputCls} />
          </div>
          <div>
            <label className="text-xs text-stone-500">状态</label>
            <select value={v.status} onChange={(e) => setV({ ...v, status: e.target.value as 'open' | 'closed' })} className={inputCls}>
              <option value="open">开放中（网站显示）</option>
              <option value="closed">已关闭（网站隐藏）</option>
            </select>
          </div>
        </div>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={v.urgent} onChange={(e) => setV({ ...v, urgent: e.target.checked })} />
          标注为“急聘”
        </label>
        <div>
          <label className="text-xs text-stone-500">任职条件与资格要求（每行一条）</label>
          <textarea rows={5} value={reqText} onChange={(e) => setReqText(e.target.value)} className={inputCls} />
        </div>
        <div>
          <label className="text-xs text-stone-500">主要岗位职责（每行一条）</label>
          <textarea rows={5} value={respText} onChange={(e) => setRespText(e.target.value)} className={inputCls} />
        </div>

        {err && <div className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg p-2">{err}</div>}
        <div className="flex justify-end gap-3 pt-2">
          <button type="button" onClick={onCancel} className="px-4 py-2 rounded-xl text-stone-600 hover:bg-stone-100 text-sm">
            取消
          </button>
          <button type="submit" disabled={saving} className="px-6 py-2 rounded-xl bg-jitsin-red text-white text-sm font-bold disabled:opacity-50">
            {saving ? '保存中…' : '保存'}
          </button>
        </div>
      </form>
    </div>
  );
}
