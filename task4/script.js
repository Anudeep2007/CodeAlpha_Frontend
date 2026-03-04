const chatBox = document.getElementById('chat-box');
const chatToggle = document.getElementById('chat-toggle');
const chatContainer = document.getElementById('chat-container');
const closeChat = document.getElementById('close-chat');

// Toggle chat open/close
chatToggle.addEventListener('click', function() {
    chatContainer.classList.toggle('hidden');
});

closeChat.addEventListener('click', function() {
    chatContainer.classList.add('hidden');
});

// Press Enter to send message
document.getElementById('user-input').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

function sendMessage() {
    const input = document.getElementById('user-input');
    const message = input.value.trim().toLowerCase();
    
    if (message === "") return;

    // Display User Message
    chatBox.innerHTML += `<p><b>You:</b> ${message}</p>`;

    // Bot Logic
    let response = "I'm not sure about that, but [Your Name] is definitely a hard worker!";

    if (message.includes("skills")) {
        response = "[Your Name] is skilled in HTML, CSS, JS, and Python.";
    } else if (message.includes("about") || message.includes("who")) {
        response = "I'm Anudeep, a full-stack developer passionate about building beautiful web applications!";
    } else if (message.includes("contact")) {
        response = "You can email me at anudeep@example.com or find me on LinkedIn and GitHub!";
    } else if (message.includes("hello") || message.includes("hi")) {
        response = "Hello! How can I help you today?";
    }

    // Display Bot Response
    setTimeout(() => {
        chatBox.innerHTML += `<p style="color: #38bdf8;"><b>Bot:</b> ${response}</p>`;
        chatBox.scrollTop = chatBox.scrollHeight;
    }, 500);

    input.value = "";
}