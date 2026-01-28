//create array numbers and log
const numbers = [3,8,12,1,6,9,20,4,7,15]
console.log(numbers);

//create array bigNumbers and filter for numbers 10+, log
const bigNumbers = numbers.filter(number => number >= 10);
console.log(bigNumbers);

//create array called evenNumbers and filter even, log
const evenNumbers = numbers.filter(number => number % 2 === 0);
console.log(evenNumbers);

//create array called double using map and double numbers, log
const double = numbers.map(number => number * 2);
console.log(double);

//create array called result, filter for numbers > 5
//map those numbers to add 100
const result = numbers.filter(number => number > 5);
console.log(result.map(number => number + 100));
