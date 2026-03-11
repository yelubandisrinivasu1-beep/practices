// fetch('https://fakestoreapi.com/products')
//   .then(response => response.json())
//   .then(data => console.log(data))
//   .catch(err => console.log(err));

  //..................................
  async function fetchAPI() {
    try{
   let response= await fetch('https://fakestoreapi.com/products');
   let data =  await response.json();
     console.log(data);

    }catch(err){
     console.log(err);
    }

  }
  fetchAPI();