//creat object contact and log
const contact = {
   name: "Lena",
   phone: "412-841-9534",
   city: "Miami"
}

console.log(contact);

//log contact's name using dot notation
//update city and log
console.log("Name:", contact.name);
contact.city = "Pittsburgh";
console.log(contact);

//add new property email and isFavorite, log
contact.email = "ard239@miami.edu";
contact.isfavorite = true;
console.log(contact);


//create keyName, value = "phone"
//log contact[keyName]
const keyname = "phone";
console.log(contact[keyname]);

//log each key and value pair with for in loop
for (const key in contact){
   console.log(`${key} => ${contact[key]}`);
}
