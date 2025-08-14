const svg = document.getElementById("drawing-area");
let isDrawing = false;
let currentPath = null;

// Get mouse position inside SVG
function getMousePosition(evt) {
    const rect = svg.getBoundingClientRect();
    return {
        x: evt.clientX - rect.left,
        y: evt.clientY - rect.top
        };
}

// Start drawing
svg.addEventListener("mousedown", (evt) => {
    isDrawing = true;
    const pos = getMousePosition(evt);

    // Create a <path> for freehand drawing
    currentPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
    currentPath.setAttribute("stroke", "blue");
    currentPath.setAttribute("stroke-width", "2");
    currentPath.setAttribute("fill", "none");
    currentPath.setAttribute("d", `M ${pos.x} ${pos.y}`); // Move to start point

    svg.appendChild(currentPath);
});

// Draw as mouse moves
svg.addEventListener("mousemove", (evt) => {
    if (!isDrawing) return;
    const pos = getMousePosition(evt);
    let d = currentPath.getAttribute("d");
    currentPath.setAttribute("d", `${d} L ${pos.x} ${pos.y}`); // Draw line to new point
});

// Stop drawing
svg.addEventListener("mouseup", () => {
    isDrawing = false;
});

svg.addEventListener("mouseleave", () => {
    isDrawing = false;
});