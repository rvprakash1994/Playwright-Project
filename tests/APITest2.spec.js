const { test, expect } = require("@playwright/test");

//session storage - this will copy all the logs related to log in and save it in a json fole and we will inject the file into the test which will bypass the login everytime
let webContext;
test.beforeAll(async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto("https://rahulshettyacademy.com/client");
  await page.locator("#userEmail").fill("rvtripathi01@gmail.com");
  await page.locator("#userPassword").fill("Rvtripathi@05");
  await page.locator("[value='Login']").click();
  await page.waitForLoadState("networkidle");
  //we will provide the session storage at the browser context level not at the page context level
  await context.storageState({ path: "state.json" }); //this will create a seperate file in the left side menu which will hold all the details of the login
  webContext = await browser.newContext({ sessionStorage: "state.json" }); //webContext will hold all the information about the session storage logs
}),
  test("Client App Login", async () =>
    //here we do not need to pass the page fixture as the page is created dynamically
    {
      const email = "rvtripathi01@gmail.com";
      const productName = "ZARA COAT 3";
      const page = await webContext.newPage(); //here we will use the
      await page.goto("https://rahulshettyacademy.com/client");
      await page.locator(".card-body b").first().waitFor(); //this will help in getting the page loaded before any other action could be performed
      const titles = await page.locator(".card-body b").allTextContents();
      console.log(titles);
      //zara coat 3
      const count = await products.count();
      console.log(count);
      for (let i = 0; i < count; i++) {
        //Locator chaining will bring down the locator search from entire page to the individual product
        if (
          (await products.nth(i).locator("b").textContent()) === productName
        ) {
          //add to cart
          await products.nth(i).locator("text= Add To Cart").click();
        }
      }
      await page.locator("[routerlink*='cart']").click();
      await page.locator("div li").first().waitFor(); //using this to wait for the page to load
      //using the locator with the pseudo class - new addition check the website
      const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible(); //this locator with check for the tag and the text both
      //isVisible doesn't have the auto-waiting capability
      expect(bool).toBeTruthy();
      await page.locator("text=Checkout").click();
      await page
        .locator("[placeholder*='Country']")
        .pressSequentially("ind", { delay: 150 });
      const dropdown = page.locator(".ta-results");
      await dropdown.waitFor();
      const countryCount = await dropdown.locator("button").count();
      for (let i = 0; i < countryCount; i++) {
        const text = await dropdown.locator("button").nth(i).textContent();
        if (text === " India") {
          await dropdown.locator("button").nth(i).click();
          break;
        }
      }
      console.log(await page.locator("[placeholder*='Country']").inputValue());
      expect(page.locator(".user__name [type='text']").first()).toHaveText(
        email
      );
      await page.locator(".action__submit").click();
      //await page.pause();
      await expect(page.locator(".hero-primary")).toHaveText(
        " Thankyou for the order. "
      );
      const orderId = await page
        .locator(".em-spacer-1 .ng-star-inserted")
        .textContent();
      console.log(orderId);
      await page.locator("button[routerlink*='myorders']").click();
      await page.locator("tbody").waitFor();
      const rows = await page.locator("tbody tr"); //getting the rows only
      for (let i = 0; i < (await rows.count()); ++i) {
        const rowOrderId = await rows.nth(i).locator("th").textContent();
        if (orderId.includes(rowOrderId)) {
          await rows.nth(i).locator("button").first().click();
          break;
        }
      }
      const orderIdDetails = await page.locator(".col-text").textContent();
      console.log("The order id is " + orderIdDetails);
      expect(orderId.includes(orderIdDetails)).toBeTruthy();
    });
