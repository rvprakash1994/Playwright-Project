const {test, expect} = require('@playwright/test')

test("Pop-up validation", async({page}) => 
{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice");
    //await page.goto("https://google.com");
    //await page.goBack();
    //await page.goForward();
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#hide-textbox").click();
    await expect(page.locator("#displayed-text")).toBeHidden();
    //await page.pause();
    page.on('dialog', dialog => dialog.accept());  //this can be defined anywhere in the test. this will tell the playwright to either accept or dismiss the event wherever it is occuring
    //page.on('dialog', dialog => dialog.dismiss());
    await page.locator("#confirmbtn").click();
    //Mouse hover
    await page.locator("#mousehover").hover();
    //how to click after hovering?
    const framespage = page.frameLocator("#courses-iframe") //this will switch to the frame
    
    //if the page is having two locators with the same name where one element is visible and the other is invisible then we can tell playwright to select only the visible element

    await framespage.locator("li a[href*='lifetime-access']:visible").click();
    const textcheck = await framespage.locator(".col-md-8 .text").textContent();
    const subtext = textcheck.split("&")[0];
    console.log(subtext.split("to")[2].trim());
})

test("Screenshot & Visual Testing", async({page})=>
{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice");
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#displayed-text").screenshot({path: 'partialScreenshot.png'}); //this take the screenshot at the object level
    await page.locator("#hide-textbox").click();
    await page.screenshot({path: 'Screenshot.png'});  //this will store the screenshot in a particular path. This will take the screenshot at the page level
    await expect(page.locator("#displayed-text")).toBeHidden();
})

//Visual testing: Take screenshot of a test on day 1 > store it in a place > Take another ss of the test on day 2 > compare the two screenshots for visual comparison
test.only('Visual Test', async({page})=>
{
    //await page.goto("https://flightaware.com/");
    await page.goto("https://google.com");
    expect(await page.screenshot()).toMatchSnapshot('landing.png');
    //this test will fail on the first run because there is not screenshot exist to compare. During the first run it will create a screenshot(here with the name as landng with some random extension name).
    //During the second run, the actual screenshot will be compared with the actual screenshot and it will give the difference if there is any
    //flightaware is having some discrepancies. hence it is not a valid candidate for the visual testing
    //Hence using google.com
})