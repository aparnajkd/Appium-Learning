export const config = {
    runner: 'local',
    hostname: '127.0.0.1',
    port: 4723,
    path: '/',

    specs: ['./test/specs/**/*.js'],
    maxInstances: 1,

    capabilities: [{
        platformName: "Android",
        "appium:deviceName": "emulator-5554",
        "appium:automationName": "UiAutomator2",

        // 👇 Remove browserName, add app path back
        "appium:app": "/Users/aparnajuvvanapudi/Documents/Appium_test_demo/app/ApiDemos-debug.apk",
        "appium:noReset": true,   // 👈 keeps app installed, opens faster
        "appium:autoGrantPermissions": true
        
        // ❌ Remove these two lines
        // "appium:browserName": "Chrome",
        // "appium:chromedriverExecutable": "..."
    }],

    logLevel: 'info',
    framework: 'mocha',
    reporters: ['spec'],
    mochaOpts: {
        ui: 'bdd',
        timeout: 60000
    }
};