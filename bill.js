// Restaurant bill splitting program
const billText = "125";
const bill = Number(billText);

const friends = 4;
const wallet = 150;


// Calculating each friend's share and remainder
const remainder = bill % friends;
const share = (bill - remainder) / friends;

console.log("Total bill:", bill);
console.log("Friends:", friends);
console.log("Each friend pays:", share);
console.log("Remaining amount:", remainder);


// Check if friends count is even or odd
const isEven = friends % 2 === 0;
const isOdd = friends % 2 !== 0;

console.log("Is the number of friends even?", isEven);
console.log("Is the number of friends odd?", isOdd);


// Comparison and logical operators
const isBillZero = bill === 0;
const isWalletEnough = wallet >= bill && bill > 0;

console.log("Is the bill zero?", isBillZero);
console.log("Can friends pay?", isWalletEnough);


// Convert text to number
console.log("Number ten:", Number("ten")); 
// This will return NaN since "ten" is not a valid number
