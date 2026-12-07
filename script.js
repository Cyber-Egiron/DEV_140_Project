const contactForm = document.querySelector('#contact-form');

if (contactForm) {
    const formStatus = document.querySelector('#form-status');
    const nameField = document.querySelector('#name');
    const nameError = document.querySelector('#name-error');
    const emailField = document.querySelector('#email');
    const emailError = document.querySelector('#email-error');
    const phoneField = document.querySelector('#phone');
    const phoneError = document.querySelector('#phone-error');
    const messageField = document.querySelector('#message');
    const messageError = document.querySelector('#message-error');

    contactForm.addEventListener('submit', function (event) {
        event.preventDefault();
        formStatus.textContent = '';
        let firstInvalid = null;

        if (nameField.value.trim() === '') {
            nameError.textContent = 'Name is required.';
            nameField.setAttribute('aria-invalid', 'true');
            firstInvalid = nameField;
        } else {
            nameError.textContent = '';
            nameField.setAttribute('aria-invalid', 'false');
        }

        if (!emailField.checkValidity()) {
            emailError.textContent = 'Please enter a valid email address.';
            emailField.setAttribute('aria-invalid', 'true');
            firstInvalid = emailField;
        } else {
            emailError.textContent = '';
            emailField.setAttribute('aria-invalid', 'false');
        }

        if (phoneField.value.trim() === '') {
            phoneError.textContent = 'Phone number is required.';
            phoneField.setAttribute('aria-invalid', 'true');
            firstInvalid = phoneField;
        } else {
            phoneError.textContent = '';
            phoneField.setAttribute('aria-invalid', 'false');
        }

        if (messageField.value.trim() === '') {
            messageError.textContent = 'A message is required.';
            messageField.setAttribute('aria-invalid', 'true');
            firstInvalid = messageField;
        } else {
            messageError.textContent = '';
            messageField.setAttribute('aria-invalid', 'false');
        }
    });

    nameField.addEventListener("input", function () {
        nameError.textContent = "";
        nameField.setAttribute("aria-invalid", "false");
    });
    emailField.addEventListener("input", function () {
        emailError.textContent = "";
        emailField.setAttribute("aria-invalid", "false");
    });
    phoneField.addEventListener("input", function () {
        phoneError.textContent = "";
        phoneField.setAttribute("aria-invalid", "false");
    });
    messageField.addEventListener("input", function () {
        messageError.textContent = "";
        messageField.setAttribute("aria-invalid", "false");
    });
}

const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('#nav-container');

function closeMenu() {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
}

toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
});

nav.addEventListener('click', (event) => {
    if (event.target.classList.contains('nav-item')) {
        closeMenu();
    }
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
        closeMenu();
        toggle.focus();
    }
});

const dogBtn = document.querySelector('#dog-button');
const dogImg = document.querySelector('#dog-img');
const dogStatus = document.querySelector('#dog-status');

if (dogBtn && dogImg && dogStatus) {
  async function loadDog() {
    dogStatus.textContent = 'Loading...';

    try {
      const response = await fetch('https://dog.ceo/api/breeds/image/random');
      if (!response.ok) throw new Error(`Request failed (${response.status})`);

      const data = await response.json();

      dogImg.src = data.message;
      dogImg.alt = 'A random dog';
      dogImg.hidden = false;
      dogStatus.textContent = '';
    } catch (error) {
      dogStatus.textContent = 'Sorry, the image could not be loaded.';
      console.error(error);
    }
  }
  dogBtn.addEventListener('click', loadDog);
  loadDog();
}