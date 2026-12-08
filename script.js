document.querySelectorAll('.year').forEach(el=>el.textContent=new Date().getFullYear());
const menuButton=document.querySelector('.menu-btn'),nav=document.querySelector('.nav');
if(menuButton&&nav){menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));menuButton.textContent=open?'×':'☰';});}
const form=document.getElementById('contactForm');
if(form){form.addEventListener('submit',event=>{event.preventDefault();const d=new FormData(form);const subject=encodeURIComponent('Enquiry - Dhivya Sweets & Bakers');const body=encodeURIComponent(`Name: ${d.get('name')}\nEmail: ${d.get('email')}\n\nMessage:\n${d.get('message')}`);document.getElementById('formNote').textContent='Opening your email app. Add your shop email address to the mailto link in script.js before publishing.';window.location.href=`mailto:?subject=${subject}&body=${body}`;});}
