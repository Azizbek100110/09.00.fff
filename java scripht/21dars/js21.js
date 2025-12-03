// 2-usul
let btn2=document.getElementById('myButton');
btn2.onclick= function(){
    alert('2-usulni organdik')
    console.log('2-usulni ham o`rgandik')
}

// 3-usul
let btn3=document.getElementById('myButton3');
btn3.addEventListener('click', function(){
    alert('addEventListener oynaga qaltip chiqdi')
});
btn3.addEventListener('click', function(){
    console.log('addEventListener console logga chiqdi')
}); 

// 4-usul
// 4.2-usul
let btn4 = document.getElementById('myButton4');
btn4.addEventListener('dblclick', function(){
    alert('ikki marta bosish')
    console.log('ikki marta bosish')
});
//4.3-usul
let btn43 = document.getElementById('myButton43');
btn43.ondblclick=function(){
    alert('ikki marta bosish ondblclick')
    console.log('ikki marta bosish ondblclick')
};
//4.4-usul
let btn44 =document.getElementById('colorbtn');
btn44.addEventListener('dblclick' ,function(){
    btn44.style.backgroundColor ='red';
    btn44.style.fontSize='50px';
    btn44.style.width='200px';
    btn44.style.height='80px'
    btn44.style.color='green';
    console.log('color dblclick orqali razmeri va rangini o`zgartirish ')
})
//4.5-usul
let btn45= document.getElementById('myimg1');
btn45.addEventListener('dblclick', function(){
    if(btn45.src.includes('js1.png')){
        btn45.src="js4.png";
    }
    else{
        btn45.src ='js1.png';
    }
});

//misol

