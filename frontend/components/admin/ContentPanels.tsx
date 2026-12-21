import React, { useEffect, useRef, useState } from 'react';
import { Plus, Pencil, Trash2, X, ImagePlus } from 'lucide-react';
import { INITIAL_NEWS } from '../../constants';
import { NEWS_CATEGORIES, cleanFacebookUrl } from '../../services/firebaseService';
import {
  AdminNews,
  NewsInput,
  deleteNews,
  importNews,
  newNewsId,
  saveNews,
  setNewsManaged,
  subscribeToAllNews,
  subscribeToNewsManaged,
  uploadNewsImage,
} from '../../services/adminService';

const inputCls =
  'w-full px-3 py-2 rounded-lg border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-jitsin-red/20 focus:border-jitsin-red';

const fmtDate = (d: Date | null) =>
  d ? d.toLocaleString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }) : '—';

const today = () => new Date().toISOString().slice(0, 10);

// ====================================================================== news
export function NewsPanel() {
  const [items, setItems] = useState<AdminNews[] | null>(null);
  const [managed, setManaged] = useState<boolean | null>(null);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState<NewsInput | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => subscribeToAllNews(setItems, (e) => setError(e.message)), []);
  useEffect(() => subscribeToNewsManaged(setManaged), []);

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

  if (!items || managed === null) return <div className="text-sm text-stone-500">载入中…</div>;

  const blank = (): NewsInput => ({
    id: newNewsId(),
    title: '',
    date: today(),
    category: '校务公告',
    summary: '',
    content: '',
    image: '',
    featured: false,
    published: true,
  });

  return (
    <div className="space-y-4">
      {error && <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl p-3">{error}</div>}

      {!managed ? (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 text-sm text-amber-900 space-y-3">
          <p>
            目前网站显示的是原本内置的 {INITIAL_NEWS.length} 条新闻（日期较旧），无法在后台修改。请选择一种方式，把新闻交给后台管理：
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              disabled={busy}
              onClick={() => run(() => importNews(INITIAL_NEWS))}
              className="px-4 py-2 rounded-xl bg-amber-600 text-white font-semibold disabled:opacity-50"
            >
              {busy ? '处理中…' : '导入现有 ' + INITIAL_NEWS.length + ' 条新闻（之后可编辑/删除）'}
            </button>
            <button
              disabled={busy}
              onClick={() => {
                if (window.confirm('网站将不再显示内置的旧新闻，只显示您在后台发布的新闻。确定吗？')) run(setNewsManaged);
              }}
              className="px-4 py-2 rounded-xl bg-white border border-amber-300 font-semibold disabled:opacity-50"
            >
              清空，从零开始
            </button>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-between">
          <p className="text-sm text-stone-500">这里发布的新闻会实时显示在网站“校内最新新闻与动态”。隐藏的新闻不会公开。</p>
          <button
            onClick={() => setEditing(blank())}
            className="px-4 py-2 rounded-xl bg-jitsin-red text-white text-sm font-bold flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            发布新闻
          </button>
        </div>
      )}

      <div className="space-y-2">
        {items.map((n) => (
          <div key={n.id} className="bg-white rounded-xl border border-stone-200 p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              {n.image ? (
                <img src={n.image} alt="" className="w-16 h-12 object-cover rounded-lg bg-stone-200 flex-shrink-0" />
              ) : (
                <div className="w-16 h-12 rounded-lg bg-stone-100 flex-shrink-0" />
              )}
              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <span
                    className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                      n.published ? 'bg-emerald-100 text-emerald-800' : 'bg-stone-200 text-stone-600'
                    }`}
                  >
                    {n.published ? '已发布' : '已隐藏'}
                  </span>
                  {n.featured && <span className="text-xs font-bold text-amber-600">焦点</span>}
                  <span className="text-xs text-stone-500">
                    {n.category} · {n.date}
                  </span>
                </div>
                <div className="font-semibold truncate">{n.title}</div>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <button
                disabled={busy}
                onClick={() => run(() => saveNews({ ...n, published: !n.published }))}
                className="px-3 py-1.5 rounded-lg border border-stone-300 hover:bg-stone-50 disabled:opacity-50"
              >
                {n.published ? '隐藏' : '发布'}
              </button>
              <button
                onClick={() => setEditing({ ...n })}
                className="px-3 py-1.5 rounded-lg border border-stone-300 hover:bg-stone-50 flex items-center gap-1"
              >
                <Pencil className="w-3.5 h-3.5" />
                编辑
              </button>
              <button
                disabled={busy}
                onClick={() => {
                  if (window.confirm('确定永久删除新闻「' + n.title + '」吗？')) run(() => deleteNews(n));
                }}
                className="p-2 rounded-lg text-red-700 hover:bg-red-50 disabled:opacity-50"
                aria-label="删除新闻"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
        {managed && items.length === 0 && <div className="text-sm text-stone-500 p-6 text-center">还没有新闻，点击“发布新闻”开始。</div>}
      </div>

      {editing && (
        <NewsForm
          value={editing}
          onCancel={() => setEditing(null)}
          onSaved={() => setEditing(null)}
        />
      )}
    </div>
  );
}

function NewsForm({ value, onCancel, onSaved }: { value: NewsInput; onCancel: () => void; onSaved: () => void }) {
  const [v, setV] = useState<NewsInput>(value);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>('');
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!file) {
      setPreview('');
      return;
    }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setErr('');
    try {
      let { image, imagePath } = v;
      if (file) {
        const up = await uploadNewsImage(v.id, file);
        image = up.url;
        imagePath = up.path;
      }
      const url = image.trim();
      if (url && !url.toLowerCase().startsWith('https://')) throw new Error('图片网址必须以 https:// 开头。');
      if (url.length > 1000) throw new Error('图片网址太长（上限 1000 字符），请改为上传图片文件。');
      const fb = (v.facebookUrl || '').trim();
      const cleanFb = cleanFacebookUrl(fb);
      if (fb && !cleanFb) throw new Error('Facebook 链接必须是以 https:// 开头的 facebook.com 帖子网址。');
      await saveNews({ ...v, title: v.title.trim(), image: url, imagePath, facebookUrl: cleanFb });
      onSaved();
    } catch (e2: any) {
      setErr('保存失败：' + (e2?.message || e2));
      setSaving(false);
    }
  };

  const shownImage = preview || v.image;

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/60 flex items-center justify-center p-4">
      <form onSubmit={submit} className="bg-white rounded-2xl w-full max-w-2xl max-h-[92vh] overflow-y-auto p-6 space-y-4 shadow-2xl">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold font-serif">{value.title ? '编辑新闻' : '发布新闻'}</h2>
          <button type="button" onClick={onCancel} className="p-2 rounded-full hover:bg-stone-100">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div>
          <label className="text-xs text-stone-500">标题 *</label>
          <input required maxLength={300} value={v.title} onChange={(e) => setV({ ...v, title: e.target.value })} className={inputCls} />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="text-xs text-stone-500">发布日期</label>
            <input type="date" required value={v.date} onChange={(e) => setV({ ...v, date: e.target.value })} className={inputCls} />
          </div>
          <div>
            <label className="text-xs text-stone-500">类别</label>
            <select value={v.category} onChange={(e) => setV({ ...v, category: e.target.value as NewsInput['category'] })} className={inputCls}>
              {NEWS_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <label className="text-xs text-stone-500">摘要（显示在新闻卡片上，建议 1-2 句）</label>
          <textarea rows={2} maxLength={1000} value={v.summary} onChange={(e) => setV({ ...v, summary: e.target.value })} className={inputCls} />
        </div>
        <div>
          <label className="text-xs text-stone-500">正文（换行会保留）</label>
          <textarea rows={8} maxLength={20000} value={v.content} onChange={(e) => setV({ ...v, content: e.target.value })} className={inputCls} />
        </div>

        <div>
          <label className="text-xs text-stone-500">Facebook 帖子链接（可选）</label>
          <input
            type="url"
            placeholder="https://www.facebook.com/…/posts/…"
            value={v.facebookUrl || ''}
            onChange={(e) => setV({ ...v, facebookUrl: e.target.value })}
            className={inputCls}
          />
          <p className="text-[11px] text-stone-400 mt-1">
            粘贴公开帖子的网址，新闻详情会显示该帖子并提供“在 Facebook 查看”按钮。帖子必须是公开的；标题、摘要、日期仍需在上面填写。
          </p>
        </div>

        <div>
          <label className="text-xs text-stone-500">配图（可选）</label>
          <div className="flex items-start gap-3 mt-1">
            <div className="w-32 h-20 rounded-lg bg-stone-100 border border-stone-200 overflow-hidden flex-shrink-0 flex items-center justify-center">
              {shownImage ? <img src={shownImage} alt="" className="w-full h-full object-cover" /> : <ImagePlus className="w-6 h-6 text-stone-300" />}
            </div>
            <div className="flex-1 space-y-2">
              <input
                ref={fileRef}
                type="file"
                accept=".jpg,.jpeg,.png,.webp"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
                className="w-full text-xs text-stone-600 file:mr-3 file:px-3 file:py-1.5 file:rounded-lg file:border-0 file:bg-stone-100 file:text-stone-700 file:font-semibold"
              />
              <input
                placeholder="或粘贴图片网址 https://…"
                value={v.image}
                onChange={(e) => {
                  setFile(null);
                  if (fileRef.current) fileRef.current.value = '';
                  setV({ ...v, image: e.target.value, imagePath: '' });
                }}
                className={inputCls}
              />
              <p className="text-[11px] text-stone-400">JPG / PNG / WebP，不超过 5 MB。不上传则显示校徽占位图。</p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-6 text-sm">
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={v.featured} onChange={(e) => setV({ ...v, featured: e.target.checked })} />
            标注为“焦点要闻”
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={v.published} onChange={(e) => setV({ ...v, published: e.target.checked })} />
            立即公开发布
          </label>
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
