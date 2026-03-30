// ===== GET DOM ELEMENTS =====
const clockElement = document.getElementById('clock');
const dateElement = document.getElementById('date');
const dayElement = document.getElementById('day');
const formatToggle = document.getElementById('formatToggle');

// ===== SETTINGS =====
let is24HourFormat = true; // Default to 24-hour format

// ===== ARRAY OF DAY NAMES =====
const dayNames = [
    'Sunday', 'Monday', 'Tuesday', 'Wednesday', 
    'Thursday', 'Friday', 'Saturday'
];

// ===== ARRAY OF MONTH NAMES =====
const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
];

// ===== MAIN FUNCTION TO UPDATE CLOCK =====
function updateClock() {
    // Get current date and time
    const now = new Date();
    
    // Extract time components
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();
    
    // Extract date components
    const day = dayNames[now.getDay()];
    const date = now.getDate();
    const month = monthNames[now.getMonth()];
    const year = now.getFullYear();
    
    // Format time based on selected format
    let timeString;
    let period = '';
    
    if (is24HourFormat) {
        // 24-hour format
        hours = padZero(hours);
        minutes = padZero(minutes);
        seconds = padZero(seconds);
        timeString = `${hours}:${minutes}:${seconds}`;
    } else {
        // 12-hour format with AM/PM
        period = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12 || 12; // Convert to 12-hour format
        hours = padZero(hours);
        minutes = padZero(minutes);
        seconds = padZero(seconds);
        timeString = `${hours}:${minutes}:${seconds} ${period}`;
    }
    
    // Update DOM elements
    clockElement.textContent = timeString;
    dateElement.textContent = `${date} ${month} ${year}`;
    dayElement.textContent = day;
}

// ===== HELPER FUNCTION: ADD LEADING ZERO =====
function padZero(num) {
    return num < 10 ? '0' + num : num;
}

// ===== TOGGLE BETWEEN 12/24 HOUR FORMAT =====
formatToggle.addEventListener('click', () => {
    is24HourFormat = !is24HourFormat;
    
    // Update button text
    formatToggle.textContent = is24HourFormat 
        ? 'Switch to 12hr' 
        : 'Switch to 24hr';
    
    // Add button animation
    formatToggle.style.transform = 'scale(0.95)';
    setTimeout(() => {
        formatToggle.style.transform = 'scale(1)';
    }, 100);
    
    // Update clock immediately
    updateClock();
});

// ===== INITIALIZE =====
// Run once immediately when page loads
updateClock();

// Then update every second (1000ms = 1 second)
setInterval(updateClock, 1000);

// ===== CONSOLE MESSAGE FOR DEVELOPER =====
console.log('🚀 Digital Clock by Shahzad Habib - Project #1 of 50');
console.log('⏰ Clock is now running!');