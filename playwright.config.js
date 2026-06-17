// @ts-check
import { chromium, defineConfig, devices } from '@playwright/test';
import { trace } from 'console';

/**
 
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({
  testDir: './tests', //this will specify which test module to be run
  timeout: 40 *1000,  //this is the time out for the components which is applicable to every step
  expect : {timeout: 4 *1000},  //timeout specifically for assertions. We need to specify this timeout when we want to give our own timeouts. else system will apply the default 30 sec timeout
  reporter : 'html',
  use: {
    browserName : "chromium",
    //browserName : "firefox",
    //browserName : "webkit",   //For Safari
    headless: false, //By default playwright runs the test in headless mode. In order to run it in headed mode then we need to specify the headless as false 
    screenshot: 'on',
    trace : 'retain-on-failure' //this will only store the traces when the test case failes. this will help in saving memory.
    //trace: 'on' // other options include off, on-first-retry, on-all-retries, retain-on-failure
    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    
  },

  
});
module.exports = config;
