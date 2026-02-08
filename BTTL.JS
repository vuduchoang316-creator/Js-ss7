//tính tổng các số trong mảng trong các trường hợp sau
// const firstArray = [10,30,40,20,90,100];


// khai báo hàm 
// khi xây dựng hàm cần xác định các thông tin sau :
//1.Tên hàm 
//2.Số lượng tham số và đối số
//3.Logic xử lý 
//4.Kết quả trả về

//Function declaration


 function sum(fisrtNumber,secondNumber){
    console.log("Hàm tính tổng", fisrtNumber , secondNumber); 
    return fisrtNumber+secondNumber;
}

// Để hàm được thực thi thì cần phải gọi 

 sum(10,20);
//Lấy kết quả trả về 
const result =sum(10,20);
console.log('result: ', result);


//Tính tổng  cácc số trong mảng sau:
const firstArray=[10,30,40,20,90,100];
function sumArray(array){
    let total=0;
    for ( let i = 0 ; i< array.length ; i++){
        total+=array[i];
    }
    return total;
}
const totalSumArray = sumArray(firstArray);
console.log("totalsumarray", totalSumArray);


// Function expresstion

const expressFunc = function (firstNumber , secondNumber){
    return firstNumber+secondNumber;
}
    const result_1= expressFunc(10,20);

    console.log("result_1: ", result_1);
    
// Arrow function
// Lưu ý với những hàm có logic xử lý đơ giản thì có thể return trực tiếp mà kgoonf cần từ khóa return
// Arrow function không có ngữ cảnh (dùng từ khóa this ) và không có object constructor

const getName = (userName) => {
    return `Tên của tôi là ${userName}`;
};
console.log(getName("Nguyễn Văn A"));
// Quy tắc coment hàm theo chuẩn của JSDoc
/**
 * @descriptiom Hàm định dạng chuỗi họ và tên
 * @param {*} firstName Họ và tên đệm
 * @param {*} LastName Tên
 * @returns Họ và tên đầy đủ
 * @author Vũ Đức Hoàng(06/02/2026)
 * @modified: Nguyễn Văn A (04/02/2026)
 */
const getFullName = (firstName,LastName)=>
     `Họ và tên ${firstName} ${LastName}`;

getFullName("Nguyễn Văn","Nam");


//IIFE
(
    () =>{
        console.log("ILFE");
        
    }
)();