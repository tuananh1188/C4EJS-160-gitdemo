
//Mảng dữ liệu ban đầu 
let accounts = [
    {
        STT: 1,
        username: "admin123",
        email: "admin123@gmail.com",
        password: "admin123@",
        phonenumber: "0989996456",
    },
    {
        STT: 2,
        username: "tuananh88",
        email: "anhdt.cenland@gmail.com",
        password: "tuananh1188@",
        phonenumber: "0989888888",
    },

];

//Chức năng đăng ký tài khoản
const username_input = document.getElementById("input-name");
const email_input = document.getElementById("input-email");
const password_input = document.getElementById("input-password");
const phonenumber_input = document.getElementById("input-phonenumber");

const error_name = document.getElementById("error-name");
const error_email = document.getElementById("error-email");
const error_password = document.getElementById("error-password");
const error_phonenumber = document.getElementById("error-phonenumber");


//Render dữ liệu vào bảng
const table_body = document.getElementById("table-accounts");
function render_table(){
    table_body.innerHTML = `<tr> 
                                <th>STT</th>
                                <th>Tên Đăng Nhập</th>
                                <th>Email</th>
                                <th>Mật Khẩu</th>
                                <th>Số Điện Thoại</th>
                                <th>Thay Đổi</th>
                            </tr>`
    accounts.forEach(acc => {
        let row = table_body.insertRow();
        row.insertCell().innerHTML = acc.STT;
        row.insertCell().innerHTML = acc.username;
        row.insertCell().innerHTML = acc.email;
        row.insertCell().innerHTML = acc.password;
        row.insertCell().innerHTML = acc.phonenumber;
        row.insertCell().innerHTML = `<button onclick='update_data(${acc.STT})'>Sửa</button>   <button onclick='delete_data(${acc.STT})'>Xoá</button>`;
    })
    
}

//Kiểm tra dữ liệu đã tồn tại dùng hàm some
function isExist_name(username){
    return accounts.some(acc => acc.username.trim().toLowerCase() === username.trim().toLowerCase());
}

function isExist_email(email){
    return accounts.some(acc => acc.email.trim().toLowerCase() === email.trim().toLowerCase());
}

//Kiểm tra dữ liệu
function validate_data(){
    let usernameVal = username_input.value.trim();
    let emailVal = email_input.value.trim();
    let passwordVal = password_input.value.trim();
    let phonenumberVal = phonenumber_input.value.trim();
    let isVal = true;

   //Kiểm tra tên đăng nhập 
   if(!usernameVal){
    error_name.innerHTML = "Tên đăng nhập không được để trống";
    isVal = false;
    return;
   }else if(usernameVal.length < 8 || usernameVal.length > 16 || !/^[a-zA-Z0-9]+$/.test(usernameVal)){
    error_name.innerHTML = "Tên đăng nhập phải từ 8 đến 16 ký tự không chứa ký tự đặc biệt";
    isVal = false;
    return;
   }else if(isExist_name(usernameVal)){
    error_name.innerHTML = "Tên đăng nhập đã tồn tại";
    isVal = false;
    return;
   }else{
    error_name.innerHTML = "";
   }

   //Kiểm tra email
   if(!emailVal){
    error_email.innerHTML = "Email không được để trống";
    isVal = false;
    return;
   }else if(isExist_email(emailVal)){
    error_email.innerHTML = "Email đã tồn tại";
    isVal = false;
    return;
   }else{
    error_email.innerHTML = "";
   }

   //Kiểm tra mật khẩu
   if(!passwordVal){
    error_password.innerHTML = "Mật khẩu không được để trống";
    isVal = false;
    return;
   }else if(passwordVal.length < 8 || passwordVal.length > 16 || /^[a-zA-Z0-9]+$/.test(passwordVal)){
    error_password.innerHTML = "Mật khẩu phải từ 8 đến 16 ký tự có chứa ký tự đậc biệt";
    isVal = false;
    return;
   }else{
    error_password.innerHTML = "";
   }

   //Kiểm tra số điện thoại

   if(!phonenumberVal){
    error_phonenumber.innerHTML = "Số điện thoại không được để trống";
    isVal = false;
    return;
   }else if(isNaN(phonenumberVal)){
    error_phonenumber.innerHTML = "Số điện thoại phải là số";
    isVal = false;
    return;
   }else{
    error_phonenumber.innerHTML ="";
   }

   if(isVal){
    alert("Tạo tài khoản thành công");
    add_data();
   }
}

//Hàm add dữ liệu sau khi tạo tài khoản thành công
function add_data(){
    const newSTT = accounts.length > 0 ? Math.max(...accounts.map(acc => acc.STT)) + 1 : 1;
    let usernameVal = username_input.value.trim();
    let emailVal = email_input.value.trim();
    let passwordVal = password_input.value.trim();
    let phonenumberVal = phonenumber_input.value.trim();
    let new_data ={
        STT: newSTT,
        username: usernameVal,
        email: emailVal,
        password: passwordVal,
        phonenumber: phonenumberVal,
    }
    accounts.push(new_data);
    render_table();
}

//Hàm xoá dữ liệu
function delete_data(stt){
    if(confirm(`Bạn có chắc chắn muốn xoá tài khoản ${stt} không ?`)){
        const index = accounts.findIndex(acc => acc.STT === stt); //Tìm vị trí cần xoá
        if(index !== -1){
            accounts.splice(index,1); // Tại vị trí xoá xoá 1 phần tử
            render_table();// cập nhật lại bảng dữ liệu
        }
    }
}

//Hàm sửa dữ liệu
function update_data(stt){
    const accountToUpdate = accounts.find(acc => acc.STT === stt);
    //Dữ liệu sẽ được điền vào form
     if (accountToUpdate) {
        username_input.value = accountToUpdate.username;
        email_input.value = accountToUpdate.email;
        password_input.value = accountToUpdate.password;
        phonenumber_input.value = accountToUpdate.phonenumber;
     }
}


document.addEventListener("DOMContentLoaded", function () { 
  render_table();
});
/*window.onload = function() {
    render_table();
};*/

//Chức năng đăng nhập tài khoản
const username_login = document.getElementById("username-login");
const password_login = document.getElementById("password-login");
const error_nameLogin = document.getElementById("error-nameLogin");
const error_passwordLogin = document.getElementById("error-passwordLogin");

//Kiểm tra dữ liệu
function form_login(){
    let usernameVal_login = username_login.value.trim();
    let passwordVal_login = password_login.value.trim();
    let isValid = true;
    
    //Kiểm tra nhập dữ liệu không được để trống
    if(!usernameVal_login){
        error_nameLogin.innerHTML = "Tên đăng nhập không được để trống!";
        isValid = false;
        return;
    }else{
        error_nameLogin.innerHTML ="";
    }
        
    if(!passwordVal_login){
        error_passwordLogin.innerHTML = "Mật khẩu không được để trống!";
        isValid = false;
        return;
    }else{
        error_passwordLogin.innerHTML ="";
    }
    //Kiểm tra tên đăng nhập và mật khẩu
    let isSuccess = false;
    for (let i = 0; i < accounts.length; i++){
        if(accounts[i].username.trim() === usernameVal_login && accounts[i].password.trim() === passwordVal_login){
            isSuccess = true;
            break;
        }
    }

    if(isSuccess){
        alert("Đăng nhập thành công!");
    }else{
        error_passwordLogin.innerHTML = "Tên đăng nhập hoặc mật khẩu không đúng!";
    }
}




    

