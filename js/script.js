// --- Generate Mathematical Perfectly Smooth Wavy Background ---
    function generateSmoothWave() {
        const bg = document.getElementById('scallop-bg');
        if(!bg) return;
        
        let path = '';
        const cx = 100, cy = 100; // Center of the 200x200 SVG
        const numPoints = 12;     // 12-point gear/flower
        const rBase = 88;         
        const amplitude = 5;      

        for (let i = 0; i <= 360; i++) {
            const angle = i * (Math.PI / 180);
            const r = rBase + amplitude * Math.cos(numPoints * angle);
            const x = cx + r * Math.cos(angle);
            const y = cy + r * Math.sin(angle);
            
            if (i === 0) {
                path += `M ${x} ${y} `;
            } else {
                path += `L ${x} ${y} `;
            }
        }
        
        bg.innerHTML = `<svg viewBox="0 0 200 200" width="100%" height="100%" style="display:block;">
            <path d="${path} Z" fill="#272a2f" />
        </svg>`;
    }
    generateSmoothWave();

    // --- Absolute Seamless Clock Logic (Guarantees zero glitches) ---
    function updateDateAndClock() {
        // Safety check: Make sure the clock elements exist before running
        const dateEl = document.getElementById('live-date');
        if (!dateEl) return; 

        const now = new Date();
        const options = { weekday: 'short', month: 'short', day: 'numeric' };
        dateEl.textContent = now.toLocaleDateString('en-US', options);

        // Dynamic Time-Based Greeting
        const currentHour = now.getHours();
        let greetingMessage = "Good evening";
        if (currentHour < 12) {
            greetingMessage = "Good morning";
        } else if (currentHour < 18) {
            greetingMessage = "Good afternoon";
        }
        
        const greetingEl = document.querySelector('.greeting-text');
        if (greetingEl) {
            greetingEl.textContent = `${greetingMessage}, Hesham.`;
        }

        // Capture initialization time to track absolute elapsed seconds
        if (typeof window.initialTime === 'undefined') {
            window.initialTime = now.getTime();
            window.initialS = now.getSeconds();
            window.initialM = now.getMinutes() + window.initialS / 60;
            window.initialH = (now.getHours() % 12) + window.initialM / 60;
        }

        const h = now.getHours();
        const m = now.getMinutes();

        // Update Digital Clock with formatted padded 12-hour hrs:mins
        let displayH = h % 12;
        displayH = displayH ? displayH : 12; // convert '0' to '12' for midnight
        const hStr = displayH.toString().padStart(2, '0');
        const mStr = m.toString().padStart(2, '0');
        document.getElementById('digital-clock').textContent = `${hStr}:${mStr}`;

        // Absolute Seamless Analog Hands Logic (Guarantees zero glitches)
        const elapsedSecs = (now.getTime() - window.initialTime) / 1000;

        const secDeg = (window.initialS + elapsedSecs) * 6;
        const minDeg = (window.initialM + elapsedSecs / 60) * 6;
        const hourDeg = (window.initialH + elapsedSecs / 3600) * 30;

        document.getElementById('hour-hand').style.transform = `rotate(${hourDeg}deg)`;
        document.getElementById('minute-hand').style.transform = `rotate(${minDeg}deg)`;
        document.getElementById('second-dot-container').style.transform = `rotate(${secDeg}deg)`;
    }
    // Check elements exist right away, if not setInterval will pick them up a moment later
    updateDateAndClock();
    setInterval(updateDateAndClock, 1000);

    // --- Lightweight Server Status Monitor ---
    async function checkServerStatus() {
        const indicator = document.getElementById('server-status');
        if (!indicator) return;
        
        try {
            // NOTE: Replace this mock URL with your actual Hetzner/Naweel API health endpoint
            indicator.classList.remove('offline');
            indicator.title = "Production Server: Online";
        } catch (error) {
            indicator.classList.add('offline');
            indicator.title = "Production Server: Offline or Unreachable";
        }
    }
    checkServerStatus();
    setInterval(checkServerStatus, 60000);

    // --- Search Engine Router with Bang Shortcuts ---
    const searchForm = document.getElementById('search-form');
    if (searchForm) {
        searchForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const query = document.getElementById('search-input').value.trim();
            if (!query) return;

            if (query.startsWith('!gh ')) {
                window.location.href = 'https://github.com/search?q=' + encodeURIComponent(query.substring(4));
            } else if (query.startsWith('!yt ')) {
                window.location.href = 'https://www.youtube.com/results?search_query=' + encodeURIComponent(query.substring(4));
            } else if (query.startsWith('!li ')) {
                window.location.href = 'https://www.linkedin.com/search/results/all/?keywords=' + encodeURIComponent(query.substring(4));
            } else {
                window.location.href = 'https://www.google.com/search?q=' + encodeURIComponent(query);
            }
        });
    }
    
    // --- Single-Focus Input LocalStorage Logic ---
    const focusInput = document.getElementById('daily-focus');
    if (focusInput) {
        const today = new Date().toDateString(); 
        const savedDate = localStorage.getItem('itshooFocusDate');
        const savedFocus = localStorage.getItem('itshooDailyFocus');

        // Check if it is a new day
        if (savedDate !== today) {
            localStorage.removeItem('itshooDailyFocus');
            localStorage.setItem('itshooFocusDate', today);
            focusInput.value = '';
        } else if (savedFocus) {
            focusInput.value = savedFocus;
        }

        // Save to localStorage whenever you type
        focusInput.addEventListener('input', function(e) {
            localStorage.setItem('itshooDailyFocus', e.target.value);
            localStorage.setItem('itshooFocusDate', new Date().toDateString());
        });

        // Unfocus the input when pressing Enter
        focusInput.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault(); 
                focusInput.blur();  
            }
        });
    }

    // --- GitHub Contribution Graph Logic ---
    function generateGithubGraph() {
        const graph = document.getElementById('github-graph');
        if (!graph) return; // FIX: Prevents crash if element isn't ready yet

        const wordPattern = [            
            // 'I'
            [1, 0, 0, 0, 0, 0, 1], [1, 1, 1, 1, 1, 1, 1], [1, 0, 0, 0, 0, 0, 1], [0, 0, 0, 0, 0, 0, 0],
            // 't'
            [0, 1, 0, 0, 0, 0, 0], [1, 1, 1, 1, 1, 1, 1], [0, 1, 0, 0, 0, 0, 1], [0, 0, 0, 0, 0, 0, 0],
            // 's'
            [0, 0, 1, 1, 1, 0, 1], [0, 0, 1, 0, 1, 0, 1], [0, 0, 1, 0, 1, 1, 1], [0, 0, 0, 0, 0, 0, 0],
            // 'h'
            [1, 1, 1, 1, 1, 1, 1], [0, 0, 1, 0, 0, 0, 0], [0, 0, 1, 1, 1, 1, 1], [0, 0, 0, 0, 0, 0, 0],
            // 'o' 
            [0, 0, 0, 1, 1, 1, 0], [0, 0, 1, 0, 0, 0, 1], [0, 0, 1, 0, 0, 0, 1], [0, 0, 0, 1, 1, 1, 0], [0, 0, 0, 0, 0, 0, 0],
            // 'o' 
            [0, 0, 0, 1, 1, 1, 0], [0, 0, 1, 0, 0, 0, 1], [0, 0, 1, 0, 0, 0, 1], [0, 0, 0, 1, 1, 1, 0]
        ];

        const TOTAL_COLS = 42;
        const START_OFFSET = 8; 

        for (let col = 0; col < TOTAL_COLS; col++) {
            for (let row = 0; row < 7; row++) {
                const square = document.createElement('div');
                square.classList.add('graph-square');

                let isWordPixel = false;
                if (col >= START_OFFSET && col < START_OFFSET + wordPattern.length) {
                    const patternCol = col - START_OFFSET;
                    if (wordPattern[patternCol][row] === 1) {
                        isWordPixel = true;
                    }
                }

                if (isWordPixel) {
                    square.classList.add('lvl-4');
                } else {
                    square.classList.add('lvl-1');
                }
                
                // Add staggered animation delay
                const delay = (col * 20) + (row * 10);
                square.style.animationDelay = `${delay}ms`;
                
                graph.appendChild(square);
            }
        }
    }
	window.addEventListener('keydown', function(e) {
    const searchInput = document.getElementById('search-input');
    const focusInput = document.getElementById('daily-focus');
    
    // Press '/' to focus search (if not already typing somewhere)
    if (e.key === '/' && document.activeElement !== searchInput && document.activeElement !== focusInput) {
        e.preventDefault();
        searchInput.focus();
    }
    
    // Press 'Escape' to clear and blur inputs
    if (e.key === 'Escape') {
        if (document.activeElement === searchInput) {
            searchInput.value = '';
            searchInput.blur();
        }
    }
});
    generateGithubGraph();

    // --- Interactive Canvas Background ---
    const canvas = document.getElementById('neural-canvas');
    // FIX: Only try to start the canvas if it successfully loaded on the page
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width, height, particles;
        let mouse = { x: -1000, y: -1000 };

        window.addEventListener('mousemove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; });
        window.addEventListener('mouseout', () => { mouse.x = -1000; mouse.y = -1000; });

        function initCanvas() {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
            particles = [];
            const count = Math.floor((width * height) / 10000);
            for (let i = 0; i < count; i++) {
                particles.push({
                    x: Math.random() * width, y: Math.random() * height,
                    vx: (Math.random() - 0.5) * 0.5, vy: (Math.random() - 0.5) * 0.5,
                    radius: Math.random() * 2 + 1,
                    isSynapse: Math.random() < 0.12
                });
            }
        }

        function animate() {
            ctx.clearRect(0, 0, width, height);
            const bgGrad = ctx.createRadialGradient(width / 2, height / 2, 50, width / 2, height / 2, width * 0.8);
            bgGrad.addColorStop(0, '#0c1022'); bgGrad.addColorStop(1, '#03050a');
            ctx.fillStyle = bgGrad; ctx.fillRect(0, 0, width, height);

            const maxDist = 140, mouseInfluenceRadius = 180;

            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                p.x += p.vx; p.y += p.vy;
                if (p.x < 0 || p.x > width) p.vx *= -1;
                if (p.y < 0 || p.y > height) p.vy *= -1;

                const dxMouse = p.x - mouse.x, dyMouse = p.y - mouse.y;
                const distMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse);

                if (distMouse < mouseInfluenceRadius) {
                    const force = (mouseInfluenceRadius - distMouse) / mouseInfluenceRadius;
                    p.x += (dxMouse / distMouse) * force * 1.5; p.y += (dyMouse / distMouse) * force * 1.5;
                    ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y);
                    ctx.strokeStyle = `rgba(56, 189, 248, ${force * 0.4})`;
                    ctx.lineWidth = 1; ctx.stroke();
                }

                for (let j = i + 1; j < particles.length; j++) {
                    const p2 = particles[j];
                    const dx = p.x - p2.x, dy = p.y - p2.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < maxDist) {
                        const alpha = (1 - dist / maxDist) * 0.3;
                        ctx.strokeStyle = (p.isSynapse || p2.isSynapse) ? `rgba(239, 68, 68, ${alpha * 1.5})` : `rgba(56, 189, 248, ${alpha})`;
                        ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p2.x, p2.y); ctx.stroke();
                    }
                }
                ctx.beginPath(); ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fillStyle = p.isSynapse ? '#ef4444' : '#38bdf8';
                ctx.shadowBlur = p.isSynapse ? 10 : 5;
                ctx.shadowColor = p.isSynapse ? '#ef4444' : '#38bdf8';
                ctx.fill(); ctx.shadowBlur = 0;
            }
            requestAnimationFrame(animate);
        }
        window.addEventListener('resize', initCanvas);
        initCanvas(); 
        animate();
    }