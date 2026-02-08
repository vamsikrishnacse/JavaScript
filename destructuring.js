
const user = {
  id: 1,
  firstName: "John",
  email: "john@example.com"
};


const {
  id: userId,
  firstName: fullName = "Guest",
  email
} = user;


console.log("User ID:", userId);     
console.log("Full Name:", fullName); 
console.log("Email:", email);    
