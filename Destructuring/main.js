 
const id = 1;
const productName = "AppleWatch"; 
const rating = 5; 

const pro = {
    id: id,
    productName: productName,
    rating: rating
} 
 // instead of above code we can write the below code in ES6
const product = {
    id, productName, rating
} 

console.log(product); // {id: 1, productName: "AppleWatch", rating: 5}


const productDetails = {
    description: "AppleWatch Series 8",
    id,
    productName,
    rating
} 

const getProductDescription = productDetails.description; 

// Object Destructuring in ES6
console.log(getProductDescription); // AppleWatch Series 8 
 // instead of above code we can write the below code in ES6 

const { description, id: productId, productName: name, rating: productRating } = productDetails; 

console.log(description); // AppleWatch Series 8


// Array Desctructuring in ES6 

const proNumbers = [1,2,3,45,66]; 
const [first, second, third, ...rest] = proNumbers; 
console.log(first); // 1
console.log(second); // 2
console.log(third); // 3
console.log(rest); // [45, 66] 

