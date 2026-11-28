// Починаємо тут


function ballKeydownListener(event) {
    console.log('event.key: ', event.key)
    let direction;
    let step = 100;

    // Тут має бути ваш код, що:
    // задає direction одне зі значень ['left', 'right', 'up', 'down'], залежно від того яка кнопка-стрілка натиснута
    // задає step значення 1, коли зі стрілкою натиснуто Ctrl, 10 - коли Shift, 100 - за замовчуванням

    moveBall(direction, step)
}


function moveBall(direction, step) {

    // Тут має бути ваш код, що змінює властивості left i top в обʼєкті ballPosition

    setBallPosition();
}