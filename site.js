{
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const page=document.body.dataset.page;
const root=document.documentElement;

/* nav + footer, shared by every page */
const links=[['index.html','Home','home'],['publications.html','Publications','pubs'],['group.html','Group','group'],['teaching.html','Teaching','teach']];
document.body.insertAdjacentHTML('afterbegin',`<nav aria-label="Site"><div class="wrap"><a class="home" href="index.html">Koulik Khamaru</a><div class="scroll">${links.map(([h,t,k])=>`<a href="${h}"${k===page?' aria-current="page"':''}>${t}</a>`).join('')}</div><button id="theme" type="button"></button></div></nav>`);
document.body.insertAdjacentHTML('beforeend',`<footer><div class="wrap"><span>© ${new Date().getFullYear()} Koulik Khamaru · Licensed under the MIT License</span></div></footer>`);

const tb=$('theme');
const SUN='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 1.5v2.5M12 20v2.5M1.5 12H4M20 12h2.5M4.6 4.6l1.8 1.8M17.6 17.6l1.8 1.8M4.6 19.4l1.8-1.8M17.6 6.4l1.8-1.8"/></svg>';
const MOON='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
const eff=()=>root.dataset.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
const label=()=>{const l=eff()==='light';tb.innerHTML=l?MOON:SUN;tb.setAttribute('aria-label',l?'Switch to dark mode':'Switch to light mode');tb.title=tb.getAttribute('aria-label')};
label();
tb.addEventListener('click',()=>{
 root.dataset.theme=eff()==='light'?'dark':'light';
 try{localStorage.setItem('kk-theme',root.dataset.theme)}catch(e){}
 label();
});

/* home */
if(page==='home'){
 const news=[
  ['Nov 2026','Wilks Memorial Seminar, Princeton University.'],
  ['Jul 2026','Invited talk at the IMS Annual Meeting, Salzburg.'],
  ['Apr 2026','Statistics Seminar, Cornell University.'],
  ['2026','<a href="https://arxiv.org/abs/2609.39274">Adaptive inference for functionals of M-estimands</a> accepted at NeurIPS 2026.'],
  ['2026','<i>Design stability in adaptive experiments: Implications for treatment effect estimation</i> published in <i>Biometrika</i>.'],
  ['2026','Mufang Ying completed his PhD and joins Microsoft.'],
  ['2026','<a href="https://arxiv.org/abs/2606.00913">Bandit simulation for average reward inference</a> accepted at a NeurIPS 2026 workshop.'],
  ['2026','New preprint: <a href="https://arxiv.org/abs/2602.21478">Efficient inference after directionally stable adaptive experiments</a>.'],
  ['2026','Paper on reinforcement learning strategies and cognitive flexibility published in <i>Obesity</i>.'],
  ['Nov 2025','Visiting scholar in the Department of Mathematics, National University of Singapore, hosted by Subhro Ghosh.'],
  ['2025','Two papers in the <i>Annals of Statistics</i>: semi-parametric inference with adaptive data, and near-optimal inference in adaptive linear regression.'],
  ['2025','Awarded 1.5 million credits of compute through an NSF ACCESS allocation.'],
  ['2025','<i>PICS</i>, a sequential approach to optimal designs for non-linear models, published in <i>Technometrics</i>.'],
  ['2025','Invited talks at ICSDS Seville, the IMS Young Mathematical Scientists Forum (NUS), IISc Bangalore, Microsoft Research Bangalore and Eco-Stat Tokyo.'],
  ['2025','Budhaditya Halder and Samya Praharaj join the group as PhD students.'],
  ['2023','Two papers accepted at NeurIPS 2023.'],
  ['2023','NSF grant DMS-2311304, <i>Trustworthy Reinforcement Learning: Inference, Reproducibility, and Adaptivity</i>.'],
 ];
 const li=([d,t])=>`<li><time>${d}</time><span>${t}</span></li>`;
 $('news').innerHTML=news.slice(0,7).map(li).join('');
 if(news.length>7)$('oldnews').innerHTML=`<summary>Earlier news</summary><ul class="news">${news.slice(7).map(li).join('')}</ul>`;
 else $('oldnews').remove();
 const topics=[
  ['Inference with adaptive data','Uncertainty quantification when the data-collection rule depends on past observations: bandits, sequential designs and adaptive experiments.'],
  ['Reinforcement learning','Algorithm design and policy evaluation, with instance-dependent guarantees.'],
  ['Causal inference and experimental design','Adaptive experimental design and treatment-effect estimation.'],
  ['Stochastic approximation and optimization','Variance-reduced stochastic approximation, constrained and non-convex optimization.'],
  ['Mixtures and latent variable models','Gaussian mixtures, the EM algorithm, and factor analysis.'],
 ];
 $('topics').innerHTML=topics.map(([h,p])=>`<div><h3>${h}</h3><p>${p}</p></div>`).join('');
}

/* publications: t = j journal, c conference, p preprint */
if(page==='pubs'){
 const pubs=[
  {t:'j',y:2026,k:'d',ti:"Design stability in adaptive experiments: Implications for treatment effect estimation",au:"Sengupta, S., Khamaru, K., Ghosh, S., Dasgupta, T.",v:"<i>Biometrika</i>, 2026",u:'https://doi.org/10.1093/biomet/asag032',ax:'2510.22351'},
  {t:'j',y:2026,k:'r',ti:"Weight loss after obesity disrupts cognitive flexibility through reinforcement learning strategies",au:"Li, Y., Sharma, R., Usiyevich, A., Shen, X., Zhang, K. W., Khamaru, K., Matikainen-Ankney, B. A.",v:"<i>Obesity</i>, 34(1), 188–198, 2026",u:'https://doi.org/10.1002/oby.70057',ax:''},
  {t:'j',y:2025,k:'a',ti:"Semi-parametric inference based on adaptively collected data",au:"Lin, L., Khamaru, K., Wainwright, M. J.",v:"<i>Annals of Statistics</i>, 53(3), 989–1014, 2025",u:'https://doi.org/10.1214/24-AOS2485',ax:'2303.02534'},
  {t:'j',y:2025,k:'a',ti:"Near-optimal inference in adaptive linear regression",au:"Khamaru, K., Deshpande, Y., Lattimore, T., Mackey, L., Wainwright, M. J.",v:"<i>Annals of Statistics</i>, 53(6), 2329–2355, 2025",u:'https://doi.org/10.1214/24-AOS2450',ax:'2107.02266'},
  {t:'j',y:2025,k:'d',ti:"PICS: A sequential approach to obtain optimal designs for non-linear models leveraging closed-form solutions for faster convergence",au:"Ghosh, S., Khamaru, K., Dasgupta, T.",v:"<i>Technometrics</i>, 1–13, 2025",u:'https://doi.org/10.1080/00401706.2025.2573234',ax:'2412.05744'},
  {t:'j',y:2024,k:'r',ti:"Instance-optimality in optimal value estimation: Adaptivity via variance-reduced Q-learning",au:"Xia, E., Khamaru, K., Wainwright, M. J., Jordan, M. I.",v:"<i>IEEE Transactions on Information Theory</i>, 2024",u:'https://doi.org/10.1109/TIT.2024.3386122',ax:'2106.14352'},
  {t:'j',y:2023,k:'r',ti:"Instance-dependent confidence and early stopping for reinforcement learning",au:"Xia, E., Khamaru, K., Wainwright, M. J., Jordan, M. I.",v:"<i>Journal of Machine Learning Research</i>, 24(392), 1–43, 2023",u:'https://jmlr.org/papers/v24/23-0646.html',ax:'2201.08536'},
  {t:'j',y:2021,k:'r',ti:"Is temporal difference learning optimal? An instance-dependent analysis",au:"Khamaru, K., Pananjady, A., Ruan, F., Wainwright, M. J., Jordan, M. I.",v:"<i>SIAM Journal on Mathematics of Data Science</i>, 3(4), 1013–1040, 2021",u:'https://doi.org/10.1137/20M1331524',ax:'2003.07337'},
  {t:'j',y:2019,k:'o',ti:"Convergence guarantees for a class of non-convex and non-smooth optimization problems",au:"Khamaru, K., Wainwright, M. J.",v:"<i>Journal of Machine Learning Research</i>, 20(154), 1–52, 2019",u:'https://jmlr.org/papers/v20/18-762.html',ax:'1804.09629'},
  {t:'j',y:2019,k:'l',ti:"Computation of the maximum likelihood estimator in low-rank factor analysis",au:"Khamaru, K., Mazumder, R.",v:"<i>Mathematical Programming</i>, 176, 279–310, 2019",u:'https://doi.org/10.1007/s10107-019-01370-7',ax:'1801.05935'},
  {t:'c',y:2023,k:'a',ti:"Statistical limits of adaptive linear models: Low-dimensional estimation and inference",au:"Lin, L., Ying, M., Ghosh, S., Khamaru, K., Zhang, C.-H.",v:"NeurIPS 2023",u:'https://doi.org/10.52202/075280-0702',ax:'2310.00532'},
  {t:'c',y:2023,k:'a',ti:"Adaptive linear estimating equations",au:"Ying, M., Khamaru, K., Zhang, C.-H.",v:"NeurIPS 2023",u:'https://doi.org/10.52202/075280-2267',ax:'2307.07320'},
  {t:'c',y:2020,k:'l',ti:"Sharp analysis of expectation-maximization for weakly identifiable models",au:"Dwivedi, R., Ho, N., Khamaru, K., Wainwright, M. J., Jordan, M. I.",v:"AISTATS 2020",u:'https://proceedings.mlr.press/v108/dwivedi20a.html',ax:'1902.00194'},
  {t:'c',y:2018,k:'l',ti:"Theoretical guarantees for EM under misspecified Gaussian mixture models",au:"Dwivedi, R., Ho, N., Khamaru, K., Wainwright, M. J., Jordan, M. I.",v:"NeurIPS 2018",u:'https://papers.nips.cc/paper/2018/hash/acc21473c4525b922286130ffbfe00b5-Abstract.html',ax:''},
  {t:'c',y:2026,k:'a',ti:"Adaptive inference for functionals of M-estimands",au:"Leiner, J., Bibaut, A., Kallus, N., Ramdas, A., Khamaru, K.",v:"NeurIPS 2026; arXiv:2609.39274",u:'',ax:'2609.39274'},
  {t:'c',y:2026,k:'a',ti:"Bandit simulation for average reward inference",au:"Praharaj, S., Chang, C.-Y., Khamaru, K., Zhang, K. W.",v:"NeurIPS 2026 Workshop; arXiv:2606.00913",u:'',ax:'2606.00913'},
  {t:'p',y:2026,k:'a',ti:"Stability and robustness via regularization: Bandit inference via regularized stochastic mirror descent",au:"Halder, B., Sengupta, I., Chowdhury, K., Khamaru, K.",v:"arXiv:2603.10184",u:'',ax:'2603.10184'},
  {t:'p',y:2026,k:'a',ti:"Efficient inference after directionally stable adaptive experiments",au:"Shen, Z., Zenati, H., Kallus, N., Gretton, A., Khamaru, K., Bibaut, A.",v:"arXiv:2602.21478",u:'',ax:'2602.21478'},
  {t:'p',y:2025,k:'a',ti:"Avoiding the price of adaptivity: Inference in linear contextual bandits via stability",au:"Praharaj, S., Khamaru, K.",v:"arXiv:2512.20368",u:'',ax:'2512.20368'},
  {t:'p',y:2025,k:'a',ti:"On instability of minimax optimal optimism-based bandit algorithms",au:"Praharaj, S., Khamaru, K.",v:"arXiv:2511.18750",u:'',ax:'2511.18750'},
  {t:'p',y:2025,k:'a',ti:"Stable Thompson sampling: Valid inference via variance inflation",au:"Halder, B., Pan, S., Khamaru, K.",v:"arXiv:2505.23260",u:'',ax:'2505.23260'},
  {t:'p',y:'',k:'a',ti:"UCB algorithms for multi-armed bandits: Precise regret and adaptive inference",au:"Han, Q., Khamaru, K., Zhang, C.-H.",v:"Under review at the <i>Annals of Statistics</i>",u:'',ax:'2412.06126'},
  {t:'p',y:'',k:'o',ti:"Optimal variance-reduced stochastic approximation in Banach spaces",au:"Mou, W., Khamaru, K., Wainwright, M. J., Bartlett, P. L., Jordan, M. I.",v:"Under review at the <i>Annals of Statistics</i>",u:'',ax:'2201.08518'},
  {t:'p',y:'',k:'o',ti:"Stochastic optimization with constraints: A non-asymptotic instance-dependent analysis",au:"Khamaru, K.",v:"Under review at the <i>Journal of Machine Learning Research</i>",u:'',ax:'2404.00042'},
 ];
 const types={j:'Journal articles',c:'Conference papers',p:'Preprints and papers under review'};
 const tshort={j:'Journal',c:'Conference',p:'Preprint'};
 const topics={a:'Inference with adaptive data and bandits',r:'Reinforcement learning',d:'Experimental design and causal inference',o:'Optimization and stochastic approximation',l:'Mixtures and latent variable models'};
 let filt='all',sort='type';
 const me=a=>esc(a).replace(/Khamaru, K\./,'<b>Khamaru, K.</b>');
 const ABS=window.ABS||{};
 const row=p=>{
  const acc=[];
  if(p.u)acc.push(`<a href="${esc(p.u)}">${p.t==='c'?'Conference version':'Journal version'}</a>`);
  if(p.ax)acc.push(`<a href="https://arxiv.org/abs/${esc(p.ax)}">arXiv</a>`);
  const ab=p.ax&&ABS[p.ax];
  return `<li><div><span class="pt">${esc(p.ti)}</span><span class="au">${me(p.au)}</span><br><span class="ve">${p.v}</span><div class="tgrow"><span class="tg">${sort==='topic'?tshort[p.t]:topics[p.k]}</span></div><div class="lk">${acc.length?`<span class="acc">Access: ${acc.join(' <span class="sep">|</span> ')}</span>`:''}${ab?`<button type="button" class="abt" aria-expanded="false">Abstract<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`:''}</div>${ab?`<p class="abs" hidden>${ab}</p>`:''}</div></li>`;
 };
 $('pubs').addEventListener('click',e=>{
  const b=e.target.closest('.abt');if(!b)return;
  const open=b.getAttribute('aria-expanded')!=='true';
  b.setAttribute('aria-expanded',open);
  b.closest('li').querySelector('.abs').hidden=!open;
 });
 const draw=()=>{
  const q=$('q').value.trim().toLowerCase();
  const hit=p=>(filt==='all'||p.t===filt)&&(!q||(p.ti+' '+p.au+' '+p.v.replace(/<[^>]+>/g,'')+' '+topics[p.k]).toLowerCase().includes(q));
  const list=pubs.filter(hit);
  let gs;
  if(sort==='type')gs=Object.keys(types).map(g=>[types[g],list.filter(p=>p.t===g)]);
  else if(sort==='topic')gs=Object.keys(topics).map(g=>[topics[g],list.filter(p=>p.k===g).sort((a,b)=>(b.y||0)-(a.y||0))]);
  const html=gs.filter(([,r])=>r.length).map(([h,r])=>`<div class="pubgrp"><h3>${h} <small>(${r.length})</small></h3><ol class="pubs">${r.map(row).join('')}</ol></div>`).join('');
  $('pubs').innerHTML=html||'<p class="empty">No publications match that search.</p>';
 };
 document.querySelectorAll('.sort button').forEach(b=>b.addEventListener('click',()=>{
  sort=b.dataset.s;
  document.querySelectorAll('.sort button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  draw();
 }));
 document.querySelectorAll('[data-f]').forEach(b=>b.addEventListener('click',()=>{
  filt=b.dataset.f;
  document.querySelectorAll('[data-f]').forEach(x=>x.setAttribute('aria-pressed',x===b));
  draw();
 }));
 $('q').addEventListener('input',draw);
 draw();
}

if(page==='group'){
 /* [name, line, highlight, link] */
 const card=([n,s,x,u])=>`<div><b>${u?`<a href="${u}">${n}</a>`:n}</b>${s?`<span>${s}</span>`:''}${x?`<em>${x}</em>`:''}</div>`;
 $('phd').innerHTML=[
  ['Ishan Sengupta','PhD, 2024–present','','https://statistics.rutgers.edu/people-pages/graduate-students/fourth-year-graduate-student/711-ishan-sengupta'],
  ['Budhaditya Halder','PhD, 2025–present','','https://www.linkedin.com/in/budhaditya-halder-258238228/'],
  ['Samya Praharaj','PhD, 2025–present','','https://sprstat-23.quarto.pub/a-random-walk-through-statistics/about.html'],
 ].map(card).join('');
 $('alum').innerHTML=[
  ['Mufang Ying','PhD, 2022–2026','Now at Microsoft','https://www.linkedin.com/in/david-ying-statistics/'],
  ['Suvrojit Ghosh','PhD, 2022–2026','Now postdoc, Purdue University','https://sites.google.com/view/suvrojitghosh/'],
 ].map(card).join('');
 $('ms').innerHTML=[
  ['Jiayue Chen','CUHK-Shenzhen','Now master\'s student in Math, UPenn','https://www.linkedin.com/in/jiayue-chen-737888358/'],
  ['Saikat Sengupta','Indian Statistical Institute','Now PhD student, Duke University','https://scholars.duke.edu/person/Saikat.Sengupta'],
  ['Shubhayan Pan','Indian Statistical Institute','Now PhD student, Rutgers University','https://www.linkedin.com/in/shubhayan-pan-562230224/'],
  ['Koustav Chowdhury','Indian Statistical Institute','','https://www.linkedin.com/in/koustav-chowdhury-314028240/'],
  ['Souvik Roy','Indian Statistical Institute','','https://www.linkedin.com/in/souvik-roy-5a2782250/'],
  ['Ritwick Pal','Indian Statistical Institute','','https://www.linkedin.com/in/ritwick-pal-8a754922b/'],
  ['Soham Chatterjee','Indian Statistical Institute','','https://www.linkedin.com/in/soham-chatterjee-7784a82a8/'],
 ].map(card).join('');
}

if(page==='teach'){
 const courses=[
  ['Regression Methods','Undergraduate',['Spring 2026','Spring 2025']],
  ['Advanced Simulation Methods','Graduate',['Fall 2024']],
  ['Reinforcement Learning','Graduate (special topics)',['Spring 2024']],
  ['Data Mining','Graduate',['Spring 2024']],
  ['Regression and Time Series','Graduate',['Fall 2023','Fall 2022']],
  ['Applied Time Series Analysis','Graduate',['Spring 2023']],
 ];
 $('teach').innerHTML=courses.map(([c,l,t])=>`<tr><td>${c}</td><td>${l}</td><td>${t.map(x=>`<em>${x}</em>`).join('')}</td></tr>`).join('');
}
}
