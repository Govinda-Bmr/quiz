// let msg = "hel p       ";
// newMsg = msg.trim().toUpperCase();
// console.log(newMsg);

// let name = " Govinda Vishnoi ";
// console.log(name.slice(3));
// console.log(name.slice(2,6));
// console.log(name.slice(8));
// console.log(name.slice(-8));
// console.log(name.indexOf("Govinda"));
// console.log(name.indexOf("s"));
// console.log(name.indexOf("a"));
// console.log(name.indexOf("i"));
// console.log(name.indexOf("t"));
// console.log(name.replace("Govinda","Gopal"));

// let nums = ["gk","bk","sk"];
// nums.splice(1,1,"dk");
// console.log(nums);
// let nums = ( ( Math.random() * 10 ) + 6 );
// let newNums = Math.floor(nums);
// console.log(newNums);
// let Object = {
//     car1:{
//     car: "swifttt",
//     name:"lodu",
//     price:1500000
//     },
//     car2: {
//         car: "scorpppp",
//         name:"chuurututia",
//         price:15000165
//     }
// };
// // console.log(Object["car2"]);
// let nums = [1, 3, 5, 2, 7, 4, 55, 0, 8];
// let number = prompt("Enter a any random number b/w 1-10");
// function greaterElement(arr, value ){
//     for(let i = 0 ; i < arr.length ; i++){
//     if(arr[i] > value){
//         console.log(arr[i]);
//     }
//    }

// }

// console.log(greaterElement(nums, number));
// let mtr = "abcdabcdefgggh";
// function uniqueString(str){
//     let ans = "";
//     for(let i = 0 ; i < str.length ; i++){
//         let charac = str[i];
//         if(ans.indexOf(charac)== -1){
//             ans+= charac;
//         }
       
//     }
//     return ans;
// }
// console.log(uniqueString(mtr));
// let names = ["govind", "soahn lal", "mohit jhutnami", "lahsannn"]

// function lengthOfString(arr){
//     let ans;
//     let length = 0;
//     for(let i = 0 ; i < arr.length ; i++){
//         let currLength = arr[i].length;
//         if(length < currLength){
//             length = currLength;
//             ans = arr[i];

//         }
        
//     }
//     return ans;

// }
// console.log(lengthOfString(names));

// let str = "Mohit jhutnami";
// let count = 0;

// function numberVowels(string){
//     for(let i = 0 ; i < string.length ; i++){
//         let ch = string[i].toLowerCase();
//         if(ch == "a" || ch == "e" || ch == "i" || ch == "o" || ch == "u"){
//             count++;
//         }
//     }
//     return count;
// }
// console.log(numberVowels(str));

// let start = 20;
// let end = 40;

// function randomNumber(start, end){
//     rnum = ((Math.random()*10)+start) + ((Math.random()*10)+
// }
//Qs4.Whatistheoutputofthefollowingcode:letlength=4;functioncallback(){console.log(this.length);
// const object={
//     message:'Hello,World!',
//    lwda : () =>{
//         console.log(this.message);
//     }
// };
// object.lwda();
// let arr = [{
//     name: "Govinda",
//     branch: "Cse",
// },
// { 
//     name: "mohit jhutnami",
//     branch: "pro csee"

// },
// {
//     name:"Sohan Lwaddd",
//     branch: "iit bombay Cse",
// },
// ];

// arr.forEach(function(element) {
//     console.log(element.name);
// });
// let display = function(el){
//     console.log(el.branch);
// }
// // arr.forEach(display);
// for(let i = 0 ; i < arr.length ; i++){
//     console.log(arr[i].branch);
// }
let array = ["govind", "sohani", "jhutnami"];
let newArray = [...array.map(word => word.toUpperCase())];
console.log(newArray);