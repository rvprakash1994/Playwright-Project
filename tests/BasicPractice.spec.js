const {test, expect} = require('@playwright/test');
const { text } = require('stream/consumers');

test('Playwright Practice', async ({browser}) =>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.route('**/*.css', route => route.abort())  //this will block the css component of the login screen
    await page.route('**/*.{jpg,png,jpeg}', route => route.abort());  //this will block the images from loading
    const userName = await page.locator("#username");
    const passWord = await page.locator("#password");
    const signIn = page.locator("#signInBtn");
    const cardTitle = page.locator(".card-body a");
    page.on('request', request=>console.log(request.url()));  //this step will be activated whenever there is a request call has been made by the network and we ae printing it in the output
    page.on('response',response => console.log(response.status()))  //this step will be activated whenever there is a request call has been made by the network and we are printing in the output
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
    console.log(await page.title());
    await page.locator("#username").fill("rahulshetty");
    await page.locator("#password").fill("Learning@830$3mK2");
    await page.locator("#terms").click();
    await page.locator("#signInBtn").click();
    console.log(await page.locator("[style*='block']").textContent());
    await expect(page.locator("[style*='block']")).toContainText('Incorrect');
    await userName.fill("");
    await userName.fill("rahulshettyacademy");
    await signIn.click();
   // await page.pause();
    console.log(await cardTitle.first().textContent());
    console.log(await cardTitle.nth(1).textContent());
    const allCardTitles = await cardTitle.allTextContents();
    console.log(allCardTitles);
    console.log(await page.title());

});

test.skip('UI Basics', async ({page}) =>
{
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
    const userName = await page.locator("#username").fill("rahulshetty");
    const passWord = await page.locator("#password").fill("Learning@830$3mK2");
    const documentLink = page.locator("[href*='documents-request']");
    const dropDown = page.locator("select.form-control")
    await dropDown.selectOption("consult");
    //await page.pause();
    
    await page.locator(".radiotextsty").last().click();
    await page.locator("#okayBtn").click(); //to handle the web based pop up
    console.log(await page.locator(".radiotextsty").last().isChecked());
    await expect(page.locator(".radiotextsty").last()).toBeChecked();
    await page.locator("#terms").click();
    await expect(page.locator("#terms")).toBeChecked();
    //await page.locator("#terms").click();
    //expect(await page.locator("#terms").isChecked()).toBeFalsy();  //Since action is performed inside the bracket, hence the await is also inside
    await expect(documentLink).toHaveAttribute("class", "blinkingText");
    await documentLink.click();  //New page is created


});

test.skip('Child Window', async ({browser}) =>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
    const documentLink = page.locator("[href*='documents-request']");
    
    const [newPage] = Promise.all(
        [
    context.waitForEvent('page'),  //listen for new page pending, rejected,fulilled
    await documentLink.click()
]  );  //New page is created

const text = await newPage.locator(".red").textContent();
const arrayText = text.split("@");
const domain = arrayText[1].split(" ")[0];
console.log(domain);
await page.locator("#userName").fill(domain);
console.log(await page.locator("#userName").inputValue());  //get the text of the input value
});

test.skip('Client App Login', async({page}) =>
{
    const email = "rvtripathi01@gmail.com";
    const productName = 'ZARA COAT 3';
    const products = page.locator(".card-body");  //we are storing all the products in a variable
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("#userEmail").fill("rvtripathi01@gmail.com");
    await page.locator("#userPassword").fill("Rvtripathi@05");
    await page.locator("[value='Login']").click();
    await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor(); //this will help in getting the page loaded before any other action could be performed
    const titles = await page.locator(".card-body b").allTextContents();
    console.log(titles);
    //zara coat 3
    const count = await products.count();
    console.log(count);
    for(let i=0; i<count; i++)
    {
        //Locator chaining will bring down the locator search from entire page to the individual product
        if(await products.nth(i).locator("b").textContent() === productName)
        {
            //add to cart
            await products.nth(i).locator("text= Add To Cart").click();
        
        }

    }
    await page.locator("[routerlink*='cart']").click();
    await page.locator("div li").first().waitFor();  //using this to wait for the page to load
    //using the locator with the pseudo class - new addition check the website
    const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible(); //this locator with check for the tag and the text both
    //isVisible doesn't have the auto-waiting capability
    expect(bool).toBeTruthy();
    await page.locator("text=Checkout").click();
    await page.locator("[placeholder*='Country']").pressSequentially("ind", {delay: 150});
    const dropdown = page.locator(".ta-results");
    await dropdown.waitFor();
    const countryCount = await dropdown.locator("button").count();
    for(let i=0; i<countryCount; i++)
    {
        const text = await dropdown.locator("button").nth(i).textContent();
        if(text === " India")
        {
            await dropdown.locator("button").nth(i).click();
            break;
        }
    }
    console.log(await page.locator("[placeholder*='Country']").inputValue());
    expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
    await page.locator(".action__submit").click();
    //await page.pause();
    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    console.log(orderId);
    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();
    const rows = await page.locator("tbody tr"); //getting the rows only
    for (let i=0; i<await rows.count(); ++i)
    {
        const rowOrderId = await rows.nth(i).locator("th").textContent();
        if(orderId.includes(rowOrderId))
        {
            await rows.nth(i).locator("button").first().click();
            break;
        }
    }
    const orderIdDetails = await page.locator(".col-text").textContent();
    console.log("The order id is " + orderIdDetails);
    expect(orderId.includes(orderIdDetails)).toBeTruthy();
    

})