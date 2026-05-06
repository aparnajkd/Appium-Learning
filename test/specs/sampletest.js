
describe('Restart App Test', () => {

  it('should restart the app', async () => {

    await driver.terminateApp('io.appium.android.apis');
    console.log('❌ App closed');

    await driver.pause(2000);

    await driver.activateApp('io.appium.android.apis');
    console.log('✅ App restarted');

  });

});

describe('API Demos - Accessibility Tests', () => {

  it('should click on Accessibility and go back', async () => {

    const accessibility = await $('~Accessibility');
    await accessibility.waitForDisplayed({ timeout: 10000 });

    await accessibility.click();
    console.log('✅ Clicked Accessibility');

    await driver.back();
    console.log('⬅️ Navigated back');

  });

});

describe('API Demos - Animation Test', () => {

  it('should click on Animation', async () => {

    const animation = await $('~Animation');
    await animation.waitForDisplayed({ timeout: 10000 });

    await animation.click();
    console.log('✅ Clicked Animation');

  });

  it('should click on Bouncing Balls', async () => {

    const bouncingballs = await $('~Bouncing Balls');
    await bouncingballs.waitForDisplayed({ timeout: 10000 });

    await bouncingballs.click();
    console.log('✅ Clicked Bouncing Balls');
    await driver.back();
    console.log('⬅️ Navigated back');


  });


  it('should click on cloning', async () => {

    const cloning = await $('~Cloning');
    await cloning.waitForDisplayed({ timeout: 10000 });

  await cloning.click();
  console.log('✅ Clicked Cloning');
  const runButton = await $('~Run');
  await runButton.waitForDisplayed({ timeout: 10000 });
  await runButton.click();
    await driver.back();
    console.log('⬅️ Navigated back');
  });
  
});


  


