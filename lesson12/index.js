const tagNameH1 = document.querySelector("h1.tagName");
console.log(tagNameH1.style.color = "red");
console.log(tagNameH1.style.backgroundColor = "black");
console.log(tagNameH1.style.fontSize = "36px");
tagNameH1.innerText = "C4EJS160";
tagNameH1.innerHTML = "<span>C4EJS160</span>"


//Lay tat ca cac the
const h1All = document.querySelectorAll("h1");

const btnClickMe = document.querySelector("button.btnClick1");
btnClickMe.onclick = function () {
    console.log("Hello")
};

console.log("===CAU 1===");
const tagH1 = document.querySelector("h1.titleH1");
tagH1.innerText = "Day la noi dung ";

console.log("===CAU 2===");
tagH1.style.color = "red";
tagH1.style.backgroundColor = "blue";

console.log("===CAU 3===");
let check = true;
const btnClick = document.querySelector("button.btnClick");
btnClick.addEventListener('click', function () {
    if(check){
        element.innerHTML = "This is content";
        element.style.color = "black";
        element.style.backgroundColor = "green";
        
    }else{
        element.innerHTML = "Đây là nội dung";
        element.style.color = "red";  
        element.style.backgroundColor = "blue"
    }
    check = !check;
}
)

