const game = {
    worldWidth: 800,
    worldHeight: 600
};

const playableArea = document.getElementById("playable_area");
const ctx = playableArea.getContext("2d");

playableArea.width = game.worldWidth;
playableArea.height = game.worldHeight;

const keys = new Set();

window.addEventListener("keydown", (event) => {
    keys.add(event.code);
});

window.addEventListener("keyup", (event) => {
    keys.delete(event.code);
});

// I want to at least get a reference of the canvas width and height here so I can use it for out of bounds calculation


const myRect = {
    x : 10,
    y : 10,
    width: 100,
    height: 100,
    speed : 5
};

const goalRect = {
    x: 200,
    y : 200,
    width: 25,
    height: 25
};

function update()
{
    playerInput();


}



function playerInput()
{
    if (keys.has("KeyD")) {

    if(myRect.x + myRect.width < game.worldWidth)
    {
        myRect.x += myRect.speed;
    }
}
if (keys.has("KeyA")){
    if(myRect.x > 0){
        myRect.x -= myRect.speed;
    }
}
if(keys.has("KeyW")){
    if(myRect.y > 0){
        myRect.y -= myRect.speed;
    }
}

if(keys.has("KeyS"))
{
    if(myRect.y + myRect.height < game.worldHeight)
    {
        myRect.y += myRect.speed;
    }
}
}

function render()
{
    ctx.clearRect(0, 0, playableArea.width, playableArea.height);
    ctx.fillStyle = "green";
    ctx.fillRect(myRect.x, myRect.y, myRect.width, myRect.height);

    ctx.fillStyle = "blue";
    ctx.fillRect(goalRect.x, goalRect.y, goalRect.width, goalRect.height);
}




function gameloop()
{
    update();
    render();
    requestAnimationFrame(gameloop);
}

requestAnimationFrame(gameloop);
