const {test, expect} = require('@playwright/test');

test.skip('e-Commerce Registration Test', async ({page})=>
{
    const firstName = page.locator('#firstName');
    const lastName = page.locator('#lastName');
    const email = page.locator('#userEmail');
    const mobile = page.locator('#userMobile');
    const password = page.locator('#userPassword');
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator('.btn1').click();
    await firstName.fill("Ravi");
    await lastName.fill("Tripathi");
    await email.fill("rvtripathi01@gmail.com");
    await mobile.fill("1223334444");
    const dropdown = page.locator(".custom-select");
    await dropdown.selectOption("Engineer");
    await page.locator('[value="Male"]').click();
    await password.fill("Rvtripathi@05");
    await page.locator('#confirmPassword').fill("Rvtripathi@05");
    await page.locator('input[type="checkbox"]').click();
    await page.locator('#login').click();
    await page.locator('.btn').click();

});

test('e-Commerce Login Test', async ({page})=>
{
    const email = "rvtripathi01@gmail.com";
    const productName = "ADIDAS ORIGINAL"
    const Useremail = page.locator('#userEmail');
    const password = page.locator('#userPassword');
    const products = page.locator('.card-body');
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await Useremail.fill(email);
    await password.fill("Rvtripathi@05");
    await page.locator('[value="Login"]').click();
    await products.first().waitFor();
    const titles = await page.locator('.card-body b').allTextContents();
    console.log(titles);
    //ADIDAS ORIGINAL
   const count = await products.count();
    for(let i=0; i<count; ++i)
    {
        if(await products.nth(i).locator("b").textContent() == productName) //here the scope of the second locator is restricted in the parent locator i.e. products
            {
                //add to cart
                await products.nth(i).locator("text= Add To Cart").click();
                break;
            }
    }
    await page.locator("[routerlink*='cart']").click();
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
    await expect(page.locator('.user__name [type*=text]').first()).toHaveText(email);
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