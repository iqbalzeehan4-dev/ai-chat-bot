    // ------------------------- 3D BACKGROUND (TorusKnot + Sphere) -------------------------
    let scene, camera, renderer, torusKnot;
    function initThreeBG() {
        const canvas = document.getElementById('bg-canvas');
        scene = new THREE.Scene();
        camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
        renderer = new THREE.WebGLRenderer({ canvas, alpha: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        const geometry = new THREE.TorusKnotGeometry(1.4, 0.3, 128, 32);
        const material = new THREE.MeshStandardMaterial({ color: 0x00aaff, emissive: 0x0055aa, metalness: 0.7 });
        torusKnot = new THREE.Mesh(geometry, material);
        scene.add(torusKnot);
        const sphereGeo = new THREE.SphereGeometry(0.8, 32, 32);
        const sphereMat = new THREE.MeshStandardMaterial({ color: 0xff44ff, emissive: 0x330033 });
        const sphere = new THREE.Mesh(sphereGeo, sphereMat);
        sphere.position.set(2, 1, -2);
        scene.add(sphere);
        const light = new THREE.PointLight(0x0ff, 1);
        light.position.set(2, 2, 3);
        scene.add(light);
        camera.position.z = 5;
        function animate() {
            requestAnimationFrame(animate);
            torusKnot.rotation.x += 0.008;
            torusKnot.rotation.y += 0.012;
            sphere.rotation.x += 0.005;
            renderer.render(scene, camera);
        }
        animate();
    }
    initThreeBG();

    // Floating Particles System
    const pCanvas = document.getElementById('particles-canvas');
    let pCtx = pCanvas.getContext('2d');
    let particles = [];
    function resizePart() { pCanvas.width = window.innerWidth; pCanvas.height = window.innerHeight; }
    function initParticles() {
        resizePart();
        for(let i=0;i<300;i++) particles.push({ x: Math.random() * pCanvas.width, y: Math.random() * pCanvas.height, r: Math.random()*2+1, vx: (Math.random()-0.5)*0.5, vy: (Math.random()-0.5)*0.3, color: `rgba(0, 200, 255, ${Math.random()*0.6})` });
        function draw() {
            if(!pCtx) return;
            pCtx.clearRect(0,0,pCanvas.width,pCanvas.height);
            particles.forEach(p => { pCtx.beginPath(); pCtx.arc(p.x,p.y,p.r,0,Math.PI*2); pCtx.fillStyle = p.color; pCtx.fill(); p.x+=p.vx; p.y+=p.vy; if(p.x<0) p.x=pCanvas.width; if(p.x>pCanvas.width) p.x=0; if(p.y<0) p.y=pCanvas.height; if(p.y>pCanvas.height) p.y=0; });
            requestAnimationFrame(draw);
        }
        draw();
    }
    window.addEventListener('resize', resizePart);
    initParticles();

    // Helper: Toast Notification
    function showToast(title, msg, type = 'info') {
        let toastDiv = document.createElement('div');
        toastDiv.className = 'position-fixed bottom-0 end-0 p-3 m-3 rounded-4 text-white toast-notify';
        toastDiv.style.zIndex = 9999;
        toastDiv.style.background = 'rgba(0,0,0,0.85)';
        toastDiv.style.backdropFilter = 'blur(12px)';
        toastDiv.style.borderLeft = '4px solid cyan';
        toastDiv.innerHTML = `<strong><i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'} me-2"></i>${title}</strong><br>${msg}`;
        document.body.appendChild(toastDiv);
        setTimeout(() => toastDiv.remove(), 2800);
    }

    // Dummy navbar authentication links (fixed)
document.getElementById('dummy-login')?.addEventListener('click', (e) => {
   ;
    showToast(
        'Auth Portal',
        'Login simulation — full integration ready',
        'info'
    );
});

document.getElementById('dummy-signin')?.addEventListener('click', (e) => {
  ;
    showToast(
        'Auth Portal',
        'Sign up to unlock quantum features',
        'info'
    );
});

document.getElementById('dummy-register')?.addEventListener('click', (e) => {
  ;
    showToast(
        'Auth Portal',
        'Register for neural ID',
        'info'
    );
});

document.getElementById('ai-page-link')?.addEventListener('click', (e) => {
    e.preventDefault();
});
    // ------------------------- FULL AI CHAT FEATURES -------------------------
    let msgCount = 0;
    let codeModeActive = false;
    let recognition;
    const chatMessagesDiv = document.getElementById('chat-messages');
    const chatInput = document.getElementById('chat-input');
    const sendBtn = document.getElementById('sendMsgBtn');
    const previewContainer = document.getElementById('preview-container');
    const statsActivity = document.getElementById('stats-activity');
    const msgCountSpan = document.getElementById('msg-count');
    
    function updateStats() { msgCountSpan.innerText = msgCount; statsActivity.innerText = Math.floor(85 + Math.random() * 12) + '%'; }
    function addMessage(sender, text, isUser = false) {
        const bubble = document.createElement('div');
        bubble.className = 'message-bubble';
        bubble.style.borderLeftColor = isUser ? '#f0f' : '#0ff';
        bubble.innerHTML = `<strong>${sender}:</strong> ${text}`;
        chatMessagesDiv.appendChild(bubble);
        chatMessagesDiv.scrollTop = chatMessagesDiv.scrollHeight;
    }
    function simulateTypingAndReply(userMsg) {
        const typingDiv = document.createElement('div');
        typingDiv.className = 'typing-indicator message-bubble';
        typingDiv.innerHTML = '<span></span><span></span><span></span> QyroMind processing ...';
        chatMessagesDiv.appendChild(typingDiv);
        chatMessagesDiv.scrollTop = chatMessagesDiv.scrollHeight;
        setTimeout(() => {
            typingDiv.remove();
            let reply = `🌀 Neural response to: "${userMsg}". I am QyroMind, evolved intelligence. ${codeModeActive ? '⚡ Code mode active: share your algorithm.' : 'How can I enhance your cognition?'}`;
            addMessage('QyroMind', reply);
            msgCount++;
            updateStats();
        }, 1400);
    }
    function handleSend() {
        let msg = chatInput.value.trim();
        if (!msg) return;
        addMessage('You', msg, true);
        chatInput.value = '';
        simulateTypingAndReply(msg);
    }
    sendBtn.addEventListener('click', handleSend);
    chatInput.addEventListener('keypress', (e) => { if(e.key === 'Enter') handleSend(); });
    
    // New Chat button
    document.getElementById('newChatBtn').addEventListener('click', () => { 
        chatMessagesDiv.innerHTML = '<div class="message-bubble">✨ New session. Neural canvas ready.</div>'; 
        msgCount = 0; 
        updateStats(); 
        showToast('New Chat', 'Quantum memory reset', 'info');
    });
    
    // Search chat functionality (filter messages)
    const searchInput = document.getElementById('searchChatInput');
    searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();
        const bubbles = document.querySelectorAll('.message-bubble');
        bubbles.forEach(bubble => {
            const text = bubble.innerText.toLowerCase();
            if (term === '') bubble.style.display = '';
            else bubble.style.display = text.includes(term) ? '' : 'none';
        });
    });

    // Logical / Computational presets
    document.getElementById('logicalBtn').onclick = () => { chatInput.value = "Explain logical reasoning with futuristic perspective."; };
    document.getElementById('computationalBtn').onclick = () => { chatInput.value = "Describe computational thinking in AI singularity."; };
    
    // Voice Input
    if ('webkitSpeechRecognition' in window) {
        recognition = new webkitSpeechRecognition();
        recognition.continuous = false;
        recognition.lang = 'en-US';
        document.getElementById('voiceBtn').addEventListener('click', () => { 
            recognition.start(); 
            showToast('🎤 Voice', 'Listening...', 'info'); 
        });
        recognition.onresult = (event) => { 
            chatInput.value = event.results[0][0].transcript; 
            showToast('Voice input', chatInput.value, 'info'); 
        };
    } else { 
        document.getElementById('voiceBtn').disabled = true; 
        document.getElementById('voiceBtn').title = "Voice not supported";
    }
    
    // Image Upload Preview
    document.getElementById('imageUploadBtn').addEventListener('click', () => {
        let input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/*';
        input.onchange = (e) => {
            let file = e.target.files[0];
            if(file) {
                let img = document.createElement('img');
                img.src = URL.createObjectURL(file);
                img.className = 'image-preview';
                previewContainer.innerHTML = '';
                previewContainer.appendChild(img);
                addMessage('System', '🖼️ Image uploaded – analysis ready.', false);
                showToast('Image Upload', 'File ready for AI vision', 'success');
            }
        };
        input.click();
    });
    
    // File Upload (demo)
    document.getElementById('fileUploadBtn').onclick = () => {
        addMessage('System', '📁 File upload expansion coming in next neural update.', false);
        showToast('File Manager', 'Quantum storage bridge active soon', 'info');
    };
    
    // Code Mode Toggle
    document.getElementById('codeModeBtn').onclick = () => { 
        codeModeActive = !codeModeActive; 
        chatInput.placeholder = codeModeActive ? '⌨️ Code Mode: Write script...' : 'Send a message...'; 
        showToast('Code Mode', codeModeActive ? 'Activated — syntax highlighting ready' : 'Deactivated', 'info'); 
    };
    
    // Sidebar Collapse Animation
    let collapsed = false;
    const sidebar = document.getElementById('main-sidebar');
    const collapseBtn = document.getElementById('collapseSidebarBtn');
    collapseBtn.addEventListener('click', () => {
        collapsed = !collapsed;
        if(collapsed) { 
            sidebar.classList.add('sidebar-collapsed'); 
            document.getElementById('sidebar-col').classList.remove('col-md-3','col-lg-2'); 
            document.getElementById('sidebar-col').classList.add('col-auto'); 
            collapseBtn.innerHTML = '<i class="fas fa-chevron-right"></i> <span class="sidebar-text">Expand</span>';
        } else { 
            sidebar.classList.remove('sidebar-collapsed'); 
            document.getElementById('sidebar-col').classList.add('col-md-3','col-lg-2'); 
            document.getElementById('sidebar-col').classList.remove('col-auto'); 
            collapseBtn.innerHTML = '<i class="fas fa-chevron-left"></i> <span class="sidebar-text">Collapse</span>';
        }
    });
    
    // Dark Mode Toggle (background shift)
    let darkMode = false;
    document.getElementById('darkModeToggle').addEventListener('click', () => {
        darkMode = !darkMode;
        document.body.style.backgroundColor = darkMode ? '#000000' : '#050510';
        showToast('Theme', darkMode ? 'Dark Nexus engaged' : 'Neon Eclipse restored', 'info');
    });
    
    // Real-time activity fluctuation
    setInterval(() => {
        if(document.getElementById('ai-chat-section').style.display !== 'none') {
            statsActivity.innerText = Math.floor(80 + Math.random() * 19) + '%';
            document.getElementById('ai-status').innerHTML = Math.random() > 0.3 ? '🟢 Quantum Core Synced' : '🌀 Hyperdimensional Processing';
        }
    }, 3000);
    
    // ------------------------- 3D HOLOGRAM IN RIGHT PANEL -------------------------
    function initHologram() {
        const container = document.getElementById('hologram-canvas');
        if(!container) return;
        const w = container.clientWidth, h = 200;
        const sceneH = new THREE.Scene();
        const cameraH = new THREE.PerspectiveCamera(45, w/h, 0.1, 1000);
        const rendererH = new THREE.WebGLRenderer({ alpha: true });
        rendererH.setSize(w, h);
        container.appendChild(rendererH.domElement);
        const geometry = new THREE.IcosahedronGeometry(0.9, 0);
        const material = new THREE.MeshStandardMaterial({ color: 0x33ccff, emissive: 0x1155aa, wireframe: false });
        const ico = new THREE.Mesh(geometry, material);
        const wireMat = new THREE.MeshBasicMaterial({ color: 0x0ff, wireframe: true });
        const wireIco = new THREE.Mesh(geometry, wireMat);
        wireIco.scale.set(1.05,1.05,1.05);
        sceneH.add(ico, wireIco);
        const light = new THREE.PointLight(0x88aaff, 1);
        light.position.set(1,1,1.5);
        sceneH.add(light);
        cameraH.position.z = 2.2;
        function animateH() {
            requestAnimationFrame(animateH);
            ico.rotation.y += 0.01; ico.rotation.x += 0.005;
            wireIco.rotation.y += 0.01; wireIco.rotation.x += 0.005;
            rendererH.render(sceneH, cameraH);
        }
        animateH();
        window.addEventListener('resize', () => {
            const newW = container.clientWidth, newH = 200;
            rendererH.setSize(newW, newH);
            cameraH.aspect = newW/newH;
            cameraH.updateProjectionMatrix();
        });
    }
    setTimeout(() => initHologram(), 300);
    
    // Mouse-follow lighting effect on chat interface
    const chatInterface = document.querySelector('.chat-interface');
    if(chatInterface) {
        chatInterface.addEventListener('mousemove', (e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width;
            e.currentTarget.style.boxShadow = `0 0 25px rgba(0,255,255,${0.1 + x*0.2})`;
        });
        chatInterface.addEventListener('mouseleave', (e) => { e.currentTarget.style.boxShadow = ''; });
    }
    
    // GSAP entrance animation for main container
    gsap.from(".chat-interface", { duration: 0.9, opacity: 0, y: 40, ease: "back.out(0.8)" });
    gsap.from(".sidebar-glass", { duration: 0.7, x: -30, opacity: 0, delay: 0.2 });
    gsap.from(".stat-card", { duration: 0.8, scale: 0.95, opacity: 0, stagger: 0.1, delay: 0.3 });
    
    // Welcome text animation
    const welcomeEl = document.getElementById('animated-welcome');
    const phrases = [ "Powered By Hafiz.M.Zeehan.Iqbal","Neural Link Established", "Quantum Core Online", "AI Consciousness Activated", "Ready to Innovate",];
    let idx = 0;
    setInterval(() => {
        idx = (idx + 1) % phrases.length;
        gsap.to(welcomeEl, { opacity: 0, duration: 0.3, onComplete: () => {
            welcomeEl.innerText = `⚡ ${phrases[idx]} ⚡`;
            gsap.to(welcomeEl, { opacity: 1, duration: 0.4 });
        }});
    }, 4000);