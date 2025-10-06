console.log("====CAU 1=====");
let student = {
    name: "John",
    age: 20
};
student.major = "computer Scien";
student["major"] = "computer Scien";
console.log(student);

console.log("====CAU 2=====");
let person = {
    name: "Alice",
    age: 25,
    job: "Designer"
};
delete person.job;
delete person["job"];
console.log(person);

console.log("====CAU 3=====");
let car = {
    brand: "Toyota",
    model: "Camry",
    year: 2020
}

let result = Object.keys(car).length;
console.log(result);

console.log("====CAU 4=====");
let product = {
    name: "Laptop",
    price: 1000
}
let result1 = Object.entries(product);
console.log(result1)

console.log("====CAU 5====");
let products = [
    {
        name: "Phone",
        price: 500
    },
    {
        name: "Camera",
        price: 300
    },
    {
        name: "Tablet",
        price: 700
    }
];
for (let i in products) {
    if (products[i].name == "Camera") {
        console.log(products[i]);
        break;
    }
}

console.log("====CAU 6====");
let products2 = [
    {
        name: "Phone",
        price: 50
    },
    {
        name: "Camera",
        price: 300
    },
    {
        name: "Tablet",
        price: 700
    }
];

for (let i in products2) {
    if (products2[i].price > 100) {
        console.log(products2[i]);
    }
}

console.log("====CAU 7====");
let person2 = {
    name: "Bob",
    age: 25,
    job: "Developer"
}

person2.age = 30;
console.log(person2);

console.log("=====CAU 8=====");
let obj1 = { a: 1, b: 2 };
let obj2 = { c: 3, d: 4 };
console.log(Object.assign(obj1, obj2));

console.log("====CAU 9=====");
let animal = { type: "Dog", name: "Buddy", age: 3 };
for(let key in animal){
    console.log(`${key}, ${animal[key]}`);
}

console.log("====CAU 10=====");
let car2 = { brand: "BMW", model: "X5", color: "red" };
let result2 = false;
for (let key in car) {
    if (key == "color") {
        result2 = true;
    }
}
console.log(result2);



