// const yechim=document.getElementById('sarlovha');
// console.log(yechim)
// yechim.remove();

// const yechim2= document.getElementsByName("username");
// console.log(yechim2);
// const yechim3 = yechim2[0];
// console.log(yechim3);
// yechim3.remove();

// const yechim4 = document.getElementsByName('para');
// console.log(yechim4);
// const yechim5 =yechim4[2];
// console.log(yechim5)

// const byclasslar = document.getElementsByClassName('byclass');
// console.log(byclasslar);
// const byclasslar1= byclasslar[1];
// console.log(byclasslar1);
// byclasslar[0].remove();


// const head4 = document.getElementsByTagName('h4');
// console.log(head4);
// const head4bir = head4[0];
// console.log(head4bir);
// head4[1].remove();

// const cssselektor = document.querySelector(".byclass");
// console.log(cssselektor);
// console.log(cssselektoraAll[2]);// bu xato

// const cssselektoraAll =document.querySelectorAll(".byclass");
// console.log(cssselektoraAll);
// console.log(cssselektoraAll[2]);

// const element = document.getElementById("txcont");
// element.textContent ='Yangi matn bu shu yerga'

// const inpvale = document.getElementById('inp')
// inpvale.value =25

let matn ="aziz";
let teskari =matn.split('').reverse().join('');
if(matn==teskari){
    console.log(`${matn} - bu palindrom`)
}
else{
    console.log(`bu (${matn}) so'z palindrom emas`);
}