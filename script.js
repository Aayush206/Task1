const canvas = document.getElementById("canvas");
const clearBtn = document.getElementById("clear");

let isDrawing = false;
let line = null;

canvas.addEventListener("mousedown", () => {
    isDrawing = true;

    line = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "polyline"
    );

    canvas.appendChild(line);
});

canvas.addEventListener("mouseup", () => {
    isDrawing = false;
    line = null;
});

canvas.addEventListener("mousemove", (e) => {
    if (!isDrawing) return;

    let points = line.getAttribute("points") || "";
    points += `${e.clientX},${e.clientY} `;
    line.setAttribute("points", points);
});

clearBtn.addEventListener("click", () => {
    canvas.innerHTML = "";
});
