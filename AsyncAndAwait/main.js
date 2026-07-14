

let getListOfProductsElements = document.querySelector(".list-of-products"); 

async function fetchListOfProducts() {
    try {
        let response = await fetch("https://jsonplaceholder.typicode.com/todos",{
            method: "GET",
        });    
        const data = await response.json(); 
        console.log(data); 
    }catch (error) {
        console.log(error);
    }
}
fetchListOfProducts(); 

getListOfProductsElements.innerHTML = data.map((product) => `<h2>${product.title}</h2>`);