const assert = require('node:assert/strict');
const { chromium } = require('C:/Users/pc/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try {
  for(const viewport of [{width:1366,height:900},{width:402,height:900}]){
   const page=await browser.newPage({viewport}); const errors=[];page.on('pageerror',e=>errors.push(e.message));
   await page.goto('http://localhost:3000'); await page.waitForLoadState('networkidle');
   await page.getByRole('button',{name:'Explore Freshfold project',exact:true}).click();
   assert.equal(await page.locator('.work-expanded').count(),1);
   assert.ok(await page.locator('.work-layout').evaluate(e=>e.getAnimations({subtree:true}).length)>0,'Works must animate');
   await page.waitForTimeout(600);
   await page.getByRole('button',{name:'Explore Raftude project',exact:true}).click();
   assert.ok(await page.locator('.work-expanded').innerText().then(t=>t.includes('Businesses looking for wholesale bags')));
   await page.getByRole('button',{name:'Close project',exact:true}).click();
   assert.equal(await page.locator('.work-card').count(),4);
   await page.waitForTimeout(600);
   const summary=page.locator('.expertise summary').first();const details=page.locator('.expertise details').first();
   await summary.click();assert.ok(await details.evaluate(e=>e.getAnimations().length)>0,'Expertise must animate');
   await page.waitForTimeout(650);assert.equal(await details.getAttribute('open'),'');
   await summary.click();await page.waitForTimeout(600);assert.equal(await details.getAttribute('open'),null);
   await summary.click();await summary.click();await page.waitForTimeout(650);assert.equal(await details.getAttribute('open'),null,'Rapid reversal should close cleanly');
   await page.getByRole('tab',{name:'Web & Development',exact:true}).click();await page.waitForTimeout(650);
   assert.equal(await page.locator('#tab-web').getAttribute('aria-selected'),'true');
   assert.ok(await page.locator('.skills-cards').evaluate(e=>e.scrollLeft)>0,'Skills carousel must scroll');
   await page.getByRole('tab',{name:'Design & Collaboration',exact:true}).click();await page.waitForTimeout(650);
   assert.ok(await page.locator('.skills-cards').evaluate(e=>e.scrollLeft)<2,'Skills carousel must return to first card');
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
   assert.deepEqual(errors,[]);
   await page.getByRole('button',{name:'Explore Freshfold project',exact:true}).click();await page.waitForTimeout(600);
   await page.locator('#works').screenshot({path:`tmp/works/fixed-${viewport.width}.png`});
   console.log(`PASS ${viewport.width}px: Works expand/switch/close, Expertise animation/reversal, Skills scroll, no page errors`);
   await page.close();
  }
 } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
