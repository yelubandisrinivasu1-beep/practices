
// //   //..............................
//   let hotelName = "Shelton";
// let price = 2000;

//  function checking(roomAvailable) {
//   return new Promise((resolve, reject) => {
//     if (roomAvailable > 0) {
//       resolve(`Rooms  available at ${hotelName}  - per day: ${price}.
//         check-in time:12pm
//         check-out time:11pm
//         Booking available now`);
//     } else {
//       reject("Room not available.");
//     }
//   });
// }
// async function bookRoom() {
//   try {
//     let roomAvailable = 3; 
//     let result = await checking(roomAvailable);
//     console.log(result);
  
//   } catch (error) {
//     console.log(error);
//   }
// }
// bookRoom().then(console.log);

//................................
// let hotelName = "Shelton";
// let acRoomPrice = 3000;     
// let nonAcRoomPrice = 2000;

// function checking(rooms, roomType, days) {
//  return new Promise((resolve, reject) => {
//   if (rooms > 0) {
//  let pricePerDay = roomType === "AC" ? acRoomPrice : nonAcRoomPrice;
//  let totalPrice = pricePerDay * days;

//  resolve(
// `Rooms available at ${hotelName}
// Room Type: ${roomType}
// Per Day Price: ₹${pricePerDay}
// Stay Duration: ${days} day(s)
// Total Price: ₹${totalPrice}
// Check-in Time: 12 PM
// Check-out Time: 11 AM
// Rooms Left: ${rooms}
// Booking available now`
//  );
// } else {
// reject("Room not available.");
//  }
// });
// }

// async function bookRoom(rooms, roomType, days) {
//     try {
//  const result = await checking(rooms, roomType, days);
//  return result;
//     } catch (error) {
//  console.error(error);
//  return error;
//  }
// }


// bookRoom(3, "AC", 3).then(console.log);

//......................................................

let hotelName = "Shelton";
let acRoomsAvailable = 10; 
let nonAcRoomsAvailable = 15;
let acRoomPrice =3000;
let nonAcRoomPrice =2000;

function checking(rooms, roomType, days) {
 return new Promise((resolve, reject) => {
  let availableRooms, pricePerDay;
  if (roomType ==="AC") {
 availableRooms = acRoomsAvailable;
 } else if (roomType ==="non-AC") {
 availableRooms = nonAcRoomsAvailable;
  pricePerDay = nonAcRoomPrice;
  pricePerDay = acRoomPrice;
  } else {
  reject("Invalid room type. Only AC or non-AC available.");
 return;
 }

 if (rooms > availableRooms) {
  reject(`Only ${availableRooms} ${roomType} rooms available.`);
 return;
 }

let totalPrice = pricePerDay * days;
 
 resolve(
`Rooms available at ${hotelName}
Room Type: ${roomType}
Per Day Price: ${pricePerDay}
Stay Duration: ${days} days
Total Price: ${totalPrice}
Check-in Time: 12 PM
Check-out Time: 11 AM
Rooms Left: ${availableRooms - rooms}
Booking confirmed!`
);
});
}

async function bookRoom(rooms, roomType, days) {
    try {
 const result = await checking(rooms, roomType, days);
if (roomType === "AC") {
 acRoomsAvailable -= rooms;
} else {
  nonAcRoomsAvailable -= rooms;
 }
 return result;
 } catch (error) {
 console.error(error);
return error;
 }
}
 Test: bookRoom(1, "non-AC", 2).then(console.log);



