let hotelName = "Shelton";
let acRoomsAvailable = 10; 
let nonAcRoomsAvailable = 15;
let acRoomPrice = 3000;
let nonAcRoomPrice = 2000;

function checking(rooms, roomType, days) {
 return new Promise((resolve, reject) => {
  let availableRooms, pricePerDay;

  if (roomType === "AC") {
 availableRooms = acRoomsAvailable;
 pricePerDay = acRoomPrice;
 } else if (roomType === "non-AC") {
 availableRooms = nonAcRoomsAvailable;
  pricePerDay = nonAcRoomPrice;
  } else {
  reject("Invalid room type. Only AC or non-AC available.");
 return;
 }

 if (rooms > availableRooms) {
  reject("Only ${availableRooms} ${roomType} rooms available.");
 return;
 }

let totalPrice = pricePerDay * days;
 resolve( 
`Rooms available at ${hotelName}
Room Type: ${roomType}
Per Day Price: ₹${pricePerDay}
Stay Duration: ${days} days
Total Price: ₹${totalPrice}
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
 Test: bookRoom(1,"ac",2).then(console.log);
