// bill.js - split the bill between friends
const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);
const leftover = bill % friends;
const eachShare = (bill - leftover) / friends;

const isEvenFriends = friends % 2 === 0;
const canPay = wallet >= eachShare && bill > 0;

console.log(`Total bill: ${bill}`);
console.log(`Each friend pays: ${eachShare}`);
console.log(`Leftover: ${leftover}`);
console.log(`Even number of friends: ${isEvenFriends}`);
console.log(`Can pay and bill is positive: ${canPay}`);

// აჩვენებს NaN-ს (Not a Number), რადგან სიტყვა "ten" რიცხვად ვერ გადაიქცევა
console.log(Number("ten"));
