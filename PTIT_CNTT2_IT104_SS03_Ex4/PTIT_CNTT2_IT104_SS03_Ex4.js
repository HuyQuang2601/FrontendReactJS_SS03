"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let strValue = "2";
let numValue = 2;
console.log(strValue == numValue);
// So sánh lỏng sẽ chuyển đổi kiểu trước khi so sánh.
// Trong trường hợp này, "2" được chuyển sang số 2 -> 2 == 2 -> kết quả là true.
console.log(strValue === numValue);
// So sánh chặt yêu cầu cả giá trị và kiểu dữ liệu phải giống nhau.
// "2" là kiểu string, còn 2 là kiểu number -> không giống nhau -> kết quả là false.
//# sourceMappingURL=PTIT_CNTT2_IT104_SS03_Ex4.js.map