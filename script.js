const button = document.getElementById('magicButton');
const message = document.getElementById('message');

let clickCount = 0;

button.addEventListener('click', () => {
    clickCount++;
    message.textContent = `Tlačítko bylo kliknuto ${clickCount}x! JavaScript funguje.`;
    message.style.color = "green";
    message.style.fontWeight = "bold";
});