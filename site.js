/* Shared by every page: project line drawings and the site menu */
const S='fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"';
window.ART={
battery:`<svg viewBox="0 0 200 140" ${S}><rect x="34" y="30" width="132" height="80" rx="4"/><rect x="40" y="36" width="120" height="68" rx="2" opacity=".4"/>${Array.from({length:24},(_,i)=>{const x=52+(i%8)*14,y=48+Math.floor(i/8)*22;return `<circle cx="${x}" cy="${y}" r="5.5"/><circle cx="${x}" cy="${y}" r="1.5" opacity=".6"/>`}).join('')}<path d="M46 42h108M46 98h108" opacity=".55"/><path d="M166 56h10v28h-10" /><path d="M176 64h6M176 76h6"/></svg>`,
robot:`<svg viewBox="0 0 200 140" ${S}><path d="M40 122h70"/><path d="M52 122v-10h46v10"/><rect x="64" y="96" width="22" height="16"/><circle cx="75" cy="92" r="7"/><path d="M71 87l30-44M79 89l30-44"/><circle cx="105" cy="42" r="7"/><path d="M110 37l40 18M108 47l38 17"/><circle cx="150" cy="62" r="5"/><path d="M152 67l6 14M148 68l-2 15"/><path d="M158 81l4 6M146 83l-4 5" /><path d="M75 92v0M105 42v0" stroke-width="3"/></svg>`,
sheet:`<svg viewBox="0 0 200 140" ${S}><path d="M62 22h76v24h22v48h-22v24H62V94H40V46h22z"/><path d="M62 46h76M62 94h76M62 46v48M138 46v48" stroke-dasharray="4 4" opacity=".7"/><circle cx="80" cy="34" r="3"/><circle cx="120" cy="34" r="3"/><circle cx="80" cy="106" r="3"/><circle cx="120" cy="106" r="3"/><circle cx="50" cy="70" r="3"/><circle cx="150" cy="70" r="3"/><rect x="88" y="60" width="24" height="20" rx="2"/><path d="M14 70h16M170 70h16" opacity=".4"/></svg>`,
auv:`<svg viewBox="0 0 200 140" ${S}><path d="M30 70c0-10 10-16 24-16h86c14 0 28 7 34 16-6 9-20 16-34 16H54c-14 0-24-6-24-16z"/><path d="M30 70h-8M22 60v20M30 62l-10-8M30 78l-10 8"/><path d="M118 54v32" opacity=".5"/><path d="M70 54v32" opacity=".5"/><rect x="128" y="86" width="16" height="7" rx="2"/><path d="M136 93v4"/><path d="M122 104q14 8 28 0M116 112q20 12 40 0M110 120q26 15 52 0" opacity=".6"/></svg>`,
mountain:`<svg viewBox="0 0 200 140" ${S}><path d="M14 112L70 40l18 20 28-38 70 90"/><path d="M116 22v-12l12 4-12 4" /><path d="M150 72l-26 8 20 10-24 8 18 8" stroke-dasharray="3 4" opacity=".75"/><path d="M80 74q12-4 22 2" opacity=".6"/><path d="M80 74l-3 9M102 76l2 9" opacity=".4"/><path d="M24 124q10-6 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0" opacity=".6"/><path d="M42 132q10-5 20 0t20 0 20 0 20 0 20 0 20 0" opacity=".35"/></svg>`,
wood:`<svg viewBox="0 0 200 140" ${S}><path d="M30 30h70v28l-8 0 6 16h-16l6-16h-12l6 16h-16l6-16h-12l6 16H30z"/><path d="M30 92h70v18H30z"/><path d="M38 74l-6 18M58 74l-6 18" opacity="0"/><path d="M34 40c20 3 40-3 62 2M34 48c22 2 40-2 60 1" opacity=".45"/><path d="M110 50h56v60h-56z"/><path d="M110 62h56M110 98h56" opacity=".5"/><path d="M118 110v14M158 110v14"/><path d="M116 76c14 4 28-4 44 1M116 86c16 2 28-3 44 0" opacity=".45"/></svg>`
};
{
const burger=document.getElementById('burger'),menu=document.getElementById('menu');
const setMenu=open=>{menu.hidden=!open;burger.setAttribute('aria-expanded',open);burger.setAttribute('aria-label',open?'Close site menu':'Open site menu')};
burger.addEventListener('click',()=>{setMenu(menu.hidden);if(!menu.hidden)menu.querySelector('a').focus()});
menu.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
document.addEventListener('click',e=>{if(!menu.hidden&&!e.target.closest('#menu,#burger'))setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){setMenu(false);burger.focus()}});
}
