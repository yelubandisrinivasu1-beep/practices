//1...............................
// let str = "vasu ";

// let reversed = str.split("").reverse().join("");

// console.log(reversed);

//.........................

let num = 12345789;
let reversed = 0;

while (num > 0) {
  let digit = num % 10;   
  reversed = reversed * 10 + digit; 
  num = Math.floor(num / 10); 
}

//.........................

function reverse (str){
let reverse = "";
for (let i = str.length-1; i>=0 ; i--){
  reverse += str[i];
}
return reverse;

} 
console.log(reverse("vasu"));

// console.log(reversed);

// console.log(typeof num);


// //2.......................
// let str = "srinivasu";
// let freq = {};
// for (let char of str) {
//   freq[char] = (freq[char] || 0) + 1;
// }
// console.log(freq);

// //3..........................



 function factorial(n) {

    if (n === 0 || n === 1) {
        return 1;
    }

    return n * factorial(n - 1);
}
console.log(factorial(25));




// //.......................................


let Prices = [12000, 15000, 18000, 22000, 30000];

const applyDiscount = (prices) => {
    prices.forEach((price, i) => {
        prices[i] = price - (price * 10 / 100);
    });
};

applyDiscount(Prices);
 console.log(Prices);






//5...................
let arr = [1, 2, 3, 2, 4, 1, 5];

let unique = arr.filter(function(value, index, self) {
    return self.indexOf(value) === index;
});

console.log(unique);

//                                              


//  function factorial(n) {

//     if (n === 0 || n === 1) {
//         return 1;
//     }

//     return n * factorial(n - 1);
// }
// console.log(factorial(25));



        



