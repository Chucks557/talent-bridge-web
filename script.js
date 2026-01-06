// Mobile Menu Toggle
const menuToggle = document.getElementById("menuToggle")
const navLinks = document.getElementById("navLinks")

if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active")
  })

  // Close menu when a link is clicked
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active")
    })
  })
}

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
      })
    }
  })
})

// Contact Form Handler
const contactForm = document.getElementById("contactForm")
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault()

    const formMessage = document.getElementById("formMessage")
    const name = document.getElementById("name").value.trim()
    const email = document.getElementById("email").value.trim()
    const message = document.getElementById("message").value.trim()

    // Basic validation
    if (!name || !email || !message) {
      formMessage.className = "form-message error"
      formMessage.textContent = "Please fill in all required fields."
      return
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      formMessage.className = "form-message error"
      formMessage.textContent = "Please enter a valid email address."
      return
    }

    // Success message (in a real app, this would send to a server)
    formMessage.className = "form-message success"
    formMessage.textContent = "Thank you for your message! We'll get back to you soon."
    contactForm.reset()

    // Clear success message after 5 seconds
    setTimeout(() => {
      formMessage.textContent = ""
    }, 5000)
  })
}

console.log("[v0] Script loaded successfully")
