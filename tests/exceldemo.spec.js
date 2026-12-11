const { test,expect} = require("@playwright/test");

test("Excel edit-upload", async ({ page }) => {

    await page.goto("https://selenium.qabible.in/index.php");
    await page.locator(".nav-item").nth(3).click();
    await page.locator(".list-group-item").nth(3).click();
    const downloadPromise = page.waitForEvent("download"); // Start listening for download
    await page.locator(".dt-button.buttons-excel.buttons-html5").click(); // Click Excel
    const download = await downloadPromise; // Capture download
    console.log("File name:", download.suggestedFilename());
    await download.saveAs("C:/Users/MSI/Downloads/" + download.suggestedFilename()); // Download the Excel file
    writeExcelFile("C:/Users/MSI/Downloads/Obsqura Testing.xlsx","Cara Stevens","32")
})

const ExcelJS=require("exceljs")
async function writeExcelFile(filepath,selectValue,changeValue)
{
    const workBook=new ExcelJS.Workbook()//creation of workbook object
    await workBook.xlsx.readFile(filepath)//read excel file
    const workSheet=workBook.getWorksheet("Sheet1")//Access sheet inside workbook
    let output=await readExcelFile(workSheet,selectValue)
    let cell=workSheet.getCell(output.row,output.col+3)
    cell.value=changeValue
    await workBook.xlsx.writeFile(filepath)
    console.log("Filed edited")
}
async function readExcelFile(workSheet,selectValue)
{
    let output={row:-1,col:-1}
    workSheet.eachRow((row,rownumber)=>{ //read each row
        row.eachCell((cell,colnumber)=>{ //read each cell
            //console.log(cell.value) //print each cell values
            if(cell.value===selectValue){
                output.row=rownumber
                output.col=colnumber
            }

        })
    })
    return output
}

test("Upload edited",async({page})=>{
await page.waitForTimeout(5000); // Wait 5 seconds before upload
// Navigate to File Upload page
await page.goto("https://the-internet.herokuapp.com/upload");
// Select the edited Excel file
await page.locator("#file-upload").setInputFiles("C:/Users/MSI/Downloads/Obsqura Testing.xlsx");
// Click Upload
await page.locator("#file-submit").click();
await expect(page.locator("h3")).toHaveText("File Uploaded!");
console.log("Edited File Uploaded successfully")
//await page.pause()
})











/*const { test } = require("@playwright/test");
const fs = require("fs");
const path = require("path");

test("Excel edit-upload", async ({ page }) => {

    await page.goto("https://selenium.qabible.in/index.php");
    await page.locator(".nav-item").nth(3).click();
    await page.locator(".list-group-item").nth(3).click();
    const downloadPromise = page.waitForEvent("download");
    await page.locator(".dt-button.buttons-excel.buttons-html5").click();
    const download = await downloadPromise;
    const folderPath = "C:/Users/MSI/Downloads";
    const originalFileName = download.suggestedFilename();

    const parsedFile = path.parse(originalFileName);
    let fileName = originalFileName;
    let counter = 1;

    while (fs.existsSync(path.join(folderPath, fileName))) {

        fileName = parsedFile.name + " (" + counter + ")" + parsedFile.ext;
        counter++;

    }

    const filePath = path.join(folderPath, fileName);
    console.log("Saving file:", fileName);
    await download.saveAs(filePath);
});*/

