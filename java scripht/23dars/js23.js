// m3-uchun misol
const para =document.getElementById('para');
const menu =document.getElementById('customMenu');

para.addEventListener('contextmenu', function(e){
    e.preventDefault();
    menu.style.display = 'block';
    menu.style.left = `${e.pageX}px`;
    menu.style.top = `${e.pageY}px`;
})

document.addEventListener('click', function(){
    menu.style.display='none';
})

// m3- ikkinchi misol
document.getElementById('myImage').addEventListener('contextmenu', function(e){
    e.preventDefault();
    const confirmDelete = confirm('rasm o`chirildi');
    if(confirmDelete){
        e.target.remove();// rasmni olib tshlidi
    }
})

// keyboard evint
let input = document.getElementById('inputField');
input.addEventListener('keydown', function(evint){
    console.log('bosilgan tugma' +evint.key);
});
document.addEventListener('keydown', function(e){
    if(e.key === 'ArrowUp'){
        console.log("↑ yuqoriga harakat")
    }
    else if(e.key === "ArrowDown"){
        console.log("↓pastga harakat");
    }else if(e.key === "ArrowLeft"){
        console.log("←pastga harakat");
    }else if(e.key === "ArrowRight"){
        console.log("→pastga harakat");}
})