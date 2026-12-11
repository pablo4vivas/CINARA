import { MOCK_TITLES } from "@/data/mock-catalog";
const GRADIENTS=["from-indigo-900 via-purple-950 to-slate-950","from-blue-900 via-slate-900 to-purple-950","from-purple-900 via-indigo-950 to-amber-950","from-sky-900 via-indigo-950 to-slate-950"];
const FLARES=[
  {top:"7%",left:"11%",color:"#fde68a",delay:"0s",size:14},{top:"13%",left:"34%",color:"#c4b5fd",delay:"0.9s",size:11},
  {top:"9%",left:"57%",color:"#fcd34d",delay:"1.7s",size:16},{top:"17%",left:"81%",color:"#fde68a",delay:"0.4s",size:15},
  {top:"24%",left:"92%",color:"#c084fc",delay:"2.2s",size:12},{top:"29%",left:"21%",color:"#fcd34d",delay:"1.3s",size:13},
  {top:"36%",left:"46%",color:"#e9d5ff",delay:"2.6s",size:11},{top:"41%",left:"73%",color:"#fde68a",delay:"0.6s",size:16},
  {top:"48%",left:"8%",color:"#fcd34d",delay:"1.9s",size:15},{top:"54%",left:"62%",color:"#c084fc",delay:"1.1s",size:13},
  {top:"61%",left:"88%",color:"#fde68a",delay:"2.4s",size:14},{top:"67%",left:"16%",color:"#ddd6fe",delay:"0.8s",size:12},
  {top:"74%",left:"39%",color:"#fcd34d",delay:"1.5s",size:16},{top:"79%",left:"77%",color:"#c4b5fd",delay:"2.8s",size:13},
  {top:"86%",left:"26%",color:"#fde68a",delay:"0.3s",size:15},{top:"91%",left:"64%",color:"#fcd34d",delay:"2.0s",size:12},
  {top:"19%",left:"68%",color:"#7dd3fc",delay:"1.4s",size:11},{top:"52%",left:"31%",color:"#fde68a",delay:"2.9s",size:12}
];
const DUST=[
  {top:"12%",left:"24%",c:"#fde68a",d:"0.2s"},{top:"18%",left:"49%",c:"#c084fc",d:"1.4s"},{top:"22%",left:"65%",c:"#fcd34d",d:"2.1s"},
  {top:"31%",left:"14%",c:"#e9d5ff",d:"0.7s"},{top:"35%",left:"84%",c:"#fde68a",d:"1.8s"},{top:"44%",left:"53%",c:"#7dd3fc",d:"2.5s"},
  {top:"51%",left:"19%",c:"#fcd34d",d:"1.1s"},{top:"58%",left:"71%",c:"#c4b5fd",d:"2.9s"},{top:"65%",left:"42%",c:"#fde68a",d:"0.5s"},
  {top:"71%",left:"91%",c:"#c084fc",d:"1.7s"},{top:"76%",left:"12%",c:"#fcd34d",d:"2.3s"},{top:"83%",left:"51%",c:"#e9d5ff",d:"0.9s"},
  {top:"88%",left:"83%",c:"#fde68a",d:"1.6s"},{top:"15%",left:"93%",c:"#7dd3fc",d:"2.7s"},{top:"42%",left:"37%",c:"#fcd34d",d:"1.2s"},
  {top:"69%",left:"59%",c:"#fde68a",d:"2.0s"}
];
const METEORS=[
  {top:"8%",left:"74%",delay:"0.2s",dur:"5.8s",w:"w-32",grad:"from-amber-100 via-amber-300 to-transparent",glow:"rgba(253,230,138,0.95)"},
  {top:"16%",left:"92%",delay:"2.1s",dur:"6.4s",w:"w-28",grad:"from-purple-100 via-purple-400 to-transparent",glow:"rgba(192,132,252,0.95)"},
  {top:"27%",left:"62%",delay:"4.0s",dur:"5.5s",w:"w-24",grad:"from-amber-100 via-sky-300 to-transparent",glow:"rgba(125,211,252,0.9)"},
  {top:"38%",left:"88%",delay:"1.3s",dur:"6.8s",w:"w-36",grad:"from-amber-200 via-purple-300 to-transparent",glow:"rgba(253,230,138,0.95)"},
  {top:"49%",left:"96%",delay:"3.4s",dur:"5.9s",w:"w-28",grad:"from-purple-100 via-amber-300 to-transparent",glow:"rgba(251,191,36,0.9)"},
  {top:"61%",left:"79%",delay:"5.1s",dur:"6.2s",w:"w-32",grad:"from-sky-100 via-indigo-400 to-transparent",glow:"rgba(165,180,252,0.9)"},
  {top:"14%",left:"44%",delay:"2.8s",dur:"6.0s",w:"w-24",grad:"from-amber-100 via-amber-300 to-transparent",glow:"rgba(253,230,138,0.95)"},
  {top:"72%",left:"90%",delay:"0.9s",dur:"5.6s",w:"w-28",grad:"from-amber-100 via-purple-300 to-transparent",glow:"rgba(253,230,138,0.95)"}
];
export function CosmicBackdrop(){
  const posters=Array.from({length:18},(_,i)=>MOCK_TITLES[i%MOCK_TITLES.length]!);
  return(
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#06060f]">
      <div className="cinara-poster-float absolute -inset-16 grid grid-cols-3 gap-4 opacity-70 blur-[1px] sm:grid-cols-4 md:grid-cols-6">
        {posters.map((item,idx)=>(
          <div key={item.slug+"-"+idx} className={"relative flex aspect-[2/3] flex-col justify-between overflow-hidden rounded-2xl border border-amber-200/20 bg-gradient-to-br "+GRADIENTS[idx%GRADIENTS.length]+" p-3.5 shadow-2xl"}>
            <div className="mx-auto mt-3 h-16 w-16 rounded-full border border-amber-300/35 bg-[radial-gradient(circle,rgba(251,191,36,0.32),rgba(139,92,246,0.22),transparent_70%)]"/>
            <div>
              <p className="font-mono text-[9px] tracking-widest text-amber-200/80 uppercase">{item.year} · {item.genres[0]}</p>
              <p className="font-editorial mt-1 line-clamp-2 text-xs font-bold leading-tight text-white/90">{item.title}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_85%_75%_at_50%_30%,rgba(8,9,22,0.42)_0%,rgba(6,6,15,0.68)_65%,rgba(5,5,12,0.88)_100%)]"/>
      <div className="cinara-nebula-pulse absolute -top-36 left-1/2 h-[580px] w-[1060px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.32)_0%,rgba(59,130,246,0.18)_38%,rgba(245,158,11,0.16)_60%,transparent_76%)] blur-3xl"/>
      {METEORS.map((m,i)=>(
        <span key={i} style={{top:m.top,left:m.left,animationDelay:m.delay,animationDuration:m.dur,boxShadow:"0 0 14px "+m.glow}} className={"cinara-shooting-star absolute h-[2px] "+m.w+" rounded-full bg-gradient-to-r "+m.grad}>
          <span className="absolute top-1/2 left-0 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-white shadow-[0_0_10px_#fff]"/>
        </span>
      ))}
      {DUST.map((d,i)=>(
        <span key={i} style={{top:d.top,left:d.left,backgroundColor:d.c,boxShadow:"0 0 8px "+d.c,animationDelay:d.d}} className="cinara-star-twinkle absolute h-1 w-1 rounded-full"/>
      ))}
      {FLARES.map((f,i)=>(
        <svg key={i} viewBox="0 0 24 24" style={{top:f.top,left:f.left,width:f.size,height:f.size,animationDelay:f.delay,color:f.color}} className="cinara-star-twinkle absolute drop-shadow-[0_0_10px_currentColor]" fill="currentColor">
          <path d="M12 1L14.2 9.8L23 12L14.2 14.2L12 23L9.8 14.2L1 12L9.8 9.8L12 1Z"/>
        </svg>
      ))}
    </div>
  );
}