// //class
// class House {
//   constructor(color, rooms) {
//     this.color = color;
//     this.rooms = rooms;
//   }
// }

// let house1 = new House("Blue", 3);
// console.log(house1);
// //..........2.........
// class Employee {
//     constructor(id, name, role, salary) {
//         this.id = id;
//         this.name = name;
//         this.role = role;
//         this.salary = salary;
//     }

//     getDetails() {
//         console.log(`ID: ${this.id}`);
//         console.log(`Name: ${this.name}`);
//         console.log(`Role: ${this.role}`);
//         console.log(`Salary: ${this.salary}`);
//     }
// }

// let emp5 = new Employee(101, "prasad", "sales manager", 70000);
// emp5.getDetails();

// //.............................................................
// // Encapsulation
class ATM {
  #balance = 10000;

  withdraw(amount) {
    if (amount <= this.#balance) {
      this.#balance -= amount;
      console.log("Withdraw successful");
    } else {
      console.log("Insufficient balance");
    }
  }
}

let user = new ATM();
user.withdraw(2000);
// //........2..................
class Employee {
    salary;  

    constructor(name, salary) {
        this.name = name;
        this.salary = salary;
    }

    getSalary() {
        return this.salary;
    }
}

let emp1 = new Employee("surekha", 50000);

console.log(emp1.getSalary());

//...............................................
// polymorphism

class Employee {
    work() {
        console.log("Employee working");
    }
}

class Developer extends Employee {
    work() {
        console.log("Developer coding");
    }
}

class Manager extends Employee {
    work() {
        console.log("Manager managing team");
    }
}

let emp2 = new Developer();
let emp3 = new Manager();

emp2.work();
emp3.work();

//  //......................................................
// // abstraction
// class Car {
//   start() {
//     console.log("Car started");
//   }
// }

// let myCar = new Car();
// myCar.start();

//.................2..............

 class Employee {
    constructor(name, salary) {
        this.name = name;
        this.salary = salary;

    }

    increaseSalary(percent) {
        this.salary += this.salary * (percent / 100);
        console.log("Salary updated");
    }
}

let emp4 = new Employee("vamsi", 40000);
emp4.increaseSalary(50);
console.log(emp4.salary);
// //.....................3.......

// function startCar() {
//     function checkEngine() {
//         console.log("Checking engine...");
//     }

//     function fuelCheck() {
//         console.log("Checking fuel...");
//     }

//     checkEngine();
//     fuelCheck();
//     console.log("Car Started 🚗");
// }

// startCar();

// //..........................
// //inheritance
class Father {
  house() {
    console.log("Father owns a house");
  }
}

class Son extends Father {}

let child = new Son();
child.house();

// //...............2................
class Employee {
    constructor(name) {
        this.name = name;
    }

    login() {
        console.log(this.name + " logged in");
    }
}

class Developer extends Employee {
    writeCode() {
        console.log(this.name + " is writing code");
    }
}

let dev1 = new Developer("rohit");

dev1.login();
dev1.writeCode();