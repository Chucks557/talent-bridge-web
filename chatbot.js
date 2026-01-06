const chatbotToggle = document.getElementById("chatbotToggle")
const chatbot = document.getElementById("chatbot")
const closeChatbot = document.getElementById("closeChatbot")
const chatbotInput = document.getElementById("chatbotInput")
const sendBtn = document.getElementById("sendBtn")
const chatbotMessages = document.getElementById("chatbotMessages")

// Chatbot knowledge base
const chatbotResponses = {
  greetings: {
    keywords: ["hi", "hello", "hey", "greetings"],
    responses: [
      "Hello! Welcome to TalentBridge! How can I help you today? 😊",
      "Hi there! I'm here to help. What would you like to know?",
    ],
  },
  jobs: {
    keywords: ["job", "jobs", "position", "positions", "opening", "openings", "hiring", "work", "apply"],
    responses: [
      "We have 500+ job opportunities available! You can browse all positions on our Jobs page. What type of role are you interested in?",
      "We're always hiring! Check out our Jobs page to see current openings. We have roles in IT, Business, Marketing, Sales, and more.",
    ],
  },
  application: {
    keywords: ["apply", "application", "apply for", "submit", "resume", "cv"],
    responses: [
      'Applying is easy! Find a job you\'re interested in, click "Apply", and fill out the application form with your information and resume. We review applications within 5-7 business days.',
      "To apply for a position: 1) Find a job you like, 2) Click the Apply button, 3) Fill in your details and upload your resume. We'll review it shortly!",
    ],
  },
  timeline: {
    keywords: ["how long", "timeline", "when", "process time", "wait", "how long does"],
    responses: [
      "Most applications are reviewed within 5-7 business days. You'll receive updates via email about your application status.",
      "Our application process typically takes 5-7 days. We'll keep you updated every step of the way!",
    ],
  },
  contact: {
    keywords: ["contact", "email", "phone", "reach", "call", "message"],
    responses: [
      "You can reach us at:\n📧 Email: hello@talentbridge.com\n📞 Phone: +1-234-567-890\n📍 Address: 123 Market Street, San Francisco, CA 94102\n\nOr use our contact form on the Contact page!",
      "Need to get in touch? Here are our contact details:\n• Email: hello@talentbridge.com\n• Phone: +1-234-567-890\n\nVisit our Contact page for more information!",
    ],
  },
  interview: {
    keywords: ["interview", "preparation", "prepare", "interview tips", "getting ready"],
    responses: [
      "Great question! Here are interview tips:\n✓ Research the company\n✓ Practice common questions\n✓ Prepare examples of your achievements\n✓ Dress professionally\n✓ Arrive early\n✓ Ask thoughtful questions\n\nGood luck! 🍀",
      "Interview prep checklist:\n1. Research the company thoroughly\n2. Practice talking about your experience\n3. Prepare answers to common questions\n4. Plan your outfit\n5. Get directions and arrive early\n6. Bring extra copies of your resume\n\nYou've got this!",
    ],
  },
  benefits: {
    keywords: ["benefits", "why", "advantage", "choose", "better"],
    responses: [
      "Why choose TalentBridge?\n✨ Curated job opportunities\n⚡ Fast application & feedback\n🤝 Expert recruiter support\n📈 Career growth focused\n\nWe're here to help you succeed!",
      "TalentBridge stands out because:\n• We handpick positions for you\n• Quick feedback from employers\n• Dedicated support throughout\n• Positions with growth potential\n\nLet's find your next opportunity together!",
    ],
  },
  remote: {
    keywords: ["remote", "work from home", "flexible", "location"],
    responses: [
      'We have remote positions available! Use the Location filter on our Jobs page and select "Remote" to see all work-from-home opportunities.',
      'Yes, we have several remote positions! Check our Jobs page and filter by location to find "Remote" opportunities.',
    ],
  },
  faq: {
    keywords: ["faq", "frequently", "common questions"],
    responses: [
      "Visit our Contact page for frequently asked questions! We cover topics like application timeline, multiple applications, interview prep, and career coaching.",
    ],
  },
}

// Toggle chatbot visibility
chatbotToggle.addEventListener("click", () => {
  if (chatbot.style.display === "none") {
    chatbot.style.display = "flex"
    chatbotInput.focus()
  } else {
    chatbot.style.display = "none"
  }
})

closeChatbot.addEventListener("click", () => {
  chatbot.style.display = "none"
})

// Send message function
function sendMessage() {
  const userMessage = chatbotInput.value.trim()

  if (!userMessage) return

  // Display user message
  const userMessageElement = document.createElement("div")
  userMessageElement.className = "message user-message"
  userMessageElement.innerHTML = `<p>${escapeHtml(userMessage)}</p>`
  chatbotMessages.appendChild(userMessageElement)

  // Clear input
  chatbotInput.value = ""

  // Scroll to bottom
  chatbotMessages.scrollTop = chatbotMessages.scrollHeight

  // Get bot response
  setTimeout(() => {
    const botReply = getBotResponse(userMessage)
    const botMessageElement = document.createElement("div")
    botMessageElement.className = "message bot-message"
    botMessageElement.innerHTML = `<p>${botReply}</p>`
    chatbotMessages.appendChild(botMessageElement)

    // Scroll to bottom
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight
  }, 500)
}

// Get appropriate bot response
function getBotResponse(userMessage) {
  const lowerMessage = userMessage.toLowerCase()

  // Check each category
  for (const [category, data] of Object.entries(chatbotResponses)) {
    for (const keyword of data.keywords) {
      if (lowerMessage.includes(keyword)) {
        const responses = data.responses
        return responses[Math.floor(Math.random() * responses.length)]
      }
    }
  }

  // Default response
  const defaultResponses = [
    "That's a great question! For more specific information, please visit our Contact page or call us at +1-234-567-890.",
    "I'm here to help! If you need more details, feel free to reach out to our team. You can find all our contact info on the Contact page.",
    "Thanks for asking! Our team would be happy to discuss that with you. Contact us at hello@talentbridge.com!",
    "Great question! Check out our Jobs page for more information, or contact our team directly.",
  ] 

  return defaultResponses[Math.floor(Math.random() * defaultResponses.length)]
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
  const div = document.createElement("div")
  div.textContent = text
  return div.innerHTML
}

// Send message on Enter key
chatbotInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    sendMessage()
  }
})

// Send message on button click
sendBtn.addEventListener("click", sendMessage)

console.log("[v0] Chatbot loaded successfully")
