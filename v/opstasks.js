

class User {
  constructor(name, address) {
    this.name = name;
    this.address = address;     
  }

  login() {                
    console.log(this.name + " logged in successfully.");
  }
}

class Customer extends User { 
  constructor(name, address) {
    super(name, address);
    this.cart = [];            
  }

  addItem(item) {
    this.cart.push(item);
    console.log(item.name + " added to cart.");
  }

  removeItem(itemName) {
    this.cart = this.cart.filter(item => item.name !== itemName);
    console.log(itemName + " removed from cart.");
  }

  viewCart() {
    if (this.cart.length === 0) {
      console.log("Cart is empty.");
      return;
    }

    this.cart.forEach(item =>
      console.log(item.name + " - ₹" + item.price)
    );
  }
}


class Payment {
  pay(amount) {                
    console.log("Payment of ₹" + amount + " processed.");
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

class Order {
  constructor(customer) {
    this.customer = customer;
     this.discountPercentage = 10;
  }

  calculateTotal() {       
    return this.customer.cart.reduce(
      (sum, item) => sum + item.price,
      0
    );
  }
  applyDiscount(total) {
    let discount = (total * this.discountPercentage) / 100;
    return {
      discountAmount: discount,
      finalAmount: total - discount
    };
  }

  placeOrder(paymentMethod) {
    let total = this.calculateTotal();

    if (total === 0) {
      console.log("Cart is empty. Cannot place order.");
      return;
    }
     let { discountAmount, finalAmount } = this.applyDiscount(total);

    console.log("\nOrder placed successfully!");
    console.log("Customer:", this.customer.name);
    console.log("Address:", this.customer.address);
    console.log("Total Amount: ₹" + total);
    console.log("Discount (10%): ₹" + discountAmount);
    console.log("Final Amount: ₹" + finalAmount);

    paymentMethod.pay(total); 
  }
}

let chicken = { name: "Chicken Biriyani", price: 220 };
let mutton = { name: "Mutton Biriyani", price: 320 };
let fish = {name:"fish fry", price : 199}


let customer = new Customer("Srinivas", "Rajahmundry");

customer.login();            
customer.addItem(chicken);
customer.addItem(mutton);
customer.addItem(fish);
customer.viewCart();

let order = new Order(customer);


let payment = new UPI();     

order.placeOrder(payment);

//....................................

//  class user {
//   constructor( name, address){
//     this.name = name; 
//     this.address = address;
//   }
//   login() {
//     console.log(this.name + "logged successfully");
//   }
//  }

//  class Customer extends user {
//   constructor(name, address){
//     super(name, address);
//     this.cart = [];
//   }
//   addProduct(product) {
//     this.cart.push(product);
//     console.log(product.name + "added to cart.");

//   }
//   removeProduct(productName){
//     this.cart = this.cart.filter(p=> p.name !== productName);
//     console.log(productName + "removed from card.");
//   }
//   viewCart() {
//     if (this.cart.length === 0) {
//       console.log("Cart is empty.");
//       return;
//     }

//     this.cart.forEach(p =>
//       console.log(p.name + " - ₹" + p.price)
//     );
//   }
//  }
//  class Payment {
//   pay(amount) {
//     console.log("Payment of ₹" + amount + " done.");
//   }
// }

// class UPI extends Payment {
//   pay(amount) {
//     console.log("Paid ₹" + amount + " using UPI.");
//   }
// }

// class cart extends Payment {
//   pay(amount) {
//     console.log("Paid ₹" + amount + " using Card.");
//   }
// }
// class Order {
//   constructor(customer) {
//     this.customer = customer;
//      this.discountPercentage = 10;
//   }

//   calculateTotal() {       
//     return this.customer.cart.reduce(
//       (sum, item) => sum + item.price,
//       0
//     );
//   }
//   applyDiscount(total) {
//     let discount = (total * this.discountPercentage) / 100;
//     return {
//       discountAmount: discount,
//       finalAmount: total - discount
//     };
//   }

//   placeOrder(paymentMethod) {
//     let total = this.calculateTotal();

//     if (total === 0) {
//       console.log("Cart is empty. Cannot place order.");
//       return;
//     }
//      let { discountAmount, finalAmount } = this.applyDiscount(total);

//      console.log("\nOrder placed successfully!");
//     console.log("Customer:", this.customer.name);
//     console.log("Address:", this.customer.address);
//     console.log("Total Amount: ₹" + total);
//     console.log("Discount (10%): ₹" + discountAmount);
//     console.log("Final Amount: ₹" + finalAmount);

//     paymentMethod.pay(finalAmount); 
//   }
// }
// let mobile = { name: "Samsung Mobile", price: 15000 };
// let laptop = { name: "HP Laptop", price: 50000 };
// let headphones = { name: "Boat Headphones", price: 2000 };

// let customer = new Customer("srinivasu", "rajahmundry");

// customer.login();
// customer.addProduct(mobile);
// customer.addProduct(laptop);
// customer.addProduct(headphones);

// console.log("\nCart Before Removing:");
// customer.viewCart();
// customer.removeProduct("HP Laptop");

// console.log("\nCart After Removing:");
// customer.viewCart();

// let order = new Order(customer);

// let payment = new cart();

// order.placeOrder(payment);