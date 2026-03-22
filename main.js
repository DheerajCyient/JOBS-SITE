/**
 * CareerHub - Full Fledged SPA Logic
 */

// --- Application State ---
const state = {
    isLoggedIn: false,
    currentUser: null,
    currentView: 'home',
    activeFilters: {
        jobType: 'All',
        industry: 'Tech'
    }
};

// --- Comprehensive Data Store ---
const data = {
    jobs: [
        { id: 1, title: 'Senior Frontend Engineer', company: 'Google', location: 'Mountain View, CA', salary: '$180k - $250k', tags: ['React', 'TS', 'Systems'], description: 'Lead the next generation of user interfaces for Google Search.' },
        { id: 2, title: 'Data Scientist', company: 'NVIDIA', location: 'Remote', salary: '$160k - $240k', tags: ['Python', 'PyTorch', 'CUDA'], description: 'Optimize deep learning models for next-gen GPUs.' },
        { id: 3, title: 'Product Designer', company: 'Stripe', location: 'San Francisco, CA', salary: '$140k - $210k', tags: ['Figma', 'UX', 'Fintech'], description: 'Design delightful payment experiences for millions of users.' },
        { id: 4, title: 'Security Engineer', company: 'Apple', location: 'Austin, TX', salary: '$150k - $230k', tags: ['C', 'Security', 'Kernel'], description: 'Ensure the privacy and security of the iOS ecosystem.' }
    ],
    prepTracks: {
        'aptitude': {
            title: 'Aptitude Mastery',
            icon: '🧮',
            modules: [
                { id: 'apt-1', name: 'Quantitative Aptitude', topics: ['Percentages', 'Profit & Loss', 'Ratios', 'Time & Distance'] },
                { id: 'apt-2', name: 'Logical Reasoning', topics: ['Blood Relations', 'Syllogism', 'Seating Arrangement', 'Binary Logic'] },
                { id: 'apt-3', name: 'Verbal Ability', topics: ['Reading Comprehension', 'Grammar', 'Synonyms & Antonyms', 'Sentence Correction'] }
            ]
        },
        'technical': {
            title: 'Technical Fundamentals',
            icon: '💻',
            modules: [
                { id: 'tech-1', name: 'Operating Systems', topics: ['Process Management', 'Memory Allocation', 'Deadlocks', 'File Systems'] },
                { id: 'tech-2', name: 'Database Management', topics: ['SQL Queries', 'Normalization', 'Indexing', 'Transactions & ACID'] },
                { id: 'tech-3', name: 'Computer Networks', topics: ['OSI Layers', 'TCP vs UDP', 'HTTP/HTTPS', 'DNS & IP Routing'] },
                { id: 'tech-4', name: 'OOPS Concepts', topics: ['Encapsulation', 'Inheritance', 'Polymorphism', 'Abstraction', 'Solid Principles'] }
            ]
        },
        'hr': {
            title: 'HR & Behavioral',
            icon: '🤝',
            modules: [
                { id: 'hr-1', name: 'Introductory Questions', topics: ['Tell me about yourself', 'What are your strengths?', 'Why this company?'] },
                { id: 'hr-2', name: 'Behavioral Rounds', topics: ['The STAR Method', 'Handling Team Conflict', 'Biggest Failure', 'Handling Pressure'] }
            ]
        }
    },
    companies: [
        { id: 'amazon', name: 'Amazon', process: 'OA -> 3 Technical Rounds -> Bar Raiser (HR)', pattern: 'Leadership Principles focused.', syllabus: 'DSA, OS, Leadership Behavioral Questions.' },
        { id: 'microsoft', name: 'Microsoft', process: 'Online Test -> 2 Tech Rounds -> Managerial Round', pattern: 'Heavy focus on Core DS & Algo.', syllabus: 'DSA, System Design fundamentals, DBMS.' },
        { id: 'google', name: 'Google', process: 'OA -> 4 Tech Rounds -> Googleyness', pattern: 'Complex Algorithmic problem solving.', syllabus: 'Advanced DSA/Algos, Time & Space Complexity.' }
    ],
    dsaSheet: [
        { topicId: 'arrays', topic: 'Arrays & Hashing', problems: [
            { id: 101, name: 'Two Sum', diff: 'Easy', status: 'Incomplete' },
            { id: 102, name: 'Group Anagrams', diff: 'Medium', status: 'Incomplete' },
            { id: 103, name: 'Top K Frequent Elements', diff: 'Medium', status: 'Incomplete' }
        ]},
        { topicId: 'two-pointers', topic: 'Two Pointers', problems: [
            { id: 201, name: 'Valid Palindrome', diff: 'Easy', status: 'Incomplete' },
            { id: 202, name: 'Container With Most Water', diff: 'Medium', status: 'Incomplete' }
        ]}
    ]
};

// --- View Definitions (Drill-down capable) ---
const views = {
    home: () => `
        <section class="hero">
            <div class="container">
                <h1>Unlock Your <span>Dream Career</span> Today</h1>
                <p>Modern job matching and end-to-end interview preparation for ambitious developers.</p>
                <div class="hero-btns" style="margin-top: 32px; display: flex; gap: 16px; justify-content: center;">
                    <button class="btn btn-primary btn-lg" onclick="router.navigate('jobs')">Start Searching</button>
                    <button class="btn btn-outline btn-lg" onclick="router.navigate('prep')">Begin Preparation</button>
                </div>
                <div class="features-grid">
                    <div class="feature-card" onclick="router.navigate('jobs')">
                        <span class="icon">💼</span>
                        <h3>Job Board</h3>
                        <p>Discover roles tailored to your stack.</p>
                    </div>
                    <div class="feature-card" onclick="router.navigate('prep')">
                        <span class="icon">📚</span>
                        <h3>Learning Hub</h3>
                        <p>Core CS and Aptitude modules.</p>
                    </div>
                    <div class="feature-card" onclick="router.navigate('companies')">
                        <span class="icon">⚡</span>
                        <h3>Hiring Tips</h3>
                        <p>Inside the top MNC processes.</p>
                    </div>
                    <div class="feature-card" onclick="router.navigate('dsa')">
                        <span class="icon">📊</span>
                        <h3>DSA Sheet</h3>
                        <p>Master problems by topic.</p>
                    </div>
                </div>
            </div>
        </section>
    `,
    jobs: () => `
        <div class="container">
            <div class="view-header">
                <h2>Browse Positions</h2>
                <p>Found ${data.jobs.length} roles for your interest.</p>
            </div>
            <div class="job-list">
                ${data.jobs.map(job => `
                    <div class="job-card" onclick="router.navigate('job-detail', {id: ${job.id}})">
                        <div class="job-info">
                            <span class="company-tag">${job.company}</span>
                            <h3>${job.title}</h3>
                            <div class="job-meta">
                                <span>📍 ${job.location}</span>
                                <span>💰 ${job.salary}</span>
                            </div>
                            <div style="margin-top: 12px; display: flex; gap: 8px;">
                                ${job.tags.map(t => `<span class="badge" style="background: rgba(255,255,255,0.05)">${t}</span>`).join('')}
                            </div>
                        </div>
                        <button class="btn btn-primary" onclick="event.stopPropagation(); alert('Applied successfully!')">Quick Apply</button>
                    </div>
                `).join('')}
            </div>
        </div>
    `,
    'job-detail': (params) => {
        const job = data.jobs.find(j => j.id == params.id);
        if (!job) return `<h2>Job Not Found</h2>`;
        return `
            <div class="container animate-up">
                <button class="btn btn-outline" style="margin-bottom: 24px" onclick="router.navigate('jobs')">← Back to Jobs</button>
                <div class="topic-sheet" style="padding: 40px">
                    <span class="company-tag" style="font-size: 1.1rem">${job.company}</span>
                    <h2 style="font-size: 2.5rem; margin-top: 8px">${job.title}</h2>
                    <div class="job-meta" style="margin: 16px 0; font-size: 1rem">
                        <span>📍 ${job.location}</span>
                        <span>💰 ${job.salary}</span>
                    </div>
                    <hr style="border: none; border-top: 1px solid var(--border); margin: 32px 0;">
                    <h3>About the Role</h3>
                    <p style="margin-top: 16px; color: var(--text-secondary); font-size: 1.1rem; line-height: 1.8">
                        ${job.description}
                    </p>
                    <div style="margin-top: 40px">
                        <button class="btn btn-primary" onclick="alert('Proceeding to Application...')">Apply for this Role</button>
                    </div>
                </div>
            </div>
        `;
    },
    prep: () => `
        <div class="container">
            <div class="view-header">
                <h2>Preparation Hub</h2>
                <p>Choose a track to dive deeper into modules.</p>
            </div>
            <div class="prep-grid">
                ${Object.keys(data.prepTracks).map(key => {
                    const track = data.prepTracks[key];
                    return `
                        <div class="topic-sheet" style="cursor: pointer" onclick="router.navigate('prep-detail', {track: '${key}'})">
                            <span class="icon" style="font-size: 2.5rem">${track.icon}</span>
                            <h3 style="margin: 16px 0">${track.title}</h3>
                            <p style="color: var(--text-secondary); margin-bottom: 16px">Master essential concepts with structured notes.</p>
                            <button class="btn btn-outline" style="width: 100%">Explore Modules</button>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    `,
    'prep-detail': (params) => {
        const track = data.prepTracks[params.track];
        if (!track) return `<h2>Track Not Found</h2>`;
        return `
            <div class="container animate-up">
                <button class="btn btn-outline" style="margin-bottom: 24px" onclick="router.navigate('prep')">← Back to Hub</button>
                <div class="view-header">
                    <h2>${track.icon} ${track.title}</h2>
                    <p>Select a module to view detailed notes.</p>
                </div>
                <div class="prep-grid">
                    ${track.modules.map(mod => `
                        <div class="topic-sheet">
                            <h3 style="color: var(--accent-primary); margin-bottom: 12px">${mod.name}</h3>
                            <ul style="list-style: none; padding: 0;">
                                ${mod.topics.map(t => `<li style="padding: 8px 0; border-bottom: 1px solid var(--border); color: var(--text-secondary)">✓ ${t}</li>`).join('')}
                            </ul>
                            <button class="btn btn-primary" style="margin-top: 16px; width: 100%" onclick="alert('Notes coming soon!')">Read Full Notes</button>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    },
    companies: () => `
         <div class="container">
            <div class="view-header">
                <h2>Company Recruitment Guides</h2>
                <p>Detailed analysis of top-tier hiring processes.</p>
            </div>
            ${data.companies.map(c => `
                <div class="topic-sheet" style="margin-bottom: 32px">
                    <h3 style="font-size: 1.8rem; color: var(--accent-secondary); margin-bottom: 20px">${c.name}</h3>
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 32px">
                        <div>
                            <h4 style="font-size: 0.8rem; text-transform: uppercase; color: var(--text-secondary)">Process Flow</h4>
                            <p style="margin-top: 8px">${c.process}</p>
                        </div>
                        <div>
                            <h4 style="font-size: 0.8rem; text-transform: uppercase; color: var(--text-secondary)">Key Pattern</h4>
                            <p style="margin-top: 8px">${c.pattern}</p>
                        </div>
                        <div>
                            <h4 style="font-size: 0.8rem; text-transform: uppercase; color: var(--text-secondary)">Syllabus</h4>
                            <p style="margin-top: 8px">${c.syllabus}</p>
                        </div>
                    </div>
                </div>
            `).join('')}
         </div>
    `,
    dsa: () => `
        <div class="container">
            <div class="view-header">
                <h2>Ultimate DSA Progress Sheet</h2>
                <p>Track your journey through most asked problems.</p>
            </div>
            <div style="display: flex; flex-direction: column; gap: 40px">
                ${data.dsaSheet.map(section => `
                    <div class="topic-sheet" style="border-left: 4px solid var(--accent-primary)">
                        <h3 style="font-size: 1.5rem; margin-bottom: 24px">${section.topic}</h3>
                        ${section.problems.map(prob => `
                            <div class="topic-item">
                                <div style="display: flex; align-items: center; gap: 16px">
                                    <input type="checkbox" style="width: 20px; height: 20px; accent-color: var(--accent-primary)">
                                    <span style="font-weight: 500">${prob.name}</span>
                                </div>
                                <div style="display: flex; align-items: center; gap: 20px">
                                    <span class="badge" style="background: ${prob.diff === 'Easy' ? 'rgba(34,197,94,0.1)' : 'rgba(245,158,11,0.1)'}; color: ${prob.diff === 'Easy' ? '#22c55e' : '#f59e0b'}">${prob.diff}</span>
                                    <button class="btn btn-outline" style="padding: 6px 16px; font-size: 0.85rem">Solve</button>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                `).join('')}
            </div>
        </div>
    `,
    auth: (params) => `
        <div class="container" style="display: flex; justify-content: center; align-items: center; min-height: 80vh;">
            <div class="topic-sheet" style="width: 100%; max-width: 400px; padding: 40px;">
                <h2 style="text-align: center; margin-bottom: 32px">${params.type === 'login' ? 'Welcome Back' : 'Create Account'}</h2>
                <form id="authForm" onsubmit="event.preventDefault(); auth.submit()">
                    <div style="margin-bottom: 20px">
                        <label style="display: block; margin-bottom: 8px; font-size: 0.9rem; color: var(--text-secondary)">Email Address</label>
                        <input type="email" required style="width: 100%; padding: 12px; background: rgba(255,255,255,0.05); border: 1px solid var(--border); border-radius: 8px; color: white;">
                    </div>
                    <div style="margin-bottom: 32px">
                        <label style="display: block; margin-bottom: 8px; font-size: 0.9rem; color: var(--text-secondary)">Password</label>
                        <input type="password" required style="width: 100%; padding: 12px; background: rgba(255,255,255,0.05); border: 1px solid var(--border); border-radius: 8px; color: white;">
                    </div>
                    <button class="btn btn-primary" style="width: 100%; justify-content: center; padding: 14px">${params.type === 'login' ? 'Secure Login' : 'Join CareerHub'}</button>
                </form>
                <p style="text-align: center; margin-top: 24px; font-size: 0.9rem; color: var(--text-secondary)">
                    ${params.type === 'login' ? "Don't have an account? <a href='javascript:void(0)' onclick=\"router.navigate('auth', {type:'signup'})\" style='color: var(--accent-primary)'>Sign Up</a>" : "Already have an account? <a href='javascript:void(0)' onclick=\"router.navigate('auth', {type:'login'})\" style='color: var(--accent-primary)'>Login</a>"}
                </p>
            </div>
        </div>
    `
};

// --- Core Helper Functions ---
const router = {
    navigate: (view, params = {}) => {
        const hash = `${view}${params ? '?' + new URLSearchParams(params).toString() : ''}`;
        window.location.hash = hash;
    },
    parseHash: (hash) => {
        const h = hash.startsWith('#') ? hash.slice(1) : hash;
        const [viewPart, queryPart] = h.split('?');
        const params = queryPart ? Object.fromEntries(new URLSearchParams(queryPart)) : {};
        return { view: viewPart || 'home', params };
    },
    render: () => {
        const appRoot = document.getElementById('app-root');
        if (!appRoot) return;
        
        const { view, params } = router.parseHash(window.location.hash);
        
        // Use home as default
        const activeView = views[view] ? view : 'home';
        
        // Direct render first to avoid blank screen
        appRoot.innerHTML = views[activeView](params);
        
        // Apply transitions
        appRoot.style.opacity = '0';
        requestAnimationFrame(() => {
            appRoot.style.opacity = '1';
        });

        updateNavUI(activeView);
        window.scrollTo(0, 0);
    }
};

const auth = {
    submit: () => {
        state.isLoggedIn = true;
        state.currentUser = 'User';
        document.body.classList.add('logged-in');
        router.navigate('home');
        updateHeader();
        alert('Welcome! Your session is now active.');
    },
    logout: () => {
        state.isLoggedIn = false;
        state.currentUser = null;
        document.body.classList.remove('logged-in');
        router.navigate('home');
        updateHeader();
    }
};

function updateNavUI(activeView) {
    document.querySelectorAll('.nav-link').forEach(link => {
        const onclick = link.getAttribute('onclick') || '';
        const isActive = onclick.includes(`'${activeView}'`);
        link.classList.toggle('active', isActive);
    });
}

function updateHeader() {
    const navActions = document.querySelector('.nav-actions');
    if (!navActions) return;

    if (state.isLoggedIn) {
        navActions.innerHTML = `
            <div style="display: flex; align-items: center; gap: 16px;">
                <span style="font-size: 0.9rem; color: var(--text-secondary)">Hi, ${state.currentUser}</span>
                <button class="btn btn-outline" onclick="auth.logout()">Logout</button>
            </div>
        `;
    } else {
        navActions.innerHTML = `
            <button class="btn btn-outline" onclick="router.navigate('auth', {type:'login'})">Login</button>
            <button class="btn btn-primary" onclick="router.navigate('auth', {type:'signup'})">Sign Up</button>
        `;
    }
}

// --- Initialization ---
window.addEventListener('hashchange', () => {
    router.render();
});

// Since this is a module, script runs after DOM is ready or almost ready.
// We call initialization immediately.
router.render();
updateHeader();

// Expose to window
window.router = router;
window.auth = auth;
