const header=document.querySelector('.site-header');
const toggle=document.querySelector('.menu-toggle');
const mobileMenu=document.querySelector('.mobile-menu');
const onScroll=()=>header.classList.toggle('scrolled',window.scrollY>24);
window.addEventListener('scroll',onScroll,{passive:true});onScroll();

function setMenu(open){toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');mobileMenu.classList.toggle('open',open);mobileMenu.setAttribute('aria-hidden',String(!open));header.classList.toggle('menu-active',open);document.body.classList.toggle('menu-open',open)}
toggle.addEventListener('click',()=>setMenu(toggle.getAttribute('aria-expanded')!=='true'));
mobileMenu.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>setMenu(false)));
window.addEventListener('keydown',event=>{if(event.key==='Escape')setMenu(false)});

const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');revealObserver.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(element=>revealObserver.observe(element));

const projects=[
  {title:'CEMED Morumbi 2',client:'Rede D’Or',area:'1.312 m²',time:'150 dias',image:'./assets/projeto-morumbi-2.jpg'},
  {title:'CEMED Corta-Vento Anália Franco',client:'Rede D’Or',area:'3.400 m²',time:'120 dias',image:'./assets/projeto-corta-vento.jpg'},
  {title:'CEMED Morumbi 1',client:'Rede D’Or',area:'2.523 m²',time:'90 dias',image:'./assets/projeto-morumbi-1.jpg'},
  {title:'Unidade Administrativa',client:'Laboratório FEMME',area:'551 m²',time:'45 dias',image:'./assets/projeto-femme.jpg'},
  {title:'Toledo do Brasil',client:'Toledo do Brasil',area:'700 m²',time:'90 dias',image:'./assets/projeto-toledo.jpg'},
  {title:'Conforto Médico',client:'Hospital Alemão Oswaldo Cruz',area:'90 m²',time:'60 dias',image:'./assets/projeto-haoc.jpg'},
  {title:'Companhia Brasileira de Cartuchos - CBC',client:'CBC',area:'216 m²',time:'60 dias',image:'./assets/projeto-cbc.jpg'},
  {title:'Igreja Universal do Brasil',client:'Igreja Universal do Brasil',area:'741 m²',time:'180 dias',image:'./assets/projeto-iurd.jpg'}
];
const dialog=document.querySelector('.project-dialog');
document.querySelectorAll('.project-card').forEach(card=>card.addEventListener('click',()=>{const item=projects[Number(card.dataset.project)];dialog.querySelector('.dialog-image img').src=item.image;dialog.querySelector('.dialog-image img').alt=`${item.client} - ${item.title}`;dialog.querySelector('#dialog-title').textContent=item.title;dialog.querySelector('.dialog-client').textContent=item.client;dialog.querySelector('.dialog-area').textContent=item.area;dialog.querySelector('.dialog-time').textContent=item.time;dialog.showModal()}));
dialog.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close()});

document.querySelectorAll('.principles-list details').forEach(item=>item.addEventListener('toggle',()=>{if(item.open)document.querySelectorAll('.principles-list details').forEach(other=>{if(other!==item)other.removeAttribute('open')})}));

const form=document.querySelector('.contact-form');
if(form)form.addEventListener('submit',event=>{event.preventDefault();const status=form.querySelector('.form-status');if(!form.checkValidity()){form.reportValidity();return}status.textContent='Mensagem registrada nesta demonstração. A versão final poderá ser integrada ao canal de atendimento da SEMAX.';status.classList.add('sent');form.reset()});
document.querySelector('#year').textContent=new Date().getFullYear();
