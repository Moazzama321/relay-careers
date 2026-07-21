// ===== Job / internship listings data =====
const jobs = [
  { title: "HR Intern", dept: "HR", deptLabel: "HR Department", type: "Intern" },
  { title: "Recruitment Intern", dept: "HR", deptLabel: "HR Department", type: "Intern" },
  { title: "Administration Intern", dept: "Administration", deptLabel: "Administration Department", type: "Intern" },
  { title: "Operations Intern", dept: "Administration", deptLabel: "Administration Department", type: "Intern" },
  { title: "Sales Executive", dept: "Sales", deptLabel: "Sales Department", type: "Full-time" },
  { title: "Business Development Intern", dept: "Business Development", deptLabel: "Business Development Department", type: "Intern" },
  { title: "Business Analytics Intern", dept: "Business Development", deptLabel: "Business Development Department", type: "Intern" },
  { title: "Lead Generation Specialist", dept: "Business Development", deptLabel: "Business Development Department", type: "Full-time" },
  { title: "Appointment Setter", dept: "Business Development", deptLabel: "Business Development Department", type: "Full-time" },
  { title: "Cold Calling Executive", dept: "Business Development", deptLabel: "Business Development Department", type: "Full-time" },
  { title: "LinkedIn Outreach Specialist", dept: "Business Development", deptLabel: "Business Development Department", type: "Full-time" },
];

const jobsGrid = document.getElementById("jobsGrid");
const searchInput = document.getElementById("searchInput");
const deptFilter = document.getElementById("deptFilter");
const typeFilter = document.getElementById("typeFilter");
const searchBtn = document.getElementById("searchBtn");

function renderJobs(list) {
  jobsGrid.innerHTML = "";

  if (list.length === 0) {
    jobsGrid.innerHTML = `<p class="no-results">No roles match your search right now. Try clearing a filter.</p>`;
    return;
  }

  list.forEach(job => {
    const card = document.createElement("div");
    card.className = "job-card";
    const badgeClass = job.type === "Intern" ? "job-badge intern" : "job-badge";
    const badgeText = job.type === "Intern" ? "INTERN" : "APPLY";
    card.innerHTML = `
      <div class="job-info">
        <h3>${job.title}</h3>
        <div class="job-dept"><i class="fa-solid fa-building"></i>${job.deptLabel}</div>
      </div>
      <span class="${badgeClass}">${badgeText}</span>
    `;
    jobsGrid.appendChild(card);
  });
}

function applyFilters() {
  const query = searchInput.value.trim().toLowerCase();
  const dept = deptFilter.value;
  const type = typeFilter.value;

  const filtered = jobs.filter(job => {
    const matchesQuery = !query || job.title.toLowerCase().includes(query);
    const matchesDept = !dept || job.dept === dept;
    const matchesType = !type || job.type === type;
    return matchesQuery && matchesDept && matchesType;
  });

  renderJobs(filtered);
}

searchBtn.addEventListener("click", applyFilters);
searchInput.addEventListener("input", applyFilters);
deptFilter.addEventListener("change", applyFilters);
typeFilter.addEventListener("change", applyFilters);

renderJobs(jobs);

// ===== Hero background parallax on mouse move =====
const heroSection = document.querySelector(".hero");
const heroPhoto = document.getElementById("heroPhoto");

if (heroSection && heroPhoto) {
  heroSection.addEventListener("mousemove", (e) => {
    const rect = heroSection.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const moveX = x * 20;
    const moveY = y * 20;
    heroPhoto.style.transform = `translate(${moveX}px, ${moveY}px)`;
  });

  heroSection.addEventListener("mouseleave", () => {
    heroPhoto.style.transform = "translate(0, 0)";
  });
}
