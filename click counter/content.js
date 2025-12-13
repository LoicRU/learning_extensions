document.addEventListener("click", () => {
    browser.runtime.sendMessage({ type: "CLICK" });
});


function sendClick() {
    browser.runtime.sendMessage({ type: "CLICK" });
}

document.addEventListener("click", sendClick, true);
document.addEventListener("mousedown", sendClick, true);
document.addEventListener("mouseup", sendClick, true);
document.addEventListener("contextmenu", sendClick, true);
document.addEventListener("touchstart", sendClick, true);

