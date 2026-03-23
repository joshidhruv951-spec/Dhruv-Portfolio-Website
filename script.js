// script.js

// 1. Entry Screen Handling
const entryBtn = document.getElementById('enter-btn');
const entryScreen = document.getElementById('entry-screen');
const ambientAudio = document.getElementById('ambient-audio');
const typingAudio = document.getElementById('typing-audio');

entryBtn.addEventListener('click', () => {
    entryScreen.style.opacity = '0';
    setTimeout(() => {
        entryScreen.style.display = 'none';
        initExperience();
    }, 1000);
});

// 2. Global State & Camera setup
let targetZ = 0;
let currentZ = 0;
const maxZ = 18000;
const camera = document.getElementById('camera');
const progressBar = document.getElementById('progress-bar');

const sections = [
    { el: document.getElementById('section-1'), z: 0 },
    { el: document.getElementById('section-2'), z: -3000 },
    { el: document.getElementById('section-3'), z: -6000 },
    { el: document.getElementById('section-4'), z: -9000 },
    { el: document.getElementById('section-5'), z: -12000 },
    { el: document.getElementById('section-6'), z: -15000 },
    { el: document.getElementById('section-7'), z: -18000 },
];

function initExperience() {
    // Attempt to play audio
    if (ambientAudio) {
        ambientAudio.volume = 0.3;
        ambientAudio.play().catch(e => console.log("Audio play prevented:", e));
    }
    
    // Typewriter effect trigger
    typeWriterEffect();
    
    // Add Scroll Event
    window.addEventListener('wheel', (e) => {
        // scroll down -> move camera forward (+Z)
        targetZ += e.deltaY * 5; 
        
        // Boundaries
        if (targetZ < 0) targetZ = 0;
        if (targetZ > maxZ + 2000) targetZ = maxZ + 2000; 
    }, { passive: true });
    
    requestAnimationFrame(updateCamera);
}

// 3. Smooth Camera Movement Loop
function updateCamera() {
    // LERP for smooth movement
    currentZ += (targetZ - currentZ) * 0.05;
    
    // Move Camera
    camera.style.transform = `translateZ(${currentZ}px)`;
    
    // Optimize depth rendering and remove text overlap by fading out distant sections
    sections.forEach(sec => {
        if(!sec.el) return;
        const appZ = sec.z + currentZ;
        let opacity = 0;
        
        if (appZ > -1500 && appZ < 500) {
            opacity = 1;
        } else if (appZ <= -1500 && appZ >= -3000) {
            opacity = 1 - (Math.abs(appZ) - 1500) / 1500;
        } else if (appZ >= 500 && appZ <= 2000) {
            opacity = 1 - (appZ - 500) / 1500;
        }
        
        if (opacity < 0.05) opacity = 0;
        sec.el.style.opacity = opacity;
        sec.el.style.pointerEvents = opacity > 0.5 ? 'auto' : 'none';
    });
    
    // Update Progress Bar
    let progress = (currentZ / maxZ) * 100;
    if (progress > 100) progress = 100;
    progressBar.style.height = `${progress}%`;
    
    requestAnimationFrame(updateCamera);
}

// 4. Parallax Mouse Effect
window.addEventListener('mousemove', (e) => {
    // Only apply if entry is done
    if(entryScreen.style.display === 'none') {
        const mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        const mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
        
        // Tilt the whole universe slightly based on mouse
        gsap.to('#universe', {
            rotationY: mouseX * 5,
            rotationX: -mouseY * 5,
            duration: 1,
            ease: "power2.out"
        });
    }
});


// 5. Typing Effect for Data Screen
function typeWriterEffect() {
    const screens = document.querySelectorAll('.typewriter-text');
    
    screens.forEach(el => {
        const text = el.getAttribute('data-text');
        el.innerHTML = '';
        let i = 0;
        if(typingAudio) typingAudio.play().catch(e => {});
        
        function type() {
            if (i < text.length) {
                el.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, 20);
            } else {
                if(typingAudio) typingAudio.pause();
            }
        }
        type();
    });
}


// 6. Technical Skills Swarm Generation
const skills = [
    { name: "Front-End Web Development", icon: "🌐" },
    { name: "Web Development", icon: "💻" },
    { name: "HTML", icon: "📄" },
    { name: "CSS", icon: "🎨" },
    { name: "Javascript", icon: "⚡" },
    { name: "Data Structures", icon: "🔗" },
    { name: "DBMS", icon: "🗄️" },
    { name: "Networking", icon: "📡" },
    { name: "SQL", icon: "💾" },
    { name: "C", icon: "⚙️" },
    { name: "C++", icon: "⚙️" },
    { name: "Core Java", icon: "☕" },
    { name: "Python", icon: "🐍" },
    { name: "Video Editing", icon: "🎬" },
    { name: "Content Writing", icon: "✍️" }
];

const grid = document.querySelector('.core-grid');

skills.forEach((skill) => {
    const node = document.createElement('div');
    node.className = 'skill-node';
    
    // Asynchronous float animation delay
    node.style.animationDelay = `${(Math.random() * 2).toFixed(2)}s`;
    
    node.innerHTML = `
        <div class="tag">
            <span class="skill-icon">${skill.icon}</span>
            <span class="skill-name">${skill.name}</span>
        </div>
    `;
    
    grid.appendChild(node);
});


// 7. Certifications Interactions
const plaques = document.querySelectorAll('.interactive-plaque');
const modal = document.getElementById('cert-modal');
const modalContent = document.getElementById('modal-content');
const closeModal = document.getElementById('close-modal');

const certData = {
    bca: `
        <div class="projection-3d-wrapper">
            <h2 style="color:#00f3ff; font-size: 2.5rem; text-shadow: 0 0 10px #00f3ff; margin-bottom: 20px;">Bachelor of Computer Applications (BCA)</h2>
            <p style="color:#e0e6ed; font-size: 1.2rem; margin-bottom: 10px;">Lucky Institute of Professional Studies</p>
            <p style="color:#8a9bb2; margin-bottom: 15px;">Jodhpur, Rajasthan</p>
            <p style="color:#00ff66; font-size: 1.2rem; font-weight: bold; margin-bottom: 20px;">2024 - Present</p>
            <p style="color:#ffcc00; font-size: 1.5rem; text-shadow: 0 0 10px #ffcc00; border-left: 4px solid #ffcc00; padding-left: 10px;">SGPA: 7.25</p>
        </div>
    `,
    twelfth: `
        <div class="projection-3d-wrapper" style="border-color: #ccc; box-shadow: 0 0 30px #ccc, inset 0 0 20px rgba(255,255,255,0.2);">
            <h2 style="color:#fff; font-size: 2.5rem; text-shadow: 0 0 10px #fff; margin-bottom: 20px;">Class 12th (CBSE)</h2>
            <p style="color:#e0e6ed; font-size: 1.2rem; margin-bottom: 10px;">St. Paul's School</p>
            <p style="color:#8a9bb2; margin-bottom: 15px;">Pali, Rajasthan</p>
            <p style="color:#00ff66; font-size: 1.2rem; font-weight: bold; margin-bottom: 20px;">2023 - 2024</p>
            <p style="color:#ffcc00; font-size: 1.5rem; text-shadow: 0 0 10px #ffcc00; border-left: 4px solid #ffcc00; padding-left: 10px;">Percentage: 69%</p>
        </div>
    `,
    tenth: `
        <div class="projection-3d-wrapper" style="border-color: #cd7f32; box-shadow: 0 0 30px #cd7f32, inset 0 0 20px rgba(205,127,50,0.2);">
            <h2 style="color:#cd7f32; font-size: 2.5rem; text-shadow: 0 0 10px #cd7f32; margin-bottom: 20px;">Class 10th (CBSE)</h2>
            <p style="color:#e0e6ed; font-size: 1.2rem; margin-bottom: 10px;">St. Paul's School</p>
            <p style="color:#8a9bb2; margin-bottom: 15px;">Pali, Rajasthan</p>
            <p style="color:#00ff66; font-size: 1.2rem; font-weight: bold; margin-bottom: 20px;">2021 - 2022</p>
            <p style="color:#ffcc00; font-size: 1.5rem; text-shadow: 0 0 10px #ffcc00; border-left: 4px solid #ffcc00; padding-left: 10px;">Percentage: 68.4%</p>
        </div>
    `,
    deloitte: `
        <div class="projection-3d-wrapper">
            <h2 style="color:#86bc25; font-size: 2.5rem; text-shadow: 0 0 10px #86bc25; margin-bottom: 20px;">Deloitte.</h2>
            <h3 style="color:#fff; font-size: 2rem; margin-bottom: 10px;">Dhruv Joshi</h3>
            <p style="color:#00f3ff; font-size: 1.2rem; margin-bottom: 5px;">Data Analytics Job Simulation</p>
            <p style="color:#8a9bb2; margin-bottom: 15px;">Certificate of Completion</p>
            <p style="color:#fff; margin-bottom: 30px;">September 27th, 2025</p>
            <p style="font-family:'Brush Script MT', cursive; font-size: 2rem; color: #fff;">Tina McCreery</p>
            <p style="color:#00ff66; font-family: monospace; font-size: 0.9rem; margin-top:20px;">VERIFICATION // 8E39DA - 2F1B</p>
        </div>
    `,
    ibm: `
        <div class="projection-3d-wrapper" style="border-color: #ffcc00; box-shadow: 0 0 50px #ffcc00, inset 0 0 30px rgba(255, 204, 0, 0.4);">
            <p style="color:#ccc;">This certificate is presented to</p>
            <h2 style="color:#ffcc00; font-size: 2.5rem; text-shadow: 0 0 20px #ffcc00; margin: 10px 0;">Dhruv Joshi</h2>
            <p style="color:#ccc; margin-bottom: 10px;">for the completion of</p>
            <p style="color:#ffcc00; font-weight:bold; font-size: 1.2rem; margin-bottom: 10px;">Cybersecurity Fundamentals Guided Learning with Capstone | 3Q September2025</p>
            <p style="color:#ccc; font-size: 0.9rem; margin-bottom: 5px;">(PLAN-3FF96D9FF41A)</p>
            <p style="color:#ccc; font-size: 0.9rem; margin-bottom: 30px;">According to the Your Learning Builder - Plans system of record.</p>
            <h3 style="color:#fff; font-size: 2rem; font-family:'Orbitron'; margin-bottom: 10px;">IBM SkillsBuild</h3>
            <p style="color:#ffcc00; font-family: monospace;">Completion date: 30 Sep 2025 (GMT)</p>
        </div>
    `
};

plaques.forEach(plaque => {
    plaque.addEventListener('click', () => {
        const type = plaque.getAttribute('data-cert');
        modalContent.innerHTML = certData[type];
        modal.classList.remove('hidden');
    });
});

closeModal.addEventListener('click', () => {
    modal.classList.add('hidden');
});


// 8. Three.js Volumetric Particle Background
const canvas = document.getElementById('bg-canvas');
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x050814, 0.001);

const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);

const camera3D = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 2000);
camera3D.position.z = 500;

// Particles
const geometry = new THREE.BufferGeometry();
const particlesCount = 5000;
const posArray = new Float32Array(particlesCount * 3);

for(let i = 0; i < particlesCount * 3; i++) {
    posArray[i] = (Math.random() - 0.5) * 3000;
}

geometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

const material = new THREE.PointsMaterial({
    size: 2,
    color: 0x00f3ff,
    transparent: true,
    opacity: 0.8,
    blending: THREE.AdditiveBlending
});

const particlesMesh = new THREE.Points(geometry, material);
scene.add(particlesMesh);

// Ambient Lights
const pointLight = new THREE.PointLight(0x00f3ff, 2, 1000);
pointLight.position.set(0,0,0);
scene.add(pointLight);

// Animation Loop for WebGL
const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);
    const elapsedTime = clock.getElapsedTime();
    
    // Rotate particles
    particlesMesh.rotation.y = elapsedTime * 0.05;
    particlesMesh.rotation.x = elapsedTime * 0.02;
    
    // Move particles based on DOM Scroll mapping roughly to Z
    // As User moves forward in Z (max 15000 in DOM), we move camera3D z slightly
    camera3D.position.z = 500 - (currentZ * 0.02);
    
    renderer.render(scene, camera3D);
}

animate();

// Resize Handler
window.addEventListener('resize', () => {
    camera3D.aspect = window.innerWidth / window.innerHeight;
    camera3D.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});
