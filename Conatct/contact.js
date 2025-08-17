document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  const response = document.getElementById('response');

  if (!name || !email || !message) {
    response.textContent = 'Please fill in all fields!';
    response.style.color = 'red';
  } else if (!email.includes('@') || !email.includes('.')) {
    response.textContent = 'Please enter a valid email address!';
    response.style.color = 'red';
  } else {
    response.textContent = 'Thank you for contacting us, ' + name + '!';
    response.style.color = 'green';
    this.reset();
  }
});