const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const keys = new Set();

window.addEventListener("keydown", (event) => {
    keys.add(event.code);
});

window.addEventListener("keyup", (event) => {
    keys.delete(event.code);
});



const myRect = {
    x : 10,
    y : 10,
    width: 100,
    height: 100,
    speed : 1
};

function update()
{
if (keys.has("KeyD")) {
        myRect.x += myRect.speed;
    }
    
}

function render()
{
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "green";
    ctx.fillRect(myRect.x, myRect.y, myRect.width, myRect.height);
}




function gameloop()
{
    update();
    render();
    requestAnimationFrame(gameloop);
}

requestAnimationFrame(gameloop);
