const {test, expect, request} = require('@playwright/test');
//request exposes API for testing

const {APIUtils} = require('./Utils/APIUtils')

const loginPayLoad = {userEmail: "rvtripathi01@gmail.com", userPassword: "Rvtripathi@05"}
//here we are defining the payload globally so that we can use it in the code
const orderPayload = {orders: [{country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68"}]}

let response;

test.beforeAll( async()=>
{
    const apiContext = await request.newContext();
    const apiUtils = new APIUtils(apiContext, loginPayLoad);
    response = await apiUtils.createOrder(orderPayload);   
   
});

test('Place the order', async({page}) =>
{
    //To insert the token in the local storage we need to insert a javascript method
    await page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, response.token);  //this token argument comes from the previous test. This token value will be injected into the value function
    
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();
    const rows = await page.locator("tbody tr"); //getting the rows only
    for (let i=0; i<await rows.count(); ++i)
    {
        const rowOrderId = await rows.nth(i).locator("th").textContent();
        if(response.orderID.includes(rowOrderId))
        {
            await rows.nth(i).locator("button").first().click();
            break;
        }
    }
    const orderIdDetails = await page.locator(".col-text").textContent();
    //await page.pause();
    console.log("The order id is " + orderIdDetails);
    expect(response.orderID.includes(orderIdDetails)).toBeTruthy();
})