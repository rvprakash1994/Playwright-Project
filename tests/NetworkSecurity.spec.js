const { test, expect, request } = require("@playwright/test");
//in order to do the security test, we are altering the url with a random id number

test("Security Test", async ({ page }) => {
  //check the playwright.dev and read about the route function
  //login and reach orders page
    const email = "rvtripathi01@gmail.com";
    
    const Useremail = page.locator('#userEmail');
    const password = page.locator('#userPassword');
    
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await Useremail.fill(email);
    await password.fill("Rvtripathi@05");
    await page.locator('[value="Login"]').click();
  await page.waitForLoadState("networkidle");
  await page.locator(".card-body b").first().waitFor();
  await page.locator("button[routerlink*='myorders']").click();

  //get the url from the notwork tab before clicling on view
  
  
  await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
    (route) =>
      route.continue({
        url: "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=1122345775434356",
      })
  ); //changing the id by * to make it generalise
  //this means that when you encounter the first url, then continue with the new url
  
  await page.locator("button:has-text('View')").first().click();
  await page.pause();
  //the response of this new url should be an error or unauthorised
  await expect(page.locator(".blink_me")).toHaveText("You are not authorize to view this order");
});
