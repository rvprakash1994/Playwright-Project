const {test, expect} = require('@playwright/test');  // importing an annotation from the JARS which will help in automation of our scenarios
const { text } = require('stream/consumers');

//test annotation takes two arguments
test.skip('First Playwright test', async ({browser}) => //here we are using the browser fixture.  it will enable the browser to be used across all the tests
{   //details of the required bowser will taken from the configuraton file
    //playwright code
    //JS is asynchronous. It will try to execute all the steps at the same time. in order to avoid the execution at the same time then we need to write await keyword before every step
    //the await gets activated only when the functions has async keyword. Hence await and async comes together
    //step1
    //await
    //step2
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://www.google.com");
    console.log(await page.title());
});

test.skip('Second Playwright test', async ({page}) =>  //if we are using the page fixture then we do not need to use the browser way. we can directly open the page
{
    await page.goto("https://www.amazon.co.uk");
    //Assertions
    console.log(await page.title());
    await expect(page).toHaveTitle("Amazon.co.uk: Low Prices in Electronics, Books, Sports Equipment & more");
});

test('Third Playwright Test', async ({page})=>
{
    const userName = page.locator('#username');
    const signIn = page.locator('#signInBtn');
    const cardTitles = page.locator('.card-body a');  //using parent child traverse
    const documentLink = page.locator('[href*=documents-request]');

    await page.route('**/*.css', route => route.abort())

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
    console.log(await page.title());
    //css, xpath
    await page.locator('#username').fill("learning")
    await page.locator("[type='password']").fill("learning");
    await page.locator('#signInBtn').click();
    console.log(await page.locator("[style*='block']").textContent());
    await expect(page.locator("[style*='block']")).toContainText('Incorrect');
    await userName.fill("");  //to clear the existing content
    await userName.fill("rahulshettyacademy");
    await signIn.click();

    //dropdown
   //const dropdown = page.locator("select.form-control");
   //await dropdown.selectOption("consultant");
   //await page.pause; //this will pause the execution before closing the browser
   
   await page.locator(".radiotextsty").last().click();
    //await page.pause();
   //assertion to check the radio button
   console.log(await page.locator(".radiotextsty").last().isChecked());
   //await expect(page.locator(".radiotextsty").last()).isChecked();
   await page.locator("#terms").click();
   await expect(page.locator("#terms")).toBeChecked();
   await page.locator("#terms").uncheck();
   //expect(await page.locator("#terms").isChecked()).toBeFalsy(); //Since action is performed inside the bracet, hence the await is also inside
   //await should be used where the action is being performed

   //to validate the blinking text we have a seperate class class as blinkingText
   await expect(documentLink).toHaveAttribute("class", "blinkingText");


//await page.pause();
   await signIn.click();
    //console.log(await cardTitles.first().textContent());
    console.log(await cardTitles.nth(1).textContent());
    const allTitles = await cardTitles.allTextContents();  //allTextContent will not wait for the elements to be visible
   console.log(allTitles);
})


test.skip('Child Window Playwright Test', async ({browser})=>
{

    const context = await browser.newContext();
    const page = await context.newPage();
    const userName = page.locator('#username');
    const documentLink = page.locator('[href*=documents-request]');
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    
// javaSript will iterate through the promise array untill all the actions are completed. This is done to ensure the asynchronous actions are performed without using await
    const [newPage]=await Promise.all([
    context.waitForEvent('page'),
    documentLink.click(),])

    const text = await newPage.locator(".red").textContent();
    const arrayText = text.split("@");
    const domain = arrayText[1].split(" ")[0];

    console.log(domain);
    await userName.fill(domain);
    await userName.textContent();



})


