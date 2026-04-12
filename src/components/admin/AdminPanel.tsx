import { useState, useEffect, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import { createClient } from '@supabase/supabase-js';
import {
  X, ChevronUp, ChevronDown, Plus, Pencil, Check, Trash2,
  Upload, Star, ArrowLeft, Image as ImageIcon, Loader,
} from 'lucide-react';

/* ── Admin Supabase client (service role) ── */
const adminDb = createClient(
  'https://zmbupoomytmktbgqogpk.supabase.co',
  import.meta.env.VITE_SUPABASE_SERVICE_KEY ?? ''
);
const PROD_BUCKET = 'furniture-images';
const INST_BUCKET = 'installations';
const PUB = 'https://zmbupoomytmktbgqogpk.supabase.co/storage/v1/object/public';

/* ── Types ── */
interface Cat  { id: string; name: string; slug: string; sort_order: number | null; }
interface Prod { id: string; category_id: string; name: string; slug: string; sort_order: number | null; }
interface ProdImg { id: string; product_id: string; url: string; is_primary: boolean; sort_order: number; }
interface Inst { id: string; name: string; name_1: string; location: string; slug: string; description: string; sort_order?: number | null; }
interface InstImg { id: string; installation_id: string; url: string; is_thumbnail: boolean; sort_order: number; }

type View =
  | { kind: 'cats' }
  | { kind: 'prods';     cat: Cat }
  | { kind: 'prod_imgs'; cat: Cat; prod: Prod }
  | { kind: 'insts' }
  | { kind: 'inst_imgs'; inst: Inst };

/* ── Helpers ── */
const toSlug = (s: string) => s.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '').replace(/--+/g, '-');
const storagePathFromUrl = (url: string, bucket: string) => {
  const marker = `/public/${bucket}/`;
  const i = url.indexOf(marker);
  return i === -1 ? '' : decodeURIComponent(url.slice(i + marker.length));
};

/* ── Small shared components ── */
const Btn = ({ onClick, children, danger, sm }: { onClick: () => void; children: React.ReactNode; danger?: boolean; sm?: boolean }) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-1 rounded px-2 py-1 text-xs font-light transition-colors ${sm ? 'px-1.5' : 'px-2'} ${
      danger
        ? 'text-red-400 hover:bg-red-900/30'
        : 'text-[#C4B8A8] hover:bg-[#2C2A27]'
    }`}
  >
    {children}
  </button>
);

const IconBtn = ({ onClick, title, children, danger }: { onClick: () => void; title: string; children: React.ReactNode; danger?: boolean }) => (
  <button
    onClick={onClick}
    title={title}
    className={`w-7 h-7 flex items-center justify-center rounded transition-colors ${
      danger ? 'text-red-400 hover:bg-red-900/30' : 'text-[#857F76] hover:text-[#C4B8A8] hover:bg-[#2C2A27]'
    }`}
  >
    {children}
  </button>
);

const Row = ({ children }: { children: React.ReactNode }) => (
  <div className="flex items-center gap-2 px-3 py-2.5 border-b border-[#2C2A27] hover:bg-[#1a1917] group">
    {children}
  </div>
);

/* ── Inline rename ── */
function Rename({ value, onSave }: { value: string; onSave: (v: string) => void }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => { if (editing) ref.current?.focus(); }, [editing]);

  if (!editing) return (
    <span className="flex-1 text-sm text-[#E5DFD5] font-light">{value}</span>
  );

  return (
    <input
      ref={ref}
      value={draft}
      onChange={e => setDraft(e.target.value)}
      onKeyDown={e => { if (e.key === 'Enter') { onSave(draft); setEditing(false); } if (e.key === 'Escape') setEditing(false); }}
      onBlur={() => { onSave(draft); setEditing(false); }}
      className="flex-1 bg-[#2C2A27] text-sm text-[#E5DFD5] px-2 py-0.5 rounded outline-none"
    />
  );
}

/* ── Upload drop zone ── */
function UploadZone({ onFiles }: { onFiles: (files: File[]) => void }) {
  const [drag, setDrag] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div
      onDragOver={e => { e.preventDefault(); setDrag(true); }}
      onDragLeave={() => setDrag(false)}
      onDrop={e => { e.preventDefault(); setDrag(false); onFiles(Array.from(e.dataTransfer.files)); }}
      onClick={() => inputRef.current?.click()}
      className={`border-2 border-dashed rounded p-6 text-center cursor-pointer transition-colors ${
        drag ? 'border-[#8B7355] bg-[#1C1B18]' : 'border-[#2C2A27] hover:border-[#4A4540]'
      }`}
    >
      <Upload size={20} className="mx-auto mb-2 text-[#857F76]" />
      <p className="text-xs text-[#857F76]">Drop images here or click to upload</p>
      <input ref={inputRef} type="file" multiple accept="image/*" className="hidden"
        onChange={e => onFiles(Array.from(e.target.files ?? []))} />
    </div>
  );
}

/* ══════════════════════════════════════════════
   MAIN PANEL
══════════════════════════════════════════════ */
export default function AdminPanel({ onClose }: { onClose: () => void }) {
  const [view, setView] = useState<View>({ kind: 'cats' });
  const [cats, setCats] = useState<Cat[]>([]);
  const [prods, setProds] = useState<Prod[]>([]);
  const [prodImgs, setProdImgs] = useState<ProdImg[]>([]);
  const [insts, setInsts] = useState<Inst[]>([]);
  const [instImgs, setInstImgs] = useState<InstImg[]>([]);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');

  const flash = (m: string) => { setMsg(m); setTimeout(() => setMsg(''), 3000); };

  /* ── Lock scroll ── */
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, []);

  /* ── Escape key ── */
  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [onClose]);

  /* ── Data loaders ── */
  const loadCats = useCallback(async () => {
    const { data } = await adminDb.from('categories').select('*').order('sort_order', { ascending: true, nullsFirst: false }).order('name');
    setCats(data ?? []);
  }, []);

  const loadProds = useCallback(async (catId: string) => {
    const { data } = await adminDb.from('products').select('*').eq('category_id', catId)
      .order('sort_order', { ascending: true, nullsFirst: false }).order('name');
    setProds(data ?? []);
  }, []);

  const loadProdImgs = useCallback(async (prodId: string) => {
    const { data } = await adminDb.from('product_images').select('*').eq('product_id', prodId).order('sort_order');
    setProdImgs(data ?? []);
  }, []);

  const loadInsts = useCallback(async () => {
    const { data } = await adminDb.from('installations').select('*').order('sort_order', { ascending: true, nullsFirst: false }).order('created_at');
    setInsts(data ?? []);
  }, []);

  const loadInstImgs = useCallback(async (instId: string) => {
    const { data } = await adminDb.from('installation_images').select('*').eq('installation_id', instId).order('sort_order');
    setInstImgs(data ?? []);
  }, []);

  /* ── Load on view change ── */
  useEffect(() => {
    if (view.kind === 'cats')      loadCats();
    if (view.kind === 'prods')     loadProds(view.cat.id);
    if (view.kind === 'prod_imgs') loadProdImgs(view.prod.id);
    if (view.kind === 'insts')     loadInsts();
    if (view.kind === 'inst_imgs') loadInstImgs(view.inst.id);
  }, [view]);

  /* ═══════════════════════════════════
     CATEGORY OPERATIONS
  ═══════════════════════════════════ */
  const renamecat = async (cat: Cat, name: string) => {
    if (name === cat.name) return;
    const slug = toSlug(name);
    await adminDb.from('categories').update({ name, slug }).eq('id', cat.id);
    loadCats();
    flash('Category renamed');
  };

  const reorderCat = async (from: number, to: number) => {
    const arr = [...cats];
    const [item] = arr.splice(from, 1);
    arr.splice(to, 0, item);
    const reindexed = arr.map((c, i) => ({ ...c, sort_order: i + 1 }));
    setCats(reindexed);
    await Promise.all(reindexed.map(c => adminDb.from('categories').update({ sort_order: c.sort_order }).eq('id', c.id)));
  };

  const addCat = async (name: string) => {
    if (!name.trim()) return;
    const maxOrder = Math.max(0, ...cats.map(c => c.sort_order ?? 0));
    await adminDb.from('categories').insert({ name: name.trim(), slug: toSlug(name), sort_order: maxOrder + 1 });
    loadCats();
    flash('Category added');
  };

  const deleteCat = async (cat: Cat) => {
    const { count } = await adminDb.from('products').select('id', { count: 'exact' }).eq('category_id', cat.id);
    if ((count ?? 0) > 0) { flash('Cannot delete: category has products'); return; }
    await adminDb.from('categories').delete().eq('id', cat.id);
    loadCats();
    flash('Category deleted');
  };

  /* ═══════════════════════════════════
     PRODUCT OPERATIONS
  ═══════════════════════════════════ */
  const renameProd = async (prod: Prod, name: string) => {
    if (name === prod.name) return;
    await adminDb.from('products').update({ name, slug: toSlug(name) }).eq('id', prod.id);
    if (view.kind === 'prods') loadProds(view.cat.id);
    flash('Product renamed');
  };

  const reorderProd = async (from: number, to: number) => {
    const arr = [...prods];
    const [item] = arr.splice(from, 1);
    arr.splice(to, 0, item);
    const reindexed = arr.map((p, i) => ({ ...p, sort_order: i + 1 }));
    setProds(reindexed);
    await Promise.all(reindexed.map(p => adminDb.from('products').update({ sort_order: p.sort_order }).eq('id', p.id)));
  };

  const addProd = async (name: string, catId: string) => {
    if (!name.trim()) return;
    const maxOrder = Math.max(0, ...prods.map(p => p.sort_order ?? 0));
    await adminDb.from('products').insert({ name: name.trim(), slug: toSlug(name), category_id: catId, sort_order: maxOrder + 1 });
    loadProds(catId);
    flash('Product added');
  };

  const deleteProd = async (prod: Prod) => {
    const { count } = await adminDb.from('product_images').select('id', { count: 'exact' }).eq('product_id', prod.id);
    if ((count ?? 0) > 0) { flash('Cannot delete: product has images — delete images first'); return; }
    await adminDb.from('products').delete().eq('id', prod.id);
    if (view.kind === 'prods') loadProds(view.cat.id);
    flash('Product deleted');
  };

  /* ═══════════════════════════════════
     PRODUCT IMAGE OPERATIONS
  ═══════════════════════════════════ */
  const uploadProdImgs = async (files: File[], cat: Cat, prod: Prod) => {
    setBusy(true);
    const maxOrder = Math.max(-1, ...prodImgs.map(i => i.sort_order));
    const noPrimary = prodImgs.every(i => !i.is_primary);
    for (let idx = 0; idx < files.length; idx++) {
      const file = files[idx];
      const path = `${cat.name}/${file.name}`;
      const { error } = await adminDb.storage.from(PROD_BUCKET).upload(path, file, { upsert: true });
      if (error) { flash(`Upload failed: ${file.name}`); continue; }
      const url = `${PUB}/${PROD_BUCKET}/${encodeURIComponent(cat.name)}/${encodeURIComponent(file.name)}`;
      const isPrimary = noPrimary && idx === 0;
      await adminDb.from('product_images').insert({ product_id: prod.id, url, is_primary: isPrimary, sort_order: maxOrder + 1 + idx });
    }
    loadProdImgs(prod.id);
    setBusy(false);
    flash(`${files.length} image(s) uploaded`);
  };

  const setPrimary = async (imgId: string, prodId: string) => {
    await adminDb.from('product_images').update({ is_primary: false }).eq('product_id', prodId);
    await adminDb.from('product_images').update({ is_primary: true }).eq('id', imgId);
    loadProdImgs(prodId);
  };

  const reorderProdImg = async (from: number, to: number, prodId: string) => {
    const arr = [...prodImgs];
    const [item] = arr.splice(from, 1);
    arr.splice(to, 0, item);
    const reindexed = arr.map((img, i) => ({ ...img, sort_order: i }));
    setProdImgs(reindexed);
    await Promise.all(reindexed.map(img => adminDb.from('product_images').update({ sort_order: img.sort_order }).eq('id', img.id)));
  };

  const deleteProdImg = async (img: ProdImg, prodId: string) => {
    const storagePath = storagePathFromUrl(img.url, PROD_BUCKET);
    if (storagePath) await adminDb.storage.from(PROD_BUCKET).remove([storagePath]);
    await adminDb.from('product_images').delete().eq('id', img.id);
    loadProdImgs(prodId);
    flash('Image deleted');
  };

  /* ═══════════════════════════════════
     INSTALLATION OPERATIONS
  ═══════════════════════════════════ */
  const renameInst = async (inst: Inst, name: string) => {
    if (name === inst.name) return;
    await adminDb.from('installations').update({ name }).eq('id', inst.id);
    loadInsts();
    flash('Installation renamed');
  };

  const reorderInst = async (from: number, to: number) => {
    const arr = [...insts];
    const [item] = arr.splice(from, 1);
    arr.splice(to, 0, item);
    const reindexed = arr.map((inst, i) => ({ ...inst, sort_order: i + 1 }));
    setInsts(reindexed);
    // sort_order may not exist yet — errors are silently ignored
    await Promise.all(reindexed.map(inst =>
      adminDb.from('installations').update({ sort_order: inst.sort_order }).eq('id', inst.id)
    ));
  };

  const addInst = async (name: string, name1: string, location: string) => {
    if (!name.trim()) return;
    const maxOrder = Math.max(0, ...insts.map(i => i.sort_order ?? 0));
    await adminDb.from('installations').insert({ name: name.trim(), name_1: name1.trim(), location: location.trim(), slug: toSlug(name), description: '', sort_order: maxOrder + 1 });
    loadInsts();
    flash('Installation added');
  };

  const deleteInst = async (inst: Inst) => {
    const { count } = await adminDb.from('installation_images').select('id', { count: 'exact' }).eq('installation_id', inst.id);
    if ((count ?? 0) > 0) { flash('Cannot delete: installation has images — delete images first'); return; }
    await adminDb.from('installations').delete().eq('id', inst.id);
    loadInsts();
    flash('Installation deleted');
  };

  /* ═══════════════════════════════════
     INSTALLATION IMAGE OPERATIONS
  ═══════════════════════════════════ */
  const uploadInstImgs = async (files: File[], inst: Inst) => {
    setBusy(true);
    const maxOrder = Math.max(-1, ...instImgs.map(i => i.sort_order));
    const noThumb = instImgs.every(i => !i.is_thumbnail);
    for (let idx = 0; idx < files.length; idx++) {
      const file = files[idx];
      const path = `${inst.slug}/${file.name}`;
      const { error } = await adminDb.storage.from(INST_BUCKET).upload(path, file, { upsert: true });
      if (error) { flash(`Upload failed: ${file.name}`); continue; }
      const url = `${PUB}/${INST_BUCKET}/${encodeURIComponent(inst.slug)}/${encodeURIComponent(file.name)}`;
      const isThumb = noThumb && idx === 0;
      await adminDb.from('installation_images').insert({ installation_id: inst.id, url, is_thumbnail: isThumb, sort_order: maxOrder + 1 + idx });
    }
    loadInstImgs(inst.id);
    setBusy(false);
    flash(`${files.length} image(s) uploaded`);
  };

  const setThumb = async (imgId: string, instId: string) => {
    await adminDb.from('installation_images').update({ is_thumbnail: false }).eq('installation_id', instId);
    await adminDb.from('installation_images').update({ is_thumbnail: true }).eq('id', imgId);
    loadInstImgs(instId);
  };

  const reorderInstImg = async (from: number, to: number, instId: string) => {
    const arr = [...instImgs];
    const [item] = arr.splice(from, 1);
    arr.splice(to, 0, item);
    const reindexed = arr.map((img, i) => ({ ...img, sort_order: i }));
    setInstImgs(reindexed);
    await Promise.all(reindexed.map(img => adminDb.from('installation_images').update({ sort_order: img.sort_order }).eq('id', img.id)));
  };

  const deleteInstImg = async (img: InstImg, instId: string) => {
    const storagePath = storagePathFromUrl(img.url, INST_BUCKET);
    if (storagePath) await adminDb.storage.from(INST_BUCKET).remove([storagePath]);
    await adminDb.from('installation_images').delete().eq('id', img.id);
    loadInstImgs(instId);
    flash('Image deleted');
  };

  /* ═══════════════════════════════════
     BREADCRUMB
  ═══════════════════════════════════ */
  const breadcrumb = () => {
    if (view.kind === 'cats')      return 'Catalogue';
    if (view.kind === 'prods')     return `Catalogue › ${view.cat.name}`;
    if (view.kind === 'prod_imgs') return `Catalogue › ${view.cat.name} › ${view.prod.name}`;
    if (view.kind === 'insts')     return 'Featured Collection';
    if (view.kind === 'inst_imgs') return `Featured › ${view.inst.name}`;
    return '';
  };

  const goBack = () => {
    if (view.kind === 'prods')     setView({ kind: 'cats' });
    if (view.kind === 'prod_imgs') setView({ kind: 'prods', cat: view.cat });
    if (view.kind === 'inst_imgs') setView({ kind: 'insts' });
  };

  /* ═══════════════════════════════════
     ADD FORMS
  ═══════════════════════════════════ */
  function AddForm({ placeholder, onAdd, extra }: { placeholder: string; onAdd: (v: string, ...rest: string[]) => void; extra?: { placeholder: string }[] }) {
    const [vals, setVals] = useState(['', ...( extra?.map(() => '') ?? [])]);
    return (
      <div className="flex gap-2 px-3 py-2.5 border-t border-[#2C2A27] mt-1">
        {vals.map((v, i) => (
          <input key={i} value={v} placeholder={i === 0 ? placeholder : extra?.[i-1]?.placeholder}
            onChange={e => setVals(prev => { const n = [...prev]; n[i] = e.target.value; return n; })}
            onKeyDown={e => { if (e.key === 'Enter') { onAdd(...vals); setVals(vals.map(() => '')); } }}
            className="flex-1 bg-[#2C2A27] text-xs text-[#E5DFD5] px-2 py-1.5 rounded outline-none placeholder-[#4A4540]"
          />
        ))}
        <button
          onClick={() => { onAdd(...vals); setVals(vals.map(() => '')); }}
          className="w-7 h-7 flex items-center justify-center bg-[#8B7355] hover:bg-[#a08660] rounded transition-colors"
        >
          <Plus size={14} className="text-white" />
        </button>
      </div>
    );
  }

  /* ═══════════════════════════════════
     RENDER VIEWS
  ═══════════════════════════════════ */
  const renderContent = () => {
    /* ── CATEGORIES ── */
    if (view.kind === 'cats') return (
      <>
        <div className="flex border-b border-[#2C2A27] mb-1">
          <button onClick={() => setView({ kind: 'cats' })}
            className="px-4 py-2.5 text-xs tracking-[0.2em] uppercase text-[#E5DFD5] border-b-2 border-[#8B7355]">
            Catalogue
          </button>
          <button onClick={() => setView({ kind: 'insts' })}
            className="px-4 py-2.5 text-xs tracking-[0.2em] uppercase text-[#857F76] hover:text-[#C4B8A8] transition-colors">
            Featured
          </button>
        </div>
        {cats.map((cat, i) => (
          <Row key={cat.id}>
            <div className="flex flex-col gap-0.5 mr-1">
              <IconBtn onClick={() => reorderCat(i, i - 1)} title="Move up" ><ChevronUp size={13} /></IconBtn>
              <IconBtn onClick={() => reorderCat(i, i + 1)} title="Move down"><ChevronDown size={13} /></IconBtn>
            </div>
            <Rename value={cat.name} onSave={name => renamecat(cat, name)} />
            <span className="text-[10px] text-[#4A4540] hidden group-hover:block">{cat.slug}</span>
            <Btn onClick={() => { setView({ kind: 'prods', cat }); }} sm>Products →</Btn>
            <IconBtn onClick={() => deleteCat(cat)} title="Delete category" danger><Trash2 size={13} /></IconBtn>
          </Row>
        ))}
        <AddForm placeholder="New category name…" onAdd={name => addCat(name)} />
      </>
    );

    /* ── PRODUCTS ── */
    if (view.kind === 'prods') return (
      <>
        {prods.map((prod, i) => (
          <Row key={prod.id}>
            <div className="flex flex-col gap-0.5 mr-1">
              <IconBtn onClick={() => reorderProd(i, i - 1)} title="Move up" ><ChevronUp size={13} /></IconBtn>
              <IconBtn onClick={() => reorderProd(i, i + 1)} title="Move down"><ChevronDown size={13} /></IconBtn>
            </div>
            <Rename value={prod.name} onSave={name => renameProd(prod, name)} />
            <Btn onClick={() => setView({ kind: 'prod_imgs', cat: view.cat, prod })} sm>Images →</Btn>
            <IconBtn onClick={() => deleteProd(prod)} title="Delete product" danger><Trash2 size={13} /></IconBtn>
          </Row>
        ))}
        <AddForm placeholder="New product name…" onAdd={name => addProd(name, view.cat.id)} />
      </>
    );

    /* ── PRODUCT IMAGES ── */
    if (view.kind === 'prod_imgs') {
      const { cat, prod } = view;
      return (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-3">
            {prodImgs.map((img, i) => (
              <div key={img.id} className="relative group border border-[#2C2A27] rounded overflow-hidden bg-[#1C1B18]">
                <img src={img.url} alt="" className="w-full aspect-square object-cover" />
                {img.is_primary && (
                  <span className="absolute top-1 left-1 bg-[#8B7355] text-white text-[9px] px-1.5 py-0.5 rounded tracking-wider">PRIMARY</span>
                )}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2">
                  <div className="flex gap-1">
                    <IconBtn onClick={() => reorderProdImg(i, i - 1, prod.id)} title="Move left"><ChevronUp size={14} /></IconBtn>
                    <IconBtn onClick={() => reorderProdImg(i, i + 1, prod.id)} title="Move right"><ChevronDown size={14} /></IconBtn>
                  </div>
                  {!img.is_primary && <Btn onClick={() => setPrimary(img.id, prod.id)} sm><Star size={12} /> Set primary</Btn>}
                  <IconBtn onClick={() => deleteProdImg(img, prod.id)} title="Delete" danger><Trash2 size={14} /></IconBtn>
                </div>
              </div>
            ))}
          </div>
          <div className="px-3 pb-3">
            {busy ? (
              <div className="flex items-center justify-center py-6 gap-2 text-[#857F76] text-xs">
                <Loader size={14} className="animate-spin" /> Uploading…
              </div>
            ) : (
              <UploadZone onFiles={files => uploadProdImgs(files, cat, prod)} />
            )}
          </div>
        </>
      );
    }

    /* ── INSTALLATIONS ── */
    if (view.kind === 'insts') return (
      <>
        <div className="flex border-b border-[#2C2A27] mb-1">
          <button onClick={() => setView({ kind: 'cats' })}
            className="px-4 py-2.5 text-xs tracking-[0.2em] uppercase text-[#857F76] hover:text-[#C4B8A8] transition-colors">
            Catalogue
          </button>
          <button onClick={() => setView({ kind: 'insts' })}
            className="px-4 py-2.5 text-xs tracking-[0.2em] uppercase text-[#E5DFD5] border-b-2 border-[#8B7355]">
            Featured
          </button>
        </div>
        {insts.map((inst, i) => (
          <Row key={inst.id}>
            <div className="flex flex-col gap-0.5 mr-1">
              <IconBtn onClick={() => reorderInst(i, i - 1)} title="Move up" ><ChevronUp size={13} /></IconBtn>
              <IconBtn onClick={() => reorderInst(i, i + 1)} title="Move down"><ChevronDown size={13} /></IconBtn>
            </div>
            <div className="flex-1 min-w-0">
              <Rename value={inst.name} onSave={name => renameInst(inst, name)} />
              <p className="text-[10px] text-[#4A4540]">{inst.name_1} · {inst.location}</p>
            </div>
            <Btn onClick={() => setView({ kind: 'inst_imgs', inst })} sm>Images →</Btn>
            <IconBtn onClick={() => deleteInst(inst)} title="Delete installation" danger><Trash2 size={13} /></IconBtn>
          </Row>
        ))}
        <AddForm
          placeholder="Installation name…"
          extra={[{ placeholder: 'Short label (e.g. IDAC)' }, { placeholder: 'Location' }]}
          onAdd={(name, name1, location) => addInst(name, name1, location)}
        />
      </>
    );

    /* ── INSTALLATION IMAGES ── */
    if (view.kind === 'inst_imgs') {
      const { inst } = view;
      return (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-3">
            {instImgs.map((img, i) => (
              <div key={img.id} className="relative group border border-[#2C2A27] rounded overflow-hidden bg-[#1C1B18]">
                <img src={img.url} alt="" className="w-full aspect-square object-cover" />
                {img.is_thumbnail && (
                  <span className="absolute top-1 left-1 bg-[#8B7355] text-white text-[9px] px-1.5 py-0.5 rounded tracking-wider">THUMB</span>
                )}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2">
                  <div className="flex gap-1">
                    <IconBtn onClick={() => reorderInstImg(i, i - 1, inst.id)} title="Move left"><ChevronUp size={14} /></IconBtn>
                    <IconBtn onClick={() => reorderInstImg(i, i + 1, inst.id)} title="Move right"><ChevronDown size={14} /></IconBtn>
                  </div>
                  {!img.is_thumbnail && <Btn onClick={() => setThumb(img.id, inst.id)} sm><ImageIcon size={12} /> Set thumbnail</Btn>}
                  <IconBtn onClick={() => deleteInstImg(img, inst.id)} title="Delete" danger><Trash2 size={14} /></IconBtn>
                </div>
              </div>
            ))}
          </div>
          <div className="px-3 pb-3">
            {busy ? (
              <div className="flex items-center justify-center py-6 gap-2 text-[#857F76] text-xs">
                <Loader size={14} className="animate-spin" /> Uploading…
              </div>
            ) : (
              <UploadZone onFiles={files => uploadInstImgs(files, inst)} />
            )}
          </div>
        </>
      );
    }
  };

  /* ═══════════════════════════════════
     SHELL
  ═══════════════════════════════════ */
  const canGoBack = view.kind !== 'cats' && view.kind !== 'insts';

  return createPortal(
    <div className="fixed inset-0 z-[900] bg-[#0D0C0A] flex flex-col">
      {/* header */}
      <div className="flex items-center gap-3 px-4 py-4 border-b border-[#2C2A27] bg-[#0D0C0A]/95 backdrop-blur-sm shrink-0">
        {canGoBack && (
          <button onClick={goBack} className="flex items-center gap-1 text-xs text-[#8B7355] hover:text-[#C4B8A8] transition-colors">
            <ArrowLeft size={13} strokeWidth={1.5} /> Back
          </button>
        )}
        <p className="text-xs tracking-[0.2em] uppercase text-[#8B7355] flex-1">{breadcrumb()}</p>
        {msg && <span className="text-xs text-[#8B7355] italic">{msg}</span>}
        {busy && <Loader size={14} className="animate-spin text-[#8B7355]" />}
        <button onClick={onClose} className="w-8 h-8 flex items-center justify-center text-[#857F76] hover:text-[#E5DFD5] transition-colors">
          <X size={18} strokeWidth={1.5} />
        </button>
      </div>

      {/* content */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-2xl mx-auto py-2">
          {renderContent()}
        </div>
      </div>
    </div>,
    document.body
  );
}
