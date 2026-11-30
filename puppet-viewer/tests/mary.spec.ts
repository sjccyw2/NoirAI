import {test,expect} from '@playwright/test';

test('Mary uses her own layers and local speech with continuous motion',async({page})=>{
  const errors:string[]=[];page.on('pageerror',error=>errors.push(error.message));
  await page.goto('/?puppet=MaryOConnellV2');
  await expect(page.getByText('Package ready',{exact:true})).toBeVisible();
  await expect(page.getByText('A statement from Mary',{exact:true})).toBeVisible();
  await expect(page.locator('audio')).toHaveAttribute('aria-label','Mary sample audio');
  const manifest=await(await page.request.get('/MaryOConnell-v2/manifest.json')).json();
  const layers=await(await page.request.get('/MaryOConnell-v2/layers.json')).json();
  expect(manifest.name).toBe('MaryOConnellV2');
  expect(layers.layers.some((layer:{id:string})=>layer.id==='glasses')).toBe(false);
  await page.screenshot({path:'docs/qa-mary/neutral.png',fullPage:true});
  const neutral=await page.locator('canvas').screenshot();
  await page.getByRole('slider',{name:'mouthOpen',exact:true}).fill('1');
  await page.screenshot({path:'docs/qa-mary/mouth-open.png',fullPage:true});
  expect(Buffer.compare(neutral,await page.locator('canvas').screenshot())).not.toBe(0);
  await page.getByRole('button',{name:'Neutral',exact:true}).click();
  await page.getByRole('slider',{name:'eyeLOpen',exact:true}).fill('0');
  await page.getByRole('slider',{name:'eyeROpen',exact:true}).fill('0');
  await page.screenshot({path:'docs/qa-mary/blink.png',fullPage:true});
  await page.getByRole('button',{name:'Play sample line'}).click();
  await expect.poll(()=>page.locator('audio').evaluate((a:HTMLAudioElement)=>a.currentTime)).toBeGreaterThan(.5);
  for(const time of [2,7]){
    await page.locator('audio').evaluate((a:HTMLAudioElement,t:number)=>{a.pause();a.currentTime=t;},time);
    await expect.poll(async()=>Number(await page.getByRole('slider',{name:'headX',exact:true}).inputValue())*(time===2?1:-1)).toBeGreaterThan(.15);
    await page.screenshot({path:`docs/qa-mary/speech-${time}.png`,fullPage:true});
  }
  const held=await page.getByRole('slider',{name:'mouthOpen',exact:true}).inputValue();
  await page.waitForTimeout(250);
  expect(await page.getByRole('slider',{name:'mouthOpen',exact:true}).inputValue()).toBe(held);
  await page.getByRole('button',{name:'Neutral',exact:true}).click();
  await expect(page.getByRole('slider',{name:'mouthOpen',exact:true})).toHaveValue('0');
  expect(await page.locator('audio').evaluate((a:HTMLAudioElement)=>a.paused&&a.currentTime===0)).toBe(true);
  expect(errors).toEqual([]);
});
