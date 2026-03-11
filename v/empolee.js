let employees = [
    { id: 101, name: "prasad", role: "sales manager", qualification: "MBA", salary: 70000 },
    { id: 102, name: "surekha", role: "UI developer", qualification: "BTech", salary: 50000 },
    { id: 103, name: "vamsi", role: "ux developer", qualification: "BTech", salary: 40000 },
    { id: 104, name: "rohit", role: "front end architect", qualification: "mca", salary: 40000 },
    { id: 105, name: "srinivasu", role: "web designer", qualification: "BTech", salary: 30000 }
];

function addEmployee(id, name, role, qualification, salary) {
    return new Promise((resolve, reject) => {

        let exists = employees.some(emp => emp.id === id);

        if (exists) {
            reject(" Employee ID already exists");
        } else {
            employees.push({ id, name, role, qualification, salary });
            resolve(" New employee added successfully");
        }
    });
}

function creditSalary(months, testDay = 2) {

    const day = testDay;

    if (day === 2) {

        console.log(" Salary Processing Started...\n");

        employees.forEach(emp => {

            let increments = Math.floor(months / 6);  
            let incrementRate = 0.10;
            let totalIncrement = emp.salary * incrementRate * increments;

            let updatedSalary = emp.salary + totalIncrement;

            let pf = updatedSalary * 0.10;
            let creditedAmount = updatedSalary - pf;

            
            emp.salary = updatedSalary;

            console.log(`Employee: ${emp.name}
ID: ${emp.id}
Role: ${emp.role}
Original Salary: ${(updatedSalary - totalIncrement).toFixed(2)}
Increment: ${totalIncrement.toFixed(2)}
Updated Salary: ${updatedSalary.toFixed(2)}
PF (10%): ${pf.toFixed(2)}
Final Credited Amount: ${creditedAmount.toFixed(2)}
---------------------------------------`);
        });

    } else {
        console.log(" Today is not salary credit day.");
    }
}
addEmployee(107, "vasu", "backend developer", "BTech", 60000)
addEmployee(108, "srinu" ,"iu developer","Btech", 45000 )
    .then(res => {
        console.log(res);
        creditSalary(12, 3); 
      

    })
    .catch(err => console.log(err));