// app.js — triggers page-load reveal animations
(() => {
		function triggerReveal(){
			try{
				// find revealable elements in visual order
				const elems = Array.from(document.querySelectorAll('.reveal'));
				if(!elems.length){
					// nothing to reveal; make body animate anyway
					document.body.classList.add('animate');
					return;
				}
				// apply staggered --delay variables
				elems.forEach((el, i)=>{
					const delay = i * 80; // 80ms stagger
					el.style.setProperty('--delay', `${delay}ms`);
				});

				// small timeout to ensure styles applied, then add animate class
				requestAnimationFrame(()=>{
					if(!document.body.classList.contains('animate')) document.body.classList.add('animate');
				});
			}catch(err){
				// if animation JS fails, ensure elements are visible
				console.error('reveal animation error', err);
				Array.from(document.querySelectorAll('.reveal')).forEach(el=>{
					el.style.opacity = '1'; el.style.transform = 'none';
				});
			}
		}

	window.addEventListener('DOMContentLoaded', triggerReveal);
	// also handle pageshow so refresh/back/forward animations run
	window.addEventListener('pageshow', (e)=>{ if(e.persisted) triggerReveal() });
})();

