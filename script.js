const messages = [
  "Hey there, awesome people!",
  "Muntahina here!",
  "On a learning journey in Full Stack Development with Laravel."
];

const messageDiv = document.getElementById("message");
let index = 0;

function showMessage() {
  if (index < messages.length) {
    messageDiv.textContent = messages[index];
    messageDiv.classList.add("show");

    // Show message for 2 seconds
    setTimeout(() => {
      messageDiv.classList.remove("show");

      // Wait 1 second, then show next message
      setTimeout(() => {
        index++;
        showMessage();
      }, 1000);
    }, 2000);
  }
}

// Start the message animation
showMessage();
