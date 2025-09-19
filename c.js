const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const box = 20;
const rows = canvas.height / box;
const cols = canvas.width / box;

let snake, direction, food, score, game;
const restartBtn = document.getElementById('restartBtn');
const scoreSpan = document.getElementById('score');
const gameOverDiv = document.getElementById('gameover');

function init() {
    snake = [{ x: 10 * box, y: 10 * box }];
    direction = 'RIGHT';
    food = {
        x: Math.floor(Math.random() * cols) * box,
        y: Math.floor(Math.random() * rows) * box
    };
    score = 0;
    scoreSpan.innerText = '得分: ' + score;

    gameOverDiv.style.display = 'none';

    if (game) clearInterval(game);
    game = setInterval(draw, 150);
}

// 键盘控制
document.addEventListener('keydown', changeDirection);
function changeDirection(event) {
    const key = event.keyCode;
    if (key === 37 && direction !== 'RIGHT') direction = 'LEFT';
    if (key === 38 && direction !== 'DOWN') direction = 'UP';
    if (key === 39 && direction !== 'LEFT') direction = 'RIGHT';
    if (key === 40 && direction !== 'UP') direction = 'DOWN';
}

// 碰撞检测
function collision(head, array) {
    return array.some(segment => head.x === segment.x && head.y === segment.y);
}

// 游戏主循环
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 画食物
    ctx.fillStyle = 'red';
    ctx.fillRect(food.x, food.y, box, box);

    // 画蛇
    snake.forEach((segment, index) => {
        ctx.fillStyle = index === 0 ? 'green' : 'lime';
        ctx.fillRect(segment.x, segment.y, box, box);
    });

    // 移动蛇头
    let snakeX = snake[0].x;
    let snakeY = snake[0].y;
    if (direction === 'LEFT') snakeX -= box;
    if (direction === 'UP') snakeY -= box;
    if (direction === 'RIGHT') snakeX += box;
    if (direction === 'DOWN') snakeY += box;

    // 吃到食物
    if (snakeX === food.x && snakeY === food.y) {
        score++;
        scoreSpan.innerText = '得分: ' + score;
        food = {
            x: Math.floor(Math.random() * cols) * box,
            y: Math.floor(Math.random() * rows) * box
        };
    } else {
        snake.pop();
    }

    const newHead = { x: snakeX, y: snakeY };

    // 游戏结束条件
    if (
        snakeX < 0 || snakeX >= canvas.width ||
        snakeY < 0 || snakeY >= canvas.height ||
        collision(newHead, snake)
    ) {
        clearInterval(game);
        gameOverDiv.style.display = 'block'; // 显示 GAME OVER
        return;
    }

    snake.unshift(newHead);
}

// 点击按钮重新开始
restartBtn.addEventListener('click', init);

// 初始化游戏
init();
