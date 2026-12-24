var canvas= document.querySelector(".canvas");
var ctx= canvas.getContext("2d");
var scale= 15;
var rows= canvas.height/scale;
var columns= canvas.width/scale;

let snake= [];
snake[0]= {
    x: (Math.floor(Math.random()*columns))*scale,
    y:(Math.floor(Math.random()*rows))*scale
    // x: 0,
    // y:0
}

let food= {
    x: (Math.floor(Math.random()*columns))*scale,
    y:(Math.floor(Math.random()*rows))*scale
}
let dir= "right";

document.onkeydown=direction;
function direction(event){
    let key=event.keyCode;
    if(key==37 && dir != "right"){
        dir="left";
    }else if(key==38 && dir != "down"){
        dir="up";
    }else if(key==39 && dir != "left"){
        dir="right";
    }else if(key==40 && dir != "up"){
        dir="down";
    }
}
// ctx.fillRect(10, 10, scale, scale);//(xstart, ystart, xsize, ysize)
// ctx.strokeRect(10, 10, scale, scale);//border draw(xstart, ystart, xsize, ysize)


let playGame= setInterval(draw,100);
function draw(){
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < snake.length; i++) {
        ctx.fillStyle= "white";
        ctx.strokeStyle="red"; 
        ctx.fillRect(snake[i].x, snake[i].y, scale, scale);
        ctx.strokeRect(snake[i].x, snake[i].y, scale, scale);    
    }


    ctx.fillStyle= "white";
    ctx.strokeStyle="green"; 
    ctx.fillRect(food.x, food.y, scale, scale);
    ctx.strokeRect(food.x, food.y, scale, scale);    
        
    let snakeX= snake[0].x;
    let snakeY= snake[0].y;
    //console.log(snakeX);
    if(dir=="left")snakeX-=scale;
    if(dir=="up")snakeY-=scale;
    if(dir=="right")snakeX+=scale;
    if(dir=="down")snakeY+=scale;

    if(snakeX>=canvas.width){
        snakeX=0;
    }
    if(snakeY>=canvas.height){
        snakeY=0;
    }
    if(snakeX<0){
        snakeX=canvas.width;
    }
    if(snakeY<0){
        snakeY=canvas.height;
    }

    if(snakeX==food.x && snakeY==food.y){
        food={
            x: Math.floor(Math.random()*columns)*scale,
            y: Math.floor(Math.random()*rows)*scale
        }
    }else {
        snake.pop();
    }
    let newHead={
        x: snakeX,
        y: snakeY
    }
    if(eatSelf(newHead,snake)){
        clearInterval(playGame);
    }
    //snake.pop();
    snake.unshift(newHead);
}

function eatSelf(head, array){
    for (let i = 0; i < array.length; i++) {
       if (head.x==array[i].x && head.y==array[i].y) {
         return true;
       }
    }
       return false;
}