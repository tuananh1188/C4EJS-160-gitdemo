console.log("====CAU 1====");
function ptbn(x) {
    let a = 5;
    let b = 6;
    result = a * x + b;
    return result;
}

console.log(ptbn(5))


const a_ptbn = (x) => {
    let a = 7;
    let b = 9;
    result = a * x + b;
    return result;
}
console.log(a_ptbn(5));

console.log("====CAU 2=====");
function chuvihcn(width, length) {
    perimeter = (width + length) * 2;
    return perimeter;
}
console.log(chuvihcn(5, 6));

const a_chuvihcn = (width, length) => {
    perimeter = (width + length) * 2;
    return perimeter;
}
console.log(a_chuvihcn(7, 8));

console.log("====CAU 3====");
function dientichhinhtron(r) {
    s = r * r * Math.PI;
    return s.toFixed(2);
}
console.log(dientichhinhtron(5));

const a_dientichhinhtron = (r) => {
    s = r * r * Math.PI;
    return s.toFixed(2);;
}
console.log(a_dientichhinhtron(5));

console.log("====CAU 5=====");
function sum(...numbers) {
    let total = 0;
    for (let i = 0; i < numbers.length; i++) {
        total += numbers[i];
    }
    return total;
}

console.log(sum(1, 2, 3, 4, 5));

const a_sum = (...numbers) => {
    let total = 0;
    for (let i = 0; i < numbers.length; i++) {
        total += numbers[i];
    }
    return total;
}
console.log(a_sum(1, 2, 3, 4, 5));

console.log("====CAU 6====");

/*function sum1(start, ...end){
    let total = 0;{
    for(let i = 0; i < end.length; i++){
        total += 
    }
}
    */
console.log("====CAU 7====");
// Kiem tra chuoi la chuoi doi xung
// madam
// khi dao nguoc chuoi van giu nguyen madam

const str = "madam";
// Thuc hien dao nguoc chuoi
const reversedString = str.split('').reverse().join('');
// So sanh chuoi ban dau voi chuoi dao nguoc

console.log(str === reversedString);

//Cach 2
let check = true;
for (let i = 0; i < Math.floor(str.length / 2); i++) {
    if (str[i] !== str[str.length - 1 - i]) {
        check = false;
        break;
    }
}
console.log(check);

console.log("====CAU 8====");

const checkEvenArray = (arr) => {
    for (i = 0; i < arr.length; i++) {
        if (arr[i] % 2 != 0) {
            return false;
        }
    }
    return true;
}
let res8 = checkEvenArray([2, 4, 6, 8, 10]);
console.log(res8);

console.log("====CAU 11====");
const arr = [12, 33, 45, 7, 89];
const sortAsc = (array) => {
    for (let i = 0; i < array.length; i++) {
        for (let j = 0; j < array.length; j++) {
            if (array[i] < array[j]) {
                const temp = array[j];
                array[j] = array[i];
                array[i] = temp;
            }
        }
    }
}

sortAsc(arr);
console.log(arr);








