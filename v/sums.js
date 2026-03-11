
  1//........................
let number = 0;

console.log(`${number} is divisible by:`);

for (let i = 1; i <= number; i++) {
    if (number % i === 0) {
        console.log(i);
    }
}
// 2 //..................................
let num = 12345789;
let reversed = 0;

while (num > 0) {
  let digit = num % 10;   
  reversed = reversed * 10 + digit; 
  num = Math.floor(num / 10); 
}

console.log(reversed);

//  3 //.....................................



function factorial(n) {

    if (n === 0 || n === 1) {
        return 1;
    }

    return n * factorial(n - 1);
}
console.log(factorial(0));


4 //............................................

let arr = [1, 2, 3, 4, 5];
let reversed = [];

for (let i = arr.length - 1; i >= 0; i--) {
  reversed.push(arr[i]);
}

console.log(reversed);

5//...................................
async function sum(a, b) {
  return a + b;
}

sum(3, 7).then(result => {
  console.log(result);
});

//......................
function sum(a, b) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(a + b);
    }, 2000);
  });
}

async function calculate() {
  console.log("Calculating...");
  let result = await sum(20, 30);
  console.log("Sum is:", result);
}

calculate();

//.........................
