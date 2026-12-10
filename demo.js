let msg="hello";
console.log(msg);
msg=2;
console.log(msg);
let age=20;
console.log(age);

function add(a,b)
{
    return a+b
}
console.log(add(3,4));
console.log(add(3,"4"));//here 4 behave like a string, so it will concatenate

//Object creation

let user ={
    Name:"Bob",
    Age:34
}
user.location="USA";//
console.log(user);