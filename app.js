let currentStep = 1;
        let currentTemplate = 'classic';
        let educationCount = 0;
        let experienceCount = 0;
        let skills = [];

        // Initialize the application
        document.addEventListener('DOMContentLoaded', function() {
            addEducation(); // Add initial education entry
            loadData(); // Load saved data if available
            addEventListeners();
            updatePreview();
        });

        function addEventListeners() {
            // Real-time preview updates
            document.addEventListener('input', updatePreview);
            
            // Email validation
            document.getElementById('email').addEventListener('blur', validateEmail);
            
            // Mobile number formatting
            document.getElementById('mobile').addEventListener('input', formatMobile);
            
            // Skills input
            document.getElementById('skillInput').addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    addSkill();
                }
            });
        }

        function showStep(step) {
            // Hide all steps
            document.querySelectorAll('.form-step').forEach(s => s.classList.remove('active'));
            document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
            
            // Show selected step
            document.getElementById(`step${step}`).classList.add('active');
            document.querySelectorAll('.nav-item')[step - 1].classList.add('active');
            
            currentStep = step;
        }

        function changeTheme(color) {
            document.documentElement.style.setProperty('--primary-color', color);
            updatePreview();
        }

        function changeTemplate(template) {
            currentTemplate = template;
            document.querySelectorAll('.template-btn').forEach(btn => btn.classList.remove('active'));
            event.target.classList.add('active');
            
            const preview = document.getElementById('resumePreview');
            preview.className = `resume-preview template-${template}`;
            updatePreview();
        }

        function addEducation() {
            educationCount++;
            const container = document.getElementById('educationContainer');
            const educationDiv = document.createElement('div');
            educationDiv.className = 'multi-entry';
            educationDiv.innerHTML = `
                <button class="remove-btn" onclick="removeEducation(this)">×</button>
                <div class="form-group">
                    <label>Institution Name *</label>
                    <input type="text" name="edu_institution_${educationCount}" required>
                </div>
                <div class="form-group">
                    <label>Address</label>
                    <input type="text" name="edu_address_${educationCount}">
                </div>
                <div class="form-group">
                    <label>Year Range *</label>
                    <input type="text" name="edu_year_${educationCount}" placeholder="2020-2024" required>
                </div>
                <div class="form-group">
                    <label>Degree/Subjects *</label>
                    <input type="text" name="edu_degree_${educationCount}" required>
                </div>
                <div class="form-group">
                    <label>CGPA/Percentage</label>
                    <input type="text" name="edu_grade_${educationCount}" placeholder="8.5 CGPA or 85%">
                </div>
            `;
            container.appendChild(educationDiv);
        }

        function removeEducation(button) {
            if (document.querySelectorAll('#educationContainer .multi-entry').length > 1) {
                button.parentElement.remove();
                updatePreview();
            }
        }

        function addExperience() {
            experienceCount++;
            const container = document.getElementById('experienceContainer');
            const experienceDiv = document.createElement('div');
            experienceDiv.className = 'multi-entry';
            experienceDiv.innerHTML = `
                <button class="remove-btn" onclick="removeExperience(this)">×</button>
                <div class="form-group">
                    <label>Company Name *</label>
                    <input type="text" name="exp_company_${experienceCount}" required>
                </div>
                <div class="form-group">
                    <label>Company Address</label>
                    <input type="text" name="exp_address_${experienceCount}">
                </div>
                <div class="form-group">
                    <label>Year Range *</label>
                    <input type="text" name="exp_year_${experienceCount}" placeholder="2022-2024" required>
                </div>
                <div class="form-group">
                    <label>Position/Role *</label>
                    <input type="text" name="exp_position_${experienceCount}" required>
                </div>
            `;
            container.appendChild(experienceDiv);
        }

        function removeExperience(button) {
            button.parentElement.remove();
            updatePreview();
        }

        function addSkill() {
            const input = document.getElementById('skillInput');
            const skill = input.value.trim();
            
            if (skill && !skills.includes(skill)) {
                skills.push(skill);
                updateSkillsDisplay();
                updatePreview();
                input.value = '';
            }
        }

        function removeSkill(index) {
            skills.splice(index, 1);
            updateSkillsDisplay();
            updatePreview();
        }

        function updateSkillsDisplay() {
            const container = document.getElementById('skillsContainer');
            container.innerHTML = skills.map((skill, index) => `
                <div class="skill-tag">
                    ${skill}
                    <button class="skill-remove" onclick="removeSkill(${index})">×</button>
                </div>
            `).join('');
        }

        function validateEmail() {
            const email = document.getElementById('email').value;
            const emailError = document.getElementById('emailError');
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            if (email && !emailRegex.test(email)) {
                emailError.textContent = 'Please enter a valid email address';
                document.getElementById('email').classList.add('error');
            } else {
                emailError.textContent = '';
                document.getElementById('email').classList.remove('error');
            }
        }

        function formatMobile() {
            const mobile = document.getElementById('mobile');
            let value = mobile.value.replace(/\D/g, '');
            
            if (!value.startsWith('91')) {
                value = '91' + value;
            }
            
            mobile.value = '+' + value;
        }

        function updatePreview() {
            const preview = document.getElementById('resumePreview');
            const name = document.getElementById('name').value || 'Your Name';
            const age = document.getElementById('age').value;
            const mobile = document.getElementById('mobile').value;
            const email = document.getElementById('email').value;

            // Get education data
            const educations = Array.from(document.querySelectorAll('#educationContainer .multi-entry')).map(entry => ({
                institution: entry.querySelector('[name^="edu_institution_"]').value,
                address: entry.querySelector('[name^="edu_address_"]').value,
                year: entry.querySelector('[name^="edu_year_"]').value,
                degree: entry.querySelector('[name^="edu_degree_"]').value,
                grade: entry.querySelector('[name^="edu_grade_"]').value
            })).filter(edu => edu.institution);

            // Get experience data
            const experiences = Array.from(document.querySelectorAll('#experienceContainer .multi-entry')).map(entry => ({
                company: entry.querySelector('[name^="exp_company_"]').value,
                address: entry.querySelector('[name^="exp_address_"]').value,
                year: entry.querySelector('[name^="exp_year_"]').value,
                position: entry.querySelector('[name^="exp_position_"]').value
            })).filter(exp => exp.company);

            preview.innerHTML = `
                <div class="resume-header">
                    <div class="resume-name">${name}</div>
                    <div class="resume-contact">
                        ${age ? `<span>Age: ${age}</span>` : ''}
                        ${mobile ? `<span>${mobile}</span>` : ''}
                        ${email ? `<span>${email}</span>` : ''}
                    </div>
                </div>

                ${educations.length > 0 ? `
                <div class="resume-section">
                    <div class="resume-section-title">EDUCATION</div>
                    ${educations.map(edu => `
                        <div class="resume-item">
                            <div class="resume-item-header">
                                <div class="resume-item-title">${edu.institution} ${edu.year ? `(${edu.year})` : ''}</div>
                            </div>
                            ${edu.address ? `<div class="resume-item-subtitle">${edu.address}</div>` : ''}
                            <div>${edu.degree}</div>
                            ${edu.grade ? `<div>Grade: ${edu.grade}</div>` : ''}
                        </div>
                    `).join('')}
                </div>
                ` : ''}

                ${experiences.length > 0 ? `
                <div class="resume-section">
                    <div class="resume-section-title">WORK EXPERIENCE</div>
                    ${experiences.map(exp => `
                        <div class="resume-item">
                            <div class="resume-item-header">
                                <div class="resume-item-title">${exp.position}</div>
                                <div>${exp.year}</div>
                            </div>
                            <div class="resume-item-subtitle">${exp.company}</div>
                            ${exp.address ? `<div>${exp.address}</div>` : ''}
                        </div>
                    `).join('')}
                </div>
                ` : ''}

                ${skills.length > 0 ? `
                <div class="resume-section">
                    <div class="resume-section-title">SKILLS</div>
                    <div class="resume-skills">
                        ${skills.map(skill => `<div class="resume-skill">• ${skill}</div>`).join('')}
                    </div>
                </div>
                ` : ''}
            `;
        }

        function saveData() {
            const data = {
                name: document.getElementById('name').value,
                age: document.getElementById('age').value,
                mobile: document.getElementById('mobile').value,
                email: document.getElementById('email').value,
                educations: Array.from(document.querySelectorAll('#educationContainer .multi-entry')).map(entry => ({
                    institution: entry.querySelector('[name^="edu_institution_"]').value,
                    address: entry.querySelector('[name^="edu_address_"]').value,
                    year: entry.querySelector('[name^="edu_year_"]').value,
                    degree: entry.querySelector('[name^="edu_degree_"]').value,
                    grade: entry.querySelector('[name^="edu_grade_"]').value
                })),
                experiences: Array.from(document.querySelectorAll('#experienceContainer .multi-entry')).map(entry => ({
                    company: entry.querySelector('[name^="exp_company_"]').value,
                    address: entry.querySelector('[name^="exp_address_"]').value,
                    year: entry.querySelector('[name^="exp_year_"]').value,
                    position: entry.querySelector('[name^="exp_position_"]').value
                })),
                skills: skills,
                template: currentTemplate
            };

            // Store in memory (simulating localStorage)
            window.resumeData = data;
            // Removed alert popup
        }

        function loadData() {
            const data = window.resumeData;
            if (!data) return;

            document.getElementById('name').value = data.name || '';
            document.getElementById('age').value = data.age || '';
            document.getElementById('mobile').value = data.mobile || '';
            document.getElementById('email').value = data.email || '';

            // Clear existing entries
            document.getElementById('educationContainer').innerHTML = '';
            document.getElementById('experienceContainer').innerHTML = '';
            
            educationCount = 0;
            experienceCount = 0;

            // Load education data
            if (data.educations && data.educations.length > 0) {
                data.educations.forEach(edu => {
                    addEducation();
                    const lastEntry = document.querySelector('#educationContainer .multi-entry:last-child');
                    lastEntry.querySelector('[name^="edu_institution_"]').value = edu.institution || '';
                    lastEntry.querySelector('[name^="edu_address_"]').value = edu.address || '';
                    lastEntry.querySelector('[name^="edu_year_"]').value = edu.year || '';
                    lastEntry.querySelector('[name^="edu_degree_"]').value = edu.degree || '';
                    lastEntry.querySelector('[name^="edu_grade_"]').value = edu.grade || '';
                });
            } else {
                addEducation(); // Add at least one education entry
            }

            // Load experience data
            if (data.experiences && data.experiences.length > 0) {
                data.experiences.forEach(exp => {
                    addExperience();
                    const lastEntry = document.querySelector('#experienceContainer .multi-entry:last-child');
                    lastEntry.querySelector('[name^="exp_company_"]').value = exp.company || '';
                    lastEntry.querySelector('[name^="exp_address_"]').value = exp.address || '';
                    lastEntry.querySelector('[name^="exp_year_"]').value = exp.year || '';
                    lastEntry.querySelector('[name^="exp_position_"]').value = exp.position || '';
                });
            }

            // Load skills
            skills = data.skills || [];
            updateSkillsDisplay();

            // Load template
            if (data.template) {
                changeTemplate(data.template);
                document.querySelectorAll('.template-btn').forEach(btn => btn.classList.remove('active'));
                document.querySelector(`[onclick="changeTemplate('${data.template}')"]`).classList.add('active');
            }

            updatePreview();
        }

        function showResetModal() {
            document.getElementById('resetModal').style.display = 'block';
        }

        function hideResetModal() {
            document.getElementById('resetModal').style.display = 'none';
        }

        function resetAll() {
            // Clear all form fields
            document.getElementById('name').value = '';
            document.getElementById('age').value = '';
            document.getElementById('mobile').value = '';
            document.getElementById('email').value = '';

            // Clear education entries
            document.getElementById('educationContainer').innerHTML = '';
            educationCount = 0;
            addEducation(); // Add one empty education entry

            // Clear experience entries
            document.getElementById('experienceContainer').innerHTML = '';
            experienceCount = 0;

            // Clear skills
            skills = [];
            updateSkillsDisplay();

            // Reset template
            currentTemplate = 'classic';
            document.querySelectorAll('.template-btn').forEach(btn => btn.classList.remove('active'));
            document.querySelector('[onclick="changeTemplate(\'classic\')"]').classList.add('active');

            // Clear saved data
            window.resumeData = null;

            // Update preview
            updatePreview();

            // Hide modal
            hideResetModal();

            // Go back to step 1
            showStep(1);

            alert('All data has been reset successfully!');
        }

        function printResume() {
            const printContent = document.getElementById('resumePreview');
            const originalContent = document.body.innerHTML;

            // Hide everything except the resume preview
            document.body.style.visibility = 'hidden';
            printContent.style.visibility = 'visible';
            printContent.style.position = 'absolute';
            printContent.style.left = '0';
            printContent.style.top = '0';
            printContent.style.width = '100%';

            // Add print styles
            const printStyles = document.createElement('style');
            printStyles.innerHTML = `
                @media print {
                    * { visibility: hidden; }
                    #resumePreview, #resumePreview * { visibility: visible; }
                    #resumePreview {
                        position: absolute !important;
                        left: 0 !important;
                        top: 0 !important;
                        width: 100% !important;
                        padding: 0 !important;
                        margin: 0 !important;
                    }
                    body { margin: 0 !important; }
                }
            `;
            document.head.appendChild(printStyles);

            // Print
            window.print();

            // Restore original state
            setTimeout(() => {
                document.body.style.visibility = 'visible';
                printContent.style.position = 'relative';
                printContent.style.left = 'auto';
                printContent.style.top = 'auto';
                printContent.style.width = 'auto';
                document.head.removeChild(printStyles);
            }, 100);
        }

        // Auto-save functionality
        setInterval(() => {
            if (document.getElementById('name').value) {
                saveData();
            }
        }, 30000); // Auto-save every 30 seconds

        // Keyboard navigation
        document.addEventListener('keydown', function(e) {
            if (e.ctrlKey && e.key === 'p') {
                e.preventDefault();
                printResume();
            }
            if (e.ctrlKey && e.key === 's') {
                e.preventDefault();
                saveData();
            }
        });