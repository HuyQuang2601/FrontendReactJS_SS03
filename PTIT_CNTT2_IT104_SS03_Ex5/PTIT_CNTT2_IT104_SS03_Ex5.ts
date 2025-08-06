let firstName: string = "john";
let lastName: string = "doe";

firstName = firstName.charAt(0) !== firstName.charAt(0).toUpperCase()
  ? firstName.charAt(0).toUpperCase() + firstName.slice(1)
  : firstName;

lastName = lastName.charAt(0) !== lastName.charAt(0).toUpperCase()
  ? lastName.charAt(0).toUpperCase() + lastName.slice(1)
  : lastName;

let fullName = "fullName: " + firstName + " " + lastName;
console.log(fullName); 
