import { hello, helloName } from './display.js';
import { sum, minus, times, divide, remainder } from './compute.js';
hello();
helloName("Jeryll Anne Bides");

console.log("the plus is: ", sum(80,20));
console.log("the minus is: ", minus(80,20));
console.log("the times is: ", times(80,20));
console.log("the divide is: ", divide(80,20));
console.log("the remainder is: ", remainder(80,20));
console.log("the divide is: ", divide(200000,15));