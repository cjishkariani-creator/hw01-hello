// bill.js - split the bill between friends
const billText = "320";
const friends = 4;
const wallet = 80;

const bill = Number(billText);
const leftover = bill % friends;
// work out each share here
const share = bill / friends;

console.log("Each friend pays:", share);
console.log("Leftover:", leftover);
console.log("Can afford:", wallet >= share);
