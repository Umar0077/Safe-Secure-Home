;document.querySelectorAll('.quote-request').forEach(form=>{
  const prefix=form.dataset.prefix;
  const $=s=>form.querySelector(s);
  const all=s=>[...form.querySelectorAll(s)];
  const byId=id=>$('#'+prefix+'-'+id);
  const value=id=>byId(id).value.trim();
  const stages=all('.rq-step');
  const track=all('.rq-track li');
  const error=$('.rq-error');
  const review=$('.rq-review');
  const sample=$('[data-sample]');
  const picks=()=>all('.rq-picks input:checked').map(c=>c.value);
  const zip=byId('zip');
  let current=0;
  function clear(){
    error.textContent='';
    all('[aria-invalid]').forEach(f=>{
      f.removeAttribute('aria-invalid');
      f.removeAttribute('aria-describedby');
    });
  }
  function fail(field,message){
    field.setAttribute('aria-invalid','true');
    field.setAttribute('aria-describedby',error.id);
    error.textContent=message;
    field.focus();
    return false;
  }
  function valid(){
    clear();
    const fields=stages[current].querySelectorAll('input,select');
    if(current===2&&!picks().length)return fail(fields[0],'Select at least one area to explore.');
    if(current===3&&!$('.rq-plans input:checked'))return fail(fields[0],'Choose a sample plan to continue.');
    for(const el of fields){
      if(el.type==='radio'||el.type==='checkbox')continue;
      if(el===zip&&(!/^\d{5}$/.test(el.value)||el.value==='00000'))return fail(el,'Enter a five-digit ZIP code, such as 02108.');
      if(el.required&&!el.value.trim())return fail(el,'Complete the '+el.labels[0].firstChild.textContent.trim().toLowerCase()+' field.');
      if(el.type==='email'&&(!el.validity.valid||!/\S+@\S+\.\S+/.test(el.value)))return fail(el,'Enter a sample email address, such as alex@example.com.');
      if(el.type==='tel'&&(!/^[+()\d.\s-]+$/.test(el.value)||!/^1?\d{10}$/.test(el.value.replace(/\D/g,''))))return fail(el,'Use a 10-digit US phone number, such as (202) 555-0143.');
    }
    return true;
  }
  function show(step,focus=true){
    clear();
    current=step;
    const done=step===stages.length;
    stages.forEach((s,i)=>{s.hidden=i!==step;});
    track.forEach((li,i)=>{
      li.classList.toggle('done',i<step);
      if(i===step)li.setAttribute('aria-current','step');
      else li.removeAttribute('aria-current');
    });
    $('.rq-header strong').textContent=done?'Request preview':'Step '+(step+1)+' of '+stages.length;
    sample.hidden=done;
    $('.rq-actions').hidden=done;
    $('[data-return]').hidden=!step;
    $('[type=submit] span').textContent=step===4?'Preview request':'Continue';
    review.hidden=!done;
    if(done){
      const plan=$('.rq-plans input:checked');
      const name=plan.closest('label').querySelector('span').firstChild.textContent.trim();
      const fields=[[value('address'),value('state'),value('zip')].filter(Boolean).join(', '),
        value('type')+' · '+value('role'),picks().join(', '),name,
        value('first')+' '+value('last')+' · '+value('email')+' · '+value('phone')];
      all('.rq-review dd').forEach((dd,i)=>{dd.textContent=fields[i];});
      const link=review.querySelector('a');
      link.hash='compare-'+plan.value;
    }else all('.rq-review dd').forEach(dd=>{dd.textContent='';});
    if(focus){
      (done?review:stages[step]).querySelector('h3').focus({preventScroll:true});
      const rect=form.getBoundingClientRect();
      const nav=document.querySelector('.header').getBoundingClientRect();
      if(rect.top<nav.bottom+8||rect.bottom>innerHeight)form.scrollIntoView({block:'start'});
    }
  }
  form.addEventListener('submit',e=>{
    e.preventDefault();
    if(current<stages.length&&valid())show(current+1);
  });
  form.addEventListener('input',clear);
  $('[data-return]').onclick=()=>show(current-1);
  $('[data-clear]').onclick=()=>{form.reset();show(0);};
  $('[data-correct]').onclick=()=>show(0);
  sample.onclick=()=>{
    const fields={zip:'02108',state:'Massachusetts',address:'123 Example Lane',type:'Single-family home',role:'I own this home',first:'Alex',last:'Taylor',email:'alex@example.com',phone:'(202) 555-0143'};
    for (const [id,v] of Object.entries(fields))byId(id).value=v;
    all('.rq-picks input').forEach((box,i)=>{box.checked=i===0||i===3;});
    all('.rq-plans input')[1].checked=true;
    clear();
    $('.rq-header strong').textContent='Step '+(current+1)+' of 5 · Sample filled';
    $('[type=submit]').focus();
  };
  window.addEventListener('pagehide',()=>{form.reset();show(0,false);});

  // The footer and quick dialog lead to the longer form below the FAQs.
  if(form.id!=='quote-form')return;
  document.querySelectorAll('[data-full-quote]').forEach(link=>link.addEventListener('click',e=>{
    e.preventDefault();
    if(link.closest('dialog')){
      const quick=document.querySelector('#quote-zip').value;
      if(quick)zip.value=quick;
      byId('type').value=document.querySelector('#property').value;
      const plan=document.querySelector('#quote input[name="plan"]:checked')?.dataset.key;
      if(plan)all('.rq-plans input').forEach(p=>{p.checked=p.value===plan;});
      show(0,false);
    }
    form.scrollIntoView({block:'start'});
    form.querySelector('.rq-step:not([hidden]) h3,.rq-review:not([hidden]) h3').focus({preventScroll:true});
  }));
});
