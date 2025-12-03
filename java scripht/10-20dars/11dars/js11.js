//    MASSIVLAR


let son6 =[12,5,8,130,44,27,33,90];//juftlani kamayib borish tartibida yoz
let sonlar1=son6.filter((num)=>num %2==0).sort((a,b)=>b-a);
console.log(sonlar1);//  [130, 90, 44, 12, 8]


let talaba3= [
    {ism:"ali", baho:85},
    {ism:"vali", baho:70},
    {ism:"salim", baho:90},
    {ism:"botir", baho:60}
];//bahosi 80dan yuqorilarni ismi
let talabalar1=talaba3.filter((num)=>num.baho >= 80 ).map((num)=>num.ism);
console.log(talabalar1);// ['ali', 'salim']


let matn1= "Javascripyt dasturlash tili juda qiziqarli va kuchli";//matnda 5dan kattalarni chiqarsin
let matnlar= matn1.split(" ").filter((num)=>num.length >5);
console.log(matnlar);// ['Javascripyt', 'dasturlash', 'qiziqarli', 'kuchli']


let odamlar =[
    {ism:"ali", yosh:32},
    {ism:"vali", yosh:25},
    {ism:"salim", yosh:45},
    {ism:"botir", yosh:19}
]
let odamlar1=odamlar.sort((a,b) => b.yosh-a.yosh).filter(num =>num.ism.length >4);
console.log(odamlar1);//  {ism: 'salim', yosh: 45} {ism: 'botir', yosh: 19}


let meva14=["olma", "banan", "gilos", "anor"];
meva14.forEach((meva0,index)=>{
    console.log(`${index+1}:${meva0}`);
});


let son7=[2,4,6,8];
let kvadrat=son7.map(num=>num**2)
console.log(kvadrat);