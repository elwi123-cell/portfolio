
const toggle=document.querySelector('.nav-toggle');
const nav=document.querySelector('.main-nav');
if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});}
const year=document.querySelectorAll('[data-year]');
year.forEach(el=>el.textContent=new Date().getFullYear());
const form=document.querySelector('[data-contact-form]');
if(form){form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const subject=encodeURIComponent('Website enquiry for Elizah Wirenu');const body=encodeURIComponent(`Name: ${d.get('name')}\nEmail: ${d.get('email')}\nSubject: ${d.get('subject')}\n\n${d.get('message')}`);window.location.href=`mailto:elizahwirenu@gmail.com?subject=${subject}&body=${body}`;});}
