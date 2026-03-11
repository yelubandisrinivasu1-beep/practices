// let age = 19;  

// if (age <= 18) {
//   console.log("not eligible for driving licence.");
// } else {
//   console.log(" eligible for driving licence..");
// }


// let marks =36;
// let attendance=75;

// if(marks <=34&& attendance<=74){
//   console.log("fail");
// } else {
//   console.log("pass");
// }


// 

// function square(num) {
//   return num * num;
// }

// console.log(square(5));

// function square (num){
//   return ((num*num));
// }
// console.log(square(66))

// let a = 112;

// let b = 211;

// if (a<b){
//   console.log(a);

// }
// else {
//   console.log(b)
// }

// let a=5;

// let b=6;

// let operator = "+"

// switch (operator){

//   case "+":
//   console.log(a+b);
// //   break;
   
//   case "-":
//   console.log(a-b);
//   break;

//   case "*":
//   console.log(a*b);
//   break;


//   case "/":
// console.log(a/b);
// break;

// default :

// console.log("invalid operator")

// }

//  function odd (num){
//     return num % 2===1  
// }
// console.log(odd(8));
// console.log(odd(10));
// console.log(odd(9));
// console.log(odd(-9))

// let marks = 30;

// let result = (marks >= 35) ? "Pass" : "Fail";

// console.log(result);


// let billAmount = 100;  

// let status = (billAmount === 0) ? "Paid" : "Due";

// console.log(status);

//...........................
let users = [];

function signup(username) {
  return new Promise((resolve, reject) => {

    setTimeout(() => {

      if (users.includes(username)) {
        reject("You already have an account");
      } else {
        users.push(username);
        resolve("Signup successful. Login success!");
      }

    }, 1000);

  });
}

async function registerUser() {
  try {
    let result = await signup("Srinivasu"); 
    console.log(result);
  } catch (error) {
    console.log(error);
  }
}

registerUser();

















