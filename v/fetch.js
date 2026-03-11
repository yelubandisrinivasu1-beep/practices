// async function crudOperations() {
//   try {

    
//     // GET (Read Data)
    
//     let getResponse = await fetch("https://jsonplaceholder.typicode.com/users");
//     let getData = await getResponse.json();
//     console.log("GET Data:", getData);


    
//     // 2️ POST (Create Data)
    
//     let postResponse = await fetch("https://jsonplaceholder.typicode.com/post", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json"
//       },
//       body: JSON.stringify({
//         title: "New Post",
//         body: "Learning Fetch API",
//         userId: 1
//       })
//     });

//     let postData = await postResponse.json();
//     console.log("POST Data:", postData);


    
//     // 3️ PUT (Update Data)
    
//     let putResponse = await fetch("https://jsonplaceholder.typicode.com/users/posts/1", {
//       method: "PUT",
//       headers: {
//         "Content-Type": "application/json"
//       },
//       body: JSON.stringify({
//         id: 1,
//         title: "Updated Title",
//         body: "Updated Content",
//         userId: 1
//       })
//     });

//     let putData = await putResponse.json();
//     console.log("PUT Data:", putData);


  
//     // 4️ DELETE (Remove Data)
  
//     let deleteResponse = await fetch("https://jsonplaceholder.typicode.com/users/posts/1", {
//       method: "DELETE"
//     });

//     if (deleteResponse.ok) {
//       console.log("DELETE: Data Deleted Successfully");
//     }

//   } catch (error) {
//     console.log("Error:", error);
//   }
// }

// crudOperations();

// //...........................................

<!DOCTYPE html>
<html>
<head>
    <title>Simple CRUD App</title>

    <style>
        body {
            font-family: Arial;
            background: #f4f4f4;
            padding: 20px;
        }

        h2 {
            text-align: center;
        }

        .container {
            width: 500px;
            margin: auto;
            background: white;
            padding: 20px;
            border-radius: 8px;
        }

        input, textarea {
            width: 100%;
            padding: 8px;
            margin: 5px 0;
        }

        button {
            padding: 8px 12px;
            margin-top: 5px;
            cursor: pointer;
        }

        .post {
            background: #eee;
            padding: 10px;
            margin-top: 10px;
            border-radius: 5px;
        }

        .actions button {
            margin-right: 5px;
        }
    </style>
</head>

<body>

<h2>CRUD Operations using Fetch API</h2>

<div class="container">

    <input type="text" id="title" placeholder="Enter Title">
    <textarea id="body" placeholder="Enter Content"></textarea>
    <button onclick="addPost()">Add Post</button>

    <h3>All Posts</h3>
    <div id="posts"></div>

</div>

<script>

let postsDiv = document.getElementById("posts");

// ---------------- GET ----------------
async function loadPosts() {
    let response = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5");
    let data = await response.json();

    postsDiv.innerHTML = "";

    data.forEach(post => {
        showPost(post);
    });
}

// ---------------- SHOW POST ----------------
function showPost(post) {
    let div = document.createElement("div");
    div.className = "post";
    div.id = "post-" + post.id;

    div.innerHTML = `
        <h4>${post.title}</h4>
        <p>${post.body}</p>
        <div class="actions">
            <button onclick="updatePost(${post.id})">Update</button>
            <button onclick="deletePost(${post.id})">Delete</button>
        </div>
    `;

    postsDiv.appendChild(div);
}

// ---------------- POST ----------------
async function addPost() {

    let title = document.getElementById("title").value;
    let body = document.getElementById("body").value;

    if (title === "" || body === "") {
        alert("Please enter title and content");
        return;
    }

    let response = await fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            title: title,
            body: body,
            userId: 1
        })
    });

    let newPost = await response.json();

    showPost(newPost);

    document.getElementById("title").value = "";
    document.getElementById("body").value = "";
}

// ---------------- PUT ----------------
async function updatePost(id) {

    let newTitle = prompt("Enter new title:");
    let newBody = prompt("Enter new content:");

    if (!newTitle || !newBody) return;

    let response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            id: id,
            title: newTitle,
            body: newBody,
            userId: 1
        })
    });

    let updatedPost = await response.json();

    let postDiv = document.getElementById("post-" + id);
    postDiv.querySelector("h4").innerText = updatedPost.title;
    postDiv.querySelector("p").innerText = updatedPost.body;
}

// ---------------- DELETE ----------------
async function deletePost(id) {

    await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
        method: "DELETE"
    });

    let postDiv = document.getElementById("post-" + id);
    postDiv.remove();
}

// Load posts when page loads
loadPosts();

</script>

</body>
</html>
