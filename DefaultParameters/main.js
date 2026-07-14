


function multipleofTwoNumber(num = 2, num1 = 3) {
    return num * num1;
} 


console.log(multipleofTwoNumber(5, 6)); // Output: 30
console.log(multipleofTwoNumber(5));    // Output: 15 (num1 takes the default value of 3) 
console.log(multipleofTwoNumber());     // Output: 6 (num takes the default value of 2 and num1 takes the default value of 3)