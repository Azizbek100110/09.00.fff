let odam ={
    ism: "Ali",
    yosh: 15,
    kasb:"Dasturchi"
};
console.log(odam);//ism:"Ali"     kasb: "Dasturchi"     yosh:15
console.log(odam.ism);//Ali
console.log(odam["ism"]);//Ali
odam.manzil="Xorazm";
odam.telefon="770193344";
console.log(odam);//  ism: 'Ali', yosh: 15, kasb: 'Dasturchi', manzil: 'Xorazm', telefon: '770193344'
odam.kasb="Muhandis";
console.log(odam.kasb);//Muhandis
delete odam.yosh;// yoshni olib tashidi
console.log(odam);//{ism: 'Ali', kasb: 'Muhandis', manzil: 'Xorazm', telefon: '770193344'}



let student ={
    ism: "Hasan",
    yosh: 20,
    kurs:2,
    info: function(){
        return `${this.ism} ${this.kurs}-kurusda o'qidi yoshi ${this.yosh} yosh.`;
    }
};
console.log(student.info());  //Hasan 2-kurusda o'qidi yoshi 20 yosh.


let kitob ={
    nomi:"JavaScript Asoslar",
    muallif:{
        ism:"John",
        familiya:"Doe"
    },
    nashryili:2022
};
console.log(kitob.muallif.ism);//john


let telefonn= {
    brend:"Apple",
    model:"Iphone 13",
    narx:1200
};
console.log(Object.keys(telefonn));//['brend', 'model', 'narx']
console.log(Object.values(telefonn));//['Apple', 'Iphone 13', 1200]
console.log(Object.entries(telefonn));//['brend', 'Apple']  ['model', 'Iphone 13']  ['narx', 1200]


let user1 ={ism:"Ali", yosh:30};
let user2 ={...user1, kasb:"Dasturchi"};
console.log(user2);//{ism: 'Ali', yosh: 30, kasb: 'Dasturchi'}


let a={ism:"Vali"};
let b={yosh:25};
let c=Object.assign(a,b);
console.log(c);// {ism: 'Vali', yosh: 25}


