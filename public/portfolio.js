// Animate native details without removing keyboard or reduced-motion behavior.
document.querySelectorAll('.expertise details').forEach(details => {
  const summary = details.querySelector('summary');
  let animation = null;
  let targetOpen = details.open;
  summary.addEventListener('click', event => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    event.preventDefault();
    const startHeight = details.getBoundingClientRect().height;
    targetOpen = animation ? !targetOpen : !details.open;
    if (animation) animation.cancel();
    details.open = true;
    details.dataset.expanding = String(targetOpen);
    const endHeight = targetOpen ? details.getBoundingClientRect().height : summary.getBoundingClientRect().height;
    details.style.overflow = 'hidden';
    const settle = Math.min(7, Math.abs(endHeight - startHeight) * 0.035);
    const current = details.animate(
      [
        { height: startHeight + 'px', offset: 0, easing: 'cubic-bezier(.22,.75,.25,1)' },
        { height: (endHeight + settle) + 'px', offset: 0.78, easing: 'cubic-bezier(.4,0,.2,1)' },
        { height: endHeight + 'px', offset: 1 }
      ],
      { duration: targetOpen ? 560 : 480, fill: 'both' }
    );
    animation = current;
    current.onfinish = () => {
      if (animation !== current) return;
      details.open = targetOpen;
      current.cancel();
      animation = null;
      details.style.removeProperty('overflow');
      delete details.dataset.expanding;
    };
  });
});
const tabs=[...document.querySelectorAll('[data-skill]')];
function selectSkill(tab){tabs.forEach(item=>{item.setAttribute('aria-selected',String(item===tab));item.tabIndex=item===tab?0:-1});const card=document.getElementById(tab.getAttribute('aria-controls'));const container=document.querySelector('.skills-cards');container.scrollTo({left:card.offsetLeft-container.offsetLeft-12,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})}
tabs.forEach((tab,index)=>{tab.tabIndex=index===0?0:-1;tab.addEventListener('click',()=>selectSkill(tab));tab.addEventListener('keydown',event=>{if(['ArrowDown','ArrowRight','ArrowUp','ArrowLeft','Home','End'].includes(event.key)){event.preventDefault();let next=event.key==='Home'?0:event.key==='End'?tabs.length-1:(index+(event.key==='ArrowRight'||event.key==='ArrowDown'?1:-1)+tabs.length)%tabs.length;tabs[next].focus();selectSkill(tabs[next])}})});
document.querySelector('#contact-form').addEventListener('submit',event=>{event.preventDefault();const values=new FormData(event.currentTarget);const subject=encodeURIComponent('Portfolio enquiry from '+values.get('name'));const body=encodeURIComponent(values.get('message')+'\n\nFrom: '+values.get('name')+'\nEmail: '+values.get('email'));location.href=`mailto:rishanaihthi@gmail.com?subject=${subject}&body=${body}`;document.querySelector('#form-status').textContent='Your email draft is ready in your email app. You can also email rishanaihthi@gmail.com directly.'});






