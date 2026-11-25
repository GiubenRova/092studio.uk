const titles = {'athletic-carpi':'Athletic Carpi','project-02':'Project 02','project-03':'Project 03','project-04':'Project 04','project-05':'Project 05'};
function render(event){
  if(history.state?.studioProject) return;
  const route=location.hash.slice(1);
  if(route==='main') return;
  const page=['work','about','contact'].includes(route)?route:Object.hasOwn(titles,route)?'case-study':'work';
  document.querySelectorAll('.view').forEach(view=>view.hidden=view.id!==page);
  if(page==='case-study') document.querySelector('#case-title').textContent=titles[route];
  document.querySelectorAll('[data-nav]').forEach(link=>{
    if(link.dataset.nav===(page==='case-study'?'work':page)) link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  });
  document.title=`092 Studio — ${page==='case-study'?titles[route]:({work:'Selected Work',about:'About',contact:'Contact'})[page]}`;
  if(!event || !window.studioRestoringScroll) window.scrollTo(0,0);
}
window.addEventListener('hashchange',render);
render();
