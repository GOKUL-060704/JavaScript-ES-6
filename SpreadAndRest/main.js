
// Spread Operator
const array1 = [1, 2, 3]; 
const array2 = [4, 5, 6]; 

console.log(...array1);  

const combinedArray = [...array1, ...array2];
const combinedArray1 = [99,...array1, ...array2,1000];
console.log(combinedArray); 
console.log(combinedArray1); 

// Rest Operator 
function getInfo(a,b,...rest) {  
    // rest operator is used to collect the remaining arguments into an array 
    // rest operator must be the last parameter in the function definition
    console.log(a);
    console.log(b);
    console.log(rest);  
    return  "Gokul";
} 

console.log(getInfo(1,2,3,4,5));