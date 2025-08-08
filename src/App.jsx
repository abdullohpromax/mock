import { useEffect, useRef, useState } from "react";

/* ======= localStorage hook ======= */
function useLocalStorage(key, initial) {
  const [val, setVal] = useState(() => {
    try { return JSON.parse(localStorage.getItem(key)) ?? initial; }
    catch { return initial; }
  });
  useEffect(() => { localStorage.setItem(key, JSON.stringify(val)); }, [key, val]);
  return [val, setVal];
}

/* ======= Util: faylni dataURL ga o‘qish ======= */
const readAsDataURL = (file) =>
  new Promise((res, rej) => {
    const fr = new FileReader();
    fr.onerror = rej;
    fr.onload = () => res(fr.result);
    fr.readAsDataURL(file);
  });

/* ======= LOGO ======= */
function Logo(){return(
  <div className="flex items-center gap-2 font-bold">
    <svg viewBox="0 0 40 40" className="w-7 h-7">
      <defs><linearGradient id="g" x1="0" y1="0" x2="40" y2="40">
        <stop stopColor="#6366f1"/><stop offset="1" stopColor="#14b8a6"/></linearGradient></defs>
      <circle cx="20" cy="20" r="18" fill="url(#g)"/>
      <path d="M12 22l6 6 10-16" stroke="#fff" strokeWidth="3" strokeLinecap="round"/>
    </svg> EdTech
  </div>
)}

/* ======= NAVBAR (theme + lang + mobile) ======= */
function Navbar({ theme, setTheme }){
  const [open, setOpen] = useState(false);
  const [lang,setLang] = useLocalStorage("lang","UZ");
  useEffect(()=>{ 
    const root = document.documentElement;
    root.classList.remove("light"); // dark default
    if(theme==="light") root.classList.add("light");
  },[theme]);
  return (
    <header className={`${theme==="light"?"bg-white/70":"bg-slate-950/70"} sticky top-0 z-10 backdrop-blur border-b ${theme==="light"?"border-slate-200":"border-slate-800"}`}>
      <div className="max-w-[1200px] mx-auto px-4">
        <div className="flex items-center justify-between py-3">
          <Logo/>
          <nav className="hidden md:flex gap-6 text-slate-400">
            <a href="#courses">Kurslar</a><a href="#tests">Testlar</a>
            <a href="#uploads">Yuklash</a><a href="#faq">FAQ</a>
          </nav>
          <div className="hidden md:flex items-center gap-2">
            <select value={lang} onChange={e=>setLang(e.target.value)} className="input !w-auto">
              <option>UZ</option><option>RU</option><option>EN</option>
            </select>
            <button className="btn" onClick={()=>setTheme(t=>t==="dark"?"light":"dark")}>
              {theme==="dark"?"☀️ Kunduz":"🌙 Kechki"}
            </button>
            <a className="btn" href="#">Kirish</a>
            <a className="btn btn-primary" href="#">Ro‘yxatdan</a>
          </div>
          <button className="md:hidden btn" onClick={()=>setOpen(o=>!o)}>☰</button>
        </div>
        {open && (
          <div className="md:hidden border-t border-slate-800/40 py-3 space-y-3">
            <div className="flex gap-4"><a href="#courses" onClick={()=>setOpen(false)}>Kurslar</a>
              <a href="#tests" onClick={()=>setOpen(false)}>Testlar</a>
              <a href="#uploads" onClick={()=>setOpen(false)}>Yuklash</a>
              <a href="#faq" onClick={()=>setOpen(false)}>FAQ</a></div>
            <div className="flex items-center gap-2">
              <select value={lang} onChange={e=>setLang(e.target.value)} className="input !w-auto">
                <option>UZ</option><option>RU</option><option>EN</option>
              </select>
              <button className="btn" onClick={()=>setTheme(t=>t==="dark"?"light":"dark")}>
                {theme==="dark"?"☀️":"🌙"}
              </button>
              <a className="btn" href="#">Kirish</a>
              <a className="btn btn-primary" href="#">Ro‘yxatdan</a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

/* ======= HERO ======= */
function Hero({onStartMock, theme}){
  return (
    <section className="bg-grad">
      <div className="max-w-[1200px] mx-auto px-4 py-8 grid md:grid-cols-2 gap-6 items-center">
        <div className="card p-5">
          <h1 className="text-3xl md:text-4xl font-bold">Imtihonga tayyorlaydigan platforma</h1>
          <p className="text-slate-400 mt-2">Mock testlar, darslar, fayl/rasm yuklash va analitika.</p>
          <div className="grid grid-cols-2 gap-2 mt-3">
            <div className={`${theme==="light"?"bg-white":"bg-slate-800"} border border-slate-700/50 rounded-xl p-3 text-center`}>
              <b>1500+</b><div className="text-slate-400 text-sm">Savollar</div>
            </div>
            <div className={`${theme==="light"?"bg-white":"bg-slate-800"} border border-slate-700/50 rounded-xl p-3 text-center`}>
              <b>50+</b><div className="text-slate-400 text-sm">Kurslar</div>
            </div>
          </div>
          <div className="flex gap-2 mt-3 flex-wrap">
            <a className="btn btn-primary" href="#courses">Boshlash</a>
            <button className="btn" onClick={onStartMock}>Mock test</button>
          </div>
        </div>
        <div className="card p-5 grid place-items-center min-h-56">
          <svg width="260" height="150" viewBox="0 0 220 140" className="max-w-full" fill="none">
            <rect x="10" y="20" width="200" height="100" rx="14" fill={theme==="light"?"#fff":"#0f172a"} stroke="#334155"/>
            <circle cx="60" cy="70" r="22" fill="#6366f1"/>
            <rect x="100" y="55" width="90" height="14" rx="7" fill="#14b8a6"/>
            <rect x="100" y="78" width="60" height="10" rx="5" fill="#f59e0b"/>
          </svg>
        </div>
      </div>
    </section>
  );
}

/* ======= FEATURES (qisqa) ======= */
function Features(){
  const data=[
    {tag:"Matematika",t:"Formulalar + misollar",d:"Nazariya va amaliyot, mini-quizlar bilan."},
    {tag:"Fizika",t:"Grafiklar, tajribalar",d:"Vizual tushuntirish va testlar."},
    {tag:"Ingliz tili",t:"Vocabulary + grammar",d:"IELTS yo‘nalishlari bo‘yicha."},
  ];
  return (
    <section id="courses" className="py-10">
      <div className="max-w-[1200px] mx-auto px-4">
        <h2 className="text-2xl md:text-3xl mb-3">Yo‘nalishlar</h2>
        <div className="grid md:grid-cols-3 gap-3">
          {data.map((x,i)=>(
            <div key={i} className="card p-4">
              <span className="tag">{x.tag}</span>
              <h3 className="text-xl">{x.t}</h3>
              <p className="text-slate-400">{x.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ======= FAYL + RASIM YUKLASH (FULL) ======= */
function UploadCenter(){
  const [items,setItems] = useLocalStorage("uploads_all",[]);
  const [images,setImages] = useLocalStorage("uploads_images",[]);
  const [filter,setFilter] = useState("all"); // all | doc | img
  const imgInput = useRef(); const fileInput = useRef();
  const MAX_MB = 8;

  async function handleFiles(files, isImageBlock){
    const arr = [...files];
    for (const f of arr){
      if (f.size > MAX_MB*1024*1024){ alert(`${f.name}: ${MAX_MB}MB dan katta!`); continue; }
      const isImg = f.type.startsWith("image/");
      const base = await readAsDataURL(f); // saqlash uchun
      const rec = { id:crypto.randomUUID(), name:f.name, size:f.size, type:f.type, isImg, dataUrl:base, at:Date.now() };
      if (isImg) setImages(prev=>[rec,...prev]);
      if (!isImageBlock) setItems(prev=>[rec,...prev]); // umumiy fayllar ro‘yxati
    }
  }
  function onDropAll(e){ e.preventDefault(); handleFiles(e.dataTransfer.files,false); }
  function onDropImg(e){ e.preventDefault(); handleFiles(e.dataTransfer.files,true); }

  const docs = items.filter(x=>!x.isImg);
  const imgs = images;

  return (
    <section id="uploads" className="py-10">
      <div className="max-w-[1200px] mx-auto px-4">
        <h2 className="text-2xl md:text-3xl mb-3">Yuklash markazi</h2>

        {/* --- Rasmlar --- */}
        <div className="grid md:grid-cols-2 gap-4">
          <div className="card p-4" onDragOver={e=>e.preventDefault()} onDrop={onDropImg}>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xl">Rasim yuklash</h3>
              <button className="btn" onClick={()=>imgInput.current.click()}>Rasim tanlash</button>
              <input ref={imgInput} type="file" accept="image/*" multiple hidden
                     onChange={(e)=>{ handleFiles(e.target.files,true); e.target.value=""; }}/>
            </div>
            <p className="text-slate-400 text-sm mb-3">PNG/JPG — {MAX_MB}MB gacha. Drag&Drop ham mumkin.</p>
            {imgs.length===0 ? (
              <div className="border border-dashed border-slate-700 rounded-xl p-6 text-slate-400 text-center">Hozircha rasm yo‘q.</div>
            ):(
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {imgs.map(img=>(
                  <Thumb key={img.id} rec={img} onDelete={()=>setImages(x=>x.filter(i=>i.id!==img.id))}/>
                ))}
              </div>
            )}
          </div>

          {/* --- Barcha fayllar --- */}
          <div className="card p-4" onDragOver={e=>e.preventDefault()} onDrop={onDropAll}>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xl">Fayl yuklash</h3>
              <button className="btn" onClick={()=>fileInput.current.click()}>Fayl tanlash</button>
              <input ref={fileInput} type="file" multiple hidden
                     onChange={(e)=>{ handleFiles(e.target.files,false); e.target.value=""; }}/>
            </div>
            <div className="flex flex-wrap gap-2 mb-3">
              <button className={`btn ${filter==="all"?"btn-primary":""}`} onClick={()=>setFilter("all")}>Barchasi</button>
              <button className={`btn ${filter==="doc"?"btn-primary":""}`} onClick={()=>setFilter("doc")}>Hujjatlar</button>
              <button className={`btn ${filter==="img"?"btn-primary":""}`} onClick={()=>setFilter("img")}>Rasmlar</button>
              <button className="btn" onClick={()=>{ if(confirm("Hammasini o‘chirish?")){ setItems([]); setImages([]);} }}>♻️ Tozalash</button>
            </div>

            <div className="grid gap-2">
              {items.length===0 && <div className="text-slate-400">Hozircha fayl yo‘q.</div>}
              {items
                .filter(x=>filter==="all" ? true : filter==="img" ? x.isImg : !x.isImg)
                .map(f=>(
                <div key={f.id} className="flex items-center justify-between border border-slate-700 rounded-xl px-3 py-2 bg-slate-800">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-xl">{f.isImg?"🖼️":"📄"}</span>
                    <div className="min-w-0">
                      <div className="truncate">{f.name}</div>
                      <div className="text-slate-400 text-xs">{f.type || "unknown"} • {Math.round(f.size/1024)} KB</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <a download={f.name} href={f.dataUrl} className="btn">⬇️ Yuklab olish</a>
                    <button className="btn" onClick={()=>setItems(x=>x.filter(i=>i.id!==f.id))}>🗑️ O‘chirish</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

/* ======= Rasm thumbnail + modal ko‘rish ======= */
function Thumb({rec,onDelete}){
  const [open,setOpen]=useState(false);
  return (
    <>
      <div className="relative group">
        <img src={rec.dataUrl} alt={rec.name} className="w-full h-28 object-cover rounded-xl border border-slate-700"/>
        <div className="absolute inset-0 hidden group-hover:flex items-center justify-center gap-2 bg-black/40 rounded-xl">
          <button className="btn" onClick={()=>setOpen(true)}>👁️ Ko‘rish</button>
          <a download={rec.name} href={rec.dataUrl} className="btn">⬇️</a>
          <button className="btn" onClick={onDelete}>🗑️</button>
        </div>
        <div className="mt-1 text-xs text-slate-400 truncate">{rec.name}</div>
      </div>
      {open && (
        <div className="fixed inset-0 bg-black/70 grid place-items-center p-4 z-50" onClick={()=>setOpen(false)}>
          <img src={rec.dataUrl} alt={rec.name} className="max-h-[85vh] rounded-2xl border border-slate-700" />
        </div>
      )}
    </>
  );
}

/* ======= FAQ (qisqa) ======= */
function FAQ(){
  const items=[
    {q:"Qaysi institutlar bo‘yicha mock testlar?",a:"TATU, BUXDU, ANDMI va boshqalar — filtr bilan ishlang."},
    {q:"Yuklash xavfsizmi?",a:"Ma’lumotlar demo holatida brauzeringizning localStorage’ida saqlanadi."},
    {q:"Cheklovlar?",a:"Har fayl {~}8MB gacha. Zaruratga ko‘ra oshirish mumkin."},
  ];
  return (
    <section id="faq" className="py-10">
      <div className="max-w-[1200px] mx-auto px-4">
        <h2 className="text-2xl md:text-3xl mb-3">Savol-javob</h2>
        <div className="grid gap-3">
          {items.map((it,i)=>(
            <details key={i} className="card p-4">
              <summary className="cursor-pointer">{it.q}</summary>
              <p className="text-slate-400 mt-2">{it.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ======= Mock Test (taymer + ball) ======= */
function MockModal({ open, onClose }){
  const bank = [
    {q:"2 + 2 = ?", opts:["3","4","5","6"], a:1},
    {q:"5 × 3 = ?", opts:["8","12","15","10"], a:2},
    {q:"Kvadratning burchaklari soni?", opts:["3","4","5","6"], a:1},
  ];
  const [i,setI]=useState(0); const [ans,setAns]=useState([]); const [sec,setSec]=useState(60);
  const timer = useRef();
  useEffect(()=>{ if(!open) return; timer.current=setInterval(()=>setSec(s=>s>0?s-1:0),1000); return ()=>clearInterval(timer.current);},[open]);
  useEffect(()=>{ if(sec===0) submit(); },[sec]);
  function choose(k){ setAns(p=>{const a=[...p]; a[i]=k; return a;}); }
  function submit(){ clearInterval(timer.current); const score=bank.reduce((t,q,idx)=>t+(ans[idx]===q.a?1:0),0); alert(`Tugatildi! Ball: ${score}/${bank.length}`); onClose(); }
  if(!open) return null; const q=bank[i];
  return (
    <div className="fixed inset-0 bg-black/60 grid place-items-center p-4 z-50">
      <div className="card max-w-xl w-full p-4 relative">
        <button onClick={onClose} className="absolute right-3 top-3 text-slate-400">✕</button>
        <div className="flex justify-between items-center mb-2"><div>Savol {i+1}/{bank.length}</div><div className="text-amber-300">⏱ {sec}s</div></div>
        <div className="text-lg">{q.q}</div>
        <div className="grid gap-2 mt-3">
          {q.opts.map((o,idx)=>(
            <button key={idx} onClick={()=>choose(idx)}
              className={`border rounded-xl px-3 py-2 text-left ${ans[i]===idx?"border-indigo-500 bg-indigo-500/20":"border-slate-700 bg-slate-800"}`}>
              {String.fromCharCode(65+idx)}. {o}
            </button>
          ))}
        </div>
        <div className="flex justify-between mt-4">
          <button className="btn" onClick={()=>setI(s=>Math.max(s-1,0))}>⬅️ Oldingi</button>
          <div className="flex gap-2">
            <button className="btn" onClick={()=>setI(s=>Math.min(s+1,bank.length-1))}>Keyingi ➡️</button>
            <button className="btn btn-primary" onClick={submit}>Tugatish</button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ======= Footer ======= */
function Footer(){
  return (
    <footer className="border-t border-slate-800">
      <div className="max-w-[1200px] mx-auto px-4 py-8 grid md:grid-cols-4 gap-4 text-slate-400">
        <div><div className="mb-2"><Logo/></div> Kurslar, mock testlar, analitika.</div>
        <div><b className="text-slate-200">Bo‘limlar</b><div>Kurslar</div><div>Testlar</div><div>Resurslar</div></div>
        <div><b className="text-slate-200">Yordam</b><div>FAQ</div><div>Qo‘llab-quvvatlash</div></div>
        <div><b className="text-slate-200">Aloqa</b><div>contact@edtech.uz</div><div>@edtech_uz</div></div>
      </div>
      <div className="text-center text-slate-500 text-sm py-3 border-t border-slate-800">© 2025 EdTech</div>
    </footer>
  );
}

/* ======= ROOT APP ======= */
export default function App(){
  const [theme,setTheme] = useLocalStorage("theme","dark");
  const [open,setOpen] = useState(false);
  return (
    <div className={`${theme==="light"?"light bg-white text-slate-900":"bg-[#0b0f17] text-slate-100"}`}>
      <Navbar theme={theme} setTheme={setTheme}/>
      <Hero onStartMock={()=>setOpen(true)} theme={theme}/>
      <Features/>
      <UploadCenter/>
      <FAQ/>
      <Footer/>
      <MockModal open={open} onClose={()=>setOpen(false)}/>
    </div>
  );
}
