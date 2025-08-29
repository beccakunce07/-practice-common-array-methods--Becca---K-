/*Instructions
You are working as a developer for a local café that needs a system to track
customer orders. The café serves drinks and pastries, and orders are stored in a
2D array, where each row represents a category (drinks or pastries), and each
column represents an order within that category.
Your task is to use the .length property to track the number of items in the
café’s order system dynamically.


Tasks
Task 1: Create the Order System
Create a multi-dimensional array called orders with two rows:
● The first row stores three drink orders (e.g., “Latte”, “Tea”, “Espresso”).
● The second row stores three pastry orders (e.g., “Croissant”, “Muffin”,
“Bagel”).

*/
let orders = [
    ["Latte", "Tea", "Espresso"],
    ["Croissant", "Muffin", "Bagel"]
]

/*
Task 2: Log the number of drinks and number of pastries by using .length on each
row.
*/
console.log("The number of Drink orders is: " + orders[0].length);
console.log("The number of pastries orders is: " + orders[1].length);
/*
Task 3: Access Orders Using Bracket Notation
Use bracket notation to log a specific drink and a specific pastry using
hardcoded numbers. For example, you might want to log the first drink and last
pastry. Do this for three combinations.
*/
console.log("The first drink order is " + orders[0][0] + " and the last pastry order is " + orders[1][2]);
console.log("The second drink order is " + orders[0][1] + " and the first pastry order is " + orders[1][0]);
console.log("The last drink order is " + orders[0][2] + " and the second pastry order is " + orders[1][1]);
/*
Task 4: Access Orders Dynamically with Variables
I am pretty confused on this task!
*/
let orderTypeIndex = 1 //pastry
let itemIndex = 0 //first item in pastry list

let orderedItem = orders[orderTypeIndex][itemIndex];
console.log("The customer ordered " + orderedItem);

let orderTypeIndex2 = 0 //drink
let itemIndex2 = 2 //second item in drink list

let orderedItem2 = orders[orderTypeIndex2][itemIndex2]; //assigning a variable
console.log("The second customer ordered " + orderedItem2); //displaying the second customer's order
/*
Task 5: Write a loop that logs all the items in the drink category, ensuring the loop
dynamically adjusts to the number of items using .length.

*/

let drinksArr = orders[0]; //is there a way to do this without having to create a new variable?
for (let i = 0; i < drinksArr.length; i++){
console.log("The drinks ordered are " + drinksArr[i]);
}
/*

Task 6: Add a New Order & Track Length
Suppose a new order has been placed: a customer ordered a flat white. Add “flat
white” to the drinks category dynamically. Log the updated number of drinks after
the addition.
Declare two variables and use them with bracket notation to log the selected order
dynamically.*/

console.log("The updated number of drinks ordered is " + drinksArr.push("flat white"));
console.log(drinksArr); //verifying it added the flat white


let orderTypeIndex3 = 0;
let drinkOrderIndex = 3; // defining these variables this feels wrong like i should be basing this off someting else so it is dynamic but I can't figure out how to do it


console.log("The new item ordered is " + orders[orderTypeIndex3][drinkOrderIndex]);

