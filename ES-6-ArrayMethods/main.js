// map, filter , find , indexOf, includes, some, every, reduce, forEach 

const personsArrays = [
    {
        name: "Person1",
        age: 30,
        conuntry: "India"
    },
    {
        name: "Person2",
        age: 25,
        conuntry: "USA"
    },
    {
        name: "Person3",
        age: 35,
        conuntry: "USA"
    }
]

// map method is used to create a new array by applying a function to each element of the original array. 

const personsNames = personsArrays.map((person, index) => person.name);
console.log(personsNames);

// find method is used to find the first element in an array that satisfies a given condition. 
// it returns the value of the first element that satisfies the condition, or undefined if no such element is found.it is an objective method that returns the first element in the array that satisfies the provided testing function.
const person = personsArrays.find((person, index) => person.conuntry === "USA");
console.log(person);  



// filter method is used to create a new array with all elements that pass the test implemented by the provided function.
const personsFromUSA = personsArrays.filter((person, index) => person.conuntry === "USA");
console.log(personsFromUSA);


// some method is used to check if at least one element in the array passes the test implemented by the provided function. it returns a boolean value.
const isPersonFromUSA = personsArrays.some((person, index) => person.conuntry === "USA");
console.log(isPersonFromUSA); 

// every method is used to check if all elements in the array pass the test implemented by the provided function. it returns a boolean value.
const areAllPersonsFromUSA = personsArrays.every((person, index) => person.conuntry === "USA");
console.log(areAllPersonsFromUSA); 


const fruites = ["apple", "banana", "orange", "mango", "grapes"]; 

console.log(fruites.indexOf("banana") , fruites.includes("banana")); // 1


let getIndexofPerson = personsArrays.findIndex((person, index) => person.name === "Person2");
console.log(getIndexofPerson); // 1