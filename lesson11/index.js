console.log("===CAU 1===");

//Cach 1
let names = ["John", "Alice"];
console.log(names);
names.push("Tom");
console.log(names);
//Cach 2
names[names.length] = "Tom";
console.log(names);


console.log("===CAU 2===");
//C1
let arrC1 = [1, 2, 3, 4];
let new_arrC1 = arrC1.map((item)=>{
    return item ** 2;
});
console.log(new_arrC1);
//C2
let arrC2 = [1, 2, 3, 4];
const resultC2 = [];
for (let i = 0; i < arrC2.length; i++){
      const squared = arrC2[i]**2;
      resultC2.push(squared);
}
console.log(resultC2);



console.log("===CAU 3===");
let arr1 = [5, 10, 15, 20, 25];
let new_arr1 = arr1.filter((item)=>{
    return (item % 2 == 0);
})
console.log(new_arr1);

console.log("===CAU 4===");
const students = [{ name: 'John', score: 7 }, { name: 'Alice', score: 9 }, { name: 'Tom', score: 8 }];
let find_student = students.find((students => students.score >= 8));
console.log(find_student);

console.log("===CAU 5===");
const arr5 = [3,5,8,12,15];
const index = arr5.findIndex((value) => {
    return value > 10;
});
console.log(index)

console.log("===CAU 12===");
const arr12 = ['john', 'alice', 'tom'];
const new_arr12 = arr12.map((item) =>{
    return item.toUpperCase();
})
console.log(new_arr12);

console.log("===CAU 14===");
const arr14 = [1,2,2,3,4,4,5];
const result14 = arr14.filter((value, index) =>{
    const getIndex = arr14.findIndex((v) => v === value);
    return getIndex === index;
});
console.log(result14);


