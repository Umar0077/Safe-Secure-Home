(() => {
  const library = document.querySelector('#library');
  if (library) {
    const input = document.querySelector('.library-top input');
    const cards = [...library.querySelectorAll('.read-card')];
    const filters = [...library.querySelectorAll('[data-topic-choice]')];
    const unit = cards[0]?.hasAttribute('data-guide') ? 'guide' : 'article';
    let topic = 'All';
    const norm = text => text.toLowerCase().replace(/[-&]/g,' ');
    function show() {
      let n=0;
      const terms=norm(input.value.trim()).split(/\s+/);
      for(const card of cards){
        const text=norm(card.textContent+' '+card.dataset.tags);
        card.hidden=(topic!=='All'&&card.dataset.category!==topic)||!terms.every(term=>text.includes(term));
        if(!card.hidden)n++;
      }
      filters.forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.topicChoice===topic)));
      library.querySelector('[role=status]').textContent=n+' '+unit+(n===1?'':'s');
      library.querySelector('.no-results').hidden=n>0;
    }
    filters.forEach(b=>b.addEventListener('click',()=>{topic=b.dataset.topicChoice;show();}));
    input.addEventListener('input',show);
    library.querySelector('.no-results button').addEventListener('click',()=>{
      input.value=''; topic='All'; show(); input.focus();
    });
  }
  const bar=document.querySelector('.reading-progress');
  if(bar){
    const body=document.querySelector('.reading-body');
    const update=()=>{
      const {top,height}=body.getBoundingClientRect();
      bar.style.transform='scaleX('+Math.max(0,Math.min(1,(innerHeight-top)/height))+')';
    };
    update();
    window.addEventListener('scroll',update,{passive:true});
    window.addEventListener('resize',update);
    document.querySelector('[data-print]').addEventListener('click',()=>window.print());
  }
  if(matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches && document.body.dataset.motion!=='quiet'){
    document.querySelectorAll('.callout .button,.nav-actions>.button').forEach(b=>{
      b.addEventListener('pointermove',event=>{
        const r=b.getBoundingClientRect();
        b.style.translate=((event.clientX-r.left)/r.width-.5)*7+'px '+((event.clientY-r.top)/r.height-.5)*5+'px';
      });
      b.addEventListener('pointerleave',()=>{b.style.translate='';});
    });
  }
})();
