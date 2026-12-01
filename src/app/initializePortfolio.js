export function initializeInteractions() {
const controller = new AbortController();
const signal = controller.signal;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const hoverPointer = matchMedia('(hover: hover) and (pointer: fine)');
const services = document.querySelectorAll('.expertise details');
const setServiceOpen = new Map();
const serviceReveal = new IntersectionObserver(entries => {
  entries.forEach(({ target, isIntersecting }) => {
    if (!isIntersecting) return;
    serviceReveal.unobserve(target);
    if (reducedMotion.matches || target.matches(':focus-within')) return;
    target.querySelector('summary').animate(
      [{ opacity: 0.35, transform: 'translateY(18px)' }, { opacity: 1, transform: 'none' }],
      { duration: 560, easing: 'cubic-bezier(.22, 1, .36, 1)' }
    );
  });
}, { threshold: 0.2 });
// Animate native details without removing keyboard or reduced-motion behavior.
services.forEach(details => {
  serviceReveal.observe(details);
  const summary = details.querySelector('summary');
  const titleLines = [...summary.querySelectorAll('.expertise-title-line')];
  const arrowGlyphs = summary.querySelectorAll('.expertise-arrow-glyph');
  let hoverAnimations = [];
  let animation = null;
  let targetOpen = details.open;

  function playHoverMotion() {
    if (reducedMotion.matches || !hoverPointer.matches) return;
    hoverAnimations.forEach(effect => effect.cancel());
    hoverAnimations = titleLines.flatMap((line, lineIndex) =>
      [...line.children].flatMap(({ children: [outgoing, incoming] }, index) => {
        const timing = {
          delay: 90 + lineIndex * 30 + index * 16,
          duration: 235,
          easing: 'cubic-bezier(.4, 0, .25, 1)',
        };
        return [
          outgoing.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-100%)' }], timing),
          incoming.animate([
            { visibility: 'visible', transform: 'translateY(100%)' },
            { visibility: 'visible', transform: 'translateY(0)' },
          ], timing),
        ];
      })
    );

    const [outgoing, incoming] = arrowGlyphs;
    const timing = { delay: 75, duration: 310, easing: 'ease-in-out' };
    hoverAnimations.push(
      outgoing.animate([
        { transform: 'translateX(0)' },
        { transform: 'translateX(calc(100% + 4px))', offset: .5 },
        { transform: 'translateX(calc(100% + 4px))' },
      ], timing),
      incoming.animate([
        { visibility: 'visible', transform: 'translateX(calc(-100% - 4px))' },
        { visibility: 'visible', transform: 'translateX(calc(-100% - 4px))', offset: .5 },
        { visibility: 'visible', transform: 'translateX(0)' },
      ], timing),
    );
  }

  function updatePreview(event) {
    if (event.pointerType === 'touch' || reducedMotion.matches || !hoverPointer.matches) return;
    const bounds = summary.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    summary.style.setProperty('--preview-x', x + 'px');
    summary.style.setProperty('--preview-y', y + 'px');
    summary.toggleAttribute('data-preview-visible', x > bounds.width * .14 && x < bounds.width * .49);
  }

  summary.addEventListener('pointerenter', event => {
    if (event.pointerType === 'touch') return;
    playHoverMotion();
    updatePreview(event);
  }, { signal });
  summary.addEventListener('pointermove', updatePreview, { signal });
  summary.addEventListener('pointerleave', event => {
    summary.removeAttribute('data-preview-visible');
    if (event.pointerType !== 'touch') playHoverMotion();
  }, { signal });

  function finishDisclosure(open) {
    details.open = open;
    animation?.cancel();
    animation = null;
    details.style.removeProperty('overflow');
    delete details.dataset.expanding;
  }

  function setOpen(open) {
    if (open === (animation ? targetOpen : details.open)) return;
    targetOpen = open;
    if (reducedMotion.matches) {
      finishDisclosure(open);
      return;
    }

    const startHeight = details.getBoundingClientRect().height;
    animation?.cancel();
    details.open = true;
    details.dataset.expanding = String(open);
    const endHeight = open ? details.getBoundingClientRect().height : summary.getBoundingClientRect().height;
    details.style.overflow = 'hidden';
    const current = details.animate(
      [
        { height: startHeight + 'px' },
        { height: endHeight + 'px' }
      ],
      { duration: open ? 420 : 350, easing: 'cubic-bezier(.22, 1, .36, 1)', fill: 'both' }
    );
    animation = current;
    current.onfinish = () => {
      if (animation === current) finishDisclosure(open);
    };
  }

  setServiceOpen.set(details, setOpen);
  summary.addEventListener('click', event => {
    event.preventDefault();
    const open = !(animation ? targetOpen : details.open);
    if (open) {
      setServiceOpen.forEach((setOtherOpen, otherDetails) => {
        if (otherDetails !== details) setOtherOpen(false);
      });
    }
    setOpen(open);
  }, { signal });
});
const tabs=[...document.querySelectorAll('[data-skill]')];
function selectSkill(tab){tabs.forEach(item=>{item.setAttribute('aria-selected',String(item===tab));item.tabIndex=item===tab?0:-1});const card=document.getElementById(tab.getAttribute('aria-controls'));const container=document.querySelector('.skills-cards');container.scrollTo({left:container.scrollLeft+card.getBoundingClientRect().left-container.getBoundingClientRect().left-parseFloat(getComputedStyle(container).paddingLeft||'0'),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})}
tabs.forEach((tab,index)=>{tab.tabIndex=index===0?0:-1;tab.addEventListener('click',()=>selectSkill(tab),{signal});tab.addEventListener('keydown',event=>{if(['ArrowDown','ArrowRight','ArrowUp','ArrowLeft','Home','End'].includes(event.key)){event.preventDefault();let next=event.key==='Home'?0:event.key==='End'?tabs.length-1:(index+(event.key==='ArrowRight'||event.key==='ArrowDown'?1:-1)+tabs.length)%tabs.length;tabs[next].focus();selectSkill(tabs[next])}},{signal})});
document.querySelector('#contact-form').addEventListener('submit',event=>{event.preventDefault();const values=new FormData(event.currentTarget);const subject=encodeURIComponent('Portfolio enquiry from '+values.get('name'));const body=encodeURIComponent(values.get('message')+'\n\nFrom: '+values.get('name')+'\nEmail: '+values.get('email'));location.href=`mailto:rishanaihthi@gmail.com?subject=${subject}&body=${body}`;document.querySelector('#form-status').textContent='Your email draft is ready in your email app. You can also email rishanaihthi@gmail.com directly.'},{signal});







return () => {
  controller.abort();
  serviceReveal.disconnect();
  services.forEach(details => {
    details.getAnimations({ subtree: true }).forEach(animation => animation.cancel());
    const summary = details.querySelector('summary');
    summary.removeAttribute('data-preview-visible');
    summary.style.removeProperty('--preview-x');
    summary.style.removeProperty('--preview-y');
    details.style.removeProperty('overflow');
    delete details.dataset.expanding;
  });
};
}
