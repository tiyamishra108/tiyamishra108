const creativeCanvas = document.getElementById("creativeCanvas");
const creativeCtx = creativeCanvas.getContext("2d");

let creativeWidth;
let creativeHeight;

let particles = [];

const codeLines = [
    "import intelligence",
    "from technology import future",
    "",
    "class CreativeMind:",
    "    def __init__(self):",
    "        self.curiosity = True",
    "        self.learning = 'continuous'",
    "",
    "    def innovate(self):",
    "        return new possibilities",
    "",
    "system.initialize()",
    "AI.process(data)",
    "output = intelligence()"
];

function resizeCreativeCanvas() {

    const rect = creativeCanvas.getBoundingClientRect();

    creativeWidth = rect.width;
    creativeHeight = rect.height;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    creativeCanvas.width = creativeWidth * dpr;
    creativeCanvas.height = creativeHeight * dpr;

    creativeCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    particles = [];

    for (let i = 0; i < 35; i++) {

        particles.push({
            x: Math.random() * creativeWidth,
            y: Math.random() * creativeHeight,
            radius: Math.random() * 2 + 0.5,
            speed: Math.random() * 0.4 + 0.1,
            alpha: Math.random() * 0.6 + 0.2
        });

    }

}

function drawCreativeScene(time) {

    creativeCtx.clearRect(
        0,
        0,
        creativeWidth,
        creativeHeight
    );

    // Background
    creativeCtx.fillStyle = "rgba(7, 9, 16, 0.35)";

    creativeCtx.fillRect(
        0,
        0,
        creativeWidth,
        creativeHeight
    );


    // Floating particles
    particles.forEach(particle => {

        particle.y -= particle.speed;

        if (particle.y < 0) {
            particle.y = creativeHeight;
            particle.x = Math.random() * creativeWidth;
        }

        creativeCtx.beginPath();

        creativeCtx.arc(
            particle.x,
            particle.y,
            particle.radius,
            0,
            Math.PI * 2
        );

        creativeCtx.fillStyle =
            `rgba(82, 229, 255, ${particle.alpha})`;

        creativeCtx.shadowBlur = 10;
        creativeCtx.shadowColor = "#52e5ff";

        creativeCtx.fill();

    });


    creativeCtx.shadowBlur = 0;


    // Terminal window
    const boxX = 15;
    const boxY = 25;
    const boxWidth = creativeWidth - 30;
    const boxHeight = creativeHeight - 50;

    creativeCtx.fillStyle = "rgba(13, 17, 30, 0.9)";

    creativeCtx.fillRect(
        boxX,
        boxY,
        boxWidth,
        boxHeight
    );

    creativeCtx.strokeStyle = "rgba(82, 229, 255, 0.25)";
    creativeCtx.lineWidth = 1;

    creativeCtx.strokeRect(
        boxX,
        boxY,
        boxWidth,
        boxHeight
    );


    // Terminal header
    creativeCtx.fillStyle = "rgba(255,255,255,0.04)";

    creativeCtx.fillRect(
        boxX,
        boxY,
        boxWidth,
        30
    );


    // Window dots
    const dots = ["#fa72d8", "#f5c76a", "#5cffad"];

    dots.forEach((color, index) => {

        creativeCtx.beginPath();

        creativeCtx.arc(
            boxX + 15 + index * 15,
            boxY + 15,
            4,
            0,
            Math.PI * 2
        );

        creativeCtx.fillStyle = color;
        creativeCtx.fill();

    });


    creativeCtx.font = "10px monospace";
    creativeCtx.fillStyle = "#9298b2";

    creativeCtx.fillText(
        "creative_core.py",
        boxX + 75,
        boxY + 19
    );


    // Animated code
    const visibleLines = Math.floor(time / 1500) % (codeLines.length + 1);

    creativeCtx.font = "11px monospace";

    codeLines.slice(0, visibleLines).forEach((line, index) => {

        const y = boxY + 60 + index * 17;

        if (line.includes("import") || line.includes("class")) {
            creativeCtx.fillStyle = "#a78bfa";
        }

        else if (line.includes("True") || line.includes("return")) {
            creativeCtx.fillStyle = "#52e5ff";
        }

        else {
            creativeCtx.fillStyle = "#a5adc8";
        }

        creativeCtx.fillText(
            line,
            boxX + 20,
            y
        );

    });


    // Blinking cursor
    if (Math.floor(time / 500) % 2 === 0) {

        const cursorY = boxY + 60 + visibleLines * 17;

        creativeCtx.fillStyle = "#52e5ff";

        creativeCtx.fillRect(
            boxX + 20,
            cursorY - 10,
            7,
            12
        );

    }


    // Bottom system message
    creativeCtx.font = "9px monospace";
    creativeCtx.fillStyle = "#5cffad";

    creativeCtx.fillText(
        "● INTELLIGENCE PROCESSING",
        boxX + 20,
        boxY + boxHeight - 15
    );

    requestAnimationFrame(drawCreativeScene);

}


window.addEventListener("resize", resizeCreativeCanvas);

resizeCreativeCanvas();

requestAnimationFrame(drawCreativeScene);
