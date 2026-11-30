import { test,expect } from '@playwright/test';
test('loads local assets, animates all controls, resets and exposes debug views',async({page})=>{
  const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
  const external:string[]=[];page.on('request',r=>{if(!r.url().startsWith('http://127.0.0.1:5173')&&!r.url().startsWith('data:')&&!r.url().startsWith('blob:'))external.push(r.url());});
  await page.goto('/');await expect(page.getByText('Package ready',{exact:true})).toBeVisible();
  await expect(page.locator('canvas')).toHaveCount(1);
  await page.screenshot({path:'test-results/viewer-neutral.png',fullPage:true});
  const neutral=await page.locator('canvas').screenshot();
  const sliders=page.locator('.rig-panel input[type="range"]');await expect(sliders).toHaveCount(13);
  for(const slider of await sliders.all()){
    const key=await slider.getAttribute('id');await slider.fill(key?.includes('Open')&&key!=='mouthOpen'?'0':'1');
    await page.waitForTimeout(80);
    await expect(slider).toHaveValue(key?.includes('Open')&&key!=='mouthOpen'?'0':'1');
    await page.getByRole('button',{name:'Neutral'}).click();
  }
  await page.getByRole('slider',{name:'mouthOpen',exact:true}).fill('1');await page.waitForTimeout(150);
  expect(Buffer.compare(neutral,await page.locator('canvas').screenshot())).not.toBe(0);
  await page.screenshot({path:'test-results/viewer-mouth.png',fullPage:true});
  await page.getByRole('button',{name:'Neutral'}).click();
  await page.getByRole('slider',{name:'eyeLOpen',exact:true}).fill('0');
  await page.getByRole('slider',{name:'eyeROpen',exact:true}).fill('0');await page.waitForTimeout(150);
  await page.screenshot({path:'test-results/viewer-blink.png',fullPage:true});
  await page.getByRole('button',{name:'Neutral'}).click();await page.waitForTimeout(150);
  expect(Buffer.compare(neutral,await page.locator('canvas').screenshot())).toBe(0);
  await page.getByRole('button',{name:'Talk Test'}).click();await expect(page.getByRole('button',{name:'Talk Test'})).toHaveAttribute('aria-pressed','true');
  await page.waitForTimeout(350);expect(Number(await page.getByRole('slider',{name:'mouthOpen',exact:true}).inputValue())).toBeGreaterThan(0);
  await page.getByRole('button',{name:'Idle',exact:true}).click();await expect(page.getByRole('button',{name:'Idle',exact:true})).toHaveAttribute('aria-pressed','true');
  await page.waitForTimeout(150);expect(Number(await page.getByRole('slider',{name:'breathe',exact:true}).inputValue())).toBeGreaterThan(0);
  await page.getByRole('button',{name:'Blink',exact:true}).click();
  await page.getByRole('button',{name:'Neutral'}).click();
  await page.getByLabel('Show mesh',{exact:true}).check();await page.waitForTimeout(150);
  await page.screenshot({path:'test-results/viewer-mesh.png',fullPage:true});
  await page.getByLabel('Show mesh',{exact:true}).uncheck();
  await page.getByLabel('Compare source',{exact:true}).check();await expect(page.getByAltText('Original normalized portrait')).toBeVisible();
  await page.getByLabel('Compare source',{exact:true}).uncheck();
  await page.setViewportSize({width:390,height:844});await page.screenshot({path:'test-results/viewer-mobile.png',fullPage:true});
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  expect(errors).toEqual([]);expect(external).toEqual([]);
});
test('missing package assets produce an actionable error',async({page})=>{
  await page.route('**/meshes/face.json',r=>r.fulfill({status:404,body:'Missing'}));
  await page.goto('/');await expect(page.getByRole('alert')).toContainText('Missing asset');
});
