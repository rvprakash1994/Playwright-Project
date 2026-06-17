const {test, expect} = require('@playwright/test');
const {POManager} = require('../pageObjects/POManager');
//importing the json file from utils which will provide the input data. but we need to convert the json file to js file
//JSON -> String -> js object
const dataSet = JSON.parse(JSON.stringify(require('../Utils/PlaceorderTestData.json')));

//using the above JSON file we can run the same test with different data sets. in order to create different data sets we need to input the test data in JSON Array format by adding a [] bracket at the ends

//to iterate the test over all the data sets we will write a for loop

for(const data of dataSet)
{ 

    //to differentiate between same test with different data set, we use the below method
test(`e-Commerce Login Test ${data.productName}`, async ({page})=>
{
    const poManager = new POManager(page);
    const loginpage = poManager.getLoginPage();
    await loginpage.goTo();
    await loginpage.validLogin(data.username, data.password);
    //await page.pause();
    const dashboardPage = poManager.getDashboard();
    await dashboardPage.searchProduct(data.productName);
    
    await dashboardPage.navigateToCart();
    
   
    await page.locator("div li").first().waitFor();  //verifies if the page has loaded properly
    const bool = await page.locator('h3:has-text("ADIDAS ORIGINAL")').isVisible();  //checks if the particular product is present or not
    expect(bool).toBeTruthy();
    await page.locator("text=Checkout").click();
    const dropdown1 = page.locator(".input.ddl").first();
    await dropdown1.selectOption("10");
    const dropdown2 = page.locator(".input.ddl").last();
    await dropdown2.selectOption("23");
    await page.locator("input[type='text']").nth(1).fill("0510");
    await page.locator("input[type='text']").nth(2).fill("Rv Tripathi");
    await page.locator("input[type='text']").nth(3).fill("rahulshettyacademy");
    await page.locator("text=Apply Coupon").nth(1).click();
    const couponText = await page.locator("p[style*=color]").textContent();
    console.log(couponText);
    await page.locator("[placeholder*=Country]").pressSequentially("ind");  //pressSequentially will enter the text sequentially
    const dropdown3 = page.locator(".ta-results");
    await dropdown3.waitFor();
    const optionsCount = await dropdown3.locator('[type=button]').count();
    //await page.pause();
    for(let i=0; i<optionsCount; ++i)
    {
        const text = await dropdown3.locator('[type=button]').nth(i).textContent();
        if(text == " India")
        {
            await dropdown3.locator('[type=button]').nth(i).click();
            break;
        }
    }
    //console.log(await page.locator('.ta-results').textContent());
    await expect(page.locator('.user__name [type*=text]').first()).toHaveText(username);
    await page.locator('.action__submit').click();
    await expect(page.locator('.hero-primary')).toHaveText(" Thankyou for the order. ");
    const orderId = await page.locator('.em-spacer-1 .ng-star-inserted').textContent();
    console.log(orderId);
    //await page.pause();
    await page.locator('button[routerlink*=myorders]').click();
    await page.locator('tbody').waitFor();
    const rows = await page.locator('tbody tr');

    for(let i=0; i<await rows.count(); ++i)
    {
        const rowId = await rows.nth(i).locator("th").textContent();
        if(orderId.includes(rowId))
        {
            await rows.nth(i).locator("button").first().click();
            break;
        }
        
    }
});
}