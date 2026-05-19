        // Enhanced 3D Background with rotating torus knot + sphere
        let scene, camera, renderer, objGroup;
        function init3DBackground() {
            const canvas = document.getElementById('bg-canvas');
            scene = new THREE.Scene();
            camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
            renderer = new THREE.WebGLRenderer({ canvas, alpha: true });
            renderer.setSize(window.innerWidth, window.innerHeight);
            renderer.setClearColor(0x050510, 0);
            
            // Main sphere hologram
            const geometry = new THREE.SphereGeometry(1.5, 64, 64);
            const material = new THREE.MeshStandardMaterial({ color: 0x00aaff, emissive: 0x004466, metalness: 0.7, roughness: 0.2 });
            const sphere = new THREE.Mesh(geometry, material);
            scene.add(sphere);
            
            // Floating ring torus (signature 3D structure)
            const ringGeo = new THREE.TorusGeometry(1.8, 0.08, 64, 200);
            const ringMat = new THREE.MeshStandardMaterial({ color: 0xff44ff, emissive: 0x550055 });
            const ring = new THREE.Mesh(ringGeo, ringMat);
            ring.rotation.x = Math.PI / 2;
            scene.add(ring);
            
            // Additional small satellites
            const group = new THREE.Group();
            const cubeGeo = new THREE.BoxGeometry(0.2, 0.2, 0.2);
            const cubeMat = new THREE.MeshStandardMaterial({ color: 0x0ff, emissive: 0x008888 });
            for (let i = 0; i < 12; i++) {
                let cube = new THREE.Mesh(cubeGeo, cubeMat);
                let angle = (i / 12) * Math.PI * 2;
                let radius = 2.3;
                cube.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0);
                group.add(cube);
            }
            scene.add(group);
            
            const ambientLight = new THREE.AmbientLight(0x222222);
            const pointLight = new THREE.PointLight(0x00ffff, 1.2);
            pointLight.position.set(3, 2, 4);
            const backLight = new THREE.PointLight(0xff44ff, 0.8);
            backLight.position.set(-2, 1, -3);
            scene.add(ambientLight, pointLight, backLight);
            
            camera.position.z = 5;
            
            function animate3D() {
                requestAnimationFrame(animate3D);
                sphere.rotation.y += 0.003;
                sphere.rotation.x += 0.002;
                ring.rotation.z += 0.005;
                ring.rotation.y += 0.003;
                group.rotation.z += 0.01;
                group.rotation.x += 0.005;
                renderer.render(scene, camera);
            }
            animate3D();
        }
        init3DBackground();
        
        // Particle system (floating neon particles)
        const particleCanvas = document.getElementById('particles-canvas');
        let pCtx = particleCanvas.getContext('2d');
        let particles = [];
        function resizeParticleCanvas() {
            particleCanvas.width = window.innerWidth;
            particleCanvas.height = window.innerHeight;
        }
        function initParticles() {
            resizeParticleCanvas();
            for (let i = 0; i < 300; i++) {
                particles.push({
                    x: Math.random() * particleCanvas.width,
                    y: Math.random() * particleCanvas.height,
                    radius: Math.random() * 2.5 + 0.5,
                    vx: (Math.random() - 0.5) * 0.6,
                    vy: (Math.random() - 0.5) * 0.4,
                    color: `rgba(0, ${150 + Math.random() * 105}, 255, ${Math.random() * 0.6 + 0.2})`
                });
            }
            function draw() {
                if (!pCtx) return;
                pCtx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);
                particles.forEach(p => {
                    pCtx.beginPath();
                    pCtx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                    pCtx.fillStyle = p.color;
                    pCtx.fill();
                    p.x += p.vx;
                    p.y += p.vy;
                    if (p.x < 0) p.x = particleCanvas.width;
                    if (p.x > particleCanvas.width) p.x = 0;
                    if (p.y < 0) p.y = particleCanvas.height;
                    if (p.y > particleCanvas.height) p.y = 0;
                });
                requestAnimationFrame(draw);
            }
            draw();
        }
        window.addEventListener('resize', () => { resizeParticleCanvas(); });
        initParticles();
        
        // Additional 3D object inside the card (a rotating crystalline shape)
        let card3DScene, card3DCamera, card3DRenderer, crystal;
        function initCard3D() {
            const container = document.getElementById('card3dObject');
            if (!container) return;
            const w = 150, h = 150;
            card3DScene = new THREE.Scene();
            card3DCamera = new THREE.PerspectiveCamera(45, w / h, 0.1, 100);
            card3DRenderer = new THREE.WebGLRenderer({ alpha: true });
            card3DRenderer.setSize(w, h);
            container.appendChild(card3DRenderer.domElement);
            
            const geo = new THREE.IcosahedronGeometry(0.7, 0);
            const mat = new THREE.MeshStandardMaterial({ color: 0x44aaff, emissive: 0x2266aa, wireframe: false, metalness: 0.9 });
            crystal = new THREE.Mesh(geo, mat);
            card3DScene.add(crystal);
            const wireMat = new THREE.MeshBasicMaterial({ color: 0x0ff, wireframe: true });
            const wireCrystal = new THREE.Mesh(geo, wireMat);
            wireCrystal.scale.set(1.05, 1.05, 1.05);
            card3DScene.add(wireCrystal);
            
            const light = new THREE.PointLight(0x88aaff, 1);
            light.position.set(1, 1, 1);
            card3DScene.add(light);
            card3DCamera.position.z = 1.8;
            
            function animateCard() {
                requestAnimationFrame(animateCard);
                crystal.rotation.y += 0.01;
                crystal.rotation.x += 0.007;
                wireCrystal.rotation.y += 0.01;
                wireCrystal.rotation.x += 0.007;
                card3DRenderer.render(card3DScene, card3DCamera);
            }
            animateCard();
        }
        setTimeout(() => initCard3D(), 200);
        
        // UI Logic: Toggle Login / Signup with beautiful transitions
        const authSection = document.getElementById('auth-section');
        const chatSection = document.getElementById('ai-chat-section');
        const aiPageLink = document.getElementById('ai-page-link');
        const navLogin = document.getElementById('nav-login');
        const navSignup = document.getElementById('nav-signup');
        const navRegister = document.getElementById('nav-register');
        const loginTab = document.getElementById('login-tab-btn');
        const signupTab = document.getElementById('signup-tab-btn');
        const loginFields = document.getElementById('login-fields');
        const signupFields = document.getElementById('signup-fields');
        const authTitle = document.getElementById('auth-title');
        const authSubtitle = document.getElementById('auth-subtitle');
        const btnTextSpan = document.getElementById('btn-text');
        
        function showLogin() {
            loginFields.style.display = 'block';
            signupFields.style.display = 'none';
            authTitle.innerText = 'Welcome Back';
            authSubtitle.innerText = 'Access your neural core';
            btnTextSpan.innerText = 'Login';
            document.getElementById('auth-submit-btn').innerHTML = '<i class="fas fa-arrow-right-to-bracket me-2"></i> Login';
            gsap.fromTo(".auth-card", {scale:0.98, opacity:0.9}, {duration:0.5, scale:1, opacity:1, ease:"back.out(0.6)"});
        }
        
        function showSignup() {
            loginFields.style.display = 'none';
            signupFields.style.display = 'block';
            authTitle.innerText = 'Become a Pioneer';
            authSubtitle.innerText = 'Join the quantum intelligence network';
            btnTextSpan.innerText = 'Sign Up';
            document.getElementById('auth-submit-btn').innerHTML = '<i class="fas fa-user-plus me-2"></i> Sign Up';
            gsap.fromTo(".auth-card", {rotateY: -5, scale:0.98}, {duration:0.6, rotateY:0, scale:1, ease:"elastic.out(1, 0.5)"});
            // Additional 3D flare effect for signup card
            const cardEl = document.querySelector('.auth-card');
            cardEl.style.boxShadow = '0 0 30px rgba(0,255,255,0.6)';
            setTimeout(() => { cardEl.style.boxShadow = ''; }, 800);
        }
        
        loginTab.addEventListener('click', showLogin);
        signupTab.addEventListener('click', showSignup);
        navLogin.addEventListener('click', (e) => { e.preventDefault(); showLogin(); authSection.style.display = 'flex'; chatSection.style.display = 'none'; });
        navSignup.addEventListener('click', (e) => { e.preventDefault(); showSignup(); authSection.style.display = 'flex'; chatSection.style.display = 'none'; });
        navRegister.addEventListener('click', (e) => { e.preventDefault(); showSignup(); authSection.style.display = 'flex'; chatSection.style.display = 'none'; });
        
        // AI Page link - switch to chat placeholder
        aiPageLink.addEventListener('click', (e) => { 
        ; 
            authSection.style.display = 'none';
            chatSection.style.display = 'block';
        });
        document.getElementById('backToAuth')?.addEventListener('click', () => {
            authSection.style.display = 'flex';
            chatSection.style.display = 'none';
        });
        
        // Password visibility toggles
        const toggleLoginPwd = document.getElementById('toggle-login-pwd');
        const toggleSignupPwd = document.getElementById('toggle-signup-pwd');
        const loginPwdField = document.getElementById('login-password');
        const signupPwdField = document.getElementById('signup-password');
        
        toggleLoginPwd.addEventListener('click', () => {
            const type = loginPwdField.type === 'password' ? 'text' : 'password';
            loginPwdField.type = type;
            toggleLoginPwd.classList.toggle('fa-eye');
            toggleLoginPwd.classList.toggle('fa-eye-slash');
        });
        toggleSignupPwd.addEventListener('click', () => {
            const type = signupPwdField.type === 'password' ? 'text' : 'password';
            signupPwdField.type = type;
            toggleSignupPwd.classList.toggle('fa-eye');
            toggleSignupPwd.classList.toggle('fa-eye-slash');
        });
        
        // Form submit handler (demo + toast notifications)
        const authForm = document.getElementById('auth-form');
        function showToast(title, msg, type = 'info') {
            let toastDiv = document.createElement('div');
            toastDiv.className = 'position-fixed bottom-0 end-0 p-3 m-3 bg-dark text-white rounded-4 border border-info shadow-lg';
            toastDiv.style.zIndex = 9999;
            toastDiv.style.background = 'rgba(0,0,0,0.8)';
            toastDiv.style.backdropFilter = 'blur(12px)';
            toastDiv.innerHTML = `<strong><i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'} me-2"></i>${title}</strong><br>${msg}`;
            document.body.appendChild(toastDiv);
            setTimeout(() => toastDiv.remove(), 3000);
        }
        
        authForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const isSignupActive = signupFields.style.display === 'block';
            if (isSignupActive) {
                const name = document.getElementById('signup-name').value;
                const email = document.getElementById('signup-email').value;
                const pwd = document.getElementById('signup-password').value;
                const agree = document.getElementById('agreeTerms').checked;
                if (!name || !email || !pwd) {
                    showToast('Error', 'All fields required', 'danger');
                    return;
                }
                if (!agree) {
                    showToast('Terms', 'Please accept the Neural Accord', 'warning');
                    return;
                }
                showToast('🎉 Access Granted', `Welcome ${name}, your neural profile is ready.`, 'success');
                // Transition to AI page after signup
                setTimeout(() => {
                    authSection.style.display = 'none';
                    chatSection.style.display = 'block';
                }, 1500);
            } else {
                const email = document.getElementById('login-email').value;
                const pwd = document.getElementById('login-password').value;
                if (!email || !pwd) {
                    showToast('Error', 'Enter credentials', 'danger');
                    return;
                }
                showToast('🔓 Login Successful', 'Quantum sync established.', 'success');
                setTimeout(() => {
                    authSection.style.display = 'none';
                    chatSection.style.display = 'block';
                }, 1200);
            }
        });
        
        // Social buttons effect
        document.querySelectorAll('.social-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                showToast('Social Integration', 'Quantum bridge coming soon', 'info');
            });
        });
        
        // Add mouse-follow lighting for glass card
        document.querySelector('.auth-card')?.addEventListener('mousemove', (e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width;
            const y = (e.clientY - rect.top) / rect.height;
            const glowX = (x - 0.5) * 20;
            const glowY = (y - 0.5) * 15;
            e.currentTarget.style.transform = `perspective(1000px) rotateX(${glowY * 0.5}deg) rotateY(${glowX * 0.8}deg) translateY(-5px)`;
        });
        document.querySelector('.auth-card')?.addEventListener('mouseleave', (e) => {
            e.currentTarget.style.transform = '';
        });
        
        // Initial animation
        gsap.from(".auth-card", { duration: 1, opacity: 0, y: 50, scale: 0.95, ease: "back.out(1.2)" });
        showLogin(); // default
        
        // extra: floating neon text effect for subtitle
        setInterval(() => {
            if (signupFields.style.display === 'block') {
                authSubtitle.style.textShadow = '0 0 6px cyan';
                setTimeout(() => authSubtitle.style.textShadow = '', 400);
            }
        }, 2000);