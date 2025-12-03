// let sonlar = [3, 8, 12, 5, 7, 14, 6];
// let juftson= sonlar.filter((num) => num %2==0);
// console.log(juftson);


// let talabalar = [
//     {id: 101, ism: 'Ali'},
//     {id: 102, ism: 'Vali'},
//     {id: 103, ism: 'Salim'}
// ];
// let talaba = talabalar.filter((num) => num.id == 102);
// console.log(talaba); 



// //      MASSIVLAR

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