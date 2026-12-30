var a=10
var a=20
console.log(a);

let b="hello"
console.log(b);

const c=33.333
console.log(c);


for(let i=0;i<5;i++){
    console.log(i);
}


function fun() {
    // function body
    a=10
    if(true){
        let a=20
        console.log(a)
    }
    console.log("Function called fun-1");
}
fun();


function fun2(){
    b=-2
    if(true){
        var b=10
        console.log(b)
    }
    console.log("Function called fun-2");
}

fun2();

function fun3(){
    if(true){
        const c=33.33
        console.log(c)
    }
    console.log("Function called fun-3");
}
fun3();


function fun5(){
    console.log("a".replaceAll("a","b"));
}
fun5();


function fun6(){
    console.log("*".repeat(5));
}
fun6();




//functions
function myfun(){
    console.log("Function called myfun");
}
myfun();

console.log(myfun(4,1));
function myfun2(a,b){
    console.log("Function called myfun2");
    return a+b;
    console.log(myfun(4,1));
}
myfun();
//declaration
function myfun10(a,b){
    return a+b;
}
//expression
var myfun11=function(a,b){
    return a+b;
}

//expression
const myfun12=function(a,b){
    return a+b;
}

//arrow function
const myfun13=(a,b)=>{
    return a+b;
}

const add=(a,b)=> a+b;
const sub=(a,b)=> a-b;
console.log(add(10,20));
console.log(sub(20,10));
function fun14(a,b){
    return a+b;
   console.log("Function called fun-14");
}
fun14(10,20);


//array functions
let arr=new Array()

let arr1=[1,2,3,4,5,"hello",true,10.5]
console.log(arr1);

for (let i=0;i<arr1.length;i++){
    console.log(arr1[i]);
}   


for(const i of arr1){
    console.log(i);
}

for(const val of arr1){
    console.log(val);
}

let arr2=[1,2,3,4,5,"hello",true,10.5]
let arr3=[1,2,3,4,5,"hello",true,10.5]

console.log(arr2.concat(arr3));
console.log(arr2.join("-"));


// arr2.push(100)
// console.log(arr2);  
// arr2.pop(2)
// console.log(arr2);
// arr3=arr2.slice(1,4)
// console.log(arr3);
// arr2.splice(1,2)
// console.log(arr2);


// let newArr=[...arr2,...arr3]
// console.log(newArr);

// let newArr2=[...arr2,...arr3,100,200]
// console.log(newArr2);

let newArr3=arr2.filter(val=>val*2)
console.log(newArr3);

let newArray=arr2.map(val=>val*2)
console.log(newArray);


let newArr4=arr2.filter(val=>val%2===0)
console.log(newArr4);

