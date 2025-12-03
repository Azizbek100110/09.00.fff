//     MASSIVLAR

function misol(x, y, z){
    return (x+y+z)*2;
}
console.log(misol(1,2,3));// 12


function misol2(a, b){
    return Math.pow(a,2)+Math.pow(b,2);
}
console.log(misol2(4, 3))// 25


const fruits = [" BMW" ,"  MERS","  AUDIO" ];
console.log(fruits.length) // 3 (length-uzunlik)


const array1 = [5, 6];
const array2 = [3, 4];
const result =array1.concat(array2);
console.log(result);// [5, 6, 3, 4]


const meva1 = ["banan", "orange", "apple", "mango"];
document.getElementById('demo').innerHTML =meva1.toString();//banan,orange,apple,mango


const meva2 = ["banan", "orange", "apple", "mango"];
console.log(meva2.join('*'))//banan*orange*apple*mango


const meva3= ["banan", "orange", "apple", "mango"];
console.log(meva3.at(0));// banan
console.log(meva3.at(-2))// apple


const meva4 = "Hello World";
console.log(meva4.at(1));// e
console.log(meva4.at(-5));// w


let meva = ["banan", "orange", "apple", "mango"];
let oxirgi =meva.pop();
console.log(oxirgi);// mango
console.log(meva);//  ['banan', 'orange', 'apple']


let meva5 = ["banan", "orange", "apple", "mango"];
let boshi =meva5.shift();
console.log(boshi);// banan
console.log(meva5);// ['orange', 'apple', 'mango']


let meva6 = ["banan", "orange", "apple", "mango"];
let end =meva6.push("banan");
console.log(end);// 5
console.log(meva6);// ['banan', 'orange', 'apple', 'mango', 'banan']


let meva7 = ["banan", "orange", "apple", "mango"];
let oldinga =meva7.unshift("mango");
console.log(oldinga);// 5
console.log(meva7);// ['mango', 'banan', 'orange', 'apple', 'mango']


let meva8 = ["banan", "orange", "apple", "mango"];
let home =meva8.unshift("mango");
console.log(home);// 5
console.log(meva8);// ['banan', 'orange', 'apple', 'mango']


const element = [[1,2], [3,4], [5,6]];
const newelement = element.flat();
console.log(newelement);//  [1, 2, 3, 4, 5, 6]


let deeparray = [1, 2, [ 3, 4, [ 5, 6, [ 7, 8]]]];
console.log(deeparray.flat(1)); //  [1, 2, 3, 4, Array(3)]
console.log(deeparray.flat(2)); // [1, 2, 3, 4, 5, 6, Array(2)]
console.log(deeparray.flat(Infinity)); // [1, 2, 3, 4, 5, 6, 7, 8]


let mevalar =['olma', 'banan', 'anor', 'olcha'];
let yangimevalar = meva.splice(-1,1);
console.log(yangimevalar);// ['apple']


let meva9 =['olma', 'banan', 'anor', 'olcha'];
meva9.splice(-1,1, 'ananas');
console.log(meva9);//  ['olma', 'banan', 'anor', 'ananas']


let meva10 =['olma', 'banan', 'anor', 'olcha'];
let tozameva = meva10.toSpliced(2,2);
console.log(tozameva);// ['olma', 'banan']
console.log(meva10);// ['olma', 'banan', 'anor', 'olcha']


let meva11 =['olma', 'banan', 'anor', 'olcha'];
let boshqachameva =meva11.toSpliced(-1,1, 'qizil olma');
console.log(boshqachameva);//  ['olma', 'banan', 'anor', 'qizil olma']


let rang = ['qizil', 'yashil', 'sariq', 'pushti'];
let yangirang = rang.slice(0,2);// qizil, yashil
console.log (yangirang);// ['qizil', 'yashil']


let mevalar1 =['olma', 'banan', 'anor', 'olma'];
console.log(mevalar1.indexOf('banan'));// 1 
console.log(mevalar1.indexOf('olma'));// 0 
console.log(mevalar1.indexOf('shaptoli'));// -1 
console.log(mevalar1.indexOf('olma', 1));// 3


let meva12=['olcha', 'banan', 'anor', 'olma'];
console.log(meva12.lastIndexOf('banan'));// 1 
console.log(meva12.includes('olma'));// true 
console.log(meva12.includes('apilsin'));//false


let numberr = [10, 20, 30, 40, 50];
let newnumber =numberr.find((num)=> num > 25);
console.log(newnumber);// 30
let newnumberr = numberr.find((num) => num %25==0);
console.log(newnumberr);// 50


let number1 = [10, 20, 30, 40, 50];
let index =number1.findIndex((num) => num > 25);
console.log(index);// 2


let number2 = [10   , 20, 30, 40, 50];
let kop = number2.filter((num) => num > 25);                        
console.log(kop);// [30, 40, 50]


let yoshm = [15, 20, 25, 30];
let yoshcha = yoshm.some((num) => num > 18);
console.log(yoshcha);//true


let yoshn= [19, 20, 25, 30];
let yoshlar = yoshn.every((num) => num > 18);
console.log(yoshlar);// true


let meva13 = ['olma', 'banan', 'anor', 'Gilos'];
meva13.sort();
console.log(meva13); // ['Gilos', 'anor', 'banan', 'olma'] alfabet tartibi


let son1 =[40,100,1,5,25,10];
son1.sort();
console.log(son1);//  [1, 10, 100, 25, 40, 5] //matn ko`rinishida saralidi


let son2 =[40,100,1,5,25,10];
son2.sort((a,b) => a-b);
console.log(son2); //  [1, 5, 10, 25, 40, 100]


let son3 = [40,100,1,5,25,10];
son3.sort((a,b)=>b-a);
console.log(son3); //  [100, 40, 25, 10, 5, 1]


let talaba1 = [
    {ism:'Ali', baho:85},
    {ism:'Vali', baho:70},
    {ism:'Sali', baho:90}
]
talaba1.sort((a,b)=> a.baho-b.baho);
console.log(talaba1);//{ism: 'Vali', baho: 70} {ism: 'Ali', baho: 85}  {ism: 'Sali', baho: 90}


let ism = ['olim', 'anvar', 'vali', 'salim'];
ism.sort((a,b)=> a.localeCompare(b));
console.log(ism);// ['anvar', 'olim', 'salim', 'vali']


let son4= [1,2,3,4,5,6,7,8,9];
son4.sort(()=> 0.5-Math.random());
console.log(son4);// [9, 7, 1, 2, 3, 4, 5, 6, 8] tasodifiy


let son5 = [1,2,3,4,5];
son5.reverse();
console.log(son5); // [5, 4, 3, 2, 1]


let ism1 = ['olim', 'iskandar', 'ali', 'muhammad', 'bobur'];
ism1.sort((a,b)=>a.length-b.length);
console.log(ism1);//  ['ali', 'olim', 'bobur', 'iskandar', 'muhammad']


let sana =[
    new Date("2023-05-15"),
    new Date('2021-10-07'),
    new Date('2022-12-25'),
    new Date('2024-01-01')
]
sana.sort((a,b)=> b-a);
console.log(sana);


let talaba2=[
    {ism: "ali", baho:85},
    {ism: "vali", baho:70},
    {ism: "salim", baho:90},
    {ism: "botir", baho:60}
]
talaba2.sort((a,b)=> b.baho-a.baho);
console.log(talaba2);// {ism: 'salim', baho: 90} {ism: 'ali', baho: 85} {ism: 'vali', baho: 70} {ism: 'botir', baho: 60}