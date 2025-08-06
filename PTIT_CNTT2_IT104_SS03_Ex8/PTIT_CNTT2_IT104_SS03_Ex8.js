"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function add(a, b) {
    let numA = Number(a);
    let numB = Number(b);
    if (isNaN(numA) || isNaN(numB)) {
        return "Không hợp lệ: Một trong hai giá trị không phải số.";
    }
    return numA + numB;
}
function subtract(a, b) {
    let numA = Number(a);
    let numB = Number(b);
    if (isNaN(numA) || isNaN(numB)) {
        return "Không hợp lệ: Một trong hai giá trị không phải số.";
    }
    return numA - numB;
}
function multi(a, b) {
    let numA = Number(a);
    let numB = Number(b);
    if (isNaN(numA) || isNaN(numB)) {
        return "Không hợp lệ: Một trong hai giá trị không phải số.";
    }
    return numA * numB;
}
function divide(a, b) {
    let numA = Number(a);
    let numB = Number(b);
    if (isNaN(numA) || isNaN(numB)) {
        return "Không hợp lệ: Một trong hai giá trị không phải số.";
    }
    if (numB === 0) {
        return "Không hợp lệ: Không thể chia cho 0.";
    }
    return numA / numB;
}
console.log(add("10", 5));
console.log(subtract("20", "3"));
console.log(multi(4, "2"));
console.log(divide("9", "3"));
console.log(add("abc", 2));
console.log(divide(5, 0));
//# sourceMappingURL=PTIT_CNTT2_IT104_SS03_Ex8.js.map