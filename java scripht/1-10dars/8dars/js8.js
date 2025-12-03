// massiv davomi

// const element = [[1,2], [3,4], [5,6]];
// const newelement = element.flat();
// console.log(newelement);


// let deeparray = [1, 2, [ 3, 4, [ 5, 6, [ 7, 8]]]];
// console.log(deeparray.flat(1)); //1,2,3,4
// console.log(deeparray.flat(2)); //1,2,3,4,5,6
// console.log(deeparray.flat(Infinity)); // 1,2,3,4,5,6,7,8
// flat sanini kiritamiz kiriting sonimizi gacha chiqarib beradi yani ([]) o`chirrib toshidi  1sini


// let mevalar =['olma', 'banan', 'anor', 'olcha'];
// let yangimevalar = meva.splice(-1,1);
// console.log(yangimevalar);// olma, banan, anor
//(-1,1) oxirdagi elementni o`chirish buyriqi


// let meva =['olma', 'banan', 'anor', 'olcha'];
// meva.splice(-1,1, 'ananas');
// console.log(meva);// olma, banan, anor, ananas
//(-1,1, 'ananas') bu oxigi elementni olib tashlab ananas qo`yib beradi 


// let meva =['olma', 'banan', 'anor', 'olcha'];
// let tozameva = meva.toSpliced(2,2);
// console.log(tozameva);//olma, banan
// console.log(meva);//olma, banan, anor, olcha


// let meva =['olma', 'banan', 'anor', 'olcha'];
// let boshqachameva =meva.toSpliced(-1,1, 'qizil olma');
// console.log(boshqachameva);// olma, banan, anor, qizil olma


// let rang = ['qizil', 'yashil', 'sariq', 'pushti'];
// let yangirang = rang.slice(0,2);// qizil, yashil
// console.log (yangirang);// (-) orqali ohirdan nushalab olsada bo`ladi