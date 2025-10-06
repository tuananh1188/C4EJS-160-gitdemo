console.log("===== CAU 1 =====");
let width = 10;
let length = 20;

//Cong thuc tinh chu vi hcn
const perimeter = (width + length) * 2;
console.log("Chu vi hcn la:", perimeter);

const area = width * length;
console.log("Dien tich hcn la:",area);

console.log("===== CAU 2 =====")

let S = 12345;
let gio = (S - S % 3600) / 3600;
let phut = ((S % 3600)-(S % 3600) % 60) / 60;
let giay = S - phut * 60 - gio * 3600;
console.log(`so gio la: ${gio}h`);
console.log(`so phut la: ${phut}m`);
console.log(`so giay la: ${giay}s`);


console.log("===== CAU 3 =====")
let LuyThua = 2;
let CoSo = 5;
//Cach1
let S1 = CoSo**LuyThua;
console.log(`Luy thua S1 la: ${S1}`);
//Cach2
let S2 = Math.pow(CoSo, LuyThua)
console.log(`Luy thua S2 la: ${S2}`);

console.log("===== CAU 4=====");
const a = 5;
const b = 6;
const c = 7;

const tbc = (a+b+c)/3;
console.log(`trung binh cong 3 so la: ${tbc}`)

console.log("===== CAU 5 =====");
let x1 = 4;
let y1 = 5;

let x2 = 6;
let y2 = 7;

let distance = Math.sqrt((Math.pow(x2-x1),2) + (Math.pow(y2-y1),2));
console.log(`khoang cach 2 diem la : ${distance}`)

console.log("===== CAU 6 =====");
const number1 = 10;
const number2 = 6;
const number3 = 7;

console.log(number1>number2 && number1 > number3);
console.log(`So lon nhat la ${number1}`);

console.log("===== CAU 7======");

console.log("Toi la ai?" == "Toi la ai?");
console.log(5 === "5");

console.log("===== CAU 8 =====");
let number = 10;
console.log(number >= 0);

console.log("=====CAU 9 =====");
let input = 2024;
console.log((input % 400 === 0) || ((input % 4===0) && (input % 100 !==0)))

console.log("======CAU 10======");
let h1 = 23;
let m1 = 30;

let h2 = 19;
let m2 = 50;

console.log ((h1>h2)||(h1===h2)&&(m1>m2));

