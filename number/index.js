import { minor, adult, senior} from './ageChecker.js';
import { isNegative, isZero, isPositive, isOdd, isEven } from './numChecker.js';

const num = 100;

console.log("is Minor: ", minor(num));
console.log("is adult: ", adult(num));
console.log("is senior: ", senior(num));


console.log("is Negative: ", isNegative(num));
console.log("is Zero: ", isZero(num));
console.log("is Positive: ", isPositive(num));
console.log("is Odd: ", isOdd(num));
console.log("is Even: ", isEven(num));
