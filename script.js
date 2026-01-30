// Toggle the mini menu
function togglePages() {
    const menu = document.getElementById("page-list");
    menu.classList.toggle("show-menu");
}

// Close menu if user clicks the background
window.onclick = function(event) {
    if (!event.target.matches('.menu-icon')) {
        const menu = document.getElementById("page-list");
        if (menu && menu.classList.contains('show-menu')) {
            menu.classList.remove('show-menu');
        }
    }
}

// Swipe Navigation
let touchstartX = 0;
let touchendX = 0;
const pageOrder = ['index.html', 'services.html', 'about.html', 'contact.html'];
let currentPath = window.location.pathname.split("/").pop() || 'index.html';

document.addEventListener('touchstart', e => { touchstartX = e.changedTouches[0].screenX; });
document.addEventListener('touchend', e => {
    touchendX = e.changedTouches[0].screenX;
    let index = pageOrder.indexOf(currentPath);
    // Swipe Left -> Next Page
    if (touchendX < touchstartX - 100 && index < pageOrder.length - 1) {
        window.location.href = pageOrder[index + 1];
    }
    // Swipe Right -> Prev Page
    if (touchendX > touchstartX + 100 && index > 0) {
        window.location.href = pageOrder[index - 1];
    }
});
