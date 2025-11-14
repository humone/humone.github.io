// Generate background squares
(function generateBackgroundSquares() {
    const container = document.getElementById('backgroundSquares');
    const numRows = 5;
    const numSquares = 200;

    for (let row = 0; row < numRows; row++) {
        const rowDiv = document.createElement('div');
        rowDiv.className = 'circle';

        for (let i = 0; i < numSquares; i++) {
            const square = document.createElement('div');
            square.className = 'square';
            rowDiv.appendChild(square);
        }

        container.appendChild(rowDiv);
    }
})();

// Update time, date, and icon
function updateTime() {
    const now = new Date();
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const hourNum = now.getHours();

    // Update time display
    document.getElementById('time').textContent = `${hours}:${minutes}`;

    // Update date display with shortened day names
    const month = now.getMonth() + 1; // getMonth() returns 0-11
    const day = now.getDate();
    const dayNames = ['Sun', 'Mon', 'Tues', 'Wed', 'Thurs', 'Fri', 'Sat'];
    const dayName = dayNames[now.getDay()];
    document.getElementById('date').textContent = `${month}/${day} (${dayName})`;

    // Update time icon based on time of day
    const timeIcon = document.getElementById('timeIcon');
    if (hourNum >= 6 && hourNum < 12) {
        timeIcon.src = 'icons/time/morning.png'; // Morning
    } else if (hourNum >= 12 && hourNum < 18) {
        timeIcon.src = 'icons/time/afternoon.png'; // Afternoon
    } else {
        timeIcon.src = 'icons/time/night.png'; // Night
    }
}

// Initialize time and update every minute
updateTime();
setInterval(updateTime, 60000);

// Channel data
const channels = [
    {
        id: 'about',
        title: 'About Me',
        icon: 'icons/about.png',
        content: `
            <h1>Hello! I'm Hugh Truong</h1>
            <p>I'm a creative developer with a background in Digital Marketing and hands-on experience in software development and game design. My marketing foundation taught me to think about audiences first, specifically how people interact with digital products and what keeps them engaged.</p>
            <p>Currently, I'm focused on building interactive experiences that blend code with thoughtful design. Whether I'm developing a game mechanic or mapping out user flows, I approach each project by asking how it can connect with people and how can I stand out with fresh innovative designs.</p>
            <p>Outside of work, you'll find me heavily engaged with the arts: drawing, prototyping, and designing with 3D software. I'm drawn to work that sits at the intersection of creativity and technology, this allows me to challenge myself and grow every day!</p>
            <h2>What I Do</h2>
            <ul class="two-column-list">
                <li>Web Development</li>
                <li>UI/UX Design</li>
                <li>Game Development</li>
                <li>Digital Marketing</li>
                <li>AI Tools & Automation</li>
                <li>Content Strategy</li>
            </ul>
            
        `
    },
    {
        id: 'projects',
        title: 'Projects',
        icon: 'icons/projects.png',
        content: `
            <h1>My Projects</h1>
            
            <div class="projects-grid">
                <a href="https://store.steampowered.com/app/3506430/Peak/" class="project-card" target="_blank">
                    <div class="project-image">
                        <img src="img1.png" alt="Peak Idle Game">
                    </div>
                    <div class="project-content">
                        <h2>Peak Idle Game</h2>
                        <p>Desktop idle game featuring a martial artist, card opening and light gambling mechanics. Successfully sold 1000+ units on Steam</p>
                        <div class="project-tags">
                            <span class="tag">Godot</span>
                            <span class="tag">Steamworks</span>
                        </div>
                    </div>
                </a>

                <a href="https://www.tiktok.com/@weakestezreal" class="project-card" target="_blank">
                    <div class="project-image">
                        <img src="img2.png" alt="League of Legends TikTok">
                    </div>
                    <div class="project-content">
                        <h2>League of Legends Tiktok</h2>
                        <p>Managed a TikTok account for three months and generated over 1 million views by strategically analyzing trends and engagement data. Identified a growing interest in a specific champion and developed a focused content strategy.</p>
                        <div class="project-tags">
                            <span class="tag">Social Media</span>
                            <span class="tag">Trend Analysis</span>
                        </div>
                    </div>
                </a>
            </div>
        `
    },
    {
        id: 'contact',
        title: 'Contact',
        icon: 'icons/contact.png',
        content: `
            <h1>Get In Touch</h1>
            <p>I'm always looking for new opportunities and collaborations. If you're working on something exciting, let's talk!</p>

            <h2>Contact Information</h2>
            <p><strong>Email:</strong> hhtruong2030@gmail.com</p>
            <p><strong>Location:</strong> Tempe, Arizona</p>
            <p><strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/hhtruong2030/" target="_blank">https://www.linkedin.com/in/hhtruong2030/</a></p>

        `
    },
    {
        id: 'resume',
        title: 'Resume',
        icon: 'icons/resume.png',
        content: `
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 20px;">
                <div>
                    <h1 style="margin: 0 0 5px 0;">Hugh Truong</h1>
                    <p style="margin: 0; color: #64748b;">hhtruong2030@gmail.com | (***) ***-**** | Tempe, AZ</p>
                </div>
                <a href="resume/HughResume2025-2-1.pdf" download style="display: inline-block; padding: 10px 20px; background: linear-gradient(145deg, #3b82f6, #2563eb); color: white; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 14px; white-space: nowrap;">Download PDF</a>
            </div>

            <h2>Skills</h2>
            <p>Software Development, Website Design, C++, AI Automation, Data Mining, Data Analysis, Data Visualization, Excel, Excel Automation, Analytic Reports, CRO, SEO & SEM, Social Media Marketing, Community Management, Product Development, Verbal and Digital Communication, Presentations</p>

            <h2>Education</h2>
            <p><strong>Arizona State University</strong> | Tempe, AZ</p>
            <p>Graduated May 2023</p>
            <p><em>BS, Digital Marketing</em></p>
            <ul>
                <li>New American University Provost Award</li>
            </ul>

            <h2>Work Experience</h2>

            <p><strong>GlobalLogic</strong> | Tempe, AZ</p>
            <p>Nov 2024 - Present</p>
            <p><em>Content Analyst</em></p>
            <ul>
                <li>Handled large-scale data validation and quality assurance protocols for Google's content database.</li>
                <li>Facilitated weekly meetings with Google product teams and GlobalLogic leadership, presenting data-driven insights and content performance analytics.</li>
                <li>Collaborated cross-functionally with teams to identify opportunities for process improvement, contributing to organizational effectiveness.</li>
            </ul>

            <p><strong>Cyber Technology Group</strong> | Scottsdale, AZ</p>
            <p>Mar 2024 - Oct 2024</p>
            <p><em>A/V Design Engineer</em></p>
            <ul>
                <li>Engineered audio/visual integration solutions in partnership with industries, like Sony and Samsung, delivering premium multimedia experiences that meet client requirements.</li>
                <li>Created detailed system technical reports using AutoCAD and developed project proposals via DTools to facilitate seamless communication from blueprinting to construction.</li>
                <li>Implemented customized solutions that integrated with existing architectural elements while adhering to industry standards and client budget parameters.</li>
            </ul>

            <h2>Projects</h2>

            <p><strong>Peak</strong></p>
            <p><em>Steam Game</em></p>
            <ul>
                <li>Created an idle desktop game in a month, ran optimized targeted marketing campaigns for cheap, and achieved 1000+ sales and 10x our original wishlist count.</li>
            </ul>

            <p><strong>WeakestEzreal</strong></p>
            <p><em>Tiktok Account</em></p>
            <ul>
                <li>Ran a League of Legends tiktok content account for 3 months and amassed over 2m views, curating the perfect videos based on latest trends.</li>
            </ul>
        `
    }
];

// Current channel index
let currentChannelIndex = 0;

// DOM elements
const contentArea = document.getElementById('contentArea');
const leftArrow = document.getElementById('leftArrow');
const rightArrow = document.getElementById('rightArrow');
const channelDots = document.querySelectorAll('.channel-dot');

// Update content display
function updateContent(index) {
    const channel = channels[index];

    // Update content with animation
    contentArea.style.animation = 'none';
    setTimeout(() => {
        contentArea.innerHTML = channel.content;
        contentArea.style.animation = 'fadeIn 0.5s ease';
        contentArea.scrollTop = 0; // Scroll to top when changing channels
    }, 10);

    // Update channel dots for carousel effect
    updateCarousel(index);
}

// Update carousel positioning
function updateCarousel(activeIndex) {
    channelDots.forEach((dot, i) => {
        // Simply toggle active class
        if (i === activeIndex) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

// Navigate to channel
function navigateToChannel(index) {
    if (index < 0) index = channels.length - 1;
    if (index >= channels.length) index = 0;

    currentChannelIndex = index;
    updateContent(index);
}

// Event listeners
leftArrow.addEventListener('click', () => {
    navigateToChannel(currentChannelIndex - 1);
});

rightArrow.addEventListener('click', () => {
    navigateToChannel(currentChannelIndex + 1);
});

// Channel dot clicks
channelDots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        navigateToChannel(index);
    });
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    switch(e.key) {
        case 'ArrowLeft':
            e.preventDefault();
            navigateToChannel(currentChannelIndex - 1);
            break;
        case 'ArrowRight':
            e.preventDefault();
            navigateToChannel(currentChannelIndex + 1);
            break;
        case 'ArrowUp':
        case 'ArrowDown':
            // Allow scrolling in content area
            break;
    }
});

// Initialize with first channel
updateContent(0);

console.log('Wii Menu Portfolio loaded! Use arrow keys to navigate.');

// Chat widget functionality
const chatButton = document.getElementById('chatButton');
const chatWindow = document.getElementById('chatWindow');
const chatClose = document.getElementById('chatClose');

chatButton.addEventListener('click', () => {
    chatWindow.classList.toggle('show');
});

chatClose.addEventListener('click', () => {
    chatWindow.classList.remove('show');
});

// Close chat when clicking outside
document.addEventListener('click', (e) => {
    if (!chatButton.contains(e.target) && !chatWindow.contains(e.target)) {
        chatWindow.classList.remove('show');
    }
});
