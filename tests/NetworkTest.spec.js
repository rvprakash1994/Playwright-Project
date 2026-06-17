//Test to fake a order response

const { test, expect, request } = require("@playwright/test");

const { APIUtils } = require("./Utils/APIUtils");

const loginPayLoad = {
  userEmail: "rvtripathi01@gmail.com",
  userPassword: "Rvtripathi@05",
};
//here we are defining the payload globally so that we can use it in the code
const orderPayload = {
  orders: [{ country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68" }],
};
const fakePayloadResponse = { data: [], message: "No Orders" }; //definig a fakepayload response

let response;

test.beforeAll(async () => {
  const apiContext = await request.newContext();
  const apiUtils = new APIUtils(apiContext, loginPayLoad);
  response = await apiUtils.createOrder(orderPayload);
});

test("Place the order", async ({ page }) => {
  //To insert the token in the local storage we need to insert a javascript method
  await page.addInitScript((value) => {
    window.localStorage.setItem("token", value);
  }, response.token); //this token argument comes from the previous test. This token value will be injected into the value function
  await page.goto("https://rahulshettyacademy.com/client");
  //INTERCEPTING THE RESPONSE
  await page.route(
    "https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*", //having this * at the end will make this script work any account login
    async (route) => {
      //intercepting the response - API responce ->fakeresponse -> browser -> render data on front end
      const response = await page.request.fetch(route.request()); //this will store the response in the variable
      let body = JSON.stringify(fakePayloadResponse); //converting JS object into JSON
      route.fulfill(
        //fulfill method will send the response back to browser
        {
          response,
          body,
        }
      );
    }
  );

  await page.locator("button[routerlink*='myorders']").click();
  await page.waitForResponse(
    "https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*"
  ); //this will wait for the response to be finished
  console.log(await page.locator(".mt-4").textContent());
});
