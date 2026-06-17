const ExcelJs = require('exceljs');  //we are importing the dependency
const {test, expect} = require('@playwright/test'); 
//this is used to read XLXS & JSON files 

async function writeExcel(searchText, replaceText, change, filePath)
{
//we are creating an object of the class
const workbook = new ExcelJs.Workbook();
await workbook.xlsx.readFile(filePath)
const worksheet = workbook.getWorksheet('Sheet1'); // we are giving information of the sheet
const output = await readExcel(worksheet, searchText);
const cell = worksheet.getCell(output.row,output.column+change.columnChange);  //we can also hardcode the coordinates but we are using a variable which makes the script more dynamic
cell.value = replaceText; //this will replace the content of the cell with this new value
await workbook.xlsx.writeFile(filePath)
}

async function readExcel(worksheet, searchText)
{
    let output = {row:-1,column:-1};  //we are using this variable to avoid any hardcoding
    worksheet.eachRow((row,rownumber)  =>
{
    row.eachCell( (cell,columnumber) =>
    {
        
        if(cell.value == searchText)
        {
            output.row = rownumber;
            output.column = columnumber;
        }

    }  )

})
return output;
}

//writeExcel("iPhone", "Republik", "/Users/Ravi/Downloads/Excel JS Test Data.xlsx");  //here we are sending all the values as parameters

//update mango price to 350

//writeExcel("Mango", "350", {rowChange:0, columnChange:2}, "/Users/Ravi/Downloads/Excel JS Test Data.xlsx");  //here we are sending all the values as parameters

test.only('upload download excel validation', async ({page}) =>
{
    const textSearch = 'Mango';
    const updateValue= 355
    await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html")
    //to tell playwright to wait till the file is downloaded
    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', {name: 'Download'}).click();
    await downloadPromise;
    await page.pause();
    //we are calling the function to update and upload the file
    await writeExcel(textSearch, updateValue, {rowChange:0, columnChange:2}, "/Users/Ravi/Downloads/download.xlsx");  //here we are sending all the values as parameters
    await page.locator("#fileinput").click();
    //the upload file sits in windows explorer and outside the browser so it is out of bounds for playwright. So playwright provide an inbuilt function
    await page.locator("#fileinput").setInputFiles("/Users/Ravi/Downloads/download.xlsx");
    await page.getByText(textSearch);
    //to get the price of mango
    const textlocator = page.getByText(textSearch);
    const desiredRow = await page.getByRole('row').filter({has :textlocator});
    await expect(desiredRow.locator("cell-4-undefined")).toContainText(updateValue);
} )