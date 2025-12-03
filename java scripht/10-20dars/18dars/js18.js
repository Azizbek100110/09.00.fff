// let person={
//     name:"Ali",
//     age:16,
//     country:"Uzbekiston"
// };
// for (let key in person){
//     console.log(`${key}: ${person[key]} `);
// }


// let fruits= ["Olma","olcha", "banan"];
// for(let index in fruits){
//     console.log(` ${index}: ${fruits[index]}`);
// }

// let car ={
//     brand: "toyota",
//     model:"camry",
//     year:2022
// };
// let keys =[];
// for (let key in car){
//     keys.push(key);
// }
// console.log(keys);


// let fruits= ["Olma","olcha", "banan"];
// for(let fruit of fruits){
//     console.log(fruit);
// }


// let word="JAVASCRIPT";
// for (let char of word){
//     console.log(char);
// }


// let user = new map([
//     ["name","ali"],
//     ["age",25],
//     ["country","Uzbekistan"]
// ]);
// for(let [key, value] of user){
//     console.log(`${key}:${value}`);
// }


// let i=1;
// while(i<=5){
//     console.log(i);
//     i++;
// }


// let dunyo="hello";
// let index1=0
// while(index1<dunyo.length){
//     console.log(dunyo[index1]);
//     index1++;
// }


// let fruits= ["Olma","olcha", "banan"];
// let n=0;
// while(n<fruits.length){
//     console.log(fruits[n]);
//     n++;
// }


// let m=0;
// while(true){
//     console.log(m);
//     m++;
//     if(i===5) break;
// }


// let user =new Map([
// ["name", "ali"],
// ["age", 25],
// ["country", "uzbekiston"]
// ]);
// let keys =user.keys();
// let key= keys.next();
// while(!key.done){
//     console.log(`${key.value}:${user.get(key.value)}`);
//     key=keys.next();
// }


// let user =new Map([
//     ["name", "ali"],
//     ["age", 25],
//     ["country", "uzbekiston"]
// ]);
// let iterator=user.keys();
// console.log(iterator.next());
// console.log(iterator.next());
// console.log(iterator.next());
// console.log(iterator.next());


// let i=5;
// do{
//     console.log(i);
//     i++;
// }while(i<5);


// let i=1;
// let sum =0;
// while(i<=10){
//     sum+=i;
//     i++;

// }
// console.log(`yig'indi: ${sum}`)


let number;
while(number !=="salom"){
    number=(prompt("salom deb kiriting:"));
}
console.log("Raxmat!")