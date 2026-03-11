// let a='string methods in Javascript'

// let fruits='APPLE'

let pens='It is so lovely, dawn-kaleidoscopic within the crack.'

// let  b= 'my name is  '
// let c='  srinivasu ' 



// console.log(a.indexOf ('in'))
// console.log(a.lastIndexOf('m'))
// console.log(fruits.toLowerCase())
// console.log( pens.toUpperCase())
// console.log(b.concat(c))
// console.log(c.length)
// console.log(c.trim())
// console.log(b.trimEnd())
// console.log(b.trim(),c)
// console.log(pens.split(' '))
// console.log(b.startsWith('a'))
// console.log(b.endsWith('s'))
// console.log(b.slice(1,6))
// console.log(b.slice(-1))
// console.log(b.slice(6))
// console.log(b.substring(1,-6))
// console.log(b.includes('vasu'))
// console.log(b.charCodeAt(3))
// console.log(c.repeat(5))
// console.log(c.replace('srinivasu','vasu'))
// console.log(c.replaceAll('srinivasu','vasu'))


//......................................

// let hotelName = "Shelton";
// let acRoomPrice = 3000;    
// let nonAcRoomPrice = 2000;  

// function checking(rooms, roomType, days) {
//     return new Promise((resolve, reject) => {
//         if (rooms > 0) {
//     if (roomType !== "AC" && roomType !== "non-AC") {
//         reject("Invalid room type. Only AC or non-AC available.");
//         return;
//     }
//     let pricePerDay = roomType === "AC" ? acRoomPrice : nonAcRoomPrice;
//   let totalPrice = pricePerDay * days;
//  resolve(
//    `Rooms available at ${hotelName}
// Room Type: ${roomType}
// Per Day Price: ₹${pricePerDay}
// Stay Duration: ${days} days
// Total Price: ₹${totalPrice}
// Check-in Time: 12 PM
// Check-out Time: 11 AM
// Booking available now`
//  );
//  } else {
//   reject("Room not available.");
//  }
//     });
// }

// async function bookRoom(rooms, roomType, days) {
//     try {
//  const result = await checking(rooms, roomType, days);
// } 
// catch (error) {
//   return error;
//     }
// }


// bookRoom( 1,"AC", 3).then(console.log);


// ===============================
// 1️⃣ Base Class (Encapsulation)
// ===============================

class User {
  constructor(name, address) {
    this.name = name;
    this.address = address;
  }

  login() {
    console.log(this.name + " logged in successfully.");
  }
}


// ===============================
// 2️⃣ Inheritance
// ===============================

class Customer extends User {
  constructor(name, address) {
    super(name, address);
    this.cart = [];
  }

  addProduct(product) {
    this.cart.push(product);
    console.log(product.name + " added to cart.");
  }

  removeProduct(productName) {
    this.cart = this.cart.filter(p => p.name !== productName);
    console.log(productName + " removed from cart.");
  }

  viewCart() {
    if (this.cart.length === 0) {
      console.log("Cart is empty.");
      return;
    }

    this.cart.forEach(p =>
      console.log(p.name + " - ₹" + p.price)
    );
  }
}


// ===============================
// 3️⃣ Polymorphism (Payment)
// ===============================

class Payment {
  pay(amount) {
    console.log("Payment of ₹" + amount + " done.");
  }
}

class UPI extends Payment {
  pay(amount) {
    console.log("Paid ₹" + amount + " using UPI.");
  }
}

class Card extends Payment {
  pay(amount) {
    console.log("Paid ₹" + amount + " using Card.");
  }
}


// ===============================
// 4️⃣ Abstraction (Order)
// ===============================

class Order {
  constructor(customer) {
    this.customer = customer;
  }

  calculateTotal() {
    return this.customer.cart.reduce(
      (total, item) => total + item.price,
      0
    );
  }

  placeOrder(paymentMethod) {
    let total = this.calculateTotal();

    if (total === 0) {
      console.log("Cannot place order. Cart is empty.");
      return;
    }

    console.log("\nOrder Placed Successfully!");
    console.log("Customer:", this.customer.name);
    console.log("Address:", this.customer.address);
    console.log("Total Amount: ₹" + total);

    paymentMethod.pay(total);   // Polymorphism
  }
}


// ===============================
// Using the System
// ===============================

// Products
let mobile = { name: "Samsung Mobile", price: 15000 };
let laptop = { name: "HP Laptop", price: 50000 };
let headphones = { name: "Boat Headphones", price: 2000 };

// Create Customer
let customer = new Customer("Srinivas", "Vijayawada");

customer.login();
customer.addProduct(mobile);
customer.addProduct(laptop);
customer.addProduct(headphones);

customer.viewCart();

// Create Order
let order = new Order(customer);

// Choose Payment Method
let payment = new Card();   // Try new UPI()

order.placeOrder(payment);

