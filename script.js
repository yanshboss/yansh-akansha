
const socket = io();
const form = document.getElementById('messageForm');
const input = document.getElementById('messageInput');
const chat = document.getElementById('chat');

let username = prompt("Enter your name (Yansh or Akansha):");
if (!username) username = "Anonymous";

form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (input.value) {
        socket.emit('chat message', username + ": " + input.value);
        input.value = '';
    }
});

socket.on('chat message', (msg) => {
    const item = document.createElement('div');
    item.textContent = msg;
    item.className = 'p-1 border-b';
    chat.appendChild(item);
    chat.scrollTop = chat.scrollHeight;
});
