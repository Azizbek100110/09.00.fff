// massivni davomi

// let mevalar =['olma', 'banan', 'anor', 'olma'];
// console.log(mevalar.indexOf('banan'));// 1 (index)
// console.log(mevalar.indexOf('olma'));// 0 (index)
// console.log(mevalar.indexOf('shaptoli'));// -1 yani yo`q
// console.log(mevalar.indexOf('olma', 1));// 3 (olma). bu yerda 1 banandan boshlab olmani qidiradi


// let meva=['olcha', 'banan', 'anor', 'olma'];
// console.log(meva.lastIndexOf('banan'));// 1 (oxrdan boshlab qidiradi)
// console.log(meva.includes('olma'));// true (bor)
// console.log(meva.includes('apilsin'));//false


// let numberr = [10, 20, 30, 40, 50];
// let newnumber =numberr.find((num)=> num > 25);
// console.log(newnumber);// 30( birinchi mos element )
// let newnumberr = numberr.find((num) => num %25==0);
// console.log(newnumberr);


// let numberr = [10, 20, 30, 40, 50];
// let index =numberr.findIndex((num) => num > 25);
// console.log(index);// 2( index sonini chiqaradi)


// let numberr = [10, 20, 30, 40, 50];
// let kop = numberr.filter((num) => num > 25);
// console.log(kop);// [30, 40, 50]

// every bn some ni farqi 
// everyda hammasi element e.g. 18dAN KATTA BO`LISHI KK      
//  some bitta element  javab berib bilsa bo`ldi   


// let yoshm = [15, 20, 25, 30];
// let yoshcha = yoshm.some((num) => num > 18);
// console.log(yoshcha);//true

// let yoshn= [19, 20, 25, 30];
// let yoshlar = yoshn.every((num) => num > 18);
// console.log(yoshlar);// true

//misollar



// let products =[
//     {name: 'non', price: 50},
//     {name: 'sut', price: 120},
//     {name: 'olma', price: 80},
//     {name: 'gosht', price: 200}
// ]
// // let oz = products.at(3);
// // console.log(oz);
// let kop =products.filter(num => num.price > 100);
// console.log(kop);// [name: sut, price: 120], [name: gosht, price: 200]




// let sozlar = ['olam', 'banan', 'qovun', 'uzum', 'anor', 'shaftoli'];
// let soz = sozlar.filter ((num) => num.length>5);
// console.log(soz); //SHAFTOLI 