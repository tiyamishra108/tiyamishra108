const noodleCanvas = document.getElementById("noodleCanvas");
const noodleCtx = noodleCanvas.getContext("2d");

let noodleWidth;
let noodleHeight;

let snake = [];

const segmentCount = 35;
let noodleTime = 0;

function resizeNoodleCanvas() {

    const rect = noodleCanvas.getBoundingClientRect();

    noodleWidth = rect.width;
    noodleHeight = rect.height;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    noodleCanvas.width = noodleWidth * dpr;
    noodleCanvas.height = noodleHeight * dpr;

    noodleCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    snake = [];

    for (let i = 0; i < segmentCount; i++) {

        snake.push({
            x: 0,
            y: noodleHeight / 2
        });

    }

}


function drawNoodle() {

    noodleCtx.clearRect(
        0,
        0,
        noodleWidth,
        noodleHeight
    );


    noodleTime += 0.025;

    const centerY = noodleHeight / 2;

    const headX =
        ((noodleTime * 85) % (noodleWidth + 160)) - 80;

    const headY =
        centerY + Math.sin(noodleTime * 2) * 18;


    // Update snake body
    for (let i = snake.length - 1; i > 0; i--) {

        snake[i].x = snake[i - 1].x;
        snake[i].y = snake[i - 1].y;

    }

    snake[0].x = headX;
    snake[0].y = headY;


    // Draw glowing snake trail
    for (let i = snake.length - 1; i >= 0; i--) {

        const segment = snake[i];

        const progress = i / snake.length;

        const radius = 7 * (1 - progress) + 2;

        noodleCtx.beginPath();

        noodleCtx.arc(
            segment.x,
            segment.y,
            radius,
            0,
            Math.PI * 2
        );

        noodleCtx.fillStyle =
            `rgba(82, 229, 255, ${1 - progress * 0.8})`;

        noodleCtx.shadowBlur = 18;
        noodleCtx.shadowColor = "#52e5ff";

        noodleCtx.fill();

    }


    // Snake head
    const head = snake[0];

    noodleCtx.beginPath();

    noodleCtx.arc(
        head.x,
        head.y,
        8,
        0,
        Math.PI * 2
    );

    noodleCtx.fillStyle = "#fa72d8";
    noodleCtx.shadowBlur = 25;
    noodleCtx.shadowColor = "#fa72d8";

    noodleCtx.fill();


    // Eyes
    noodleCtx.shadowBlur = 0;

    noodleCtx.fillStyle = "#070910";

    noodleCtx.beginPath();

    noodleCtx.arc(
        head.x + 3,
        head.y - 3,
        1.5,
        0,
        Math.PI * 2
    );

    noodleCtx.fill();


    requestAnimationFrame(drawNoodle);

}


window.addEventListener("resize", resizeNoodleCanvas);

resizeNoodleCanvas();

requestAnimationFrame(drawNoodle);
