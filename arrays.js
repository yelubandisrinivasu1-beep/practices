// // let dmartBill = [499, 799, 299, 199 ,123, 199,];

// // let totalAmount = dmartBill.reduce((total, price) => total + price, 0);
// // console.log("Total Bill:", totalAmount);
// //......................................
// // let dmartBill = [499, 799, 299, 199, 799, 123,463, 1230];

// // let product = dmartBill.find(price => price === 500);

// // let totalAmount = dmartBill.reduce((total, price) => total + price, 0);

// // console.log("Found Product Price:", product);
// // console.log("Total Bill:", totalAmount);
// //...................................................
// // let amazon = [
// //   { name: "Mobile", price: 12000 },
// //   { name: "Laptop", price: 55000 },
// //   { name: "Headphones", price: 2000 },
// //   { name: "TV", price: 40000 }
// // ];

// // let expensiveProducts =amazon.filter(p => p.price > 10000);

// // console.log(expensiveProducts);

// //............................................................
// //MAP FIND REDUCE  

// // let items = [120, 80, 250, 500, 35];


// // let discPrices = items.map(p => p * 0.90); // 10% discount


// // let gst = 0.05;
// // let finalPrices = discPrices.map(p => p * (1 + gst));

// // console.log("Discounted Prices:", discPrices);
// // console.log("Final Prices (with GST):", finalPrices);


// // let premium = finalPrices.find(p => p > 200);

// // console.log("First Premium Item (After Discount & GST):", premium);


// // let total = finalPrices.reduce((sum, p) => sum + p, 0);

// // console.log("Total Cost After Discount & GST:", total);


// //..................................

// // let sales = [
// //   { customer: 'Srinivas', vegetable: 'Tomato', quantity: 5, price: 30 }, 
// //   { customer: 'Vamsi', vegetable: 'Potato', quantity: 10, price: 20 }, 
// //   { customer: 'Rohit', vegetable: 'Carrot', quantity: 7, price: 25 } 
// // ];

// // let totalSales = sales.reduce((sum, sale) => sum + (sale.quantity * sale.price), 0);
// // console.log("Total Sales (Sync):", totalSales);


// // function fetchUpdatedPrices() {
// //   return new Promise(resolve => {
// //     setTimeout(() => {
    
// //       let updatedSales = sales.map(sale => {
// //         return {
// //           ...sale,
// //           price: sale.price * 1.05 
// //         };
// //       });
// //       resolve(updatedSales);
// //     }, 1000); 
// //   });
// // }


// // fetchUpdatedPrices().then(updatedSales => {
// //   console.log("Updated Sales (Async):", updatedSales);
  

// //   let newTotal = updatedSales.reduce((sum, sale) => sum + (sale.quantity * sale.price), 0);
// //   console.log("New Total Sales (Async):", newTotal);
// // });
// //.......................................................


// let mobile = {
//   name: 'Smartphone',
//   price: 10000,
//   details: {
//     stock: 30,
//     discount: 599
//   }
// };


// function fetchUpdatedPrice() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
   
//       mobile.price = mobile.price * 1.10;
//       resolve(mobile);
//     }, 2000);
//   });
// }


// fetchUpdatedPrice().then(updatedProduct => {
//   console.log('Updated Product:', updatedProduct);
// });
// //................................


// // let product = {
// //   name: 'Wireless Mouse',
// //   price: 500,
// //   details: {
// //     stock: 50,
// //     discount: 0
// //   }
// // };


// // let shallowCopy = Object.assign({}, product);


// // let deepCopy = {
// //   name: product.name,
// //   price: product.price,
// //   details: {
// //     stock: product.details.stock,
// //     discount: product.details.discount
// //   }

// // };


// // shallowCopy.details.discount = 20;


// // deepCopy.price = 600;

// // console.log('Original Product:', product);
// // console.log('Shallow Copy:', shallowCopy);
// // console.log('Deep Copy:', deepCopy);

// // //..........................................



// //..........................................
// // const cart = {
// //     items: [
// //         { id: 1, name: "Mobile Phone", price: 12999, quantity: 1 },
// //         { id: 2, name: "AirPods", price: 10999, quantity: 1 },
// //         { id: 3, name: "Charger", price: 499, quantity: 1 },
// //         { id: 4, name: "Cable", price: 299, quantity: 1 }
// //     ],

// //     addItem: function(id, name, price, quantity) {
// //         const existingItem = this.items.find(item => item.id === id);
// //         if (existingItem) {
// //             existingItem.quantity += quantity;
// //         } else {
// //             this.items.push({ id, name, price, quantity });
// //         }
// //     },

// //     removeItem: function(id, quantity) {
// //         const existingItem = this.items.find(item => item.id === id);
// //         if (existingItem) {
// //             existingItem.quantity -= quantity;
// //             if (existingItem.quantity <= 0) {
// //                 this.items = this.items.filter(item => item.id !== id);
// //             }
// //         }
// //     },

// //     getTotal: function() {
// //         return this.items.reduce(
// //             (total, item) => total + (item.price * item.quantity),
// //             0
// //         );
// //     },

// //     getOrderSummary: function() {
// //         return this.items.map(item => ({
// //             id: item.id,
// //             name: item.name,
// //             price: item.price,
// //             quantity: item.quantity,
// //             subtotal: item.price * item.quantity
// //         }));
// //     },

// //     clearCart: function() {
// //         this.items = [];
// //     }
// // };

// // // ✅ Show initial cart
// // console.log(cart.getOrderSummary());

// // // Add items
// // cart.addItem(1, "Mobile Phone", 12999, 1);
// // cart.addItem(2, "AirPods", 10999, 1);
// // cart.addItem(3, "Charger", 499, 1);

// // // Remove 1 Mobile Phone
// // cart.removeItem(1, 1);

// // // ✅ Final Output
// // console.log(cart.getOrderSummary());
// // console.log(cart.getTotal());
// // // console.log("Order Placed Successfully");


// //async
// function recommendCrop() {
//   return new Promise(resolve => {
//     setTimeout(() => {
//       resolve("Recommended Crop: Rice");
//     }, 2000);
//   });
// }

// async function showRecommendation() {
//   const result = await recommendCrop();
//   console.log(result);
// }

// showRecommendation();


//....................
const fetchData = new Promise((resolve, reject) => {
  setTimeout(() => {
    const data = { id: 1, name: "User Data" };
    if (Math.random() > 0.1) {
      resolve(data);  // Success 90% of time
    } else {
      reject("Network error");
    }
  }, 2000);
});

fetchData
  .then(result => console.log("Data:", result))
  .catch(error => console.error("Failed:", error))
