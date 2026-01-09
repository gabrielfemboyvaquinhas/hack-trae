const output = document.getElementById('output');
const input = document.getElementById('command-input');
const promptText = document.querySelector('.prompt');

/* --- GAME DATA --- */
const fileSystem = {
    'readme.txt': 'Goal: Infiltrate the TRAE AI CORE.\nHint: Use "scan" to identify targets on the global network.',
    'security.log': 'WARNING: Unauthorized access attempt detected from IP 192.168.0.X',
    'passwords.enc': 'ENCRYPTED FILE. NEED DECRYPTION KEY. Try "decrypt" command.',
    'targets.list': 'TRAE_CORE [LOCKED]\nNODE_ALPHA [OPEN]\nNODE_BETA [OPEN]'
};

const commands = {
    'help': 'Available commands: help, clear, ls, cat [file], scan, hack, decrypt, trace, whoami, date',
    'clear': () => { output.innerHTML = ''; return ''; },
    'ls': () => Object.keys(fileSystem).join('    '),
    'whoami': 'guest',
    'date': () => new Date().toString(),
    'scan': () => {
        rotateGlobeFast();
        return 'Scanning global network...\n[+] Node Alpha found (Lat: 40.7128, Lon: -74.0060)\n[+] Node Beta found (Lat: 35.6895, Lon: 139.6917)\n[!] TRAE_CORE location masking detected.';
    },
    'trace': () => {
        return 'Tracing signal origin... \n[>>>] Signal bouncing from Server A -> Server B -> ???\n[!] Trace failed. Connection encrypted.';
    },
    'decrypt': () => {
        startMatrixRain();
        return 'Decryption sequence initiated... Brute forcing 256-bit key...';
    },
    'hack': (args) => {
        if (!args || args.length === 0) return 'Usage: hack [target]';
        if (args[0] === 'trae_core') {
            return runHackingSequence();
        }
        return `Target '${args[0]}' not found or not vulnerable. Try exploring more.`;
    },
    'cat': (args) => {
        if (args.length === 0) return 'Usage: cat [filename]';
        if (fileSystem[args[0]]) return fileSystem[args[0]];
        return `File '${args[0]}' not found.`;
    }
};

let hackingInProgress = false;

/* --- TERMINAL LOGIC --- */
function printLine(text, className = '') {
    const div = document.createElement('div');
    div.className = 'log-entry ' + className;
    div.textContent = text;
    output.appendChild(div);
    output.scrollTop = output.scrollHeight;
}

function processCommand(cmdInput) {
    const trimmed = cmdInput.trim();
    if (!trimmed) return;

    printLine(promptText.textContent + ' ' + trimmed);

    const parts = trimmed.split(' ');
    const cmd = parts[0].toLowerCase();
    const args = parts.slice(1);

    if (commands.hasOwnProperty(cmd)) {
        const response = commands[cmd];
        if (typeof response === 'function') {
            const result = response(args);
            if (result) printLine(result);
        } else {
            printLine(response);
        }
    } else {
        printLine(`Command not found: ${cmd}`, 'error');
    }
}

async function runHackingSequence() {
    hackingInProgress = true;
    input.disabled = true;

    // Trigger Visual Effects
    globeMaterial.color.setHex(0xff0000); // Turn globe red
    const steps = [
        'Initiating handshake...',
        'Bypassing firewall...',
        'Injecting payload...',
        'Accessing root...',
        'Downloading data...'
    ];

    for (const step of steps) {
        printLine(step, 'warning');
        await new Promise(r => setTimeout(r, 800));
    }

    hackingInProgress = false;
    input.disabled = false;
    input.focus();
    globeMaterial.color.setHex(0x4af626); // Reset globe color
    return 'HACK COMPLETED. WELCOME TO TRAE AI CORE, ADMIN.';
}

function startMatrixRain() {
    // Placeholder for matrix rain effect (could be expanded)
    let count = 0;
    const interval = setInterval(() => {
        printLine(`[${Math.random().toString(36).substring(7)}] DECRYPTING... ${count}%`, 'success');
        count += 10;
        if (count > 100) {
            clearInterval(interval);
            printLine('DECRYPTION COMPLETE. KEY FOUND: T_R_A_E_2_0_2_5', 'success');
        }
    }, 200);
}

// Event Listeners
input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        processCommand(input.value);
        input.value = '';
    }
});

// Initial boot sequence
window.onload = async () => {
    initGlobe();
    animateGlobe();

    const bootLines = [
        'Inicializando Interface TRAE SERVIDOR...',
        'Carregando módulos do kernel...',
        'Montando sistemas de arquivos...',
        'Estabelecendo Link de Satélite...',
        'Conectado.'
    ];

    for (const line of bootLines) {
        printLine(line);
        await new Promise(r => setTimeout(r, 500));
    }

    printLine('Type "help" to see available commands.', 'success');
    input.focus();
};

document.addEventListener('click', () => {
    if (!hackingInProgress) input.focus();
});


/* --- THREE.JS GLOBE VISUALIZER --- */
let scene, camera, renderer, globe, globeMaterial;
let rotationSpeed = 0.002;

function initGlobe() {
    const container = document.getElementById('globe-canvas');
    const width = container.clientWidth;
    const height = container.clientHeight;

    scene = new THREE.Scene();

    // Camera
    camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 15;

    // Renderer
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    // Globe (Sphere with Wireframe)
    const geometry = new THREE.IcosahedronGeometry(5, 2);
    globeMaterial = new THREE.MeshBasicMaterial({
        color: 0x4af626,
        wireframe: true,
        transparent: true,
        opacity: 0.8
    });
    globe = new THREE.Mesh(geometry, globeMaterial);
    scene.add(globe);

    // Add some random particles/satellites
    const starsGeometry = new THREE.BufferGeometry();
    const starsCount = 200;
    const posArray = new Float32Array(starsCount * 3);

    for (let i = 0; i < starsCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 30; // Spread stars around
    }

    starsGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const starsMaterial = new THREE.PointsMaterial({
        size: 0.05,
        color: 0x4af626,
        transparent: true,
        opacity: 0.5
    });
    const starMesh = new THREE.Points(starsGeometry, starsMaterial);
    scene.add(starMesh);

    // Resize handler
    window.addEventListener('resize', () => {
        const w = container.clientWidth;
        const h = container.clientHeight;
        renderer.setSize(w, h);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
    });
}

function animateGlobe() {
    requestAnimationFrame(animateGlobe);

    globe.rotation.y += rotationSpeed;
    globe.rotation.x += rotationSpeed * 0.5;

    // Update lat/lon display with random "noise" to simulate tracking
    if (Math.random() > 0.8) {
        document.getElementById('lat-display').textContent = (Math.random() * 90).toFixed(4);
        document.getElementById('lon-display').textContent = (Math.random() * 180).toFixed(4);
    }

    renderer.render(scene, camera);
}

function rotateGlobeFast() {
    // Spin faster temporarily when scanning
    const originalSpeed = rotationSpeed;
    rotationSpeed = 0.05;
    setTimeout(() => {
        rotationSpeed = originalSpeed;
    }, 2000);
}
