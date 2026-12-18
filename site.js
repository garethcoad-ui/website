/* Shared by every page: project line drawings and the site menu */
const S='fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"';
window.ART={
battery:`<svg viewBox="0 0 200 140" ${S}><rect x="34" y="30" width="132" height="80" rx="4"/><rect x="40" y="36" width="120" height="68" rx="2" opacity=".4"/>${Array.from({length:24},(_,i)=>{const x=52+(i%8)*14,y=48+Math.floor(i/8)*22;return `<circle cx="${x}" cy="${y}" r="5.5"/><circle cx="${x}" cy="${y}" r="1.5" opacity=".6"/>`}).join('')}<path d="M46 42h108M46 98h108" opacity=".55"/><path d="M166 56h10v28h-10" /><path d="M176 64h6M176 76h6"/></svg>`,
robot:`<svg viewBox="0 0 200 140" ${S}><path d="M40 122h70"/><path d="M52 122v-10h46v10"/><rect x="64" y="96" width="22" height="16"/><circle cx="75" cy="92" r="7"/><path d="M71 87l30-44M79 89l30-44"/><circle cx="105" cy="42" r="7"/><path d="M110 37l40 18M108 47l38 17"/><circle cx="150" cy="62" r="5"/><path d="M152 67l6 14M148 68l-2 15"/><path d="M158 81l4 6M146 83l-4 5" /><path d="M75 92v0M105 42v0" stroke-width="3"/></svg>`,
sheet:`<svg viewBox="0 0 200 140" ${S}><path d="M62 22h76v24h22v48h-22v24H62V94H40V46h22z"/><path d="M62 46h76M62 94h76M62 46v48M138 46v48" stroke-dasharray="4 4" opacity=".7"/><circle cx="80" cy="34" r="3"/><circle cx="120" cy="34" r="3"/><circle cx="80" cy="106" r="3"/><circle cx="120" cy="106" r="3"/><circle cx="50" cy="70" r="3"/><circle cx="150" cy="70" r="3"/><rect x="88" y="60" width="24" height="20" rx="2"/><path d="M14 70h16M170 70h16" opacity=".4"/></svg>`,
auv:`<svg viewBox="0 0 200 140" ${S}><path d="M30 70c0-10 10-16 24-16h86c14 0 28 7 34 16-6 9-20 16-34 16H54c-14 0-24-6-24-16z"/><path d="M30 70h-8M22 60v20M30 62l-10-8M30 78l-10 8"/><path d="M118 54v32" opacity=".5"/><path d="M70 54v32" opacity=".5"/><rect x="128" y="86" width="16" height="7" rx="2"/><path d="M136 93v4"/><path d="M122 104q14 8 28 0M116 112q20 12 40 0M110 120q26 15 52 0" opacity=".6"/></svg>`,
snowflake:`<svg viewBox="0 0 200 140" ${S}><path d="M6 126L20 119L28 121L40 110L47 112L56 100L62 102L68 92L72 94L78 80L82 82L86 68L90 78L94 84L100 90L104 84L107 76L113 64L117 74L120 78L125 82L130 92L138 98L145 104L154 108L163 114L174 118L186 123L194 126"/><path d="M86 68l-3 14 4 8-5 12M113 64l2 14-4 9 5 12" opacity=".45"/><path d="M60 112q20-9 40-8t44 6" opacity=".35"/><path d="M6 126h188" opacity=".5"/><g transform="translate(0 -4)"><path d="M100.0 40.0L100.0 12.0M100.0 40.0L124.2 26.0M100.0 40.0L124.2 54.0M100.0 40.0L100.0 68.0M100.0 40.0L75.8 54.0M100.0 40.0L75.8 26.0"/><path d="M100.0 28.5L95.3 24.6M100.0 28.5L104.7 24.6M100.0 21.2L96.4 18.2M100.0 21.2L103.6 18.2M109.9 34.3L111.0 28.2M109.9 34.3L115.7 36.4M116.2 30.6L117.1 25.9M116.2 30.6L120.7 32.2M109.9 45.7L115.7 43.6M109.9 45.7L111.0 51.8M116.2 49.4L120.7 47.8M116.2 49.4L117.1 54.1M100.0 51.5L104.7 55.4M100.0 51.5L95.3 55.4M100.0 58.8L103.6 61.8M100.0 58.8L96.4 61.8M90.1 45.7L89.0 51.8M90.1 45.7L84.3 43.6M83.8 49.4L82.9 54.1M83.8 49.4L79.3 47.8M90.1 34.3L84.3 36.4M90.1 34.3L89.0 28.2M83.8 30.6L79.3 32.2M83.8 30.6L82.9 25.9" opacity=".8"/><path d="M100.0 34.7L104.6 37.3L104.6 42.7L100.0 45.3L95.4 42.7L95.4 37.3z"/><circle cx="100.0" cy="12.0" r="1.3"/><circle cx="124.2" cy="26.0" r="1.3"/><circle cx="124.2" cy="54.0" r="1.3"/><circle cx="100.0" cy="68.0" r="1.3"/><circle cx="75.8" cy="54.0" r="1.3"/><circle cx="75.8" cy="26.0" r="1.3"/><circle cx="100" cy="40" r="35" opacity=".2" stroke-dasharray="2 4"/></g></svg>`,
wood:`<svg viewBox="0 0 200 140" ${S}><path d="M16 62h168"/><path d="M20 62v32h160V62"/><path d="M73 64v28M127 64v28" opacity=".7"/><path d="M24 98h152" opacity=".5"/><path d="M58 72v12M85 72v12M139 72v12" stroke-width="2"/><path d="M26 70c14 2 30-2 44 1M26 80c12 1 30-2 44 0M76 72c16 2 34-2 48 0M76 84c18 1 32-2 48 1M130 70c14 2 32-2 46 0M130 82c14 1 32-2 46 1" opacity=".35"/><path d="M34 98l-8 28M166 98l8 28"/><path d="M46 98l-3 22M154 98l3 22" opacity=".45"/><path d="M30 106h140" opacity=".35"/><path d="M140 62c-3-6-4-12 0-18 2-3 2-6 1-8h8c-1 2-1 5 1 8 4 6 3 12 0 18"/><path d="M40 62v-10h22v10" opacity=".7"/><path d="M44 52v-8h14v8" opacity=".45"/></svg>`
};
{
const burger=document.getElementById('burger'),menu=document.getElementById('menu');
const setMenu=open=>{menu.hidden=!open;burger.setAttribute('aria-expanded',open);burger.setAttribute('aria-label',open?'Close site menu':'Open site menu')};
burger.addEventListener('click',()=>{setMenu(menu.hidden);if(!menu.hidden)menu.querySelector('a').focus()});
menu.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
document.addEventListener('click',e=>{if(!menu.hidden&&!e.target.closest('#menu,#burger'))setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){setMenu(false);burger.focus()}});
}
/* Fade blocks in as they scroll into view and out as they leave */
{
const sel='.band .wrap > :not(.xp):not(.grid):not(.intro), .band .xp > div, .band .grid > *, .band .intro > *';
const els=[...document.querySelectorAll(sel)];
if(els.length&&'IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  document.documentElement.classList.add('fx');
  els.forEach(el=>el.classList.add('reveal'));
  const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('in',e.isIntersecting)),{rootMargin:'-8% 0px -8% 0px'});
  els.forEach(el=>io.observe(el));
}
}
