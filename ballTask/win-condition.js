function mutationCallback() {
    console.log(ball.style.top)
    console.log(ball.style.left)
    if (ball.style.left === '791px' && ball.style.top === '369px') {
        alert('YOU WON!!! 10 points to Griffyndor')
        observer.disconnect();
        // тут має бути ваш код, який вимикає обробку подій на ball
    }
}

const observer = new MutationObserver(mutationCallback);
observer.observe(ball, { attributes: true });