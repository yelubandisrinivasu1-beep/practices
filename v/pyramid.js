// let n = 10;   // number of rows

// for (let i = 1; i <= n; i++) {
//   let pattern = "";

//   for (let j = 1; j <= i; j++) {
//     pattern += "*";
//   }

//   console.log(pattern);
// }
// //.....................................
// let left = 10;
// for (let i = 1 ; i <= left ; i++){
//     let pattern = "";
//         for (let j =1 ; j <=i;j++){
//             pattern += j +" ";
//         }
//         console.log(pattern);
//     }


//     //.......................

    // let re = 5;

    // for ( let i = re ; i >=1; i--){
    //     let pattern = "";

    //     for (let j = 1; j <=i; j++){
    //         pattern += j + " ";
    //     }
    //     console.log(pattern);
    // }

    //............................
    // let py = 4;
    // let num = 1
    // for (let i = 1; i <= py; i++){
    //  let PRINT ="";
    //  for (let j = 1; j <= i; j++){
    //     PRINT += num;
    //     num++;
    //  }
    //  console.log(PRINT);
    // }
//.................................
// let pal = 10;

// for (let i =1; i<= pal; i++){
//     let pattern = "";

// for (let s = 1; s <= pal - i; s++) {
//      pattern += " ";
    
//   }
//     for (let j = 1; j <= i; j++) {
//     pattern += j;

// }
//   for (let k = i - 1; k >= 1; k--) {
//     pattern += k;
//   }
// console.log(pattern);
// }


//....................

// class LeftPyramid {

//   constructor(rows) {
//     this.rows = rows;  
//   }

//   printPyramid() {
//     for (let i = 1; i <= this.rows; i++) {
//       let pattern = "";

//       for (let j = 1; j <= i; j++) {
//         pattern += "*";
//       }

//       console.log(pattern);
//     }
//   }
// }

// let pyramid1 = new LeftPyramid(5);

// pyramid1.printPyramid();
//..........................

class LeftReverseNumberPyramid {

  constructor(rows) {
    this.rows = rows;
  }

  printPyramid() {
    for (let i = this.rows; i >= 1; i--) {
      let pattern = "";

      for (let j = 1; j <= i; j++) {
        pattern += j + " ";
      }

      console.log(pattern);
  
    }
  }
}

let pyramid = new LeftReverseNumberPyramid(10);

// Method Call
pyramid.printPyramid();

// //...............................

// class LeftNumberPyramid {

//   constructor(rows) {
//     this.rows = rows;  
//   }

//   printPyramid() {
//     for (let i = 1; i <= this.rows; i++) {
//       let pattern = "";

//       for (let j = 1; j <= i; j++) {
//         pattern += j;
//       }

//       console.log(pattern);
//     }
//   }
// }

// let pyramid = new LeftNumberPyramid(5);


// pyramid.printPyramid();

// //...............................

// class ContinuousNumber {


//   constructor(rows) {
//     this.rows = rows;
//   }

//   printPyramid() {
//     let num = 1;

//     for (let i = 1; i <= this.rows; i++) {
//       let pattern = "";

//       for (let j = 1; j <= i; j++) {
//         pattern += num;
//         num++;
//       }

//       console.log(pattern);
//     }
//   }
// }

// let pyramid = new ContinuousNumber(4);

// pyramid.printPyramid();

// //..............................

// class PalindromePyramid {

//   constructor(rows) {
//     this.rows = rows;
//   }

//   printPyramid() {

//     for (let i = 1; i <= this.rows; i++) {
//       let pattern = "";

//       for (let s = 1; s <= this.rows - i; s++) {
//         pattern += " ";
//       }

//       for (let j = 1; j <= i; j++) {
//         pattern += j;
//       }

//       for (let k = i - 1; k >= 1; k--) {
//         pattern += k;
//       }

//       console.log(pattern);
//     }
//   }
// }

// let pyramid = new PalindromePyramid(5);

// pyramid.printPyramid();

//...............................


// function findGCD(num1, num2) {

//   while (num2 != 0) {
//     let remainder = num1 % num2;  
//     num1 = num2;                 
//     num2 = remainder;            
//   }

//   return num1; 
// }

// function findLCM(num1, num2) {
//   let gcd = findGCD(num1, num2);   
//   let lcm = (num1 * num2) / gcd;  
//   return lcm;
// }

// let number1 = 20;
// let number2 = 30;


// let gcdValue = findGCD(number1, number2);
// let lcmValue = findLCM(number1, number2);


// console.log("GCD is: " + gcdValue);
// console.log("LCM is: " + lcmValue);
