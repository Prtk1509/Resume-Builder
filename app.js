document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('resume-form');

  // Containers for dynamic entries
  const educationList = document.getElementById('education-list');
  const workList = document.getElementById('work-list');
  const skillList = document.getElementById('skill-list');

  // Preview elements
  const preview = {
    name: document.getElementById('preview-name'),
    age: document.getElementById('preview-age'),
    email: document.getElementById('preview-email'),
    phone: document.getElementById('preview-phone'),
    education: document.getElementById('preview-education'),
    work: document.getElementById('preview-work'),
    skills: document.getElementById('preview-skills'),
  };

  // Create input groups for Education entry
  function createEducationEntry(data = {}) {
    const div = document.createElement('div');
    div.classList.add('education-entry');

    div.innerHTML = `
      <input type="text" placeholder="Institute Name" class="institute" value="${data.institute || ''}" required />
      <input type="text" placeholder="Address" class="address" value="${data.address || ''}" required />
      <input type="text" placeholder="Year Range (e.g. 2018-2020)" class="years" value="${data.years || ''}" required />
      <input type="text" placeholder="Degree or Subjects" class="degree" value="${data.degree || ''}" required />
      <input type="text" placeholder="CGPA or %" class="cgpa" value="${data.cgpa || ''}" required />
      <button type="button" class="remove-education">Remove</button>
      <hr />
    `;

    // Remove button
    div.querySelector('.remove-education').addEventListener('click', () => {
      div.remove();
      updatePreview();
      saveData();
    });

    // Inputs change update
    div.querySelectorAll('input').forEach(input => {
      input.addEventListener('input', () => {
        updatePreview();
        saveData();
      });
    });

    return div;
  }

  // Create input groups for Work entry
  function createWorkEntry(data = {}) {
    const div = document.createElement('div');
    div.classList.add('work-entry');

    div.innerHTML = `
      <input type="text" placeholder="Company Name" class="company" value="${data.company || ''}" required />
      <input type="text" placeholder="Address" class="address" value="${data.address || ''}" required />
      <input type="text" placeholder="Post Held" class="post" value="${data.post || ''}" required />
      <input type="text" placeholder="Years Worked (e.g. 2018-2020)" class="years" value="${data.years || ''}" required />
      <button type="button" class="remove-work">Remove</button>
      <hr />
    `;

    div.querySelector('.remove-work').addEventListener('click', () => {
      div.remove();
      updatePreview();
      saveData();
    });

    div.querySelectorAll('input').forEach(input => {
      input.addEventListener('input', () => {
        updatePreview();
        saveData();
      });
    });

    return div;
  }

  // Create input for Skill entry
  function createSkillEntry(value = '') {
    const div = document.createElement('div');
    div.classList.add('skill-entry');

    div.innerHTML = `
      <input type="text" placeholder="Skill" class="skill" value="${value}" required />
      <button type="button" class="remove-skill">Remove</button>
      <hr />
    `;

    div.querySelector('.remove-skill').addEventListener('click', () => {
      div.remove();
      updatePreview();
      saveData();
    });

    div.querySelector('input').addEventListener('input', () => {
      updatePreview();
      saveData();
    });

    return div;
  }

  // Append initial input groups for form (1 each at start)
  function initForm() {
    if (educationList.children.length === 0) {
      educationList.appendChild(createEducationEntry());
    }
    if (workList.children.length === 0) {
      workList.appendChild(createWorkEntry());
    }
    if (skillList.children.length === 0) {
      skillList.appendChild(createSkillEntry());
    }
  }

  // Update preview from form data
  function updatePreview() {
    preview.name.textContent = form.name?.value.trim() || 'Your Name';
    preview.age.textContent = form.age?.value.trim() || '--';
    preview.email.textContent = form.email?.value.trim() || 'your.email@example.com';

    preview.phone.textContent = form.phone?.value.trim() ? `+91-${form.phone.value.trim()}` : '+91-XXXXXXXXXX';

    // Education preview
    let educations = [];
    educationList.querySelectorAll('.education-entry').forEach(item => {
      const institute = item.querySelector('.institute').value.trim();
      if (!institute) return;
      const address = item.querySelector('.address').value.trim();
      const years = item.querySelector('.years').value.trim();
      const degree = item.querySelector('.degree').value.trim();
      const cgpa = item.querySelector('.cgpa').value.trim();

      educations.push(
        `<div><strong>${institute}</strong> (${years})<br>Degree: ${degree}, CGPA/%: ${cgpa}<br><small>${address}</small></div>`
      );
    });
    preview.education.innerHTML = educations.length ? educations.join('') : 'Education details will appear here.';

    // Work experience preview
    let works = [];
    workList.querySelectorAll('.work-entry').forEach(item => {
      const company = item.querySelector('.company').value.trim();
      if (!company) return;
      const address = item.querySelector('.address').value.trim();
      const post = item.querySelector('.post').value.trim();
      const years = item.querySelector('.years').value.trim();

      works.push(
        `<div><strong>${company}</strong> (${years})<br>Post: ${post}<br><small>${address}</small></div>`
      );
    });
    preview.work.innerHTML = works.length ? works.join('') : 'Work experience details will appear here.';

    // Skills preview
    let skills = [];
    skillList.querySelectorAll('.skill-entry').forEach(item => {
      const skill = item.querySelector('.skill').value.trim();
      if (skill) skills.push(skill);
    });
    preview.skills.textContent = skills.length ? skills.join(', ') : 'Skills will appear here.';
  }

  // Save to localStorage
  function saveData() {
    const data = {
      name: form.name.value,
      age: form.age.value,
      email: form.email.value,
      phone: form.phone.value,
      education: [],
      work: [],
      skills: [],
    };

    educationList.querySelectorAll('.education-entry').forEach(item => {
      data.education.push({
        institute: item.querySelector('.institute').value,
        address: item.querySelector('.address').value,
        years: item.querySelector('.years').value,
        degree: item.querySelector('.degree').value,
        cgpa: item.querySelector('.cgpa').value,
      });
    });

    workList.querySelectorAll('.work-entry').forEach(item => {
      data.work.push({
        company: item.querySelector('.company').value,
        address: item.querySelector('.address').value,
        post: item.querySelector('.post').value,
        years: item.querySelector('.years').value,
      });
    });

    skillList.querySelectorAll('.skill-entry').forEach(item => {
      data.skills.push(item.querySelector('.skill').value);
    });

    localStorage.setItem('resumeData', JSON.stringify(data));
  }

  // Load from localStorage
  function loadData() {
    const saved = localStorage.getItem('resumeData');
    if (!saved) return;

    const data = JSON.parse(saved);
    form.name.value = data.name || '';
    form.age.value = data.age || '';
    form.email.value = data.email || '';
    form.phone.value = data.phone || '';

    educationList.innerHTML = '';
    if (data.education && data.education.length) {
      data.education.forEach(edu => {
        educationList.appendChild(createEducationEntry(edu));
      });
    } else {
      educationList.appendChild(createEducationEntry());
    }

    workList.innerHTML = '';
    if (data.work && data.work.length) {
      data.work.forEach(work => {
        workList.appendChild(createWorkEntry(work));
      });
    } else {
      workList.appendChild(createWorkEntry());
    }

    skillList.innerHTML = '';
    if (data.skills && data.skills.length) {
      data.skills.forEach(skill => {
        skillList.appendChild(createSkillEntry(skill));
      });
    } else {
      skillList.appendChild(createSkillEntry());
    }
  }

  // Reset form and preview
  function resetAll() {
    form.name.value = '';
    form.age.value = '';
    form.email.value = '';
    form.phone.value = '';
    educationList.innerHTML = '';
    workList.innerHTML = '';
    skillList.innerHTML = '';

    initForm();
    updatePreview();
    localStorage.removeItem('resumeData');
  }

  // Download PDF using html2pdf
  function downloadPDF() {
    const element = document.getElementById('resume-preview');
    const opt = {
      margin: 10,
      filename: (form.name.value.trim() || 'resume') + '.pdf',
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
    };
    html2pdf().set(opt).from(element).save();
  }

  // Event Listeners for adding entries
  document.getElementById('add-education').addEventListener('click', () => {
    educationList.appendChild(createEducationEntry());
  });

  document.getElementById('add-work').addEventListener('click', () => {
    workList.appendChild(createWorkEntry());
  });

  document.getElementById('add-skill').addEventListener('click', () => {
    skillList.appendChild(createSkillEntry());
  });

  // Buttons
  document.getElementById('reset-btn').addEventListener('click', resetAll);
  document.getElementById('download-btn').addEventListener('click', downloadPDF);

  // Form-wide input listener to update and save preview
  form.addEventListener('input', () => {
    updatePreview();
    saveData();
  });

  // Initialize
  initForm();
  loadData();
  updatePreview();
});
