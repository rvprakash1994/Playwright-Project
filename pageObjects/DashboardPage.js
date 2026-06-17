class DashboardPage
{
    constructor(page)
    {
        this.page = page;
        this.products = page.locator('.card-body');
        this.productsText = page.locator('.card-body b');
        this.cart = page.locator("[routerlink*='cart']");
    }

    async searchProduct(productName)
    {
            const titles = await this.products.allTextContents();
            console.log(titles);
            //ADIDAS ORIGINAL
           const count = await this.products.count();
            for(let i=0; i<count; ++i)
            {
                if(await this.products.nth(i).locator("b").textContent() == productName) //here the scope of the second locator is restricted in the parent locator i.e. products
                    {
                        //add to cart
                        //await page.pause();
                        await this.products.nth(i).locator("text= Add To Cart").click();
                        break;
                        
                    }
            }
    }
    
    async navigateToCart()
    {
        await this.cart.click();
    }
}
module.exports = {DashboardPage};