"use strict";

const ballPosition = { top: 0, left: 0 };
let ballRotation = 0;

function setBallPosition() {
    ball.style.left = ballPosition.left + "px";
    ball.style.top = ballPosition.top + "px";
}

function rotateBall() {
    ballRotation = (ballRotation + 45) % 360;
    ball.style.transform = `rotate(${ballRotation}deg)`;
}

function targetPosition() {
    return {
        left: target.offsetLeft + (target.offsetWidth - ball.offsetWidth) / 2,
        top: target.offsetTop + (target.offsetHeight - ball.offsetHeight) / 2
    };
}