const box =document.getElementById('box');
const info = document.getElementById("info")
const star = document.getElementById("star")
const bomb = document.getElementById("bomb")

let posX =100;
let posY =100;
let ball = 0;

//tasadofiy joylashuv funksiyasi
function randomPos(maxX, maxY) {
    return{
        x: Math.floor(Math.random()*(maxX-30)),
        y: Math.floor(Math.random()*(maxY-30))
    };
}

function placeElement(el){
    const pos = randomPos(window.innerWidth, window.innerHeight);
    el.style.left =pos.x +'px';
    el.style.top =pos.y +'px';
}
// Boshlang'ich joylar
placeElement(star);
placeElement(bomb);

document.addEventListener('keydown', (e) => {
    let step = e.shiftKey  ? 20:10;

    if(e.key === "ArrowRight") posX+= step;
    else if(e.key === "ArrowLeft") posX -=step;
    else if(e.key === "ArrowUp") posY -=step;
    else if(e.key === "ArrowDown") posY +=step;

    //chegaralar
    posX = Math.max(0, Math.min(window.innerWidth- 50, posX));
    posY = Math.max(0, Math.min(window.innerHeight- 50, posY));

    box.style.left = posX + "px";
    box.style.top = posY + "px";
    info.innerText = `X: ${posX}, Y: ${posY} | Ball: ${ball}`;

    //To'qnashuvni tekshiruvi
    function isTouching(el){
        const rect1 =  box.getBoundingClientRect();
        const rect2 =  el.getBoundingClientRect();
        return !(
            rect1.right < rect2.left ||
            rect1.left > rect2.right ||
            rect1.bottom < rect2.top ||
            rect1.top > rect2.bottom 
        );
    }

    // yulduzga tegsa - ball +=1
    if(isTouching(star)){
        ball++;
        placeElement(star);
        placeElement(bomb);
        info.innerText =`X:${posX}, ${posY} | Ball: ${ball}`;
    }
    //bombaga tegsa- oyin tugadi
    if(isTouching(bomb)){
        alert("o'yin tugadi! Sizning ballingiz" + ball);
        //reset
        posX = 100;
        posY = 100;
        ball = 0;
        box.style.left = posX + "px";
        box.style.top = posY + "px";
        placeElement(star);
        placeElement(bomb);
        info.innerText = `X:${posX}, Y:${posY} | Ball: ${ball}`;
    }
});