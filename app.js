const learners = [
  { name: "Chisomo Banda", admission: "CHD-2026-0148", className: "Form 1A", average: 78.5, status: "Published", initials: "CB", avatar: "1" },
  { name: "Thandiwe Moyo", admission: "CHD-2026-0093", className: "Form 2B", average: 72.2, status: "In review", initials: "TM", avatar: "2" },
  { name: "Kelvin Phiri", admission: "CHD-2026-0217", className: "Form 3A", average: 84.1, status: "Published", initials: "KP", avatar: "3" },
  { name: "Grace Nyirenda", admission: "CHD-2026-0311", className: "Form 4C", average: 68.8, status: "Pending", initials: "GN", avatar: "4" },
];

const table = document.getElementById("resultsTable");
const searchInput = document.getElementById("searchInput");
const classFilter = document.getElementById("classFilter");

function statusClass(status) {
  return status === "Published" ? "published" : status === "In review" ? "review" : "pending";
}

function renderRows() {
  const query = searchInput.value.trim().toLowerCase();
  const selectedClass = classFilter.value;
  const filtered = learners.filter((learner) => {
    const matchesQuery = learner.name.toLowerCase().includes(query) || learner.admission.toLowerCase().includes(query);
    const matchesClass = selectedClass === "all" || learner.className === selectedClass;
    return matchesQuery && matchesClass;
  });

  table.innerHTML = filtered.map((learner) => `
    <tr>
      <td><div class="learner-cell"><span class="learner-avatar avatar-${learner.avatar}">${learner.initials}</span>${learner.name}</div></td>
      <td>${learner.admission}</td>
      <td>${learner.className}</td>
      <td><span class="average">${learner.average.toFixed(1)}%</span></td>
      <td><span class="status ${statusClass(learner.status)}">${learner.status}</span></td>
      <td><button class="row-button" aria-label="More options for ${learner.name}">•••</button></td>
    </tr>
  `).join("") || `<tr><td colspan="6" style="height:100px;text-align:center;color:#929bad">No learners found</td></tr>`;
}

searchInput.addEventListener("input", renderRows);
classFilter.addEventListener("change", renderRows);
renderRows();

const drawer = document.getElementById("marksDrawer");
const overlay = document.getElementById("overlay");
const sidebar = document.getElementById("sidebar");

function openDrawer() {
  drawer.classList.add("open");
  overlay.classList.add("show");
  drawer.setAttribute("aria-hidden", "false");
}

function closeDrawer() {
  drawer.classList.remove("open");
  overlay.classList.remove("show");
  drawer.setAttribute("aria-hidden", "true");
}

document.getElementById("enterMarksButton").addEventListener("click", openDrawer);
document.getElementById("closeDrawer").addEventListener("click", closeDrawer);
document.getElementById("menuButton").addEventListener("click", () => {
  sidebar.classList.toggle("open");
  overlay.classList.toggle("show");
});
overlay.addEventListener("click", () => {
  closeDrawer();
  sidebar.classList.remove("open");
  overlay.classList.remove("show");
});

const caScore = document.getElementById("caScore");
const examScore = document.getElementById("examScore");
const calculatedTotal = document.getElementById("calculatedTotal");

function calculate() {
  const ca = Number(caScore.value);
  const exam = Number(examScore.value);
  if (caScore.value === "" || examScore.value === "") {
    calculatedTotal.textContent = "—";
    return;
  }
  if (ca < 0 || ca > 30 || exam < 0 || exam > 100) {
    calculatedTotal.textContent = "Invalid";
    return;
  }
  calculatedTotal.textContent = `${(ca + exam * 0.7).toFixed(1)}%`;
}

caScore.addEventListener("input", calculate);
examScore.addEventListener("input", calculate);

document.getElementById("marksForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const learnerName = document.getElementById("markLearner").value;
  const subject = document.getElementById("markSubject").value;
  const ca = Number(caScore.value);
  const exam = Number(examScore.value);
  if (!learnerName || !subject || ca < 0 || ca > 30 || exam < 0 || exam > 100) return;

  const average = ca + exam * 0.7;
  const existing = learners.find((learner) => learner.name === learnerName);
  if (existing) {
    existing.average = average;
    existing.status = "In review";
  }
  renderRows();
  closeDrawer();
  event.target.reset();
  calculatedTotal.textContent = "—";
  showToast();
});

function showToast() {
  const toast = document.getElementById("toast");
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2800);
}

document.querySelectorAll(".nav-item[data-view]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".nav-item[data-view]").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
  });
});

document.getElementById("exportButton").addEventListener("click", showToast);
document.getElementById("reviewButton").addEventListener("click", showToast);
document.getElementById("viewAllButton").addEventListener("click", () => {
  searchInput.value = "";
  classFilter.value = "all";
  renderRows();
});
