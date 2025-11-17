for (let i = 0; i < 20; i++) {
const div = document.createElement('div');
div.style.setProperty('--i', i); // sets the CSS variable --i
document.body.appendChild(div);
}