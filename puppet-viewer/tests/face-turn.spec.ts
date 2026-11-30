import {test,expect} from '@playwright/test';
test('shared face warp renders both turn directions and resets without cumulative distortion',async({page})=>{
  const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(m.type()==='error'&&!/\/favicon\.ico(?:[?#]|$)/.test(m.location().url))errors.push(`${m.text()} (${m.location().url})`);});
  await page.goto('/');await expect(page.getByText('Package ready',{exact:true})).toBeVisible();
  const neutral=await page.locator('canvas').screenshot();
  const turns:Buffer[]=[];
  await page.getByRole('slider',{name:'mouthOpen',exact:true}).fill('0.5');await page.waitForTimeout(100);
  for(const yaw of ['-1','1']){
    await page.getByRole('slider',{name:'headX',exact:true}).fill(yaw);await page.waitForTimeout(150);
    turns.push(await page.locator('canvas').screenshot({path:`test-results/face-turn-${yaw}.png`}));
  }
  expect(errors).toEqual([]);
  expect(Buffer.compare(turns[0],turns[1])).not.toBe(0);
  await page.getByRole('button',{name:'Neutral',exact:true}).click();await page.waitForTimeout(100);
  expect(Buffer.compare(neutral,await page.locator('canvas').screenshot())).toBe(0);
  await page.getByRole('slider',{name:'headX',exact:true}).fill('0.6');await page.waitForTimeout(100);
  await page.getByRole('slider',{name:'eyeLOpen',exact:true}).fill('0');await page.waitForTimeout(100);
  await page.getByRole('slider',{name:'eyeROpen',exact:true}).fill('0');await page.waitForTimeout(100);
  const closed=await page.locator('canvas').screenshot();
  await page.getByRole('button',{name:/Layer review/}).click();
  await page.getByLabel('iris-L',{exact:true}).uncheck();await page.getByLabel('iris-R',{exact:true}).uncheck();await page.waitForTimeout(100);
  expect(Buffer.compare(closed,await page.locator('canvas').screenshot())).toBe(0);
  await page.getByLabel('iris-L',{exact:true}).check();await page.getByLabel('iris-R',{exact:true}).check();
  await page.setViewportSize({width:570,height:1000});
  await page.getByRole('button',{name:'Neutral',exact:true}).click();await page.waitForTimeout(100);
  await page.getByRole('slider',{name:'headX',exact:true}).fill('1');await page.waitForTimeout(150);
  await page.screenshot({path:'test-results/face-turn-narrow.png',fullPage:true});
  expect(errors).toEqual([]);
});
