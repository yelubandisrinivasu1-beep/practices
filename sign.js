
let users = [
  { name: "vasu", email: "vasu@gmail.com", pass: "123456" }
];

function signup(name, email, pass) {
  return new Promise((resolve, reject) => {

    if (!name || !email || !pass) {
      reject("All fields required");
    }
    else if (users.some(u => u.email === email)) {
      reject("Email already exists");
    }
    else {
      users.push({ name, email, pass });
      resolve("Signup successful");
    }

  });
}

function login(email, pass) {
  return new Promise((resolve, reject) => {

    let user = users.find(u => u.email === email && u.pass === pass);

    if (user) {
      resolve("Welcome " + user.name);
    }
    else {
      reject("Invalid login details");
    }

  });
}


async function test() {
  try {

  
    await signup("vasu", "vasu@gmail.com", "123456");
    console.log("Signup Done");

  
    let msg = await login("vasu@gmail.com", "123456");
    console.log(msg);

  } catch (err) {
    console.log("ERROR:", err);
  }
}

test();


