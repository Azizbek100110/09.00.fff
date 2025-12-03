// IF ELSE

let yosh =20;
if (yosh>=18){
    console.log("Siz balog'at yoshiga yetgansiz.");
}
else{
    console.log("siz hali voyaga yetmagansiz");
}


let ball = 75;
if(ball>=90){
    console.log("Siz a`lo baho oldingiz");
}
else if(ball>=75){
    console.log("Siz yaxshi baho oldingiz.");
}
else if(ball>=50){
    console.log("Siz qoniqarli baho oldingiz.");
}
else{
    console.log("Siz imtihondan o`tolmadingiz.");
}


let yosh1 = 20;
let natija = yosh>=18?"Balog`at yoshida":"Voyaga yetmagan";
console.log(natija);


let son =7;
let natija2 =(son%2===0)?"Juft son":"Toq son";
console.log(natija2);


let son2 = -5;
let natija3 =(son2>0)?"Ijobiy":(son2<0)?"Manfiy":"Nol";
console.log(natija3);// manfiy


let son3 =4;
let son4 =5;
let natija4 = (son3>son4)?"4 katta":(son3===son4)?"teng":"5 katta";
console.log(natija4); 


let yosh2 =25;
let hujjatibor=true;
if(yosh2>=18&&hujjatibor){
    console.log("Siz haydovchilik guvonnomasi olishing mumkin");
}
else{
    console.log("Siz haydovchilik guvohnomasi berilmaydi");
}


let yosh3 = 5;
if(yosh ===6 || yosh ===7){
    console.log('siz 1-sinfga qabul qilindingiz');
}
else{
    console.log("siz maktabvga qabul qilinmadingiz");
}


let login ="admin";
let parol ="12345";
if(login ==="admin"&& parol ==="12345"){
    console.log("Tizimga muvaffaqiyatli kirdingiz");
}
else{
    console.log("Login yoki porol xato");
}


let soat1 = "22:00";
if (soat1 ==="6:00" && soat1 ==="12:00"){
    console.log("Xayirli tong");
}
else if(soat1 ==="12:00" && soat1 ==="18:00"){
    console.log("Xayirli kun");
}
else if(soat1 ==="18:00" && soat1 ==="22:00"){
    console.log("Xayirli kech");
}
else{
    console.log("tunga salom");
}


let havo = 26;
if (havo<=25){
    console.log("havo sovuq");
}
else{
    console.log("havo issiq");
}



let yosh4 =16;
let guvihnama=false;
let ruxsat=true;
if (yosh4>18||guvihnama){
    console.log("Ro`yhatdan o`tish mumkin");
}
else if (yosh4<18&&ruxsat){
    console.log("Ro`yhatdan o`tish mumkin");
}
else{
    console.log("Ro`yhatdan o`tish mumkin emas");
}


let a=12;
let b=18;
let c=15;
if(a<b&&b>c){
    console.log("b katta");
}
else if(c>b&&c>a){
    console.log("c katta");
}
else {
    console.log("a katta");
}