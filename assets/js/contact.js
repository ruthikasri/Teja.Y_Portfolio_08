/* ==========================================
   contact.js
========================================== */

emailjs.init("YOUR_PUBLIC_KEY");

const form = document.getElementById("contactForm");
const copyBtn = document.getElementById("copyEmail");
const emailAddress = document.getElementById("email-address");

// Copy Email
copyBtn.addEventListener("click", () => {

    navigator.clipboard.writeText(emailAddress.textContent.trim());

    copyBtn.innerHTML = "Copied!";

    setTimeout(() => {

        copyBtn.innerHTML = "Copy Email";

    }, 2000);

});

// Send Email
form.addEventListener("submit", function (e) {

    e.preventDefault();

    const sendButton = form.querySelector("button[type='submit']");

    sendButton.disabled = true;
    sendButton.innerHTML = "Sending...";

    emailjs.send(
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
        {
            from_name: document.getElementById("name").value,
            reply_to: document.getElementById("email").value,
            subject: document.getElementById("subject").value,
            message: document.getElementById("message").value
        }
    )
    .then(() => {

        sendButton.innerHTML = "Message Sent ✓";

        form.reset();

        setTimeout(() => {

            sendButton.disabled = false;
            sendButton.innerHTML = "Send Message";

        }, 2500);

    })
    .catch((error) => {

        console.error(error);

        sendButton.disabled = false;
        sendButton.innerHTML = "Send Message";

        alert("Unable to send your message. Please try again.");

    });

});