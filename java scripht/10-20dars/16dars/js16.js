// let kun = 3;
// let kun = parseInt(prompt("Hafata kunini kiriting (1-7"));
// switch(kun){
//     case 1:
//         console.log("Dushanba");
//         break;
//     case 2:
//         console.log("Seshanba");
//         break;    
//     case 3:
//         console.log("Chorshanba");
//         break;
//     case 4:
//         console.log("Payshanba");
//         break;
//     case 5:
//         console.log("Juma");
//         break;
//     case 6:
//         console.log("Shanba");
//         break;
//     case 7:
//         console.log("Yakshanba");
//         break;
//     default:
//         console.log("Noto`g`ri kun raqami")    
//     }


// let ism = prompt("Ismimgizni kiriting");
// console.log(`Salom ${ism} 
// Sizga qanday yordam bera olaman?`);


// let javob = confirm("dasturdan chiqmoqchimisiz?");
// if(javob){
//     console.log("dastur tugadi");
// }
// else{
//     console.log("Dastur davom etmoqda");
// }


// console.log(parseInt('42'));//42
// console.log(parseInt('101',2));//5
// console.log(parseInt('3E8', 16));//1000
// console.log(parseInt('42px'));//42
// console.log(parseInt('px42'));// NaN
// console.log(parseInt(''));//NaN


// console.log(parseFloat("3.14"));//3.14
// console.log(parseFloat("10.5px"));//10.5
// console.log(parseFloat("px10.5"));//NaN
// console.log(parseFloat("3,14"));//3
// console.log(parseFloat("123e-2"));//1.23


// console.log(Number("42"));//42
// console.log(Number("3.14"));//3.14
// console.log(Number("10px"));//NaN
// console.log(Number(""));//0
// console.log(Number(true));//1
// console.log(Number(false));//0


// let oy =parseInt(prompt("oy raqamini kiriting"));
// switch (oy) {
//     case 12:
//     case 1:
//     case 2:   
//         console.log("qish");     
//         break;
//     case 3:
//     case 4:
//     case 5:   
//         console.log("Bahor");     
//         break;
//     case 6:
//     case 7:
//     case 8:   
//         console.log("Yoz");     
//         break;
//     case 9:
//     case 10:
//     case 11:   
//         console.log("Kuz");     
//         break;            
//     default:
//         console.log("noto`g`ri oy raqamini kiritingiz");
//         break;
// }


// let til= prompt("o`z tilingizni kiriting")
// switch(til){
//     case 'uzbekcha':
//     console.log("Salom");
//     break;
//     case 'inglizcha':
//     console.log("hello");
//     break;
//     case 'ruscha':
//     console.log("привет");
//     break;
// }


let birinchi = parseInt(prompt("birinchi sonni kiriting"))
let ikkinchi = parseInt(prompt("ikkinchi sonni kiriting"))
let amallar= prompt("arifmetik amal kiriting")

switch(amallar){
    case ("+"):
        console.log(`natija: ${birinchi+ikkinchi}`);
        break;
    case ("-"):
        console.log(`natija: ${birinchi-ikkinchi}`);
        break;
    case ("*"):
            console.log(`natija: ${birinchi*ikkinchi}`);
            break;            
    case ("/"):
        console.log(`natija: ${birinchi/ikkinchi}`);
        break;
}