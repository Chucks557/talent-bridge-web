// Sample jobs data
const jobsData = [
  {
    id: 1,
    title: "Senior Software Engineer",
    company: "Tech Innovations Inc",
    category: "IT",
    location: "San Francisco",
    type: "Full-time",
    salary: "$150,000 - $200,000",
    description: "Looking for an experienced software engineer to lead our development team.",
  },
  {
    id: 2,
    title: "Product Manager",
    company: "Digital Solutions Ltd",
    category: "Business",
    location: "New York",
    type: "Full-time",
    salary: "$130,000 - $180,000",
    description: "Oversee product development and strategy for our growing platform.",
  },
  {
    id: 3,
    title: "Marketing Specialist",
    company: "Creative Agency Pro",
    category: "Marketing",
    location: "Los Angeles",
    type: "Full-time",
    salary: "$80,000 - $120,000",
    description: "Drive marketing campaigns and brand strategy for top-tier clients.",
  },
  {
    id: 4,
    title: "Sales Executive",
    company: "Business Solutions Corp",
    category: "Sales",
    location: "Chicago",
    type: "Full-time",
    salary: "$90,000 - $150,000",
    description: "Build and manage client relationships to drive business growth.",
  },
  {
    id: 5,
    title: "Junior Developer",
    company: "Tech Innovations Inc",
    category: "IT",
    location: "Remote",
    type: "Full-time",
    salary: "$80,000 - $110,000",
    description: "Start your development career with our mentorship program.",
  },
  {
    id: 6,
    title: "Content Writer",
    company: "Creative Agency Pro",
    category: "Marketing",
    location: "Remote",
    type: "Part-time",
    salary: "$50,000 - $80,000",
    description: "Create engaging content for digital platforms and marketing materials.",
  },
  {
    id: 7,
    title: "Business Analyst",
    company: "Digital Solutions Ltd",
    category: "Business",
    location: "New York",
    type: "Full-time",
    salary: "$100,000 - $140,000",
    description: "Analyze business processes and drive operational improvements.",
  },
  {
    id: 8,
    title: "UX/UI Designer",
    company: "Tech Innovations Inc",
    category: "IT",
    location: "San Francisco",
    type: "Full-time",
    salary: "$100,000 - $150,000",
    description: "Design intuitive and beautiful user experiences for our products.",
  },
]

// Initialize jobs page
function initJobsPage() {
  const jobsContainer = document.getElementById("jobsContainer")
  const noJobsMessage = document.getElementById("noJobsMessage")
  const searchInput = document.getElementById("searchInput")
  const categorySelect = document.getElementById("categorySelect")
  const locationSelect = document.getElementById("locationSelect")
  const typeSelect = document.getElementById("typeSelect")
  const resetFilters = document.getElementById("resetFilters")

  // Display all jobs initially
  function displayJobs(jobs) {
    jobsContainer.innerHTML = ""

    if (jobs.length === 0) {
      noJobsMessage.style.display = "block"
      return
    }

    noJobsMessage.style.display = "none"

    jobs.forEach((job) => {
      const jobCard = document.createElement("div")
      jobCard.className = "job-card"
      jobCard.innerHTML = `
                <h3>${escapeHtml(job.title)}</h3>
                <p class="company">${escapeHtml(job.company)}</p>
                <div class="details">
                    <div class="detail-item">📍 ${escapeHtml(job.location)}</div>
                    <div class="detail-item">💼 ${escapeHtml(job.type)}</div>
                    <div class="detail-item">💰 ${escapeHtml(job.salary)}</div>
                </div>
                <p>${escapeHtml(job.description)}</p>
                <button class="btn btn-primary" onclick="applyForJob(${job.id}, '${escapeHtml(job.title)}')">Apply Now</button>
            `
      jobsContainer.appendChild(jobCard)
    })
  }

  // Filter jobs
  function filterJobs() {
    const searchTerm = searchInput.value.toLowerCase()
    const category = categorySelect.value
    const location = locationSelect.value
    const type = typeSelect.value

    const filtered = jobsData.filter((job) => {
      const matchesSearch =
        job.title.toLowerCase().includes(searchTerm) || job.company.toLowerCase().includes(searchTerm)
      const matchesCategory = !category || job.category === category
      const matchesLocation = !location || job.location === location
      const matchesType = !type || job.type === type

      return matchesSearch && matchesCategory && matchesLocation && matchesType
    })

    displayJobs(filtered)
  }

  // Event listeners
  searchInput.addEventListener("input", filterJobs)
  categorySelect.addEventListener("change", filterJobs)
  locationSelect.addEventListener("change", filterJobs)
  typeSelect.addEventListener("change", filterJobs)

  resetFilters.addEventListener("click", () => {
    searchInput.value = ""
    categorySelect.value = ""
    locationSelect.value = ""
    typeSelect.value = ""
    displayJobs(jobsData)
  })

  // Initial display
  displayJobs(jobsData)
}

// Apply for job function
function applyForJob(jobId, jobTitle) {
  const job = jobsData.find((j) => j.id === jobId)
  if (job) {
    // Store job info in sessionStorage
    sessionStorage.setItem("selectedJob", JSON.stringify(job))
    // Show alert and redirect
    alert(`Great! You're applying for: ${jobTitle}\n\nPlease fill out the application form.`)
    // In a real app, this would redirect to an application page
    // window.location.href = 'apply.html';
  }
}

// Escape HTML
function escapeHtml(text) {
  const div = document.createElement("div")
  div.textContent = text
  return div.innerHTML
}

// Initialize when page loads
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initJobsPage)
} else {
  initJobsPage()
}

console.log("[v0] Jobs page initialized successfully")
