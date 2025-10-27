
const button = document.getElementById("loginBtn");
const username= document.getElementById("username")
const password =document.getElementById("password")
const login = () => {
    console.log(username.value, "username")
    console.log(password.value,'password')

    if(username.value === "admin@gmail.com" && password.value === "1234"){

        console.log("amilttai ")
    }else{
        console.log("false")
    }

};

button.addEventListener("click", login);

