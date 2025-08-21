class ResumeBuilder {
  constructor() {
    this.initializeEventListeners();
    this.updateProgress();
    this.updatePreview();
  }

  initializeEventListeners() {
    // Personal information inputs
    document
      .getElementById("fullName")
      .addEventListener("input", this.updatePreview.bind(this));
    document
      .getElementById("email")
      .addEventListener("input", this.updatePreview.bind(this));
    document
      .getElementById("phone")
      .addEventListener("input", this.updatePreview.bind(this));
    document
      .getElementById("profileSummary")
      .addEventListener("input", this.updatePreview.bind(this));

    // Skills input
    document
      .getElementById("skillInput")
      .addEventListener("keypress", this.handleSkillInput.bind(this));

    // Education and experience inputs
    this.attachDynamicListeners();

    // Form actions
    document
      .getElementById("clearForm")
      .addEventListener("click", this.clearForm.bind(this));
    document
      .getElementById("downloadPDF")
      .addEventListener("click", this.downloadPDF.bind(this));

    // Progress tracking
    const inputs = document.querySelectorAll("input, textarea");
    inputs.forEach((input) => {
      input.addEventListener("input", this.updateProgress.bind(this));
    });
  }

  attachDynamicListeners() {
    const educationInputs = document.querySelectorAll(
      "#educationSection input"
    );
    const experienceInputs = document.querySelectorAll(
      "#experienceSection input, #experienceSection textarea"
    );

    educationInputs.forEach((input) => {
      input.addEventListener("input", this.updatePreview.bind(this));
    });

    experienceInputs.forEach((input) => {
      input.addEventListener("input", this.updatePreview.bind(this));
    });
  }

  handleSkillInput(event) {
    if (event.key === "Enter") {
      event.preventDefault();
      const skillInput = document.getElementById("skillInput");
      const skill = skillInput.value.trim();

      if (skill) {
        this.addSkill(skill);
        skillInput.value = "";
        this.updatePreview();
        this.updateProgress();
      }
    }
  }

  addSkill(skillName) {
    const skillsList = document.getElementById("skillsList");
    const skillTag = document.createElement("div");
    skillTag.className = "skill-tag";
    skillTag.innerHTML = `
            ${skillName}
            <span class="remove-skill" onclick="this.parentElement.remove(); resumeBuilder.updatePreview(); resumeBuilder.updateProgress();">×</span>
        `;
    skillsList.appendChild(skillTag);
  }

  updatePreview() {
    this.updatePersonalInfo();
    this.updateSkills();
    this.updateEducation();
    this.updateExperience();
  }

  updatePersonalInfo() {
    const name = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const summary = document.getElementById("profileSummary").value.trim();

    document.getElementById("previewName").textContent = name || "Your Name";
    document.getElementById("previewEmail").textContent =
      email || "email@example.com";
    document.getElementById("previewPhone").textContent =
      phone || "+1234567890";

    const summarySection = document.getElementById("summarySection");
    const previewSummary = document.getElementById("previewSummary");

    if (summary) {
      previewSummary.textContent = summary;
      summarySection.style.display = "block";
    } else {
      summarySection.style.display = "none";
    }
  }

  updateSkills() {
    const skillsElements = document.querySelectorAll(".skill-tag");
    const previewSkills = document.getElementById("previewSkills");
    const skillsSection = document.getElementById("skillsSection");

    previewSkills.innerHTML = "";

    if (skillsElements.length > 0) {
      skillsElements.forEach((skillElement) => {
        const skillName = skillElement.textContent.replace("×", "").trim();
        if (skillName) {
          const previewSkill = document.createElement("span");
          previewSkill.className = "preview-skill";
          previewSkill.textContent = skillName;
          previewSkills.appendChild(previewSkill);
        }
      });
      skillsSection.style.display = "block";
    } else {
      skillsSection.style.display = "none";
    }
  }

  updateEducation() {
    const educationItems = document.querySelectorAll(".education-item");
    const previewEducation = document.getElementById("previewEducation");
    const educationSection = document.getElementById("educationPreviewSection");

    previewEducation.innerHTML = "";
    let hasEducation = false;

    educationItems.forEach((item) => {
      const degree = item.querySelector(".degree").value.trim();
      const institution = item.querySelector(".institution").value.trim();
      const year = item.querySelector(".edu-year").value.trim();

      if (degree || institution || year) {
        hasEducation = true;
        const educationEntry = document.createElement("div");
        educationEntry.className = "education-entry";
        educationEntry.innerHTML = `
                    <h4>${degree || "Degree"}</h4>
                    <p><strong>${institution || "Institution"}</strong></p>
                    <p>${year || "Year"}</p>
                `;
        previewEducation.appendChild(educationEntry);
      }
    });

    educationSection.style.display = hasEducation ? "block" : "none";
  }

  updateExperience() {
    const experienceItems = document.querySelectorAll(".experience-item");
    const previewExperience = document.getElementById("previewExperience");
    const experienceSection = document.getElementById(
      "experiencePreviewSection"
    );

    previewExperience.innerHTML = "";
    let hasExperience = false;

    experienceItems.forEach((item) => {
      const jobTitle = item.querySelector(".job-title").value.trim();
      const company = item.querySelector(".company").value.trim();
      const duration = item.querySelector(".duration").value.trim();
      const description = item.querySelector(".job-description").value.trim();

      if (jobTitle || company || duration || description) {
        hasExperience = true;
        const experienceEntry = document.createElement("div");
        experienceEntry.className = "experience-entry";
        experienceEntry.innerHTML = `
                    <h4>${jobTitle || "Job Title"}</h4>
                    <p><strong>${company || "Company"}</strong> ${
          duration ? "| " + duration : ""
        }</p>
                    ${description ? "<p>" + description + "</p>" : ""}
                `;
        previewExperience.appendChild(experienceEntry);
      }
    });

    experienceSection.style.display = hasExperience ? "block" : "none";
  }

  updateProgress() {
    const inputs = document.querySelectorAll(
      'input:not([type="button"]), textarea'
    );
    const skillTags = document.querySelectorAll(".skill-tag");

    const totalFields = inputs.length + (skillTags.length > 0 ? 1 : 0);
    let filledFields = 0;

    inputs.forEach((input) => {
      if (input.value.trim() !== "") {
        filledFields++;
      }
    });

    if (skillTags.length > 0) {
      filledFields++;
    }

    const progress = totalFields > 0 ? (filledFields / totalFields) * 100 : 0;
    document.getElementById("progressBar").style.width = progress + "%";
  }

  clearForm() {
    if (confirm("Are you sure you want to clear all form data?")) {
      document.querySelectorAll("input, textarea").forEach((input) => {
        input.value = "";
      });

      document.getElementById("skillsList").innerHTML = "";
      this.resetDynamicSections();
      this.attachDynamicListeners();
      this.updatePreview();
      this.updateProgress();
    }
  }

  resetDynamicSections() {
    document.getElementById("educationSection").innerHTML = `
            <div class="education-item">
                <input type="text" class="degree" placeholder="Degree">
                <input type="text" class="institution" placeholder="Institution">
                <input type="text" class="edu-year" placeholder="Year">
                <button type="button" class="remove-btn" onclick="removeEducation(this)">×</button>
            </div>
        `;

    document.getElementById("experienceSection").innerHTML = `
            <div class="experience-item">
                <input type="text" class="job-title" placeholder="Job Title">
                <input type="text" class="company" placeholder="Company">
                <input type="text" class="duration" placeholder="Duration">
                <textarea class="job-description" placeholder="Job Description" rows="2"></textarea>
                <button type="button" class="remove-btn" onclick="removeExperience(this)">×</button>
            </div>
        `;
  }

  // SIMPLE WORKING PDF DOWNLOAD using Browser Print
  downloadPDF() {
    // Force update preview first
    this.updatePreview();

    // Check if there's content to download
    if (!this.hasContent()) {
      alert("Please fill in some information before downloading the resume.");
      return;
    }

    // Get data from form
    const name = document.getElementById("fullName").value.trim() || "John Doe";
    const email =
      document.getElementById("email").value.trim() || "email@example.com";
    const phone =
      document.getElementById("phone").value.trim() || "+1234567890";
    const summary = document.getElementById("profileSummary").value.trim();

    // Get skills
    const skillsElements = document.querySelectorAll(".skill-tag");
    const skillsArray = Array.from(skillsElements).map((skill) =>
      skill.textContent.replace("×", "").trim()
    );

    // Get education
    const educationItems = document.querySelectorAll(".education-item");
    const educationArray = Array.from(educationItems)
      .map((item) => {
        return {
          degree: item.querySelector(".degree").value.trim(),
          institution: item.querySelector(".institution").value.trim(),
          year: item.querySelector(".edu-year").value.trim(),
        };
      })
      .filter((edu) => edu.degree || edu.institution || edu.year);

    // Get experience
    const experienceItems = document.querySelectorAll(".experience-item");
    const experienceArray = Array.from(experienceItems)
      .map((item) => {
        return {
          jobTitle: item.querySelector(".job-title").value.trim(),
          company: item.querySelector(".company").value.trim(),
          duration: item.querySelector(".duration").value.trim(),
          description: item.querySelector(".job-description").value.trim(),
        };
      })
      .filter(
        (exp) => exp.jobTitle || exp.company || exp.duration || exp.description
      );

    // Create PDF content
    this.generatePDFContent(
      name,
      email,
      phone,
      summary,
      skillsArray,
      educationArray,
      experienceArray
    );
  }

  generatePDFContent(
    name,
    email,
    phone,
    summary,
    skills,
    education,
    experience
  ) {
    // Create a new window with formatted content
    const printWindow = window.open("", "_blank");

    const content = `
<!DOCTYPE html>
<html>
<head>
    <title>${name} - Resume</title>
    <style>
        @media print {
            body { margin: 0; }
            .no-print { display: none; }
        }
        body {
            font-family: 'Arial', sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 800px;
            margin: 0 auto;
            padding: 40px;
            background: white;
        }
        .header {
            text-align: center;
            margin-bottom: 30px;
            padding-bottom: 20px;
            border-bottom: 3px solid #667eea;
        }
        .header h1 {
            font-size: 2rem;
            margin-bottom: 10px;
            color: #333;
        }
        .contact-info {
            display: flex;
            justify-content: center;
            gap: 30px;
            flex-wrap: wrap;
            margin-top: 10px;
        }
        .contact-info span {
            color: #666;
            font-size: 14px;
        }
        .section {
            margin-bottom: 30px;
        }
        .section h2 {
            color: #667eea;
            font-size: 1.4rem;
            margin-bottom: 15px;
            border-bottom: 1px solid #eee;
            padding-bottom: 5px;
        }
        .section p {
            margin-bottom: 10px;
            font-size: 14px;
            line-height: 1.5;
        }
        .skills {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
            margin-top: 10px;
        }
        .skill {
            background: #f1f3f4;
            padding: 6px 12px;
            border-radius: 15px;
            font-size: 12px;
            color: #333;
        }
        .education-item, .experience-item {
            margin-bottom: 20px;
            padding: 15px;
            background: #f9f9f9;
            border-radius: 8px;
            border-left: 4px solid #667eea;
        }
        .education-item h4, .experience-item h4 {
            color: #333;
            font-size: 1.1rem;
            margin-bottom: 8px;
        }
        .education-item p, .experience-item p {
            color: #666;
            font-size: 14px;
            margin: 4px 0;
        }
        .print-button {
            background: #667eea;
            color: white;
            border: none;
            padding: 15px 30px;
            border-radius: 5px;
            font-size: 16px;
            cursor: pointer;
            margin: 20px 0;
        }
        .print-button:hover {
            background: #5a6fd8;
        }
    </style>
</head>
<body>
    <button class="print-button no-print" onclick="window.print(); window.close();">Download as PDF</button>
    
    <div class="header">
        <h1>${name}</h1>
        <div class="contact-info">
            <span>${email}</span>
            <span>${phone}</span>
        </div>
    </div>

    ${
      summary
        ? `
    <div class="section">
        <h2>Profile Summary</h2>
        <p>${summary}</p>
    </div>
    `
        : ""
    }

    ${
      skills.length > 0
        ? `
    <div class="section">
        <h2>Skills</h2>
        <div class="skills">
            ${skills
              .map((skill) => `<span class="skill">${skill}</span>`)
              .join("")}
        </div>
    </div>
    `
        : ""
    }

    ${
      education.length > 0
        ? `
    <div class="section">
        <h2>Education</h2>
        ${education
          .map(
            (edu) => `
            <div class="education-item">
                <h4>${edu.degree || "Degree"}</h4>
                <p><strong>${edu.institution || "Institution"}</strong></p>
                <p>${edu.year || "Year"}</p>
            </div>
        `
          )
          .join("")}
    </div>
    `
        : ""
    }

    ${
      experience.length > 0
        ? `
    <div class="section">
        <h2>Experience</h2>
        ${experience
          .map(
            (exp) => `
            <div class="experience-item">
                <h4>${exp.jobTitle || "Job Title"}</h4>
                <p><strong>${exp.company || "Company"}</strong> ${
              exp.duration ? "| " + exp.duration : ""
            }</p>
                ${exp.description ? `<p>${exp.description}</p>` : ""}
            </div>
        `
          )
          .join("")}
    </div>
    `
        : ""
    }

    <script>
        // Auto-print after a small delay
        setTimeout(() => {
            if (confirm('Click OK to download as PDF, or Cancel to just view the resume.')) {
                window.print();
            }
        }, 500);
    </script>
</body>
</html>
        `;

    printWindow.document.write(content);
    printWindow.document.close();
    printWindow.focus();
  }

  hasContent() {
    const name = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const summary = document.getElementById("profileSummary").value.trim();
    const skills = document.querySelectorAll(".skill-tag").length > 0;

    const education = Array.from(
      document.querySelectorAll(".education-item")
    ).some((item) => {
      return (
        item.querySelector(".degree").value.trim() ||
        item.querySelector(".institution").value.trim() ||
        item.querySelector(".edu-year").value.trim()
      );
    });

    const experience = Array.from(
      document.querySelectorAll(".experience-item")
    ).some((item) => {
      return (
        item.querySelector(".job-title").value.trim() ||
        item.querySelector(".company").value.trim() ||
        item.querySelector(".duration").value.trim() ||
        item.querySelector(".job-description").value.trim()
      );
    });

    return (
      name || email || phone || summary || skills || education || experience
    );
  }
}

// Global functions for dynamic sections
function addEducation() {
  const educationSection = document.getElementById("educationSection");
  const newEducation = document.createElement("div");
  newEducation.className = "education-item";
  newEducation.innerHTML = `
        <input type="text" class="degree" placeholder="Degree">
        <input type="text" class="institution" placeholder="Institution">
        <input type="text" class="edu-year" placeholder="Year">
        <button type="button" class="remove-btn" onclick="removeEducation(this)">×</button>
    `;
  educationSection.appendChild(newEducation);

  newEducation.querySelectorAll("input").forEach((input) => {
    input.addEventListener("input", () => {
      resumeBuilder.updatePreview();
      resumeBuilder.updateProgress();
    });
  });
}

function removeEducation(button) {
  const educationItems = document.querySelectorAll(".education-item");
  if (educationItems.length > 1) {
    button.parentElement.remove();
    resumeBuilder.updatePreview();
    resumeBuilder.updateProgress();
  }
}

function addExperience() {
  const experienceSection = document.getElementById("experienceSection");
  const newExperience = document.createElement("div");
  newExperience.className = "experience-item";
  newExperience.innerHTML = `
        <input type="text" class="job-title" placeholder="Job Title">
        <input type="text" class="company" placeholder="Company">
        <input type="text" class="duration" placeholder="Duration">
        <textarea class="job-description" placeholder="Job Description" rows="2"></textarea>
        <button type="button" class="remove-btn" onclick="removeExperience(this)">×</button>
    `;
  experienceSection.appendChild(newExperience);

  newExperience.querySelectorAll("input, textarea").forEach((input) => {
    input.addEventListener("input", () => {
      resumeBuilder.updatePreview();
      resumeBuilder.updateProgress();
    });
  });
}

function removeExperience(button) {
  const experienceItems = document.querySelectorAll(".experience-item");
  if (experienceItems.length > 1) {
    button.parentElement.remove();
    resumeBuilder.updatePreview();
    resumeBuilder.updateProgress();
  }
}

// Initialize when DOM is loaded
let resumeBuilder;
document.addEventListener("DOMContentLoaded", () => {
  resumeBuilder = new ResumeBuilder();
});
