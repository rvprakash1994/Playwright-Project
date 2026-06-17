class APIUtils
{
    constructor(apiContext,loginPayLoad)
    {
        this.apiContext = apiContext;
        this.loginPayLoad = loginPayLoad;
    }

    async gettoken()
    {
        const loginResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",  //this will make thepost call
               { 
                data: this.loginPayLoad
            })
            //grabbing the json response
           const loginResponseJSON = await loginResponse.json();
           const token = loginResponseJSON.token;  //here the object is the loginResponse JSON
           console.log("The token is "+token);
           return token;
    }

    async createOrder(orderPayload)
    {
        let response = {};
        response.token = await this.gettoken();
        const orderResponse =  await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
    {
        data : orderPayload,
        headers : {
                        'Authorization' :  response.token, 
                        'Content-Type' : 'application/json'
                  }
    });

    const orderResponseJSON = await orderResponse.json();
    console.log(orderResponseJSON);
    const orderID = orderResponseJSON.orders[0]
    response.orderID = orderID
    return response;
    }

}
module.exports = {APIUtils};