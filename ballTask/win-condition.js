"use strict";

const requiredRotation = 180;
const positionText = document.getElementById("position");
const targetText = document.getElementById("target-position");
const rotationText = document.getElementById("rotation");

let won = false;

function mutationCallback() {
    const goal = targetPosition();

    positionText.textContent = `(${ballPosition.left}, ${ballPosition.top})`;
    targetText.textContent = `(${goal.left}, ${goal.top})`;
    rotationText.textContent = ballRotation + "°";

    const inTarget = ballPosition.left === goal.left && ballPosition.top === goal.top;

    if (won || !inTarget || ballRotation !== requiredRotation) return;

    won = true;
    observer.disconnect();

    ball.removeEventListener("keydown", ballKeydownListener);
    ball.removeEventListener("click", rotateBall);
    ball.removeEventListener("dragstart", startDrag);
    ball.removeEventListener("dragend", endDrag);

    field.removeEventListener("dragover", allowDrop);
    field.removeEventListener("drop", dropBall);

    ball.draggable = false;
    ball.disabled = true;

    document.getElementById("result").textContent =
        "Перемога! М’яч у центрі цілі й повернутий на 180°.";
}

const observer = new MutationObserver(mutationCallback);
observer.observe(ball, {
    attributes: true,
    attributeFilter: ["style"]
});

const fieldObserver = new ResizeObserver(() => {
    if (won) {
        Object.assign(ballPosition, targetPosition());
    } else {
        keepBallInField();
    }

    setBallPosition();
    mutationCallback();
});

fieldObserver.observe(field);
mutationCallback();