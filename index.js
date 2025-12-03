const procurementTonnage = 1250;
const MIN_REQUIREMENT_KG = 1000;

const meetsRequirement = procurementTonnage >= MIN_REQUIREMENT_KG;

console.log(`Tonnage: ${procurementTonnage}kg`);
console.log(`Meets 1000kg requirement? ${meetsRequirement}`);
console.log('---');


// Exercise 2: Strictness Check
let costStr = '5000';
let costNum = 5000;

const looseComparison = costStr == costNum; 
const strictComparison = costStr === costNum; 
console.log(`'${costStr}' == ${costNum} is ${looseComparison}`);
console.log(`'${costStr}' === ${costNum} is ${strictComparison}`);
console.log('---');

const dealerName = "KGL";
const costUgX = 15000;

const isDealerNameValid = dealerName.length >= 2;
const isCostValid = costUgX >= 10000;

// Use the && (AND) operator to combine both conditions
const isRecordValid = isDealerNameValid && isCostValid;

console.log(`Dealer Name Valid? ${isDealerNameValid}`);
console.log(`Cost Valid? ${isCostValid}`);
console.log(`Is Record Valid (Dealer AND Cost)? ${isRecordValid}`);
console.log('---');




const saleDate = new Date();


const day = saleDate.getDate();
const month = saleDate.getMonth() + 1; 
const year = saleDate.getFullYear();

console.log(`Sale on: ${month}/${day}/${year}`);
console.log('---');