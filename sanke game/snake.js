const canvas =document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const grid = 16;
let count = 0;
let score = 0;
let gameStarted=false;

let snake = {
    x: 160,
    y: 160,
    dx: grid,
    dy:0,
    cells: [],
    maxCells:4
};

let food = {
    x:320,
    y:320
};

function getRandomInt(min,max){
    return Math.floor(Math.random()*(max - min))+min;
}

function resetGame(){
    snake.x = 160;
    snake.y = 160;
    snake.cells = [];
    snake.maxCells = 4;
    snake.dx = grid;
    snake.dy = 0;
    food.x = getRandomInt(0, 25) * grid;
    food.y = getRandomInt(0, 25) * grid;
    score = 0;
    gameStarted = true;
}

function gameLoop(){
    requestAnimationFrame(gameLoop);
    if(!gameStarted){
        ctx.fillStyle = 'black';
        ctx.font = '20px Arial';
        ctx.TextAlign = 'center';
        ctx.fillText('O`yini boshlash uchun istalgan tugmani bosing', canvas.width /2, canvas.height / 2);
        return;
    }

    if(++count < 10){
        return;
    }
    count = 0;
    ctx.clearRect(0,0, canvas.width, canvas.height);
    update();
    draw();
}
function update(){
    snake.x += snake.dx;
    snake.y += snake.dy;

    //devorga urilishni tekshirish
    if(snake.x<0 || snake.x>= canvas.width || snake.y<0 || snake.y >= canvas.height){
    gameStarted = false;
    return
    }

    snake.cells.unshift({x:snake.x, y:snake.y});

    if(snake.cells.length > snake.maxCells){
        snake.cells.pop();
    }

    if(snake.x === food.x && snake.y === food.y){
        snake.maxCells++;
        score++;
        food.x = getRandomInt(0,25)*grid
        food.y = getRandomInt(0,25)*grid
    }

    for (let i=1; i < snake.cells.length; i++){
        if(snake.x === snake.cells[i].x && snake.y === snake.cells[i].y){
            gameStarted = false;
            break;
        }
    }
}


function draw(){
    ctx.fillStyle = 'green';
    snake.cells.forEach(function(cell,index){
        ctx.fillRect(cell.x, cell.y, grid -1, grid -1);
    });

    ctx.fillRect(food.x, food.y, grid -1, grid -1);

    //ochka chiqarish
    ctx.fillStyle= 'black';
    ctx.font= '16px Arial';
    ctx.TextAlign = 'left';
    ctx.fillText('ochko:' +score, 10, 20);

    //o`yin tugagandan kiyingi xabar
    if(!gameStarted){
        ctx.fillStyle = 'black';
        ctx.font= '16px Arial';
        ctx.TextAlign = 'center';
        ctx.fillText('o`yin tugadi! ochko: ' +score, canvas.width / 2, canvas.height / 2-30);
        ctx.font = '18px Arial';
        ctx.fillText('qayta boshlash uchun istalgan tugmani bosing' , canvas.width / 2, canvas.height / 2+10);     
    }
}

document.addEventListener('keydown', function(e){
    if(!gameStarted){
        resetGame();
        return;
    }

    if(e.key === 'ArrowLeft' && snake.dx === 0){
        snake.dx = -grid;
        snake.dy = 0
    }else if (e.key == 'ArrowUp' && snake.dy ===0){
        snake.dy = -grid;
        snake.dx = 0
    }else if (e.key ==='ArrowRight' && snake.dx ===0){
        snake.dx = grid;
        snake.dy = 0
    }else if(e.key === 'ArrowDown' && snake.dy ===0){
        snake.dy = grid;
        snake.dx = 0
    }
});

requestAnimationFrame(gameLoop);