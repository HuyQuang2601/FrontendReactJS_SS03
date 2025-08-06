"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let firstName = "john";
let lastName = "doe";
firstName = firstName.charAt(0) !== firstName.charAt(0).toUpperCase()
    ? firstName.charAt(0).toUpperCase() + firstName.slice(1)
    : firstName;
lastName = lastName.charAt(0) !== lastName.charAt(0).toUpperCase()
    ? lastName.charAt(0).toUpperCase() + lastName.slice(1)
    : lastName;
let fullName = "fullName: " + firstName + " " + lastName;
console.log(fullName);
//# sourceMappingURL=PTIT_CNTT2_IT104_SS03_Ex5.js.map