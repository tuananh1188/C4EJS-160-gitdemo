console.log("=====CAU 1=====");
const names = ["Alice", "Bob", "Charlie", "David", "Eve"];
console.log(`${names[0]} and ${names[names.length - 1]}`)

/*console.log("=====CAU 2=====");
const students = ["John", "Jane", "Jim", "Jake"];
let students[1] = "Mary";
console.log(students);*/

console.log("====CAU 3=====");
const names2 = ["Alice", "Bob", "Charlie", "David", "Eve", "Frank"];
for(let i = 0; i < names2.length; i++){
    console.log(names2[i]);
}

console.log("====CAU 4=====");
const names3 = ["Alice", "Bob", "Charlie", "David"];
names3.push("Mindx");
console.log(names3);

console.log("====CAU 5====");
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
for (let i = 0; i < numbers.length; i++){
    if(numbers[i] % 2 === 1){
        console.log(numbers[i])
    }
}

console.log("====CAU 6====");
const names4 = ["Alice", "Bob", "Charlie", "David", "Eve", "Frank"];
for (let i = 0; i < names4.length; i++){
    if(names4[i] === "David"){
        console.log(`vi tri cua David la: ${i}`);
    }
}

console.log("====CAU 7====");
const numbers2 = [1, 2, 3, 4, 2, 1, 3, 2, 4, 2];
const targetCounting = 2;
let count = 0;
for(let i = 0; i < numbers2.length; i++){
    if(numbers2[i] === targetCounting){
        count += 1;
    }
}
console.log(count);

console.log("====CAU 8====");
const numbers3 = [5, 2, 9, 3, 7, 11, 8];
let max = numbers3[0];
for (let i = 0; i < numbers3.length; i++){
    if (max < numbers3[i]){
        max = numbers3[i];
    }
}
console.log(max);

console.log("====CAU 9====");
let array = [1, 2, 3, 4, 5];
console.log(array.reverse());

console.log("====CAU 10====");
const duplicatesArray = [1, 2, 2, 3, 4, 4, 5];
let newArray=[];
for(let i = 0; i < duplicatesArray.length; i++){
    for(let j = 0; j < i; j++){
        if (duplicatesArray[i] == duplicatesArray [j]){
           duplicatesArray.splice(i,1);
           newArray = duplicatesArray[i];
    }
}
}
console.log(newArray);
