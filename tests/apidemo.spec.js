//API Testing
//Get
const {test,expect} = require("@playwright/test");
test("@api get request-retrieve data",async({request})=>{
const response=await request.get("https://jsonplaceholder.typicode.com/users")
expect(response.ok()).toBeTruthy()
const body=await response.json()
expect(body.length).toBeGreaterThan(0)
//console.log(body[0].name)//It display the name of that array
console.log(body[0])//It display the entire array
})

//Post
test("@api post request-create data",async({request})=>{
const response=await request.post("https://jsonplaceholder.typicode.com/users",{
    data:{
        name:"swathi",
        email:"swathiofficial93@gmail.com",
        username:"swathi1993"
    }
})
expect(response.status()).toBe(201)
const responseBody=await response.json()
expect(responseBody.name).toBe("swathi")

})