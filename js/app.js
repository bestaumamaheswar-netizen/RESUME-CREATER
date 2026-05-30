/* ===================================================
   AI Resume Generator — app.js
   Uses Anthropic Claude API via fetch
   NOTE: Replace API_KEY below with your actual key
         or set it via an environment / backend proxy.
=================================================== */

const API_KEY = 'YOUR_ANTHROPIC_API_KEY'; // ← Replace this
const TOTAL_STEPS = 6;
const STEP_NAMES = ['Personal Info', 'Education', 'Skills', 'Projects', 'Experience', 'Certifications'];

let currentStep = 1;

/* ---------- Init ---------- */
document.addEventListener('DOMContentLoaded', () => {
  renderProgress();
});

/* ---------- Progress Bar ---------- */
function renderProgress() {
  const bar = document.getElementById('stepsBar');
  bar.innerHTML = '';
  for (let i = 1; i <= TOTAL_STEPS; i++) {
    const dot = document.createElement('div');
    dot.className = 'step-dot' + (i < currentStep ? ' done' : i === currentStep ? ' active' : '');
    bar.appendChild(dot);
  }
  document.getElementById('stepLabel').innerHTML =
    `Step <span>${currentStep} of ${TOTAL_STEPS}</span> — ${STEP_NAMES[currentStep - 1]}`;

  const back = document.getElementById('btnBack');
  back.classList.toggle('visible', currentStep > 1);

  const next = document.getElementById('btnNext');
  if (currentStep === TOTAL_STEPS) {
    next.textContent = '✦ Generate Resume';
    next.className = 'btn-generate';
  } else {
    next.textContent = 'Next →';
    next.className = 'btn-next';
  }
}

/* ---------- Navigation ---------- */
function nextStep() {
  if (currentStep === 1 && !validateStep1()) return;
  if (currentStep < TOTAL_STEPS) {
    currentStep++;
    showStep(currentStep);
    renderProgress();
  } else {
    generateResume();
  }
}

function prevStep() {
  if (currentStep > 1) {
    currentStep--;
    showStep(currentStep);
    renderProgress();
  }
}

function showStep(n) {
  for (let i = 1; i <= TOTAL_STEPS; i++) {
    const el = document.getElementById('step' + i);
    if (el) el.classList.remove('active');
  }
  const target = document.getElementById('step' + n);
  if (target) target.classList.add('active');
}

function validateStep1() {
  const fn = document.getElementById('firstName').value.trim();
  const em = document.getElementById('email').value.trim();
  const dm = document.getElementById('domain').value;
  if (!fn || !em || !dm) {
    alert('Please fill in First Name, Email, and Domain to continue.');
    return false;
  }
  return true;
}

/* ---------- Dynamic Lists ---------- */
function addEdu() {
  const list = document.getElementById('eduList');
  const div = document.createElement('div');
  div.className = 'dynamic-card edu-item';
  div.innerHTML = `
    <button class="remove-btn" onclick="this.closest('.edu-item').remove()">×</button>
    <div class="two-col">
      <div class="field-group"><label>Degree</label><input class="edu-degree" placeholder="B.Tech Computer Science"/></div>
      <div class="field-group"><label>Institution</label><input class="edu-inst" placeholder="IIT Madras"/></div>
    </div>
    <div class="two-col">
      <div class="field-group"><label>Year</label><input class="edu-year" placeholder="2021–2025"/></div>
      <div class="field-group"><label>CGPA / %</label><input class="edu-gpa" placeholder="8.5/10"/></div>
    </div>`;
  list.appendChild(div);
}

function addProj() {
  const list = document.getElementById('projList');
  const div = document.createElement('div');
  div.className = 'dynamic-card proj-item';
  div.innerHTML = `
    <button class="remove-btn" onclick="this.closest('.proj-item').remove()">×</button>
    <div class="field-group"><label>Project Title</label><input class="proj-title" placeholder="e.g. AI Chatbot"/></div>
    <div class="field-group"><label>Tech Stack</label><input class="proj-tech" placeholder="Python, React, FastAPI"/></div>
    <div class="field-group"><label>Description & Achievements</label><textarea class="proj-desc" placeholder="What you built and impact..."></textarea></div>`;
  list.appendChild(div);
}

function addExp() {
  const list = document.getElementById('expList');
  const div = document.createElement('div');
  div.className = 'dynamic-card exp-item';
  div.innerHTML = `
    <button class="remove-btn" onclick="this.closest('.exp-item').remove()">×</button>
    <div class="two-col">
      <div class="field-group"><label>Job Title</label><input class="exp-title" placeholder="Software Engineer"/></div>
      <div class="field-group"><label>Company</label><input class="exp-company" placeholder="Google"/></div>
    </div>
    <div class="two-col">
      <div class="field-group"><label>Duration</label><input class="exp-dur" placeholder="Jun 2024–Aug 2024"/></div>
      <div class="field-group"><label>Location</label><input class="exp-loc" placeholder="Bangalore"/></div>
    </div>
    <div class="field-group"><label>Responsibilities</label><textarea class="exp-desc" placeholder="Key responsibilities and impact..."></textarea></div>`;
  list.appendChild(div);
}

/* ---------- Collect Data ---------- */
function collectData() {
  const education = Array.from(document.querySelectorAll('.edu-item')).map(e => ({
    degree: e.querySelector('.edu-degree')?.value || '',
    institution: e.querySelector('.edu-inst')?.value || '',
    year: e.querySelector('.edu-year')?.value || '',
    gpa: e.querySelector('.edu-gpa')?.value || ''
  })).filter(e => e.degree || e.institution);

  const projects = Array.from(document.querySelectorAll('.proj-item')).map(e => ({
    title: e.querySelector('.proj-title')?.value || '',
    tech: e.querySelector('.proj-tech')?.value || '',
    description: e.querySelector('.proj-desc')?.value || ''
  })).filter(p => p.title);

  const experience = Array.from(document.querySelectorAll('.exp-item')).map(e => ({
    title: e.querySelector('.exp-title')?.value || '',
    company: e.querySelector('.exp-company')?.value || '',
    duration: e.querySelector('.exp-dur')?.value || '',
    location: e.querySelector('.exp-loc')?.value || '',
    description: e.querySelector('.exp-desc')?.value || ''
  })).filter(x => x.title || x.company);

  return {
    name: `${document.getElementById('firstName').value.trim()} ${document.getElementById('lastName').value.trim()}`,
    phone: document.getElementById('phone').value.trim(),
    email: document.getElementById('email').value.trim(),
    linkedin: document.getElementById('linkedin').value.trim(),
    github: document.getElementById('github').value.trim(),
    domain: document.getElementById('domain').value,
    experienceLevel: document.getElementById('expLevel').value,
    education,
    skills: {
      languages: document.getElementById('skillLang').value,
      frameworks: document.getElementById('skillFrame').value,
      databases: document.getElementById('skillDB').value,
      tools: document.getElementById('skillTools').value,
      other: document.getElementById('skillOther').value
    },
    projects,
    experience,
    certifications: document.getElementById('certs').value,
    achievements: document.getElementById('achievements').value,
    hobbies: document.getElementById('hobbies').value
  };
}

/* ---------- Build Prompt ---------- */
function buildPrompt(data) {
  return `You are an expert ATS Resume Writer and HR Recruiter. Generate a complete ATS-optimized resume.

USER DATA:
NAME: ${data.name}
PHONE: ${data.phone}
EMAIL: ${data.email}
LINKEDIN: ${data.linkedin || 'N/A'}
GITHUB: ${data.github || 'N/A'}
DOMAIN: ${data.domain}
EXPERIENCE LEVEL: ${data.experienceLevel}

EDUCATION:
${data.education.map(e => `- ${e.degree} | ${e.institution} | ${e.year} | GPA: ${e.gpa}`).join('\n') || 'Not provided'}

SKILLS:
- Languages: ${data.skills.languages || 'Not provided'}
- Frameworks: ${data.skills.frameworks || 'Not provided'}
- Databases: ${data.skills.databases || 'Not provided'}
- Tools: ${data.skills.tools || 'Not provided'}
- Other: ${data.skills.other || 'Not provided'}

PROJECTS:
${data.projects.map(p => `Title: ${p.title}\nTech: ${p.tech}\nDesc: ${p.description}`).join('\n\n') || 'Not provided'}

WORK EXPERIENCE:
${data.experience.map(x => `${x.title} at ${x.company} | ${x.duration} | ${x.location}\n${x.description}`).join('\n\n') || 'None (fresher)'}

CERTIFICATIONS:
${data.certifications || 'None'}

ACHIEVEMENTS:
${data.achievements || 'None'}

HOBBIES: ${data.hobbies || 'None'}

Respond ONLY in this exact format (no extra text):

ATS_SCORE: [number]
SCORE_REASON: [one concise sentence]
SUGGESTIONS:
- [suggestion 1]
- [suggestion 2]
- [suggestion 3]
- [suggestion 4]
RESUME_START
[Full plain-text ATS resume with sections: Name & Contact, Professional Summary, Technical Skills, Education, Projects, Experience (if any), Certifications, Achievements, Additional ATS Keywords]
RESUME_END`;
}

/* ---------- Loading Messages ---------- */
const LOADING_MSGS = [
  'Analyzing your profile...',
  'Writing action-oriented bullet points...',
  'Optimizing ATS keywords...',
  'Calculating your ATS score...',
  'Polishing the final resume...'
];

/* ---------- Generate Resume ---------- */
async function generateResume() {
  const data = collectData();

  // Hide form
  document.getElementById('formCard').style.display = 'none';
  document.getElementById('navRow').style.display = 'none';
  document.getElementById('progressWrap').style.display = 'none';
  document.getElementById('loadingScreen').classList.add('active');

  // Cycle loading messages
  let mi = 0;
  const msgEl = document.getElementById('loadingMsg');
  const msgInterval = setInterval(() => {
    mi = (mi + 1) % LOADING_MSGS.length;
    msgEl.textContent = LOADING_MSGS[mi];
  }, 2200);

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': API_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 2000,
        messages: [{ role: 'user', content: buildPrompt(data) }]
      })
    });

    const result = await response.json();
    clearInterval(msgInterval);
    document.getElementById('loadingScreen').classList.remove('active');

    if (result.error) throw new Error(result.error.message);

    const text = result.content?.[0]?.text || '';
    parseAndRender(text);

  } catch (err) {
    clearInterval(msgInterval);
    document.getElementById('loadingScreen').classList.remove('active');
    document.getElementById('resumeOutput').textContent =
      'Error: ' + err.message + '\n\nPlease check your API key in js/app.js and try again.';
    document.getElementById('resultScreen').classList.add('active');
  }
}

/* ---------- Parse & Render ---------- */
function parseAndRender(text) {
  const scoreMatch = text.match(/ATS_SCORE:\s*(\d+)/);
  const reasonMatch = text.match(/SCORE_REASON:\s*(.+)/);
  const suggestionsMatch = text.match(/SUGGESTIONS:\n([\s\S]*?)RESUME_START/);
  const resumeMatch = text.match(/RESUME_START\n([\s\S]*?)RESUME_END/);

  const score = scoreMatch ? parseInt(scoreMatch[1]) : 72;
  const reason = reasonMatch ? reasonMatch[1].trim() : 'Resume generated successfully.';
  const suggestionsRaw = suggestionsMatch ? suggestionsMatch[1].trim() : '';
  const resumeText = resumeMatch ? resumeMatch[1].trim() : text;

  // Score number
  document.getElementById('scoreNum').textContent = score;
  document.getElementById('scoreDesc').textContent = reason;

  // Animate arc
  const circumference = 326.73;
  const offset = circumference - (score / 100) * circumference;
  setTimeout(() => {
    document.getElementById('scoreArc').style.strokeDashoffset = offset;
    // Color arc based on score
    const arc = document.getElementById('scoreArc');
    if (score >= 85) { arc.style.stroke = '#1db97a'; }
    else if (score >= 70) { arc.style.stroke = '#7c6fe0'; }
    else { arc.style.stroke = '#e07c6f'; }
  }, 100);

  // Score badge
  const badge = document.getElementById('scoreBadge');
  if (score >= 85) { badge.textContent = '✓ Excellent ATS Score'; badge.classList.add('great'); }
  else if (score >= 70) { badge.textContent = '↑ Good — Room to Improve'; badge.classList.add('good'); }
  else { badge.textContent = '⚠ Needs Improvement'; }

  // Suggestions
  const suggestions = suggestionsRaw
    .split('\n')
    .filter(s => s.trim().startsWith('-'))
    .map(s => s.replace(/^-\s*/, ''));
  if (suggestions.length > 0) {
    document.getElementById('suggestionsList').innerHTML =
      suggestions.map(s => `<li>${s}</li>`).join('');
  } else {
    document.getElementById('suggestionsCard').style.display = 'none';
  }

  // Resume text
  document.getElementById('resumeOutput').textContent = resumeText;
  document.getElementById('resultScreen').classList.add('active');

  // Store for download
  window._resumeText = resumeText;
  window._resumeName = document.getElementById('firstName').value || 'Resume';
}

/* ---------- Copy ---------- */
function copyResume() {
  const text = document.getElementById('resumeOutput').textContent;
  navigator.clipboard.writeText(text).then(() => {
    const btn = document.getElementById('copyBtn');
    btn.textContent = '✓ Copied!';
    setTimeout(() => { btn.textContent = '📋 Copy'; }, 2500);
  });
}

/* ---------- Download TXT ---------- */
function downloadTxt() {
  const text = window._resumeText || document.getElementById('resumeOutput').textContent;
  const name = (window._resumeName || 'Resume').replace(/\s+/g, '_');
  const blob = new Blob([text], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${name}_ATS_Resume.txt`;
  a.click();
  URL.revokeObjectURL(url);
}
