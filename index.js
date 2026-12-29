const toggleTheme = document.querySelector("#toggleTheme");
const logoImage = document.querySelector("#logoImage");
const downArrow = document.querySelector(".down img");
const toggleButton = document.querySelector(".toggle-button");
const navCenter = document.querySelector(".nav-center");
const navRight = document.querySelector(".nav-right");

// THEME CHANGE MANAGEMENT
function changeLogoWithTheme(theme) {
    if (theme === "dark") {
        toggleTheme.src = "png-svg/dark-mode.svg";
        logoImage.src = "png-svg/PB_Logo_Black_Bg.png";
        downArrow.src = "png-svg/down-dark-mode.png";
    } else {
        toggleTheme.src = "png-svg/light-mode.svg";
        logoImage.src = "png-svg/PB_Logo_White_Bg.png";
        downArrow.src = "png-svg/down-light-mode.png";
    }
}

function applyTheme(theme) {
    document.documentElement.classList.remove("dark", "light");
    document.documentElement.classList.add(theme);
    changeLogoWithTheme(theme);
}

function getSystemTheme() {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? "dark" : "light";
}

function setInitialTheme() {
    const savedTheme = localStorage.getItem("theme");
    applyTheme(savedTheme || getSystemTheme());
}
setInitialTheme();

window.matchMedia('(prefers-color-scheme: dark)').addEventListener("change", () => {
    if (!localStorage.getItem("theme")) {
        applyTheme(getSystemTheme());
    }
});

toggleTheme.addEventListener("click", () => {
    const currentTheme = document.documentElement.classList.contains("dark") ? "dark" : "light";
    const newTheme = currentTheme === "dark" ? "light" : "dark";
    applyTheme(newTheme);
    localStorage.setItem("theme", newTheme);
});

// MOBILE MENU MANAGEMENT
function closeMenu() {
    navCenter.classList.remove("active");
    toggleButton.classList.remove("active");
    navRight.classList.remove("active");
}

toggleButton.addEventListener("click", () => {
    navCenter.classList.toggle("active");
    toggleButton.classList.toggle("active");
    navRight.classList.toggle("active");
});

document.querySelectorAll(".nav-center ul li a").forEach(menuItem => {
    menuItem.addEventListener("click", closeMenu);
});

logoImage.addEventListener("click", closeMenu);


//PROJECT CARD HOVER TO SHOW ABOUT
let cards = document.querySelectorAll(".project-card")
console.log(cards);

cards.forEach(card => {

  card.addEventListener("mouseover", ()=>{
      card.firstElementChild.nextElementSibling.style.visibility = "visible";
      card.firstElementChild.nextElementSibling.style.animation = "textAppear .4s ease-in";
  })
  card.addEventListener("mouseout", ()=>{
      card.firstElementChild.nextElementSibling.style.visibility = "hidden";
      card.firstElementChild.nextElementSibling.style.animation = "none";
  })

},true);



//CONTACT FORM SUBMISSION
const contactForm = document.querySelector(".contact-form");
const submitBtn = contactForm.querySelector(".submit-btn");
const statusBox = document.getElementById("form-status");
const subjectInput = document.getElementById("email-subject");
const nameInput = document.getElementById("name");
const originalBtnHTML = submitBtn.innerHTML;

let statusTimeout;

function showStatus(message, type) {
  clearTimeout(statusTimeout);
  statusBox.textContent = message;
  statusBox.className = `form-status show ${type}`;

  // Auto-clear after 5 seconds
  statusTimeout = setTimeout(() => {
    statusBox.classList.remove("show");
  }, 5000);
}

contactForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  // 1. Set dynamic email subject with sender's name
  const senderName = nameInput.value.trim() || "a Visitor";
  subjectInput.value = `New Portfolio Message from ${senderName}`;

  // Set the dynamic subject line before packaging FormData
  document.getElementById("email-subject").value = `New Portfolio Message from ${senderName}`;

  submitBtn.disabled = true;
  submitBtn.textContent = "Sending...";
  statusBox.classList.remove("show");

  const formData = new FormData(contactForm);
  const endpoint = ["https://", "api.web3forms.com/submit"].join("");

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      body: formData,
    });
    const result = await response.json();

    if (result.success) {
      showStatus("Message sent! I'll get back to you soon.", "success");
      contactForm.reset();
    } else {
      showStatus(result.message || "Something went wrong. Please try again.", "error");
    }
  } catch (error) {
    showStatus("Network error. Please check your connection.", "error");
  } finally {
    submitBtn.disabled = false;
    submitBtn.innerHTML = originalBtnHTML;
  }
});
