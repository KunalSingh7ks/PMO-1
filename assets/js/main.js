/* PMO – Perfect Mustard Oil | scroll effects and text fitting */
function fit(){document.querySelectorAll('[data-w]').forEach(e=>{e.style.transform='';let p=e.closest('.card,.page');e.style.transform=`scaleX(${e.dataset.w/100*p.clientWidth/e.offsetWidth})`})}document.fonts.ready.then(fit);onresize=fit

addEventListener('scroll',()=>{let h=document.documentElement;document.querySelector('.drip').style.width=100*h.scrollTop/(h.scrollHeight-h.clientHeight)+'%'},{passive:true});
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){let o=new IntersectionObserver(a=>a.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('pre');o.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.card,.in>h2,.in>p,.g,.tips>div').forEach((e,i)=>{e.classList.add('rv','pre');e.style.transitionDelay=(i<4?i*.1:0)+'s';o.observe(e)})}
