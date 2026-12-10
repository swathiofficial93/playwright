//import exceljs
const ExcelJS=require("exceljs")
async function writeExcelFile(filepath,selectValue,changeValue)
{
    const workBook=new ExcelJS.Workbook()//creation of workbook object
    await workBook.xlsx.readFile(filepath)//read excel file
    const workSheet=workBook.getWorksheet("Sheet1")//Access sheet inside workbook
    let output=await readExcelFile(workSheet,selectValue)
    let cell=workSheet.getCell(output.row,output.col+2)
    cell.value=changeValue
    await workBook.xlsx.writeFile(filepath)
    console.log("Value Changed")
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
writeExcelFile("C:/Users/MSI/Downloads/Obsqura Testing.xlsx","Bradley Greer","NewYork")
