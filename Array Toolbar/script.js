//creat array groceries with 4 entries and log
const groceries = ["eggs", "milk", "rice", "coffee"];
console.log(groceries);

//log first item, change second item, log full array
console.log("First item:", groceries[0]);
groceries[1] = "cheese";
console.log(groceries);

//psuh chocolate, log, pop last item into variable removeEnd
//log
groceries.push("Chocolate");
console.log(groceries);
const removeEnd = groceries.pop();
console.log("Removed: ", removeEnd);
console.log(groceries);

//unshift water to start, log
//shift first tem to removedStart variable, log
groceries.unshift("water");
console.log(groceries);

const removedStart = groceries.shift();
console.log("Removed: ", removedStart);
console.log(groceries);

//use splice to remove 1 item starting at index 2, log
//use splice to insert tea at index 1, log
console.log("Removing: ", groceries.splice(2, 1));
console.log(groceries);

groceries.splice(0, 1, "tea");
console.log(groceries);
