const {test, expect} = require('@playwright/test');

test.skip('New Locator Test', async ({page})=>
{// special locators
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByLabel("Check me out if you Love IceCreams!").click(); //getbylavel doesn't work with the text box
    await page.getByLabel("Employed").check();
    await page.getByLabel("Gender").selectOption("Male");
    await page.getByPlaceholder("Password").fill("abc123"); //when we are not able to use getbylabel, we use getbyPlaceholder
    await page.getByRole("button", {name: 'Submit'}).click();  //most used and important
    await page.getByText(" The Form has been submitted successfully!.").isVisible();
    await page.getByRole("link", {name: "Shop"}).click(); //if we have multiple links so we need to specify the name
    await page.locator("app-card").filter({hasText: 'Nokia Edge'}).getByRole("button").click();
})

test.skip('e-Commerce Registration Test2', async ({page})=>
{
    const email = "rvtripathi01@gmail.com";
   const productName = 'ZARA COAT 3';
   const products = page.locator(".card-body");
   await page.goto("https://rahulshettyacademy.com/client");
   await page.getByPlaceholder("email@example.com").fill(email);
   await page.getByRole('button',{name:"Login"}).click();
   await page.waitForLoadState('networkidle');
   await page.locator(".card-body b").first().waitFor();
   await page.locator(".card-body").filter({hasText:"ZARA COAT 3"}).getByRole("button",{name:"Add to Cart"}).click();
   await page.getByRole("listitem").getByRole('button',{name:"Cart"}).click(); //listitem is li here, which is a standard way of using it
   //await page.pause();
   await page.locator("div li").first().waitFor();
   await expect(page.getByText("ZARA COAT 3")).toBeVisible();
   await page.getByRole("button",{name :"Checkout"}).click();
   await page.getByPlaceholder("Select Country").pressSequentially("ind");
   await page.getByRole("button",{name :"India"}).nth(1).click();
   await page.getByText("PLACE ORDER").click();
   await expect(page.getByText("Thankyou for the order.")).toBeVisible();
})

test.skip('Pop up validation', async ({page})=>
{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    //await page.goto("https://google.com");
    //await page.goBack();
    //await page.goForward();
    await expect(page.locator('#displayed-text')).toBeVisible();
    await page.locator('#hide-textbox').click();
    await expect(page.locator('#displayed-text')).toBeHidden();
    page.on('dialog', dialog => dialog.accept); //to accept the alerts
    await page.locator('#confirmbtn').click();
    await page.locator('#mousehover').hover();
    const framepage = page.frameLocator('#courses-iframe');
    await framepage.locator('li .new-navbar-highlighter').first().click();
    await page.locator('#name').fill("Ravi");
    await page.locator('#alertbtn').click();
})

