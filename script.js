// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeTerminal();
    createParticles();
    startUptime();
    animateDataStreams();
    addRandomGlitches();
    addKeyboardEffects();
    initializeAudio();
});

// Terminal Initialization
function initializeTerminal() {
    console.log('%c⚡ BINANCE XBT TERMINAL INITIALIZED ⚡', 'color: #ffff00; font-size: 20px; font-weight: bold;');

    // Add boot sequence
    const bootSequence = [
        'SYSTEM BOOT...',
        'LOADING ENCRYPTION KEYS...',
        'CONNECTING TO BLOCKCHAIN...',
        'VERIFYING CREDENTIALS...',
        'ACCESS GRANTED',
        'WELCOME TO BINANCE XBT TERMINAL'
    ];

    let delay = 0;
    bootSequence.forEach((message, index) => {
        setTimeout(() => {
            console.log(`%c${message}`, 'color: #ffff00; font-family: monospace;');
        }, delay);
        delay += 500;
    });
}

// Create Floating Particles
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 30;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';

        // Random positioning
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 10 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';

        // Random size
        const size = Math.random() * 3 + 1;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';

        particlesContainer.appendChild(particle);
    }
}

// Uptime Counter
function startUptime() {
    const uptimeElement = document.getElementById('uptime');
    let seconds = 0;

    setInterval(() => {
        seconds++;
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;

        uptimeElement.textContent =
            String(hours).padStart(2, '0') + ':' +
            String(minutes).padStart(2, '0') + ':' +
            String(secs).padStart(2, '0');
    }, 1000);
}

// Animate Data Streams
function animateDataStreams() {
    const streamLeft = document.getElementById('streamLeft');
    const streamRight = document.getElementById('streamRight');

    const generateHexData = () => {
        const lines = [];
        for (let i = 0; i < 50; i++) {
            const hex = Array(8).fill(0).map(() =>
                Math.random().toString(16).substring(2, 4).toUpperCase()
            ).join(' ');
            lines.push(hex);
        }
        return lines.join('<br>');
    };

    const generateBinaryData = () => {
        const lines = [];
        const prefixes = [
            'HASH:', 'KEY:', 'ADDR:', 'SIGN:', 'LOCK:',
            'NODE:', 'PEER:', 'SYNC:', 'BLOCK:', 'TX:'
        ];

        for (let i = 0; i < 50; i++) {
            const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
            const binary = Array(8).fill(0).map(() =>
                Math.floor(Math.random() * 2)
            ).join('');
            lines.push(`${prefix} ${binary}`);
        }
        return lines.join('<br>');
    };

    streamLeft.innerHTML = generateHexData();
    streamRight.innerHTML = generateBinaryData();

    // Update data streams periodically
    setInterval(() => {
        streamLeft.innerHTML = generateHexData();
    }, 3000);

    setInterval(() => {
        streamRight.innerHTML = generateBinaryData();
    }, 3500);
}

// Random Screen Glitches
function addRandomGlitches() {
    setInterval(() => {
        if (Math.random() > 0.95) {
            document.body.style.transform = `translate(${Math.random() * 4 - 2}px, ${Math.random() * 4 - 2}px)`;

            setTimeout(() => {
                document.body.style.transform = 'translate(0, 0)';
            }, 50);
        }
    }, 100);

    // Random color glitch
    setInterval(() => {
        if (Math.random() > 0.98) {
            const elements = document.querySelectorAll('.main-box, .logo-box, .alert-box');
            elements.forEach(el => {
                el.style.borderColor = '#ff00ff';
                el.style.boxShadow = '0 0 30px rgba(255, 0, 255, 0.5)';

                setTimeout(() => {
                    el.style.borderColor = '#ffff00';
                    el.style.boxShadow = '0 0 30px rgba(255, 255, 0, 0.3)';
                }, 100);
            });
        }
    }, 2000);

    // Text scramble effect
    setInterval(() => {
        if (Math.random() > 0.97) {
            scrambleText();
        }
    }, 3000);
}

// Scramble Text Effect
function scrambleText() {
    const systemStatus = document.getElementById('systemStatus');
    const originalText = systemStatus.textContent;
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*';
    let iterations = 0;

    const scrambleInterval = setInterval(() => {
        systemStatus.textContent = systemStatus.textContent
            .split('')
            .map((char, index) => {
                if (index < iterations) {
                    return originalText[index];
                }
                return chars[Math.floor(Math.random() * chars.length)];
            })
            .join('');

        if (iterations >= originalText.length) {
            clearInterval(scrambleInterval);
        }

        iterations += 1/3;
    }, 30);
}

// Keyboard Effects
function addKeyboardEffects() {
    let konamiCode = [];
    const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

    document.addEventListener('keydown', (e) => {
        konamiCode.push(e.key);
        konamiCode.splice(-konamiSequence.length - 1, konamiCode.length - konamiSequence.length);

        if (konamiCode.join('').includes(konamiSequence.join(''))) {
            activateEasterEgg();
            konamiCode = [];
        }

        // Random glitch on any key press
        if (Math.random() > 0.8) {
            triggerGlitchEffect();
        }
    });
}

// Easter Egg Activation
function activateEasterEgg() {
    const message = document.querySelector('.message');
    const originalText = message.innerHTML;

    message.innerHTML = '🚀<br>UNLOCKED!';
    message.style.color = '#00ff00';
    message.style.textShadow = '0 0 20px #00ff00, 0 0 40px #00ff00';

    // Crazy color animation
    let hue = 0;
    const colorInterval = setInterval(() => {
        document.documentElement.style.setProperty('--primary-color', `hsl(${hue}, 100%, 50%)`);
        hue += 10;
    }, 50);

    setTimeout(() => {
        clearInterval(colorInterval);
        document.documentElement.style.setProperty('--primary-color', '#ffff00');
        message.innerHTML = originalText;
        message.style.color = '';
        message.style.textShadow = '';
    }, 5000);

    console.log('%c🎉 EASTER EGG ACTIVATED! 🎉', 'color: #00ff00; font-size: 24px; font-weight: bold;');
}

// Trigger Manual Glitch Effect
function triggerGlitchEffect() {
    const glitchElements = document.querySelectorAll('.glitch-text');
    glitchElements.forEach(el => {
        el.style.animation = 'none';
        setTimeout(() => {
            el.style.animation = '';
        }, 10);
    });
}

// Matrix Rain Effect (Alternative)
function createMatrixRain() {
    const canvas = document.createElement('canvas');
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '1';
    canvas.style.opacity = '0.1';
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const chars = '01アイウエオカキクケコサシスセソタチツテト';
    const fontSize = 14;
    const columns = canvas.width / fontSize;
    const drops = [];

    for (let i = 0; i < columns; i++) {
        drops[i] = 1;
    }

    function draw() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = '#ffff00';
        ctx.font = fontSize + 'px monospace';

        for (let i = 0; i < drops.length; i++) {
            const text = chars[Math.floor(Math.random() * chars.length)];
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);

            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }
    }

    setInterval(draw, 50);
}

// Audio Effects
function initializeAudio() {
    const audioToggle = document.getElementById('audioToggle');
    let audioEnabled = false;
    let audioContext;
    let oscillator;

    audioToggle.addEventListener('click', () => {
        audioEnabled = !audioEnabled;

        if (audioEnabled) {
            audioToggle.style.textShadow = '0 0 20px #ffff00';
            startAmbientSound();
        } else {
            audioToggle.style.textShadow = '';
            stopAmbientSound();
        }
    });

    function startAmbientSound() {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
        oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(55, audioContext.currentTime); // Low hum
        gainNode.gain.setValueAtTime(0.01, audioContext.currentTime);

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        oscillator.start();

        // Random beeps
        setInterval(() => {
            if (audioEnabled && Math.random() > 0.9) {
                playBeep();
            }
        }, 2000);
    }

    function stopAmbientSound() {
        if (oscillator) {
            oscillator.stop();
            oscillator = null;
        }
        if (audioContext) {
            audioContext.close();
            audioContext = null;
        }
    }

    function playBeep() {
        if (!audioContext) return;

        const beep = audioContext.createOscillator();
        const beepGain = audioContext.createGain();

        beep.type = 'square';
        beep.frequency.setValueAtTime(800, audioContext.currentTime);
        beepGain.gain.setValueAtTime(0.05, audioContext.currentTime);
        beepGain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);

        beep.connect(beepGain);
        beepGain.connect(audioContext.destination);

        beep.start();
        beep.stop(audioContext.currentTime + 0.1);
    }
}

// Mouse Trail Effect
document.addEventListener('mousemove', (e) => {
    if (Math.random() > 0.95) {
        const trail = document.createElement('div');
        trail.style.position = 'fixed';
        trail.style.left = e.clientX + 'px';
        trail.style.top = e.clientY + 'px';
        trail.style.width = '4px';
        trail.style.height = '4px';
        trail.style.background = '#ffff00';
        trail.style.borderRadius = '50%';
        trail.style.pointerEvents = 'none';
        trail.style.zIndex = '999';
        trail.style.boxShadow = '0 0 10px #ffff00';
        document.body.appendChild(trail);

        setTimeout(() => {
            trail.style.transition = 'opacity 0.5s, transform 0.5s';
            trail.style.opacity = '0';
            trail.style.transform = 'scale(0)';

            setTimeout(() => {
                trail.remove();
            }, 500);
        }, 10);
    }
});

// Window Resize Handler
window.addEventListener('resize', () => {
    // Recreate particles on resize
    const particlesContainer = document.getElementById('particles');
    particlesContainer.innerHTML = '';
    createParticles();
});

// Visibility Change Handler
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        console.log('%cTERMINAL SUSPENDED', 'color: #ffff00; font-family: monospace;');
    } else {
        console.log('%cTERMINAL RESUMED', 'color: #ffff00; font-family: monospace;');
        scrambleText();
    }
});

// Performance Monitor
setInterval(() => {
    const fps = Math.floor(Math.random() * 10 + 55); // Simulated FPS
    const memory = Math.floor(Math.random() * 100 + 400); // Simulated memory usage

    console.log(`%cFPS: ${fps} | Memory: ${memory}MB`, 'color: #ffff00; font-size: 10px; font-family: monospace;');
}, 5000);

// Export functions for external use
window.BinanceXBT = {
    scrambleText,
    triggerGlitchEffect,
    activateEasterEgg,
    createMatrixRain
};

console.log('%c💡 TIP: Try the Konami Code (↑↑↓↓←→←→BA) for a surprise!', 'color: #00ff00; font-size: 12px;');
