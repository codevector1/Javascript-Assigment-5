let UserName = prompt('Enter your name:');
let UserRoll = prompt('Enter your roll num:');
let UserCity = prompt('Enter your city:');
let UserProfession = prompt('Enter your profession(Student/Employee):');
let UserEmail = prompt('Enter your Email:');
let UserPhoneNumber = prompt('Enter your Phone number:');
let userData = {
    name : UserName,
    roll : UserRoll,
    city : UserCity,
    profession : UserProfession,
    Email : UserEmail,
    PhoneNumber : UserPhoneNumber
};
let user = [];
user.push(userData);

localStorage.setItem("user", JSON.stringify(user));
console.log(user)

let userDiv = document.getElementById("userInfo");


let users = JSON.parse(localStorage.getItem("users")) || [];

users.forEach(function(user) {
    usersDiv.innerHTML += `
        <div>
            <h3>${user.name}</h3>
            <p>Age: ${user.age}</p>
            <p>Email: ${user.email}</p>
            <hr>
        </div>
    `;
}); 