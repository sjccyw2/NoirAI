import {test,expect} from '@playwright/test';
test('local speech drives distinct poses and follows pause, seek and reset',async({page})=>{
  const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('/');await expect(page.getByText('Package ready',{exact:true})).toBeVisible();
  await expect(page.getByRole('button',{name:'Play sample line'})).toBeVisible();
  const original=await page.locator('canvas').screenshot();
  // Inspect authored extremes independently from elapsed speech playback.
  await page.getByRole('slider',{name:'mouthOpen',exact:true}).fill('1');
  await page.waitForTimeout(100);await page.screenshot({path:'test-results/speech-aa.png',fullPage:true});
  const aa=await page.locator('canvas').screenshot();
  await page.getByRole('slider',{name:'mouthWidth',exact:true}).fill('-1');
  await page.waitForTimeout(100);await page.screenshot({path:'test-results/speech-oo.png',fullPage:true});
  expect(Buffer.compare(aa,await page.locator('canvas').screenshot())).not.toBe(0);
  await page.getByRole('slider',{name:'mouthWidth',exact:true}).fill('1');
  await page.waitForTimeout(100);await page.screenshot({path:'test-results/speech-ee.png',fullPage:true});
  await page.getByRole('button',{name:'Play sample line'}).click();
  await expect.poll(()=>page.locator('audio').evaluate((a:HTMLAudioElement)=>a.currentTime)).toBeGreaterThan(.5);
  await expect(page.getByText('Mouth follows the recorded speech')).toBeVisible();
  const clip=await (await page.request.get('/ArthurPendelton-v2/speech/sample.json')).json();
  const round=clip.cues.find((c:{id:number;duration:number})=>c.id===7&&c.duration>.06);
  const at=round.time+.05;
  await page.locator('audio').evaluate((a:HTMLAudioElement,t:number)=>{a.pause();a.currentTime=t;},at);
  await expect.poll(async()=>Number(await page.getByRole('slider',{name:'mouthWidth',exact:true}).inputValue())).toBeLessThan(-.8);
  const frozen=await page.getByRole('slider',{name:'mouthOpen',exact:true}).inputValue();
  await page.waitForTimeout(250);expect(await page.getByRole('slider',{name:'mouthOpen',exact:true}).inputValue()).toBe(frozen);
  await page.screenshot({path:'test-results/speech-timed.png',fullPage:true});
  for(const time of [2,7]){
    await page.locator('audio').evaluate((a:HTMLAudioElement,t:number)=>{a.currentTime=t;},time);
    await expect.poll(async()=>Number(await page.getByRole('slider',{name:'headX',exact:true}).inputValue())*(time===2?1:-1)).toBeGreaterThan(.15);
    await page.screenshot({path:`test-results/speech-gesture-${time}.png`,fullPage:true});
  }
  expect(Number(await page.getByRole('slider',{name:'browL',exact:true}).inputValue())).toBeGreaterThan(.2);
  const heldHead=await page.getByRole('slider',{name:'headX',exact:true}).inputValue();
  await page.waitForTimeout(250);expect(await page.getByRole('slider',{name:'headX',exact:true}).inputValue()).toBe(heldHead);
  await page.getByRole('button',{name:'Neutral',exact:true}).click();await page.waitForTimeout(100);
  expect(await page.locator('audio').evaluate((a:HTMLAudioElement)=>a.paused&&a.currentTime===0)).toBe(true);
  expect(Buffer.compare(original,await page.locator('canvas').screenshot())).toBe(0);
  await page.getByRole('button',{name:'Play sample line'}).click();
  await expect.poll(()=>page.locator('audio').evaluate((a:HTMLAudioElement)=>a.currentTime)).toBeGreaterThan(.1);
  await page.locator('audio').evaluate((a:HTMLAudioElement)=>{a.currentTime=a.duration-.15;});
  await expect(page.getByRole('button',{name:'Idle',exact:true})).toHaveAttribute('aria-pressed','true');
  await expect(page.getByRole('slider',{name:'mouthOpen',exact:true})).toHaveValue('0');
  await page.getByRole('button',{name:'Play sample line'}).click();
  await page.getByRole('combobox',{name:'Puppet package'}).selectOption('/ArthurPendelton/manifest.json');
  await expect(page.locator('audio')).toHaveCount(0);expect(errors).toEqual([]);
});
