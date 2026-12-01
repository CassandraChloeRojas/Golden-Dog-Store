
// Toggle Chatbot UI
function toggleChat() {
    const chatBox = document.getElementById('chat-box');
    chatBox.style.display = chatBox.style.display === 'flex' ? 'none' : 'flex';
}

// Simple Rule-Based AI Chat Assistant
function sendChatMessage() {
    const inputField = document.getElementById('chat-input');
    const messageText = inputField.value.trim();
    if (!messageText) return;

    const chatBody = document.getElementById('chat-body');
    
    // Append User Message
    chatBody.innerHTML += `<div><strong>You:</strong> ${messageText}</div>`;
    inputField.value = '';

    // Simulated AI Processing Response
    setTimeout(() => {
        let reply = "I'm here to help you find the best perfume! Feel free to check our Products page.";
        const lower = messageText.toLowerCase();
        
        if (lower.includes('price') || lower.includes('cost')) {
            reply = "Our perfumes range from ₱120.00 to ₱145.00 depending on the blend.";
        } else if (lower.includes('gcash') || lower.includes('payment') || lower.includes('pay')) {
            reply = "We accept online payments via Xendit as well as direct GCash QR transfers!";
        } else if (lower.includes('shipping') || lower.includes('deliver')) {
            reply = "We offer fast and secure shipping across the Philippines!";
        } else if (lower.includes('hello') || lower.includes('hi')) {
            reply = "Hello there! Welcome to Golden Dog. How can I assist your fragrance journey?";
        }

        chatBody.innerHTML += `<div><strong>AI:</strong> ${reply}</div>`;
        chatBody.scrollTop = chatBody.scrollHeight;
    }, 500);
}

function handleChatEnter(e) {
    if (e.key === 'Enter') {
        sendChatMessage();
    }
}

// Xendit Secure Payment Integration Gateway Trigger
function checkoutXendit(productName, price) {
    alert(`Redirecting to secure Xendit payment gateway for: ${productName} (₱${price.toFixed(2)})...`);
    // In production, call your serverless backend endpoint to generate a Xendit Invoice URL
    // window.location.href = response.invoice_url;
}

// GCash QR Modal Controls
function openGCashModal(productName, price) {
    const modal = document.getElementById('gcash-modal');
    const productInfo = document.getElementById('modal-product-info');
    
    productInfo.innerHTML = `Item: <strong>${productName}</strong><br>Amount Due: <strong>₱${price.toFixed(2)}</strong>`;
    modal.style.display = 'block';
}

function closeGCashModal() {
    const modal = document.getElementById('gcash-modal');
    modal.style.display = 'none';
}

window.onclick = function(event) {
    const modal = document.getElementById('gcash-modal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
}

// Handle Contact Form Submission
function submitContactForm(e) {
    e.preventDefault();
    alert('Thank you for reaching out! Your message has been sent successfully.');
    document.getElementById('contact-form').reset();
}
