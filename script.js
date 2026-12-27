const toggle=document.querySelector('.theme-toggle');
const showIcon=()=>{toggle.textContent=document.body.classList.contains('light')?'◑':'◐';};
showIcon();
toggle.addEventListener('click',()=>{const light=document.body.classList.toggle('light');showIcon();try{localStorage.setItem('theme',light?'light':'dark');}catch(e){}});
