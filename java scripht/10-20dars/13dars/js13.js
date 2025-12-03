let odamlar = [
    {ism:"Ali", familya:"Karimov"},
    {ism:"Vali", familya:"Toshmatov"},
    {ism:"Salim", familya:"Narzullayev"},
    {ism:"Botir", familya:"Xolmatov"}
]
let odamlar1 =odamlar.map(num => `${num.ism} ${num.familya}`);
console.log(odamlar1);//['Ali Karimov', 'Vali Toshmatov', 'Salim Narzullayev', 'Botir Xolmatov']


// massiv tugadi


// function

function salombe(){
    console.log("Salom, dunyo!");
}
salombe();


function salomber(ism){
    console.log(`Salom, ${ism}`);
}
salomber("ali");


function ismfamilya(ism, familya, id){
    console.log(`Salom ${ism} ${familya} saytimizga xush kelibsiz! Sizning id raqamingiz: ${id} `);
}
ismfamilya("Odamboy"," O`razboyev", "1593537");


//objects
//opp


let mahsulot ={
    nomi: "Iphone15",
    narx: 1200,
    chegirma:10,
    mavjud:true,
    baholar:[5,4,5,3],
    info: function(){
        return  `${this. nomi} narxi ${this.narx}$, chegirma${this.chegirma}%`;
    }
};
console.log(mahsulot.info());


let settings ={
    til:"uz",
    qorongirejim:true,
    ovoz:false
};
console.log(settings.qorongirejim ? "qorong'i rejim yoqilgan": "oq rejim");
console.log(settings["til"]);
settings.manzil = "Xorazm";
settings["telefon"]= "+998933415677";
console.log(settings);