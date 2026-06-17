const {test, expect} = require('@playwright/test');

test.skip('calendar validation', async ({page})=>
{
    const Monthnumber = "10";
    const date = "5";
    const year = "2030";
    const expectedlist = [Monthnumber, date, year];
    await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers");
    await page.locator(".react-date-picker__calendar-button").click();  //select the edit box
    await page.locator(".react-calendar__navigation__label__labelText").click();  //go for month selection
    await page.locator(".react-calendar__navigation__label__labelText").click();  //go for year selection
    await page.getByText(year).last().click();  //selects the year
    await page.locator(".react-calendar__year-view__months__month").nth(Number(Monthnumber)-1).click();   //first get the common locator for all the months as the months are mentioned in text format and our requirement is number
    //Number(Monthnumber) will convert the string to number
    await page.locator("//abbr[text()='"+date+"']").click();  //selects the date //writing xpath here
    const input = page.locator(".react-date-picker__inputGroup .react-date-picker__inputGroup__input");  //taking the common locator
    for(let i=0; i< await input.count(); ++i)
    {
        const value = await input.nth(i).inputValue();
        expect(value).toEqual(expectedList[i]);
    }

});

