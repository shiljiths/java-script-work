// function

// function greet(){
//     console.log('hello');
    
// }
// greet()

// function with parameater and Argument

// function greet(name){
//     console.log('hello' + name);
    
// }
// greet('shiljith')

// function sum 

// function sum(a , b){
//     console.log(a + b);
    
// }
// sum(5 , 10)

// function square(a){
//     console.log(a);
    
// }
// square(3)

// default parameater

// function greet(name ='gust'){
//         console.log('hello' + name);
        
// }
// greet()

// function with return value

// function add (a , b){
//     return a + b
// }
// console.log(add(5 ,10));

// var a = 20;
// console.log(a);

// function expression

// const namefun = function(a){
// console.log('hiii');

// }
// namefun()

// const greet = function(lan){
//    return lan
    
// }
// console.log(greet('javasript'));

// const getsquare =function(a){
//     return a * a
// }
// console.log(getsquare(2));

// arrow function

// let hello =()=> 'this is me'
// console.log(hello());

// let hello =()=> {
//     return 'this is me'
// }
// console.log(hello());


// arrow function with parameater

// let greet=(name)=>'hello'+name
// console.log(greet('appu'));

// let greet=name=>'hello'+name
// console.log(greet('appu'));

// anonymous function
// example 1

// const greet = function (){
//     console.log("hello world");

// };
// greet()

// example 2

// const greet = ()=> {
//     console.log("hello world!");
    
// };
// greet();

// Arrow function IIFE(modern style)

// (() => {
//     console.log("Arrow IIFE workd too!");
    
// })();

// callback function

// function mainfunction(callback){
//     callback()
//     console.log('task start');
    
// }
// function greet(){
//     console.log('Hello');

    
// }
// mainfunction(greet)

// setTimeout

// setTimeout(()=>{
//     console.log('task');
    
// }, 3000)

// console.log('first');

// setTimeout(()=>{
//     console.log('second');
    
// },3000)

// console.log('third');

// setInterval(()=>{
//     console.log('hiii');
    
// }, 2000)

// let count = 0;
// let timer = setInterval(() => {
//     count++;
//     console.log("count:", count);


// if (count === 5){
//     clearInterval(timer);
//     console.log("stopped");
        
//     }
    
// },1000);

// function step1(callback) { 
// console.log("Step 1 completed"); 
// callback();
// }
// function step2(callback) { 
//   console.log("Step 2 completed"); 
//   callback();
// }
// function step3(callback) { 
//   console.log("Step 3 completed"); 
//   callback();
// }
// function step4() {
//   console.log("Step 4 completed"); 
// }
// // callback Hell  too many nested callbacks 
// step1(() => {
// step2(() => {
// step3(() => { 
// step4();
// }); 
//   });
//     });

// let arr = [1,2,3,4]
// const result = arr.map((num)=>
//      num + 5
// );
// console.log(result);

// let arr = [10 ,20,30,40]
// const result =arr.map((item)=>(item>= 25? "pass" : "fail"))
// console.log(result);

// let age = 40
// console.log('my age is ', age);
// console.log('my age is ', + age);
// // template literals
// console.log(`my age is ${age}`);

// console.log(
//     `my
//      age is 
//     ${age}`);


// let arr = ["apple","banana","kiwi","mango"]
// let result =arr.map((item , index)=>
// `${index} - ${item}`)
// console.log(result);

// rest parameater

// function test(a,...num){
//     console.log(num);
//     console.log(a);
    
    
// }
// test(1,2,3,4,5,6)

// function myFunc(...args){
   
// let sum = args.reduce((total,item) =>  total +item ,0)
//       console.log(sum);
// }


// myFunc(1,2,3,4,5,6,)

// function myFunc(...args){
//     let sum=args.reduce((total,item)=>total + item,0)
    

//     console.log(sum);
// }
// myFunc(1,2,3,4,5)

// let arr1 =[1,2,3,4]
// let arr2 =[5,6,7,8]
// let arr3 =[9,10,11,]
// let arr4 =[...arr1 ,...arr2, ...arr3]
// console.log(arr4);

// copy Array

// let arr1 = [1,2,3,4]
// let copyarray =[...arr1,20,30,40]
// console.log(copyarray);

// let obj1 = {a:1,b:2}
// let obj2 ={c:3,d:4}
// let obj3 = {...obj1,...obj2}
// console.log(obj3);
