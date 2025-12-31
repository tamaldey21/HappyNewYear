// Global variables
let scene, camera, renderer, stars, fireworks = [];
let userName = '';
let particleSystem = null;
let particles = [];

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    initializeNameInput();
});

// Name Input Page
function initializeNameInput() {
    const startBtn = document.getElementById('startBtn');
    const userNameInput = document.getElementById('userName');
    
    startBtn.addEventListener('click', () => {
        userName = userNameInput.value.trim() || 'Friend';
        if (userName) {
            startCelebration();
        }
    });
    
    userNameInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            userName = userNameInput.value.trim() || 'Friend';
            if (userName) {
                startCelebration();
            }
        }
    });
}

function startCelebration() {
    const nameInputPage = document.getElementById('nameInputPage');
    const page2 = document.getElementById('page2');
    
    nameInputPage.classList.remove('active');
    page2.classList.add('active');
    
    // Initialize Page 2 features
    initSnowflakes();
    initCardAnimations();
    
    // Setup navigation
    setupNavigation();
    
    // Initialize Page 3 features
    initParticleSystem();
    displayOutro();
}

function setupNavigation() {
    const nextBtn = document.getElementById('nextToPage3');
    
    nextBtn.addEventListener('click', () => {
        const page2 = document.getElementById('page2');
        const page3 = document.getElementById('page3');
        
        page2.classList.remove('active');
        page3.classList.add('active');
        
        // Trigger particle burst when entering page 3
        setTimeout(() => {
            createParticleBurst();
            setTimeout(() => createParticleBurst(), 500);
            setTimeout(() => createParticleBurst(), 1000);
        }, 500);
    });
}

// Snowflakes Animation
function initSnowflakes() {
    const snowflakesContainer = document.querySelector('.snowflakes');
    const snowflakeSymbols = ['❄', '❅', '❆', '✻', '✼', '❉'];
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const snowflake = document.createElement('div');
            snowflake.className = 'snowflake';
            snowflake.textContent = snowflakeSymbols[Math.floor(Math.random() * snowflakeSymbols.length)];
            snowflake.style.left = Math.random() * 100 + '%';
            snowflake.style.animationDuration = (Math.random() * 3 + 2) + 's';
            snowflake.style.animationDelay = Math.random() * 2 + 's';
            snowflakesContainer.appendChild(snowflake);
            
            // Remove snowflake after animation
            setTimeout(() => {
                if (snowflake.parentNode) {
                    snowflake.parentNode.removeChild(snowflake);
                }
            }, 10000);
        }, i * 200);
    }
    
    // Continuously add new snowflakes
    setInterval(() => {
        if (document.getElementById('page2').classList.contains('active')) {
            const snowflake = document.createElement('div');
            snowflake.className = 'snowflake';
            snowflake.textContent = snowflakeSymbols[Math.floor(Math.random() * snowflakeSymbols.length)];
            snowflake.style.left = Math.random() * 100 + '%';
            snowflake.style.animationDuration = (Math.random() * 3 + 2) + 's';
            snowflake.style.animationDelay = '0s';
            snowflakesContainer.appendChild(snowflake);
            
            setTimeout(() => {
                if (snowflake.parentNode) {
                    snowflake.parentNode.removeChild(snowflake);
                }
            }, 10000);
        }
    }, 500);
}

// Card Animations (handled by CSS, but keeping function for potential future enhancements)
function initCardAnimations() {
    // Make tree decorations more realistic with continuous animations
    const ornaments = document.querySelectorAll('.ornament');
    ornaments.forEach((ornament, index) => {
        setInterval(() => {
            ornament.style.transform = `scale(${1 + Math.random() * 0.3})`;
            ornament.style.opacity = 0.7 + Math.random() * 0.3;
        }, 1000 + index * 200);
    });
    
    // Make star twinkle more realistically
    const star = document.querySelector('.star-top');
    if (star) {
        setInterval(() => {
            star.style.opacity = 0.7 + Math.random() * 0.3;
            star.style.transform = `translateX(-50%) scale(${1 + Math.random() * 0.2})`;
        }, 500);
    }
    
    // Add realistic tree sway
    const tree = document.querySelector('.christmas-tree');
    if (tree) {
        let swayDirection = 1;
        setInterval(() => {
            swayDirection *= -1;
            tree.style.transform = `rotate(${swayDirection * 2}deg)`;
        }, 2000);
    }
}

// 3D New Year Night Scene (kept for potential future use)
function init3DScene() {
    const container = document.getElementById('scene3D');
    
    // Scene setup
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);
    
    camera.position.z = 50;
    
    // Create stars
    createStars();
    
    // Create city skyline
    createCitySkyline();
    
    // Create moon
    createMoon();
    
    // Create fireworks
    createFireworks();
    
    // Handle window resize
    window.addEventListener('resize', onWindowResize);
    
    // Start animation loop
    animate3D();
}

function createStars() {
    const starsGeometry = new THREE.BufferGeometry();
    const starsMaterial = new THREE.PointsMaterial({
        color: 0xffffff,
        size: 0.5,
        transparent: true,
        opacity: 0.8
    });
    
    const starsVertices = [];
    for (let i = 0; i < 10000; i++) {
        const x = (Math.random() - 0.5) * 2000;
        const y = (Math.random() - 0.5) * 2000;
        const z = (Math.random() - 0.5) * 2000;
        starsVertices.push(x, y, z);
    }
    
    starsGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starsVertices, 3));
    stars = new THREE.Points(starsGeometry, starsMaterial);
    scene.add(stars);
}

function createCitySkyline() {
    const buildings = new THREE.Group();
    
    for (let i = 0; i < 50; i++) {
        const width = Math.random() * 3 + 1;
        const height = Math.random() * 20 + 5;
        const depth = Math.random() * 3 + 1;
        
        const geometry = new THREE.BoxGeometry(width, height, depth);
        const material = new THREE.MeshBasicMaterial({
            color: new THREE.Color().setHSL(0.6, 0.3, Math.random() * 0.3 + 0.1)
        });
        
        const building = new THREE.Mesh(geometry, material);
        building.position.x = (i - 25) * 4;
        building.position.y = height / 2 - 15;
        building.position.z = -30;
        
        // Add windows
        for (let j = 0; j < Math.floor(height / 2); j++) {
            for (let k = 0; k < 2; k++) {
                if (Math.random() > 0.3) {
                    const windowGeometry = new THREE.PlaneGeometry(0.3, 0.3);
                    const windowMaterial = new THREE.MeshBasicMaterial({
                        color: Math.random() > 0.5 ? 0xffff00 : 0xffffff,
                        emissive: Math.random() > 0.5 ? 0xffff00 : 0xffffff,
                        emissiveIntensity: 0.5
                    });
                    const window = new THREE.Mesh(windowGeometry, windowMaterial);
                    window.position.set(
                        (k - 0.5) * width * 0.6,
                        j * 2 - height / 2 + 1,
                        depth / 2 + 0.01
                    );
                    building.add(window);
                }
            }
        }
        
        buildings.add(building);
    }
    
    scene.add(buildings);
}

function createMoon() {
    const moonGeometry = new THREE.SphereGeometry(5, 32, 32);
    const moonMaterial = new THREE.MeshBasicMaterial({
        color: 0xffffaa,
        emissive: 0xffffaa,
        emissiveIntensity: 0.3
    });
    const moon = new THREE.Mesh(moonGeometry, moonMaterial);
    moon.position.set(30, 20, -50);
    scene.add(moon);
}

function createFireworks() {
    setInterval(() => {
        if (Math.random() > 0.6) {
            launchFirework();
        }
    }, 3000);
}

function launchFirework() {
    const firework = {
        x: (Math.random() - 0.5) * 80,
        y: -20,
        z: -30,
        velocity: Math.random() * 2 + 3,
        particles: [],
        exploded: false,
        particleMeshes: []
    };
    
    const explode = () => {
        if (firework.exploded) return;
        firework.exploded = true;
        
        const color = new THREE.Color().setHSL(Math.random(), 1, 0.5);
        
        for (let i = 0; i < 80; i++) {
            const angle = (Math.PI * 2 * i) / 80;
            const speed = Math.random() * 2 + 1;
            
            const particleGeometry = new THREE.SphereGeometry(0.1, 8, 8);
            const particleMaterial = new THREE.MeshBasicMaterial({
                color: color,
                emissive: color,
                emissiveIntensity: 1
            });
            
            const particle = new THREE.Mesh(particleGeometry, particleMaterial);
            particle.position.set(firework.x, firework.y, firework.z);
            
            particle.userData = {
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed + Math.random() * 2,
                vz: (Math.random() - 0.5) * speed,
                life: 1.0
            };
            
            scene.add(particle);
            firework.particleMeshes.push(particle);
        }
    };
    
    const update = () => {
        if (!firework.exploded && firework.y < 10) {
            firework.y += firework.velocity;
            return true;
        } else {
            if (!firework.exploded) {
                explode();
            }
            
            firework.particleMeshes.forEach(particle => {
                const data = particle.userData;
                particle.position.x += data.vx;
                particle.position.y += data.vy;
                particle.position.z += data.vz;
                data.vy -= 0.05; // gravity
                data.life -= 0.015;
                
                particle.material.opacity = data.life;
                particle.scale.setScalar(data.life);
            });
            
            firework.particleMeshes = firework.particleMeshes.filter(p => {
                if (p.userData.life <= 0) {
                    scene.remove(p);
                    p.geometry.dispose();
                    p.material.dispose();
                    return false;
                }
                return true;
            });
            
            return firework.particleMeshes.length > 0;
        }
    };
    
    firework.update = update;
    fireworks.push(firework);
}

function animate3D() {
    requestAnimationFrame(animate3D);
    
    // Rotate stars
    if (stars) {
        stars.rotation.y += 0.0005;
    }
    
    // Update fireworks
    fireworks = fireworks.filter(fw => fw.update());
    
    renderer.render(scene, camera);
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

// Exploding Typography
function initExplodingTypography() {
    const chars = document.querySelectorAll('.char:not(.space)');
    
    setTimeout(() => {
        // First explosion
        chars.forEach((char, index) => {
            setTimeout(() => {
                explodeChar(char, true);
            }, index * 80);
        });
        
        // Second explosion after first settles
        setTimeout(() => {
            chars.forEach((char, index) => {
                setTimeout(() => {
                    explodeChar(char, false);
                }, index * 50);
            });
        }, chars.length * 80 + 1000);
    }, 500);
}

function explodeChar(char, isFirst) {
    const rect = char.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const distance = isFirst ? 150 : 80;
    const scale = isFirst ? 2 : 1.3;
    
    char.style.transform = `translate(${Math.random() * distance * 2 - distance}px, ${Math.random() * distance * 2 - distance}px) scale(${scale}) rotate(${Math.random() * 360}deg)`;
    char.style.transition = 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)';
    
    setTimeout(() => {
        char.style.transform = 'translate(0, 0) scale(1) rotate(0deg)';
        char.style.transition = 'all 1s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
    }, 600);
    
    // Add sparkle effect
    createSparkle(centerX, centerY);
}

function createSparkle(x, y) {
    const colors = ['#00ffff', '#ff00ff', '#ffff00', '#00ff00'];
    
    for (let i = 0; i < 15; i++) {
        const sparkle = document.createElement('div');
        sparkle.style.position = 'fixed';
        sparkle.style.left = x + 'px';
        sparkle.style.top = y + 'px';
        sparkle.style.width = Math.random() * 4 + 3 + 'px';
        sparkle.style.height = sparkle.style.width;
        sparkle.style.background = colors[Math.floor(Math.random() * colors.length)];
        sparkle.style.borderRadius = '50%';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.boxShadow = `0 0 ${Math.random() * 10 + 5}px ${sparkle.style.background}`;
        sparkle.style.zIndex = '1000';
        document.body.appendChild(sparkle);
        
        const angle = (Math.PI * 2 * i) / 15;
        const distance = Math.random() * 60 + 40;
        const targetX = x + Math.cos(angle) * distance;
        const targetY = y + Math.sin(angle) * distance;
        
        sparkle.animate([
            { transform: 'translate(0, 0) scale(1)', opacity: 1 },
            { transform: `translate(${targetX - x}px, ${targetY - y}px) scale(0)`, opacity: 0 }
        ], {
            duration: Math.random() * 500 + 800,
            easing: 'ease-out'
        }).onfinish = () => sparkle.remove();
    }
}

// Particle System
function initParticleSystem() {
    const canvas = document.getElementById('particleCanvas');
    const ctx = canvas.getContext('2d');
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    // Create particles
    for (let i = 0; i < 200; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 2,
            vy: (Math.random() - 0.5) * 2,
            size: Math.random() * 3 + 1,
            life: Math.random(),
            color: `hsl(${Math.random() * 360}, 100%, 50%)`
        });
    }
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach((particle, index) => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            particle.vx *= 0.99;
            particle.vy *= 0.99;
            
            if (particle.decay) {
                particle.life -= particle.decay;
            } else {
                particle.life += 0.01;
            }
            
            if (particle.life <= 0) {
                particles.splice(index, 1);
                return;
            }
            
            if (!particle.decay) {
                if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
                if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;
            }
            
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            ctx.fillStyle = particle.color;
            ctx.globalAlpha = particle.decay ? particle.life : (Math.sin(particle.life) * 0.5 + 0.5);
            ctx.fill();
            
            // Add glow effect
            ctx.shadowBlur = 10;
            ctx.shadowColor = particle.color;
            ctx.fill();
            ctx.shadowBlur = 0;
        });
        
        requestAnimationFrame(animate);
    }
    
    animate();
}

function createParticleBurst() {
    const canvas = document.getElementById('particleCanvas');
    if (!canvas) return;
    
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    
    // Create burst particles
    for (let i = 0; i < 300; i++) {
        const angle = (Math.PI * 2 * i) / 300 + (Math.random() - 0.5) * 0.5;
        const speed = Math.random() * 8 + 4;
        const particle = {
            x: centerX + (Math.random() - 0.5) * 50,
            y: centerY + (Math.random() - 0.5) * 50,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            size: Math.random() * 5 + 2,
            life: 1,
            decay: Math.random() * 0.02 + 0.015,
            color: `hsl(${Math.random() * 60 + 300}, 100%, ${Math.random() * 30 + 50}%)`
        };
        
        particles.push(particle);
    }
}

// Display Outro
function displayOutro() {
    // Set the name immediately (will be shown when page 3 is active)
    const displayName = document.getElementById('displayName');
    if (displayName) {
        displayName.textContent = userName || 'Friend';
    }
    
    // Animate greeting card when page 3 becomes active
    const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
                const page3 = document.getElementById('page3');
                if (page3 && page3.classList.contains('active')) {
                    // Initialize floating elements
                    initFloatingElements();
                    
                    // Trigger particle burst
                    setTimeout(() => {
                        createParticleBurst();
                        setTimeout(() => createParticleBurst(), 500);
                        setTimeout(() => createParticleBurst(), 1000);
                    }, 500);
                }
            }
        });
    });
    
    const page3 = document.getElementById('page3');
    if (page3) {
        observer.observe(page3, { attributes: true });
    }
}

// Initialize floating hearts and stars
function initFloatingElements() {
    const heartsContainer = document.querySelector('.floating-hearts');
    const starsContainer = document.querySelector('.floating-stars');
    
    if (!heartsContainer || !starsContainer) return;
    
    // Create multiple floating hearts
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            createFloatingHeart(heartsContainer);
        }, i * 2000);
    }
    
    // Create multiple floating stars
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            createFloatingStar(starsContainer);
        }, i * 2500);
    }
    
    // Continuously add new elements
    setInterval(() => {
        if (document.getElementById('page3').classList.contains('active')) {
            createFloatingHeart(heartsContainer);
            createFloatingStar(starsContainer);
        }
    }, 3000);
}

function createFloatingHeart(container) {
    const heart = document.createElement('div');
    heart.textContent = '💖';
    heart.style.position = 'absolute';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.fontSize = (Math.random() * 1.5 + 1.5) + 'rem';
    heart.style.animation = `floatHeart ${Math.random() * 3 + 6}s ease-in-out infinite`;
    heart.style.opacity = '0.6';
    heart.style.zIndex = '2';
    container.appendChild(heart);
    
    setTimeout(() => {
        if (heart.parentNode) {
            heart.parentNode.removeChild(heart);
        }
    }, 10000);
}

function createFloatingStar(container) {
    const star = document.createElement('div');
    star.textContent = '⭐';
    star.style.position = 'absolute';
    star.style.left = Math.random() * 100 + '%';
    star.style.fontSize = (Math.random() * 1 + 1) + 'rem';
    star.style.animation = `floatStar ${Math.random() * 4 + 8}s ease-in-out infinite`;
    star.style.opacity = '0.5';
    star.style.zIndex = '2';
    container.appendChild(star);
    
    setTimeout(() => {
        if (star.parentNode) {
            star.parentNode.removeChild(star);
        }
    }, 12000);
}

// Handle window resize for particle canvas
window.addEventListener('resize', () => {
    const canvas = document.getElementById('particleCanvas');
    if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
});

