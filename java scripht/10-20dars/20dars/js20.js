// document.getElementById('sarlovha').style.color="green"

// let p= document.getElementsByName('para');
// p.forEach(i=>{
//     i.style.color='blue';
// })

// let qoshish= document.createElement('h2');
// console.log(qoshish);
// qoshish.innerText='bu yangi paragraft';

// function addElement(){
//     let parent = document.getElementById("container");
//     let newElement=document.createElement("p");
//     newElement.innerText="yangi matn";

//     parent.appendChild(newElement);
// }

// function deleteItem(){
//     let parent =document.getElementById('list');
//     let child =document.getElementById("item1");

//     parent.removeChild(child);
// }
function replaceElement(){
    let parent =document.body;
    let oldElement = document.getElementById('oldText');
    let newElement = document.createElement('p');
    newElement.innerText= "bu yangi matn!";

    parent.replaceChild(newElement, oldElement);
}



const changesarlovha = ()=>{
    const heading =document.getElementById('heading');
    heading.textContent='yangi sarlovha';
}


let btn =document.getElementById('myButton');
btn.onclick=function(){
    alert('Tugma bosildi!');
}

let btn =document.getElementById('btn');

btn.addEventListener("click",function(){
    alert("tugmani bos!");
});

btn.addEventListener("click",function(){
    console.log('konsolga yozildi!')
})