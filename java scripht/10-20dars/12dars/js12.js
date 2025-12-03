// let meva15= [ "olma", "banan", "gilos", "anor"];
// meva15.forEach((meva,index)=>{
//     console.log(`${index+1}:${meva}`);
// });//1:olma 2:banan 3:gilos 4:anor


// let son8= [2,4,6,8];
// let kvadrat=.map


let oquvchilar = [
    {ism:"ali", baho:95},
    {ism:"vali", baho:78},
    {ism:"salim", baho:88},
    {ism:"zokir", baho:65}
];
oquvchilar.forEach((son, index)=>{
    console.log(`${index+1})${son.ism} - ${son.baho} ball`);
});//1)ali - 95 ball  2)vali - 78 ball 3)salim - 88 ball 4)zokir - 65 ball


let ishchilar =[
    {ism:"ali", moash:500},
    {ism:"vali", moash:700},
    {ism:"salim", moash:900},
    {ism:"zokir", moash:1200}
];
let prasent=ishchilar.map(ishchi=>({
    ism:ishchi.ism,
    moash:ishchi.moash*1.1
}));
console.log(prasent);


let mahsulotlar =[
    {nomi:"Noutbuk", narx:2000},
    {nomi:"telefon", narx:1500},
    {nomi:"planshet", narx:1000},
    {nomi:"quloqchin", narx:200}
];
mahsulotlar.forEach((son)=>{
    let chegirmaNarx=son.narx*0.8;    
    console.log(`${son.nomi}- chegirma bilan: $${chegirmaNarx}`);
});


