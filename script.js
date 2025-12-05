function clearLights() {
    document.getElementById("red").style.backgroundColor = "gray";
    document.getElementById("yellow").style.backgroundColor = "gray";
    document.getElementById("green").style.backgroundColor = "gray";
}

function stopLight() {
    clearLights();
    document.getElementById("red").style.backgroundColor = "red";
}

function waitLight() {
    clearLights();
    document.getElementById("yellow").style.backgroundColor = "yellow";
}

function goLight() {
    clearLights();
    document.getElementById("green").style.backgroundColor = "green";
}
