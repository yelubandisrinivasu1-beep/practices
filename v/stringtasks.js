// let str = "Srinivasu";
// let vowels = "aeiouAEIOU";
// let result = "";

// for (let char of str) {
//   if (vowels.includes(char)) {
//     result += char;
//   }
// }

// console.log("Vowels:", result);

// //..............................

// let str = "Srinivasu ";

// let reversed = str.split("").reverse().join("");

// console.log(reversed);

// //........................................
// let str = "madam";

// let reversed = str.split("").reverse().join("");

// if (str === reversed) {
//   console.log("Palindrome");
// } else {
//   console.log("Not Palindrome");
// }
// .....................................
// let text = "Life is too short to start your day with broken pieces of yesterday";

// let result = text
//   .split(" ")
//   .map(word => word.charAt(0).toUpperCase() + word.slice(1))
//   .join(" ");

// console.log(result);
// //................................................
// let str = "Rooms available";

// let result = str.replaceAll(" ", "");

// console.log(result);

// //.......................................

// let str = "For my part ";

// let result = str
//   .split("")
//   .filter((char, index, arr) => arr.indexOf(char) === index)
//   .join("");

// console.log(result);

// ..................................................

// let sentence = "It is so lovely dawn-kaleidoscopic within the crack";

// let wordCount = sentence.split(" ").length;

// console.log("Total words:", wordCount);

// .................................................



// let quote = 'TThis life is what you make it. No matter wwhat, you re going to mess up sometimes, its a universal truth. But the good part is you get to decide how you re going to mess it up'
//           function alphabet(str, letter) {

//             let count = 0;
//             for (let ch of str) {

//            if (ch === letter) count++;
//             }
//             return count;

//             }
//             console.log(alphabet(quote, "w"));


            //.............................................................

            let employees = [
    { id: 101, name: "prasad", role: "sales manager", qualification: "MBA", salary: 70000 },
    { id: 102, name: "surekha", role: "UI developer", qualification: "BTech", salary: 50000 },
    { id: 103, name: "vamsi", role: "ux developer", qualification: "BTech", salary: 40000 },
    { id: 104, name: "rohit", role: "front end architect", qualification: "MBA", salary: 40000 },
    { id: 105, name: "prasad", role: "web designer", qualification: "MBA", salary: 30000 }
];


function creditSalaryIfSecondDay(months, testDay= 2) {
    const today =  testDay=2
    

    if (day === 2) {
        console.log("salary processing...\n" )
        employees.forEach(emp => {
            let pf = emp.salary * 0.10;
            let creditedAmount = emp.salary - pf;

           
            let increments = Math.floor(months / 6);
            let incrementRate = 0.05; //
            let totalIncrement = emp.salary * incrementRate * increments;

            let newSalary = emp.salary + totalIncrement;

            console.log(`Salary for ${emp.name} successfully credited!
Original Salary: ₹${emp.salary}
PF Deduction (10%): ₹${pf}
Increment (6-month): ₹${totalIncrement.toFixed(2)}
Salary Credited: ₹${creditedAmount.toFixed(2)}
New Salary: ₹${newSalary.toFixed(2)}
`);
        });
    } else {
        console.log("Today is not the salary credit day. No action taken.");
    }
}


function addEmployee(id, name, role, qualification, salary) {
    return new Promise((resolve, reject) => {
        let exists = employees.some(emp => emp.id === id);

        if (exists) {
            reject("Employee ID already exists ");
        } else {
            employees.push({ id, name, role, qualification, salary });
            resolve("New employee added successfully ");
        }
    });
}


creditSalaryIfSecondDay(12,2);

// addEmployee(106, "ramesh", "backend developer", "btech", 60000)
//     .then(res => console.log(res))
//     .catch(err => console.log(err));