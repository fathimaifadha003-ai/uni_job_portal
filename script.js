let companyReviews = JSON.parse(localStorage.getItem("companyReviews")) || {
    "Google": ["Great work environment", "Excellent career growth"],
    "Microsoft": ["Good salary", "Strong technical culture"],
    "ABC Tech": ["Friendly team", "Good internship program"],
    "XYZ Solutions": ["Learning opportunities", "Supportive management"]
};
localStorage.setItem("companyReviews", JSON.stringify(companyReviews));

let companyRatings = JSON.parse(localStorage.getItem("companyRatings")) || {
    "ABC": 4.2,
    "Google": 4.8,
    "Microsoft": 4.7,
    "XYZ Solutions": 4.5
};

localStorage.setItem("companyRatings", JSON.stringify(companyRatings));

function aiRecommendJobs() {

    let keyword = document.getElementById("aiSearchInput").value.toLowerCase().trim();
    let jobs = JSON.parse(localStorage.getItem("jobs")) || [];
    let jobList = document.getElementById("aiJobList");

    let reviews = JSON.parse(localStorage.getItem("companyReviews")) || {};
    jobList.innerHTML = "";

    if (keyword === "") {
        jobList.innerHTML = "<p>Please enter skills or interests.</p>";
        return;
    }

    let recommendedJobs = jobs.filter(job => {

    let title = job.title ? job.title.toLowerCase() : "";
    let desc = job.desc ? job.desc.toLowerCase() : "";

    return (
        title.includes(keyword) ||
        desc.includes(keyword)
    );
});

    if (recommendedJobs.length === 0) {
        jobList.innerHTML = "<p>No recommended jobs found.</p>";
        return;
    }
	recommendedJobs.forEach(job => {

        let companyReview = reviews[job.company] || ["No reviews available"];
		let rating = companyRatings[job.company] || "No rating";

        let reviewHTML = companyReview.map(r => `<li>${r}</li>`).join("");

        jobList.innerHTML += `
            <div class="card">
                <h4>${job.title}</h4>
                <p><strong>Company:</strong> ${job.company}</p>
                <p>${job.desc}</p>
                <p><strong>Rating:</strong> ⭐ ${rating}</p>
                <p><strong>Company Reviews:</strong></p>
                <ul>${reviewHTML}</ul>

                <button onclick="applyJob(${job.id})">Apply</button>
            </div>
        `;
    });
}
function showSection(sectionId) {
    let sections = document.querySelectorAll(".contentSection");
    sections.forEach(sec => sec.style.display = "none");
    document.getElementById(sectionId).style.display = "block";
}

if (window.location.pathname.includes("dashboard.html")) {

    let user = JSON.parse(localStorage.getItem("currentUser"));

    if (!user) {
        window.location.href = "index.html";
    }

    let sidebarUser = document.getElementById("sidebarUser");
    let welcomeText = document.getElementById("welcomeText");
    let studentMenu = document.getElementById("studentMenu");
    let employerMenu = document.getElementById("employerMenu");
    let adminMenu = document.getElementById("adminMenu");

    sidebarUser.innerText = user.name + " (" + user.role + ")";
    welcomeText.innerText = "Welcome " + user.name;

if (user.role === "student") {
    studentMenu.style.display = "block";
    showSection("jobs");

    displayJobs();
    displayMyApplications();

    document.getElementById("jobs").style.display = "block";
}

    if (user.role === "employer") {
        employerMenu.style.display = "block";
        showSection("post");
        displayEmployerJobs();
    }

    if (user.role === "admin") {
        adminMenu.style.display = "block";
        showSection("allJobs");
        displayJobsAdmin();
        displayAllApplications();
    }
}


let users = JSON.parse(localStorage.getItem("users")) || [];

if (!users.find(u => u.role === "admin")) {
    users.push({
        name: "University Admin",
        email: "admin@uni.com",
        password: "admin123",
        role: "admin"
    });
    localStorage.setItem("users", JSON.stringify(users));
}


function register() {

    let name = document.getElementById("regName").value;
    let email = document.getElementById("regEmail").value;
    let password = document.getElementById("regPassword").value;
    let role = document.getElementById("regRole").value;

    if (!name || !email || !password || !role) {
        document.getElementById("message").innerText = "Please fill all fields!";
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    users.push({ name, email, password, role });
    localStorage.setItem("users", JSON.stringify(users));

    document.getElementById("message").innerText = "Registered Successfully!";
}


function login() {

    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let user = users.find(u => u.email === email && u.password === password);

    if (user) {
        localStorage.setItem("currentUser", JSON.stringify(user));
        window.location.href = "dashboard.html";
    } else {
        document.getElementById("message").innerText = "Invalid Credentials!";
    }
}

function postJob() {
    let title = document.getElementById("jobTitle").value;
    let company = document.getElementById("jobCompany").value;
    let desc = document.getElementById("jobDesc").value;
	
	if (!title || !company || !desc) {
        alert("Please fill all fields!");
        return;
    }
	   let user = JSON.parse(localStorage.getItem("currentUser"));
    let jobs = JSON.parse(localStorage.getItem("jobs")) || [];

  let newJob = {
        id: Date.now(),
        title: title,
        company: company,
        desc: desc,
        employer: user.email
    };

    jobs.push(newJob);

    localStorage.setItem("jobs", JSON.stringify(jobs));

    console.log("Saved Jobs:", jobs); 

    alert("Job Posted Successfully!");

    showSection("employerJobsSection");
    displayEmployerJobs();
}

function displayJobs() {

    let jobs = JSON.parse(localStorage.getItem("jobs")) || [];
    let jobList = document.getElementById("jobList");

    jobList.innerHTML = "";

    jobs.forEach(job => {

        let rating = companyRatings[job.company] || "No rating";

        jobList.innerHTML += `
            <div class="card">
                <h4>${job.title}</h4>
                <p><strong>Company:</strong> ${job.company || "N/A"}</p>
                <p>${job.desc}</p>
                <p><strong>Rating:</strong> ⭐ ${rating}</p>
                <button onclick="applyJob(${job.id})">Apply</button>
            </div>
        `;
    });
}

function applyJob(jobId) {

    let user = JSON.parse(localStorage.getItem("currentUser"));
    let applications = JSON.parse(localStorage.getItem("applications")) || [];

    applications.push({
        student: user.email,
        jobId,
        status: "Pending"
    });

    localStorage.setItem("applications", JSON.stringify(applications));
    alert("Application Submitted!");
    displayMyApplications();
}

function displayMyApplications() {

    let user = JSON.parse(localStorage.getItem("currentUser"));
    let applications = JSON.parse(localStorage.getItem("applications")) || [];
    let jobs = JSON.parse(localStorage.getItem("jobs")) || [];

    let myApplications = document.getElementById("myApplications");
    myApplications.innerHTML = "";

    applications
        .filter(app => app.student === user.email)
        .forEach(app => {

            let job = jobs.find(j => j.id === app.jobId);

            if (job) {
                myApplications.innerHTML += `
                    <div class="card">
                        <p>${job.title} - ${app.status}</p>
                    </div>
                `;
            }
        });
}

function displayEmployerJobs() {

    let user = JSON.parse(localStorage.getItem("currentUser"));
    let jobs = JSON.parse(localStorage.getItem("jobs")) || [];
    let applications = JSON.parse(localStorage.getItem("applications")) || [];

    let employerJobs = document.getElementById("employerJobs");
    employerJobs.innerHTML = "";

    jobs
        .filter(job => job.employer === user.email)
        .forEach(job => {

            let applicants = applications.filter(app => app.jobId === job.id);

            employerJobs.innerHTML += `
                <div class="card">
                    <h4>${job.title}</h4>
                    <p>${applicants.length} Applicants</p>
                </div>
            `;
        });
}

function displayJobsAdmin() {

    let jobs = JSON.parse(localStorage.getItem("jobs")) || [];
    let adminJobs = document.getElementById("adminJobs");

    adminJobs.innerHTML = "";

    jobs.forEach(job => {
        adminJobs.innerHTML += `
            <div class="card">
                <h4>${job.title}</h4>
                <p>${job.desc}</p>
            </div>
        `;
    });
}

function displayAllApplications() {

    let applications = JSON.parse(localStorage.getItem("applications")) || [];
    let adminApplications = document.getElementById("adminApplications");

    adminApplications.innerHTML = "";

    applications.forEach(app => {
        adminApplications.innerHTML += `
            <div class="card">
                <p>${app.student} applied - ${app.status}</p>
            </div>
        `;
    });
}

function searchJobs() {

    let keyword = document.getElementById("searchInput").value.toLowerCase().trim();
    let jobs = JSON.parse(localStorage.getItem("jobs")) || [];
    let jobList = document.getElementById("jobList");

    jobList.innerHTML = "";

    console.log("Jobs:", jobs);
    console.log("Keyword:", keyword);

    if (jobs.length === 0) {
        jobList.innerHTML = "<p>No jobs available.</p>";
        return;
    }

    if (keyword === "") {
        displayJobs();
        return;
    }

    let filteredJobs = jobs.filter(job => {
        let title = (job.title || "").toLowerCase();
        let company = (job.company || "").toLowerCase();
        let desc = (job.desc || "").toLowerCase();

        return (
            title.includes(keyword) ||
            company.includes(keyword) ||
            desc.includes(keyword)
        );

    if (filteredJobs.length === 0) {
        jobList.innerHTML = "<p>No jobs found.</p>";
        return;
    }

    filteredJobs.forEach(job => {

        let rating = companyRatings[job.company] || "No rating";

        jobList.innerHTML += `
            <div class="card">
                <h4>${job.title}</h4>
                <p><strong>Company:</strong> ${job.company}</p>
                <p>${job.desc}</p>
                <p><strong>Rating:</strong> ⭐ ${rating}</p>
                <button onclick="applyJob(${job.id})">Apply</button>
            </div>
        `;
    });
}
function logout() {
    localStorage.removeItem("currentUser");
    window.location.href = "index.html";
}