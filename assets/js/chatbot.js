/* =========================================================
   Aliza's digital twin — side-panel chatbot
   Answers come from the résumé facts below (no server, no API key).
   To update an answer, edit the KB array.
   ========================================================= */
(function () {
  'use strict';

  const AVATAR = 'assets/images/aliza-photo.jpg';
  const EMAIL = 'alizajaved62642@gmail.com';
  const LINKEDIN = 'https://www.linkedin.com/in/aliza-javed/';
  const GITHUB = 'https://github.com/aliza-javed';
  const PHONE = '+92 329-6264121';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Rich blocks used inside answers ---------- */
  const PROJECTS = [
    ['LLM Customer Support Assistant (RAG)', 'Transformers + RAG pipeline', '60% less manual support work'],
    ['Real-Time Object Detection', 'YOLOv8 + OpenCV on live webcam', '~35 ms per frame'],
    ['AI-Powered Resume Analyzer', 'Python + spaCy NLP', '85% skill-classification accuracy'],
    ['ML Stock Price Predictor', 'LSTM forecasting + Matplotlib', '92% trend accuracy'],
    ['Recommendation Engine (FYP)', 'Pandas + scikit-learn', '+22% prediction accuracy'],
    ['Capstore Retail Analytics', 'ETL + SQL + Power BI', '+30% reporting accuracy'],
    ['Django Authentication System', 'Registration, email activation, sessions', ''],
    ['To-Do Web App', 'Django task manager with AI prioritisation', ''],
  ];

  const LANGS = ['Python', 'TypeScript', 'JavaScript', 'SQL', 'Bash / Shell', 'R', 'C++', 'Java', 'HTML', 'CSS', 'JSON', 'YAML', 'Markdown'];

  const SKILLS = ['LLM applications', 'RAG pipelines', 'AI agents', 'MCP', 'Prompt engineering', 'Fine-tuning',
    'NLP', 'Computer vision', 'Python', 'TypeScript', 'JavaScript', 'SQL', 'LangChain', 'LlamaIndex',
    'OpenAI & Claude APIs', 'PyTorch', 'TensorFlow', 'Hugging Face', 'scikit-learn', 'OpenCV', 'YOLOv8',
    'Pandas', 'NumPy', 'FastAPI', 'Django', 'Node.js', 'React', 'Next.js', 'REST APIs',
    'Docker', 'Git', 'Power BI', 'Selenium'];

  const JOBS = [
    ['AI Engineer — ClaimCare, Islamabad', '2026 – present'],
    ['Data Analyst Intern — Great Learning / Coursera', 'Jun 2024 – present'],
    ['Python Instructor — Hira Science College, PGC', 'Jul – Oct 2025'],
    ['Project Management Assistant — UK client', 'Mar 2023 – present'],
    ['AI Trainer & Instructor — AI Cadmey', 'Jun 2022 – May 2024'],
    ['Web Developer — Enigmatix, Bahawalpur', 'May 2022 – Nov 2023'],
    ['QA Tester — Millionaire Tech, Lahore', 'Nov 2022 – Jan 2023'],
  ];

  const cards = (rows) =>
    '<div class="twin-cards">' +
    rows.map((r, i) => `<div class="twin-card" style="--i:${i}"><strong>${r[0]}</strong><span>${r[1]}</span>${r[2] ? `<br><em>${r[2]}</em>` : ''}</div>`).join('') +
    '</div>';

  const chips = (list, askable) =>
    '<div class="twin-chips">' +
    list.map((s, i) => (askable
      ? `<button type="button" class="twin-ask" style="--i:${i}">${s}</button>`
      : `<span style="--i:${i}">${s}</span>`)).join('') +
    '</div>';

  const contactLinks = () =>
    '<div class="twin-links">' +
    `<a href="mailto:${EMAIL}"><i class="fas fa-envelope"></i> Email</a>` +
    `<a href="${LINKEDIN}" target="_blank" rel="noopener"><i class="fab fa-linkedin"></i> LinkedIn</a>` +
    `<a href="${GITHUB}" target="_blank" rel="noopener"><i class="fab fa-github"></i> GitHub</a>` +
    `<a href="tel:+923296264121"><i class="fas fa-phone"></i> Call</a>` +
    '</div>';

  const resumeLinks = () =>
    '<div class="twin-links">' +
    '<a href="assets/resume/Aliza-Javed-AI-Engineer-Resume.pdf" download><i class="fas fa-download"></i> Download CV (PDF)</a>' +
    '<a href="resume.html"><i class="fas fa-file-lines"></i> View resume</a>' +
    '</div>';

  /* ---------- Knowledge base (first person) ---------- */
  const KB = [
    {
      id: 'me',
      k: 'who are you about yourself introduce intro aliza kaun ho tum apna baare batao tell me background',
      text: "Hi! I'm Aliza Javed, an AI Engineer at ClaimCare in Islamabad. I hold a Bachelor in Artificial Intelligence and I build production AI: LLM applications, RAG pipelines, tool-using agents connected through the Model Context Protocol (MCP), and computer vision models. I also love teaching — I've trained 200+ students in Python and AI.",
    },
    {
      id: 'job',
      k: 'current job now work currently doing role company claimcare office islamabad position kahan kaam karti abhi',
      text: "Right now I work as an AI Engineer at ClaimCare in Islamabad (since 2026). I build LLM-powered applications, RAG pipelines and AI agents that use MCP to connect models to real tools and data, and I fine-tune models for NLP, computer vision and workflow automation.",
    },
    {
      id: 'projects',
      k: 'projects proud built made portfolio work best favourite favorite showcase banaya',
      text: "Here are the projects I'm most proud of:",
      html: () => cards(PROJECTS.slice(0, 6)),
    },
    {
      id: 'rag',
      k: 'rag chatbot llm customer support transformer retrieval generation assistant',
      text: "My favourite LLM project is a customer support assistant built with Transformer models and a RAG pipeline. It grounds answers in company data and cut manual response work by 60% during testing.",
    },
    {
      id: 'mcp',
      k: 'mcp model context protocol agent agents tool tools integration agentic',
      text: "I build AI agents that use the Model Context Protocol (MCP) to give LLMs safe, structured access to external tools and data sources — so the model can actually take actions, not just chat. I pair that with RAG to keep answers grounded in private data.",
    },
    {
      id: 'cv',
      k: 'computer vision yolo yolov8 opencv object detection camera webcam image',
      text: "In computer vision I built a real-time object detection system with YOLOv8 and OpenCV that runs on live webcam input at about 35 ms per frame.",
    },
    {
      id: 'skills',
      k: 'skills tech stack tools languages framework frameworks technologies expertise know python pytorch tensorflow',
      text: "These are the tools I use most:",
      html: () => chips(SKILLS),
    },
    {
      id: 'experience',
      k: 'experience years career history jobs worked tajurba previous resume cv',
      text: "I have 3+ years of experience across AI, data, web development and teaching:",
      html: () => cards(JOBS.map((j) => [j[0], j[1]])) + resumeLinks(),
    },
    {
      id: 'resume',
      k: 'resume cv download pdf curriculum vitae biodata ats',
      text: "Sure! You can view my resume online or download it as a PDF:",
      html: resumeLinks,
    },
    {
      id: 'languages-code',
      k: 'programming language languages code coding typescript ts javascript js sql bash shell java cpp c++ r html css write',
      text: "Python is my main language for AI and ML. For web apps and AI tooling (like MCP servers and agent front-ends) I use TypeScript and JavaScript, and I write SQL every day for data work. Here's the full list:",
      html: () => chips(LANGS),
    },
    {
      id: 'llmstack',
      k: 'langchain llamaindex openai claude anthropic api apis fastapi flask',
      text: "For LLM apps I work with LangChain and LlamaIndex and the OpenAI and Claude APIs. For backends I use FastAPI, Flask and Django.",
    },
    {
      id: 'teaching',
      k: 'teach teaching instructor students trainer mentor parhana course courses class',
      text: "Teaching is the part of my work I enjoy most. At AI Cadmey I delivered 100+ Python and AI sessions to 200+ students and raised course completion by 40%. I also taught Python and AI to undergraduates at Hira Science College (PGC), where I designed the curriculum and ran lab sessions.",
    },
    {
      id: 'education',
      k: 'education degree university study studied bachelor college taleem qualification iub',
      text: "I earned a Bachelor in Artificial Intelligence from the Islamia University of Bahawalpur (2021–2025). Before that I did an Intermediate in Computer Science (ICS) at Punjab College, Haroonabad.",
    },
    {
      id: 'certs',
      k: 'certificate certificates certification certified courses',
      text: "My certifications include:",
      html: () => chips(['Certified Python & AI Teacher — AI Cadmey', 'Machine Learning — AI Cadmey', 'Data Analytics — Great Learning', 'Python Development — Enigmatix', 'QA Automation — Millionaire Tech', 'Website Development — Google DSC', 'Python for Everyone — IBM']),
    },
    {
      id: 'services',
      k: 'services service offer offering build hire work together freelance project help kya bana sakti',
      text: "Here's what I can build for you:",
      html: () => chips(['AI Agents & MCP', 'RAG Systems & Chatbots', 'Computer Vision', 'Python Backends & APIs', 'Data Analytics & Dashboards', 'Python & AI Training'])
        + '<div class="twin-links"><a href="services.html"><i class="fas fa-briefcase"></i> See all services</a></div>',
    },
    {
      id: 'available',
      k: 'available availability opportunities hire hiring freelance open job opportunity collaborate collaboration',
      text: "I currently work as an AI Engineer at ClaimCare. The best way to reach me is by email.",
      html: contactLinks,
    },
    {
      id: 'contact',
      k: 'contact reach email mail phone number call linkedin github rabta connect message',
      text: `You can reach me at <a href="mailto:${EMAIL}">${EMAIL}</a> or ${PHONE}. I'm also on LinkedIn and GitHub:`,
      html: contactLinks,
    },
    {
      id: 'location',
      k: 'location where live based city islamabad pakistan rehti',
      text: "I'm based in Islamabad, Pakistan, and I work from the ClaimCare office there.",
    },
    {
      id: 'data',
      k: 'data analyst analysis power bi sql excel dashboard dashboards',
      text: "As a data analyst intern I analysed 50K+ records with Python, SQL and Excel and improved reporting efficiency by 35% with Power BI dashboards. My retail analytics capstone improved reporting accuracy by 30%.",
    },
    {
      id: 'web',
      k: 'django web backend api website developer development',
      text: "At Enigmatix I built and deployed 4 Django apps, reducing errors by 20%. I've also built my own Django authentication system with email activation, and a to-do app with AI-based prioritisation.",
    },
    {
      id: 'ml',
      k: 'machine learning ml lstm stock forecast prediction recommendation model models',
      text: "In machine learning I built an LSTM stock-trend predictor (92% accuracy) and a scikit-learn recommendation engine for my final year project that improved prediction accuracy by 22%.",
    },
    {
      id: 'languages',
      k: 'speak spoken english urdu punjabi bolti languages language',
      text: "I speak English, Urdu and Punjabi.",
    },
    {
      id: 'hello',
      k: 'hi hello hey salam assalam aoa assalamualaikum',
      text: "Hello! 👋 I'm Aliza's digital twin. Ask me about my work, projects, skills or how to reach me.",
    },
    {
      id: 'thanks',
      k: 'thanks thank shukriya great nice awesome cool',
      text: "You're welcome! If you'd like to talk to the real me, just drop an email. 😊",
      html: contactLinks,
    },
  ];

  const byId = (id) => KB.find((x) => x.id === id);

  const STOP = new Set('a an the is are was what does do your you i me my of in on and to with for how much many which can could would will be kya hai ka ki ke se ko aap tum please about tell'.split(' '));
  const tok = (s) => s.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter((w) => w && !STOP.has(w));

  function retrieve(q) {
    const qt = tok(q);
    if (!qt.length) return null;
    let best = null;
    let bestScore = 0;
    KB.forEach((entry) => {
      const keys = entry.k.split(' ');
      let s = 0;
      qt.forEach((w) => {
        if (keys.includes(w)) s += 3;
        else if (w.length > 3 && keys.some((k) => k.startsWith(w.slice(0, 4)))) s += 2;
        else if (entry.text.toLowerCase().includes(w)) s += 1;
      });
      if (s > bestScore) { bestScore = s; best = entry; }
    });
    return bestScore >= 2 ? best : null;
  }

  /* ---------- Build the UI ---------- */
  const STARTERS = [
    ['fa-regular fa-message', 'Who are you?', 'me'],
    ['fa-solid fa-code', 'What projects are you most proud of?', 'projects'],
    ['fa-solid fa-award', 'What are your skills?', 'skills'],
    ['fa-solid fa-briefcase', 'Where do you work now?', 'job'],
    ['fa-regular fa-envelope', 'How can I reach you?', 'contact'],
  ];

  const QUICK = [
    ['q-me', 'fa-regular fa-face-smile', 'Me', 'me', 'Tell me about yourself'],
    ['q-projects', 'fa-solid fa-layer-group', 'Projects', 'projects', 'Show me your projects'],
    ['q-skills', 'fa-solid fa-cubes', 'Skills', 'skills', 'What are your skills?'],
    ['q-resume', 'fa-regular fa-file-lines', 'Resume', 'experience', 'Show me your experience'],
    ['q-contact', 'fa-solid fa-user-plus', 'Contact', 'contact', 'How can I contact you?'],
    ['q-more', 'fa-solid fa-ellipsis', '', 'more', 'What else can I ask?'],
  ];

  const launcher = document.createElement('button');
  launcher.className = 'twin-launcher';
  launcher.type = 'button';
  launcher.setAttribute('aria-controls', 'twin-panel');
  launcher.setAttribute('aria-expanded', 'false');
  launcher.innerHTML = `<img src="${AVATAR}" alt=""><span class="twin-online"></span><span class="twin-label">Chat with my digital twin</span>`;
  launcher.setAttribute('aria-label', "Chat with Aliza's digital twin");

  const overlay = document.createElement('div');
  overlay.className = 'twin-overlay';

  const panel = document.createElement('aside');
  panel.className = 'twin-panel';
  panel.id = 'twin-panel';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', "Aliza's digital twin");
  panel.innerHTML = `
    <div class="twin-top">
      <div class="twin-top-id"><img src="${AVATAR}" alt=""><div><strong>Aliza's digital twin</strong><small>Answers from my résumé</small></div></div>
      <div class="twin-top-actions">
        <button class="twin-icon-btn twin-reset" type="button" aria-label="Start over" title="Start over"><i class="fas fa-rotate-left"></i></button>
        <button class="twin-icon-btn twin-close" type="button" aria-label="Close chat"><i class="fas fa-xmark"></i></button>
      </div>
    </div>
    <div class="twin-body" aria-live="polite">
      <div class="twin-welcome">
        <img class="twin-avatar" src="${AVATAR}" alt="Aliza Javed">
        <h2>I'm Aliza's digital twin</h2>
        <p>Begin your interview with my digital twin.</p>
        <div class="twin-status"><i></i>AI Engineer at ClaimCare</div>
        <div class="twin-starters">
          ${STARTERS.map((s, i) => `<button class="twin-starter" type="button" data-id="${s[2]}" style="--i:${i}"><span class="ic"><i class="${s[0]}"></i></span>${s[1]}</button>`).join('')}
        </div>
      </div>
      <div class="twin-msgs"></div>
    </div>
    <div class="twin-foot">
      <button class="twin-toggle" type="button" aria-expanded="true"><i class="fas fa-chevron-down"></i><span>Hide quick questions</span></button>
      <div class="twin-quick">
        ${QUICK.map((q) => `<button type="button" class="${q[0]}" data-id="${q[3]}" data-q="${q[4]}" ${q[2] ? '' : 'aria-label="More questions"'}><i class="${q[1]}"></i>${q[2]}</button>`).join('')}
      </div>
      <form class="twin-form" autocomplete="off">
        <input type="text" placeholder="Ask me anything" aria-label="Ask me anything" maxlength="300">
        <button type="submit" aria-label="Send" disabled><i class="fas fa-arrow-right"></i></button>
      </form>
    </div>`;

  document.body.append(launcher, overlay, panel);

  const body = panel.querySelector('.twin-body');
  const welcome = panel.querySelector('.twin-welcome');
  const msgs = panel.querySelector('.twin-msgs');
  const form = panel.querySelector('.twin-form');
  const input = form.querySelector('input');
  const sendBtn = form.querySelector('button');
  const foot = panel.querySelector('.twin-foot');
  const toggle = panel.querySelector('.twin-toggle');
  let busy = false;

  /* ---------- Open / close ---------- */
  function open() {
    document.body.classList.add('twin-open');
    launcher.setAttribute('aria-expanded', 'true');
    setTimeout(() => input.focus(), 350);
  }
  function close() {
    document.body.classList.remove('twin-open');
    launcher.setAttribute('aria-expanded', 'false');
    launcher.focus();
  }
  launcher.addEventListener('click', open);
  overlay.addEventListener('click', close);
  panel.querySelector('.twin-close').addEventListener('click', close);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && document.body.classList.contains('twin-open')) close();
  });

  panel.querySelector('.twin-reset').addEventListener('click', () => {
    msgs.innerHTML = '';
    welcome.style.display = '';
    panel.classList.remove('chatting');
    busy = false;
    input.focus();
  });

  toggle.addEventListener('click', () => {
    const collapsed = foot.classList.toggle('collapsed');
    toggle.setAttribute('aria-expanded', String(!collapsed));
    toggle.querySelector('span').textContent = collapsed ? 'Show quick questions' : 'Hide quick questions';
  });

  /* ---------- Messages ---------- */
  const scrollDown = () => { body.scrollTop = body.scrollHeight; };

  function addUser(text) {
    const m = document.createElement('div');
    m.className = 'twin-msg me';
    const b = document.createElement('div');
    b.className = 'twin-bubble';
    b.textContent = text; // user text is never rendered as HTML
    m.appendChild(b);
    msgs.appendChild(m);
    scrollDown();
  }

  function addBot(entry) {
    const m = document.createElement('div');
    m.className = 'twin-msg bot';
    m.innerHTML = `<img class="av" src="${AVATAR}" alt=""><div class="twin-bubble"><p></p></div>`;
    msgs.appendChild(m);
    const bubble = m.querySelector('.twin-bubble');
    const p = bubble.querySelector('p');

    const finish = () => {
      p.innerHTML = entry.text; // KB text is our own trusted content
      if (entry.html) bubble.insertAdjacentHTML('beforeend', entry.html());
      busy = false;
      sendBtn.disabled = !input.value.trim();
      scrollDown();
    };

    // type out the plain text, then swap in the formatted version
    const plain = entry.text.replace(/<[^>]+>/g, '');
    if (reduce) return finish();
    let i = 0;
    (function type() {
      i += 3;
      p.textContent = plain.slice(0, i);
      scrollDown();
      if (i < plain.length) setTimeout(type, 12);
      else finish();
    })();
  }

  function ask(question, forcedId) {
    if (busy || !question) return;
    busy = true;
    sendBtn.disabled = true;
    welcome.style.display = 'none';
    panel.classList.add('chatting');
    addUser(question);

    const typing = document.createElement('div');
    typing.className = 'twin-msg bot twin-typing';
    typing.innerHTML = `<img class="av" src="${AVATAR}" alt=""><div class="twin-bubble"><i></i><i></i><i></i></div>`;
    msgs.appendChild(typing);
    scrollDown();

    setTimeout(() => {
      typing.remove();
      let entry = forcedId ? byId(forcedId) : retrieve(question);
      if (forcedId === 'more') {
        entry = {
          text: 'You can ask me things like:',
          html: () => chips(['Where do you work?', 'Tell me about MCP agents', 'Your RAG project', 'Computer vision work', 'Teaching experience', 'Education', 'Certifications', 'Where are you based?'], true),
        };
      }
      if (!entry) {
        entry = {
          text: "Hmm, I don't have that in my résumé yet. Try asking about my projects, skills, experience, education or how to reach me — or email the real me and I'll answer personally.",
          html: contactLinks,
        };
      }
      addBot(entry);
    }, reduce ? 0 : 600 + Math.random() * 400);
  }

  // clicking a suggestion chip inside an answer asks it
  msgs.addEventListener('click', (e) => {
    const chip = e.target.closest('.twin-ask');
    if (chip) ask(chip.textContent);
  });

  panel.querySelectorAll('.twin-starter').forEach((b) =>
    b.addEventListener('click', () => ask(b.textContent.trim(), b.dataset.id))
  );
  panel.querySelectorAll('.twin-quick button').forEach((b) =>
    b.addEventListener('click', () => ask(b.dataset.q, b.dataset.id))
  );

  input.addEventListener('input', () => { sendBtn.disabled = busy || !input.value.trim(); });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = input.value.trim();
    if (!q) return;
    input.value = '';
    ask(q);
  });
})();
