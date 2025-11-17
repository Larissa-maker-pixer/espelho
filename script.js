const intro = document.getElementById("intro");
const startBtn = document.getElementById("startBtn");
const video = document.getElementById("video");
const canvas = document.getElementById("dirtyCanvas");
const ctx = canvas.getContext("2d");

startBtn.onclick = async () => {
    intro.style.display = "none";
    video.style.display = "block";
    canvas.style.display = "block";

    // Acessar a câmera
    try {
        const stream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: "user" }
        });
        video.srcObject = stream;
    } catch (err) {
        alert("Permita o acesso à câmera para continuar.");
    }

    resizeCanvas();
};

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const dirt = new Image();
    dirt.src = "sujeira.png";
    dirt.onload = () => {
        ctx.drawImage(dirt, 0, 0, canvas.width, canvas.height);
    };
}

window.onresize = resizeCanvas;

// Função de limpar
function clearAt(x, y) {
    const size = 60;
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = "source-over";
}

// Toque no celular
canvas.addEventListener("touchmove", e => {
    e.preventDefault();
    const t = e.touches[0];
    clearAt(t.clientX, t.clientY);
});

// Mouse (PC)
canvas.addEventListener("mousemove", e => {
    if (e.buttons === 1) {
        clearAt(e.clientX, e.clientY);
    }
});
