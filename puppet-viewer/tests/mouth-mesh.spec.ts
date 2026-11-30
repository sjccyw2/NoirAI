import {test,expect} from '@playwright/test';
test('continuous mouth renders intermediate geometry and offers slow speech playback',async({page})=>{
  const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('/');await expect(page.getByText('Package ready',{exact:true})).toBeVisible();
  await expect(page.getByText(/Continuous lip and jaw mesh/)).toBeVisible();
  const neutral=await page.locator('canvas').screenshot(),frames:Buffer[]=[];
  for(const value of ['0.25','0.5','0.75','1']){
    await page.getByRole('slider',{name:'mouthOpen',exact:true}).fill(value);await page.waitForTimeout(100);
    frames.push(await page.locator('canvas').screenshot());
    await page.screenshot({path:`test-results/mesh-mouth-${value}.png`,fullPage:true});
  }
  for(let i=1;i<frames.length;i++)expect(Buffer.compare(frames[i-1],frames[i])).not.toBe(0);
  for(const [name,width] of [['rounded','-1'],['ee','1']]){
    await page.getByRole('slider',{name:'mouthWidth',exact:true}).fill(width);await page.waitForTimeout(100);
    await page.screenshot({path:`test-results/mesh-mouth-${name}.png`,fullPage:true});
  }
  await page.getByRole('slider',{name:'mouthWidth',exact:true}).fill('0');
  await page.getByLabel('Show mesh',{exact:true}).check();await page.screenshot({path:'test-results/mesh-mouth-wire.png',fullPage:true});
  await page.getByLabel('Show mesh',{exact:true}).uncheck();
  await page.getByRole('button',{name:'Neutral',exact:true}).click();await page.waitForTimeout(100);
  expect(Buffer.compare(neutral,await page.locator('canvas').screenshot())).toBe(0);
  await page.getByRole('combobox',{name:'Speech playback speed'}).selectOption('0.25');
  await page.getByRole('button',{name:'Play sample line'}).click();
  expect(await page.locator('audio').evaluate((audio:HTMLAudioElement)=>audio.playbackRate)).toBe(.25);
  await expect.poll(()=>page.locator('audio').evaluate((audio:HTMLAudioElement)=>audio.currentTime)).toBeGreaterThan(.2);
  await page.getByRole('combobox',{name:'Speech playback speed'}).selectOption('1');
  expect(await page.locator('audio').evaluate((audio:HTMLAudioElement)=>audio.playbackRate)).toBe(1);
  await page.getByRole('button',{name:'Neutral',exact:true}).click();expect(errors).toEqual([]);
});
