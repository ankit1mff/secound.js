console.log("hello ankit")
let a=5
let b=4
let c="5"
console.log("a+b=",a+b)
console.log("a-b=",a-b)
console.log("a*b=",a*b)
console.log("a++=",a++)
console.log("--a=",--a)
// assiment operater
a+=4
console.log("a+=",a)
console.log("5==4",a==b)
console.log("5!==4",a!==b)
console.log("5==='5'",a===c)
console.log("5!=='5'",a!==c)


// conditional statment


let age=19
if(age>=18){
    console.log("you are adult");
}

if(age<=18){
    console.log("you are not adult");
}

let mode="light"
let colour;

if(mode==="dark"){
    colour="bright"
}else{
    colour="dark"
}
console.log(colour);

let birth=2006
let result = birth<=2007?"adult":"not adult";
console.log(result);

let Fullname= prompt("enter your name ")
console.log(Fullname)