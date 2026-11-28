"use strict";

const ball = document.getElementsByClassName("ball")[0];
const field = document.querySelector(".field");
const target = document.querySelector(".ball-target");

let draggingBall = false;

function ballKeydownListener(event) {
    console.log(event.key, event.keyCode);

    let direction;

    switch (event.key) {
        case "ArrowLeft":
            direction = "left";
            break;
        case "ArrowRight":
            direction = "right";
            break;
        case "ArrowUp":
            direction = "up";
            break;
        case "ArrowDown":
            direction = "down";
            break;
        case " ":
            event.preventDefault();
            if (!event.repeat) rotateBall();
            return;
        default:
            return;
    }

    event.preventDefault();

    let step = 100;
    if (event.ctrlKey) {
        step = 1;
    } else if (event.shiftKey) {
        step = 10;
    }

    moveBall(direction, step);
}

function moveBall(direction, step) {
    switch (direction) {
        case "left":
            ballPosition.left -= step;
            break;
        case "right":
            ballPosition.left += step;
            break;
        case "up":
            ballPosition.top -= step;
            break;
        case "down":
            ballPosition.top += step;
            break;
    }

    keepBallInField();
    setBallPosition();
}

function keepBallInField() {
    const maxLeft = field.clientWidth - ball.offsetWidth;
    const maxTop = field.clientHeight - ball.offsetHeight;

    ballPosition.left = Math.max(0, Math.min(ballPosition.left, maxLeft));
    ballPosition.top = Math.max(0, Math.min(ballPosition.top, maxTop));
}

function startDrag(event) {
    draggingBall = true;
    event.dataTransfer.setData("text/plain", "ball");
    event.dataTransfer.effectAllowed = "move";
}

function endDrag() {
    draggingBall = false;
}

function overTarget(event) {
    const ring = target.getBoundingClientRect();
    const dx = event.clientX - (ring.left + ring.width / 2);
    const dy = event.clientY - (ring.top + ring.height / 2);

    return Math.hypot(dx, dy) <= ring.width / 2;
}

function allowDrop(event) {
    if (draggingBall && overTarget(event)) {
        event.preventDefault();
        event.dataTransfer.dropEffect = "move";
    }
}

function dropBall(event) {
    if (!draggingBall || !overTarget(event)) return;

    event.preventDefault();
    endDrag();
    Object.assign(ballPosition, targetPosition());
    setBallPosition();
    ball.focus();
}

ball.addEventListener("keydown", ballKeydownListener);
ball.addEventListener("click", rotateBall);
ball.addEventListener("dragstart", startDrag);
ball.addEventListener("dragend", endDrag);

field.addEventListener("dragover", allowDrop);
field.addEventListener("drop", dropBall);