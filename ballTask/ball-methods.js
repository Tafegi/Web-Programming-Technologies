const ballPosition = {
    top: 0,
    left: 0
}

let ballRotation = 0;

function setBallPosition() {
    ball.style.left = ballPosition.left + 'px';
    ball.style.top = ballPosition.top + 'px';
}

function rotateBall() {
    ballRotation += 45;
    ball.style.transform = `rotate(${ballRotation}deg)`;
}