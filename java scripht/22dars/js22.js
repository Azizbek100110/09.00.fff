//m1-usul
let m1box = document.getElementById('mbox1');
m1box.addEventListener('mouseenter', function(){
    m1box.style.backgroundColor="green";
    m1box.style.width="200px";
    m1box.style.height='200px';
    m1box.style.borderRadius='100%';
})
m1box.addEventListener('mouseleave', function(){
    m1box.style.backgroundColor="red";
    m1box.style.width="100px";
    m1box.style.height='100px';
    m1box.style.borderRadius='0%';
})

//m2-usul
let m2box = document.getElementById('mbox2');
m2box.addEventListener('mousemove', function(b){
    m2box.innerText=` X:${b.offsetX}, Y:${b.offsetY}`;
});
m2box.addEventListener('mouseleave', function(){
    m2box.innerText = "Siz maydondan chiqib kettingiz (OUT): kardinatani ko`rish uchin maydonga qaytong!!!"
})
//m3-usul
let m3box = document.getElementById('mbox3');
m3box.addEventListener('contextmenu', function(e){
    e.preventDefault();
    alert('o`ng tugma bosildi');
})
// m3-usul uchun masala
