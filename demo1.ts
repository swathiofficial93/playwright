let msg1: string = "hello";
console.log(msg1);
//msg1=2;
//console.log(msg1);
let age1: number = 20;
console.log(age1);
let isActive: boolean = true;
console.log(isActive);
let numArray : number[]=[1,2,3];
console.log(numArray);

let data: any="good morning";//if we declare as any, we can give any data.
console.log(data);
data=42;
console.log(data);
data=[2,4,5];
console.log(data);

function add1(a:number,b:number):number{ //here data type of the function value also need to mention
    return a+b;
}
console.log(add1(3,4));
//console.log(add1(3,"4"));//this is not possible in ts

//object creation

let user:{Name:string,Age:number}={Name:"Bob",Age:34};
//user:{location:string}={location:"USA"};//this assignantion is not possible
console.log(user);
export{};
