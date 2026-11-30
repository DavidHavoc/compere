/**
 * COMPERO — Scale Comparison Application
 */

// ============================================
// Reference Objects Database
// ============================================

const referenceObjects = [
    { name: "Proton", size: 8.4e-16, icon: "⚛️", category: "Subatomic", shape: "sphere" },
    { name: "Hydrogen Atom", size: 1.2e-10, icon: "🔵", category: "Subatomic", shape: "sphere" },
    { name: "DNA Helix Width", size: 2e-9, icon: "🧬", category: "Microscopic", shape: "cylinder" },
    { name: "Virus (COVID-19)", size: 1.2e-7, icon: "🦠", category: "Microscopic", shape: "sphere" },
    { name: "Red Blood Cell", size: 7e-6, icon: "🔴", category: "Microscopic", shape: "disc" },
    { name: "Human Hair Width", size: 1e-4, icon: "〰️", category: "Microscopic", shape: "cylinder" },
    { name: "Grain of Sand", size: 5e-4, icon: "🏖️", category: "Small Objects", shape: "sphere" },
    { name: "Grain of Rice", size: 6e-3, icon: "🍚", category: "Small Objects", shape: "capsule" },
    { name: "5-Cent Euro Coin", size: 0.02125, icon: "🪙", category: "Small Objects", shape: "disc" },
    { name: "Golf Ball", size: 0.0427, icon: "⛳", category: "Small Objects", shape: "sphere" },
    { name: "Tennis Ball", size: 0.067, icon: "🎾", category: "Small Objects", shape: "sphere" },
    { name: "10 Euro Bill", size: 0.127, icon: "💶", category: "Small Objects", shape: "flat" },
    { name: "Standard Banana", size: 0.18, icon: "🍌", category: "Small Objects", shape: "capsule" },
    { name: "Basketball", size: 0.24, icon: "🏀", category: "Small Objects", shape: "sphere" },
    { name: "Newborn Baby", size: 0.5, icon: "👶", category: "Human Scale", shape: "capsule" },
    { name: "Guitar", size: 1.0, icon: "🎸", category: "Human Scale", shape: "box" },
    { name: "Average Human", size: 1.7, icon: "🧍", category: "Human Scale", shape: "capsule" },
    { name: "Door", size: 2.1, icon: "🚪", category: "Human Scale", shape: "tall" },
    { name: "African Elephant", size: 3.3, icon: "🐘", category: "Human Scale", shape: "box" },
    { name: "Car", size: 4.5, icon: "🚗", category: "Human Scale", shape: "box" },
    { name: "School Bus", size: 10.7, icon: "🚌", category: "Human Scale", shape: "box" },
    { name: "Blue Whale", size: 30, icon: "🐋", category: "Human Scale", shape: "capsule" },
    { name: "Boeing 747", size: 70.7, icon: "✈️", category: "Large Structures", shape: "box" },
    { name: "Statue of Liberty", size: 93, icon: "🗽", category: "Large Structures", shape: "tall" },
    { name: "Big Ben", size: 96, icon: "🕐", category: "Large Structures", shape: "tall" },
    { name: "Football Field", size: 110, icon: "🏈", category: "Large Structures", shape: "flat" },
    { name: "Great Pyramid of Giza", size: 147, icon: "🔺", category: "Large Structures", shape: "pyramid" },
    { name: "Eiffel Tower", size: 330, icon: "🗼", category: "Large Structures", shape: "tall" },
    { name: "Empire State Building", size: 443, icon: "🏙️", category: "Large Structures", shape: "tall" },
    { name: "Burj Khalifa", size: 828, icon: "🏗️", category: "Large Structures", shape: "tall" },
    { name: "Golden Gate Bridge", size: 2737, icon: "🌉", category: "Geographic", shape: "flat" },
    { name: "Mount Everest", size: 8848, icon: "🏔️", category: "Geographic", shape: "pyramid" },
    { name: "Mariana Trench", size: 10994, icon: "🌊", category: "Geographic", shape: "box" },
    { name: "Manhattan Island", size: 21600, icon: "🏝️", category: "Geographic", shape: "flat" },
    { name: "Mount Olympus (Mars)", size: 21900, icon: "🌋", category: "Geographic", shape: "pyramid" },
    { name: "Moon", size: 3.474e6, icon: "🌙", category: "Planetary", shape: "sphere" },
    { name: "Earth", size: 1.2742e7, icon: "🌍", category: "Planetary", shape: "sphere" },
    { name: "Jupiter", size: 1.3982e8, icon: "🪐", category: "Planetary", shape: "sphere" },
    { name: "Sun", size: 1.3927e9, icon: "☀️", category: "Planetary", shape: "sphere" },
    { name: "Earth-Moon Distance", size: 3.844e8, icon: "🌓", category: "Stellar", shape: "sphere" },
    { name: "Light-Second", size: 2.998e8, icon: "💫", category: "Stellar", shape: "sphere" },
    { name: "Earth-Sun Distance (1 AU)", size: 1.496e11, icon: "🌞", category: "Stellar", shape: "sphere" },
    { name: "Solar System (Neptune)", size: 9e12, icon: "💠", category: "Stellar", shape: "sphere" },
    { name: "Light-Year", size: 9.461e15, icon: "✨", category: "Stellar", shape: "sphere" },
    { name: "Proxima Centauri", size: 4e16, icon: "⭐", category: "Stellar", shape: "sphere" },
    { name: "Milky Way Galaxy", size: 1e21, icon: "🌌", category: "Cosmic", shape: "disc" },
    { name: "Andromeda Distance", size: 2.4e22, icon: "🔭", category: "Cosmic", shape: "sphere" },
    { name: "Observable Universe", size: 8.8e26, icon: "🌐", category: "Cosmic", shape: "sphere" }
];

// ============================================
// Unit Conversion
// ============================================

const unitConversions = {
    mm: 0.001,
    cm: 0.01,
    m: 1,
    km: 1000,
    in: 0.0254,
    ft: 0.3048,
    mi: 1609.34
};

// ============================================
// Application State
// ============================================

const state = {
    dimensions: { length: 1.7, width: 0.5, height: 0.3 },
    currentUnit: 'm',
    maxDimension: 1.7,
    currentReferenceIndex: 16,
    scene: null,
    renderer: null,
    camera: null,
    userMesh: null,
    referenceMesh: null,
    isInitialized: false,
    hasInvalidInput: false
};

// ============================================
// Utility Functions
// ============================================

function toMeters(value, unit) {
    return value * (unitConversions[unit] || 1);
}

function debounce(fn, delay) {
    let timer = null;
    return function (...args) {
        clearTimeout(timer);
        timer = setTimeout(() => fn.apply(this, args), delay);
    };
}

function formatSize(sizeInMeters) {
    const abs = Math.abs(sizeInMeters);
    if (abs >= 9.461e15) return `${(sizeInMeters / 9.461e15).toFixed(2)} ly`;
    if (abs >= 1.496e11) return `${(sizeInMeters / 1.496e11).toFixed(2)} AU`;
    if (abs >= 1e9) return `${(sizeInMeters / 1e9).toFixed(2)} Gm`;
    if (abs >= 1e6) return `${(sizeInMeters / 1e6).toFixed(2)} Mm`;
    if (abs >= 1000) return `${(sizeInMeters / 1000).toFixed(2)} km`;
    if (abs >= 1) return `${sizeInMeters.toFixed(2)} m`;
    if (abs >= 0.01) return `${(sizeInMeters * 100).toFixed(2)} cm`;
    if (abs >= 0.001) return `${(sizeInMeters * 1000).toFixed(2)} mm`;
    if (abs >= 1e-6) return `${(sizeInMeters * 1e6).toFixed(2)} μm`;
    if (abs >= 1e-9) return `${(sizeInMeters * 1e9).toFixed(2)} nm`;
    if (abs >= 1e-12) return `${(sizeInMeters * 1e12).toFixed(2)} pm`;
    return `${(sizeInMeters * 1e15).toFixed(2)} fm`;
}

function formatRatio(ratio) {
    if (ratio >= 1) {
        if (ratio >= 1e6) return ratio.toExponential(1) + '×';
        if (ratio >= 1000) return (ratio / 1000).toFixed(1) + 'k×';
        if (ratio >= 10) return ratio.toFixed(0) + '×';
        return ratio.toFixed(2) + '×';
    } else {
        const inverse = 1 / ratio;
        if (inverse >= 1e6) return '1/' + inverse.toExponential(1);
        if (inverse >= 1000) return '1/' + (inverse / 1000).toFixed(1) + 'k';
        if (inverse >= 10) return '1/' + inverse.toFixed(0);
        return '1/' + inverse.toFixed(2);
    }
}

function findClosestReferences(sizeInMeters) {
    let smallerIndex = -1;
    let largerIndex = referenceObjects.length;
    
    for (let i = 0; i < referenceObjects.length; i++) {
        if (referenceObjects[i].size <= sizeInMeters) {
            smallerIndex = i;
        } else {
            largerIndex = i;
            break;
        }
    }
    return { smallerIndex, largerIndex };
}

// ============================================
// Three.js Initialization
// ============================================

function initThreeJS() {
    const container = document.getElementById('canvas-container');
    const canvas = document.getElementById('main-canvas');
    
    if (!container || !canvas) {
        console.error('Canvas elements not found!');
        return false;
    }
    
    // Get container size
    const rect = container.getBoundingClientRect();
    const width = rect.width || 800;
    const height = rect.height || 500;
    
    try {
        // Create scene
        state.scene = new THREE.Scene();
        state.scene.background = new THREE.Color(0x0a0b0f);
        
        // Create camera
        state.camera = new THREE.PerspectiveCamera(50, width / height, 0.01, 1000);
        state.camera.position.set(6, 4, 6);
        state.camera.lookAt(0, 1, 0);
        
        // Create renderer
        state.renderer = new THREE.WebGLRenderer({ 
            canvas: canvas,
            antialias: true,
            alpha: false
        });
        state.renderer.setSize(width, height);
        state.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        state.renderer.shadowMap.enabled = true;
        
        // Add lights
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
        state.scene.add(ambientLight);
        
        const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
        directionalLight.position.set(5, 10, 7);
        directionalLight.castShadow = true;
        state.scene.add(directionalLight);
        
        const fillLight = new THREE.DirectionalLight(0x6366f1, 0.3);
        fillLight.position.set(-5, 5, -5);
        state.scene.add(fillLight);
        
        // Add grid
        const gridHelper = new THREE.GridHelper(12, 24, 0x333344, 0x222233);
        gridHelper.position.y = 0;
        state.scene.add(gridHelper);
        
        // Ground plane
        const groundGeo = new THREE.PlaneGeometry(20, 20);
        const groundMat = new THREE.MeshStandardMaterial({ 
            color: 0x111118,
            roughness: 0.9
        });
        const ground = new THREE.Mesh(groundGeo, groundMat);
        ground.rotation.x = -Math.PI / 2;
        ground.position.y = -0.01;
        ground.receiveShadow = true;
        state.scene.add(ground);
        
        // Create initial objects
        createUserObject();
        createReferenceObject();
        
        state.isInitialized = true;
        
        // Hide loading overlay
        const loading = document.getElementById('loading-overlay');
        if (loading) loading.style.display = 'none';
        
        // Start render loop
        animate();
        
        return true;
        
    } catch (error) {
        console.error('Three.js initialization failed:', error);
        return false;
    }
}

function createUserObject() {
    // Remove old mesh
    if (state.userMesh) {
        state.scene.remove(state.userMesh);
        state.userMesh.geometry.dispose();
        state.userMesh.material.dispose();
    }
    
    const geometry = new THREE.BoxGeometry(1, 1, 1);
    const material = new THREE.MeshStandardMaterial({
        color: 0x6366f1,
        roughness: 0.4,
        metalness: 0.1
    });
    
    state.userMesh = new THREE.Mesh(geometry, material);
    state.userMesh.castShadow = true;
    state.userMesh.receiveShadow = true;
    
    // Add edges
    const edges = new THREE.EdgesGeometry(geometry);
    const edgeMat = new THREE.LineBasicMaterial({ color: 0xa5b4fc });
    const edgeLines = new THREE.LineSegments(edges, edgeMat);
    state.userMesh.add(edgeLines);
    
    state.scene.add(state.userMesh);
}

function createReferenceObject() {
    if (state.referenceMesh) {
        state.scene.remove(state.referenceMesh);
        state.referenceMesh.geometry.dispose();
        state.referenceMesh.material.dispose();
    }
    
    const ref = referenceObjects[state.currentReferenceIndex];
    let geometry;
    
    switch (ref.shape) {
        case 'sphere':
            geometry = new THREE.SphereGeometry(0.5, 32, 32);
            break;
        case 'capsule':
            geometry = new THREE.CapsuleGeometry(0.25, 0.5, 16, 32);
            break;
        case 'cylinder':
            geometry = new THREE.CylinderGeometry(0.25, 0.25, 1, 32);
            break;
        case 'disc':
            geometry = new THREE.CylinderGeometry(0.5, 0.5, 0.1, 32);
            break;
        case 'tall':
            geometry = new THREE.BoxGeometry(0.3, 1, 0.3);
            break;
        case 'flat':
            geometry = new THREE.BoxGeometry(1, 0.05, 0.5);
            break;
        case 'pyramid':
            geometry = new THREE.ConeGeometry(0.5, 1, 4);
            break;
        default:
            geometry = new THREE.BoxGeometry(0.8, 0.6, 0.5);
    }
    
    const material = new THREE.MeshStandardMaterial({
        color: 0x22d3ee,
        roughness: 0.4,
        metalness: 0.1
    });
    
    state.referenceMesh = new THREE.Mesh(geometry, material);
    state.referenceMesh.castShadow = true;
    state.referenceMesh.receiveShadow = true;
    
    // Add edges
    const edges = new THREE.EdgesGeometry(geometry);
    const edgeMat = new THREE.LineBasicMaterial({ color: 0x67e8f9 });
    const edgeLines = new THREE.LineSegments(edges, edgeMat);
    state.referenceMesh.add(edgeLines);
    
    state.scene.add(state.referenceMesh);
}

// ============================================
// Update Visualization
// ============================================

function updateVisualization() {
    if (!state.isInitialized) {
        if (!initThreeJS()) return;
    }
    
    // Get input values, clamping each dimension to a positive value.
    // NaN, 0, and negatives are treated as invalid and fall back to a
    // small positive default so Math.log10 and divisions stay finite.
    const MIN_DIMENSION = 0.001;
    const rawLength = parseFloat(document.getElementById('length').value);
    const rawWidth = parseFloat(document.getElementById('width').value);
    const rawHeight = parseFloat(document.getElementById('height').value);
    const hasInvalid =
        !(rawLength > 0) || !(rawWidth > 0) || !(rawHeight > 0);
    const length = rawLength > 0 ? rawLength : MIN_DIMENSION;
    const width = rawWidth > 0 ? rawWidth : MIN_DIMENSION;
    const height = rawHeight > 0 ? rawHeight : MIN_DIMENSION;
    const unit = document.getElementById('unit-select').value;
    
    state.dimensions = { length, width, height };
    state.currentUnit = unit;
    state.hasInvalidInput = hasInvalid;
    
    // Convert to meters
    const lengthM = toMeters(length, unit);
    const widthM = toMeters(width, unit);
    const heightM = toMeters(height, unit);
    state.maxDimension = Math.max(lengthM, widthM, heightM, MIN_DIMENSION);
    
    // Find closest reference
    const { smallerIndex, largerIndex } = findClosestReferences(state.maxDimension);
    
    let closestIndex;
    if (smallerIndex === -1) {
        closestIndex = largerIndex;
    } else if (largerIndex >= referenceObjects.length) {
        closestIndex = smallerIndex;
    } else {
        const smallerDiff = Math.abs(Math.log10(state.maxDimension / referenceObjects[smallerIndex].size));
        const largerDiff = Math.abs(Math.log10(state.maxDimension / referenceObjects[largerIndex].size));
        closestIndex = smallerDiff < largerDiff ? smallerIndex : largerIndex;
    }
    
    state.currentReferenceIndex = closestIndex;
    
    // Recreate reference with correct shape
    createReferenceObject();
    
    const ref = referenceObjects[closestIndex];
    const ratio = state.maxDimension / ref.size;
    
    // === PROPORTIONAL SCALING ===
    // Both objects scaled relative to each other
    // Larger one is 2 units, smaller is proportionally smaller
    
    const baseSize = 2; // Visual base size in scene units
    const minSize = 0.1; // Minimum visible size
    
    let userVisualScale, refVisualScale;
    
    if (ratio >= 1) {
        // User object is larger or equal
        userVisualScale = baseSize;
        // Apply log compression for extreme ratios
        if (ratio > 100) {
            refVisualScale = baseSize / Math.pow(ratio, 0.4);
        } else {
            refVisualScale = baseSize / ratio;
        }
        refVisualScale = Math.max(minSize, refVisualScale);
    } else {
        // Reference is larger
        refVisualScale = baseSize;
        const invRatio = 1 / ratio;
        if (invRatio > 100) {
            userVisualScale = baseSize / Math.pow(invRatio, 0.4);
        } else {
            userVisualScale = baseSize * ratio;
        }
        userVisualScale = Math.max(minSize, userVisualScale);
    }
    
    // Apply scale to user mesh (preserve proportions)
    if (state.userMesh) {
        const maxDim = Math.max(lengthM, widthM, heightM);
        state.userMesh.scale.set(
            (lengthM / maxDim) * userVisualScale,
            (heightM / maxDim) * userVisualScale,
            (widthM / maxDim) * userVisualScale
        );
        state.userMesh.position.set(-2, (heightM / maxDim) * userVisualScale / 2, 0);
    }
    
    // Apply scale to reference mesh
    if (state.referenceMesh) {
        state.referenceMesh.scale.setScalar(refVisualScale);
        state.referenceMesh.position.set(2, refVisualScale / 2, 0);
    }
    
    // Adjust camera
    const maxVisual = Math.max(userVisualScale, refVisualScale);
    const camDist = Math.max(6, maxVisual * 3);
    state.camera.position.set(camDist, camDist * 0.6, camDist);
    state.camera.lookAt(0, maxVisual / 3, 0);
    
    // Update UI
    updateUI(smallerIndex, largerIndex, ratio);
    checkScaleBounds();
}

function updateUI(smallerIndex, largerIndex, ratio) {
    const ref = referenceObjects[state.currentReferenceIndex];
    const { length, width, height } = state.dimensions;
    const unit = state.currentUnit;
    
    document.getElementById('reference-name').textContent = ref.icon + ' ' + ref.name;
    document.getElementById('reference-size').textContent = formatSize(ref.size);
    document.getElementById('user-size').textContent = `${length} × ${width} × ${height} ${unit}`;
    document.getElementById('max-dimension').textContent = formatSize(state.maxDimension);
    document.getElementById('ratio-value').textContent = formatRatio(ratio);
    
    document.getElementById('smaller-ref').textContent = 
        smallerIndex >= 0 ? referenceObjects[smallerIndex].name : '—';
    document.getElementById('larger-ref').textContent = 
        largerIndex < referenceObjects.length ? referenceObjects[largerIndex].name : '—';
    
    // Highlight in list
    document.querySelectorAll('.reference-item').forEach((item, index) => {
        item.classList.remove('active', 'smaller', 'larger');
        if (index === state.currentReferenceIndex) item.classList.add('active');
        if (index === smallerIndex) item.classList.add('smaller');
        if (index === largerIndex) item.classList.add('larger');
    });
}

function checkScaleBounds() {
    const msg = document.getElementById('scale-message');
    const minSize = referenceObjects[0].size;
    const maxSize = referenceObjects[referenceObjects.length - 1].size;
    
    if (state.hasInvalidInput) {
        msg.textContent = `⚠️ Enter a positive number for every dimension. Non-positive values are treated as a tiny default.`;
        msg.classList.remove('hidden');
    } else if (state.maxDimension < minSize) {
        msg.textContent = `⚠️ Your object is smaller than a proton!`;
        msg.classList.remove('hidden');
    } else if (state.maxDimension > maxSize) {
        msg.textContent = `⚠️ Your object exceeds the observable universe!`;
        msg.classList.remove('hidden');
    } else {
        msg.classList.add('hidden');
    }
}

// ============================================
// Animation Loop
// ============================================

function animate() {
    requestAnimationFrame(animate);
    
    if (state.userMesh) {
        state.userMesh.rotation.y += 0.005;
    }
    if (state.referenceMesh) {
        state.referenceMesh.rotation.y += 0.005;
    }
    
    if (state.renderer && state.scene && state.camera) {
        state.renderer.render(state.scene, state.camera);
    }
}

// ============================================
// Reference List
// ============================================

function populateReferenceList() {
    const container = document.getElementById('reference-list');
    if (!container) return;
    
    let currentCategory = '';
    
    referenceObjects.forEach((ref, index) => {
        if (ref.category !== currentCategory) {
            currentCategory = ref.category;
            const cat = document.createElement('div');
            cat.className = 'reference-category';
            cat.textContent = currentCategory;
            container.appendChild(cat);
        }
        
        const item = document.createElement('div');
        item.className = 'reference-item';
        item.setAttribute('role', 'button');
        item.setAttribute('tabindex', '0');
        item.setAttribute('aria-label', `Compare against ${ref.name}, ${formatSize(ref.size)}`);
        item.innerHTML = `
            <span class="reference-icon">${ref.icon}</span>
            <div class="reference-info">
                <div class="reference-name">${ref.name}</div>
                <div class="reference-size">${formatSize(ref.size)}</div>
            </div>
        `;
        
        const selectReference = () => {
            state.currentReferenceIndex = index;
            updateVisualization();
        };
        item.addEventListener('click', selectReference);
        item.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                selectReference();
            }
        });
        
        container.appendChild(item);
    });
}

// ============================================
// Event Listeners
// ============================================

function setupEventListeners() {
    // Compare button
    document.getElementById('compare-btn').addEventListener('click', () => {
        updateVisualization();
    });
    
    // Enter key in inputs
    document.querySelectorAll('input[type="number"]').forEach(input => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') updateVisualization();
        });
    });
    
    // Live updates as the user types (debounced to avoid recomputing
    // on every keystroke).
    const debouncedUpdate = debounce(updateVisualization, 200);
    ['length', 'width', 'height'].forEach(id => {
        document.getElementById(id).addEventListener('input', debouncedUpdate);
    });
    
    // Recompute immediately when the unit changes
    document.getElementById('unit-select').addEventListener('change', () => {
        updateVisualization();
    });
    
    // Navigation
    document.getElementById('prev-ref').addEventListener('click', () => {
        if (state.currentReferenceIndex > 0) {
            state.currentReferenceIndex--;
            updateVisualization();
        }
    });
    
    document.getElementById('next-ref').addEventListener('click', () => {
        if (state.currentReferenceIndex < referenceObjects.length - 1) {
            state.currentReferenceIndex++;
            updateVisualization();
        }
    });
    
    // Window resize
    window.addEventListener('resize', () => {
        if (!state.renderer || !state.camera) return;
        const container = document.getElementById('canvas-container');
        const rect = container.getBoundingClientRect();
        // Skip when the container has no measurable size to avoid a NaN aspect.
        if (!rect.width || !rect.height) return;
        state.camera.aspect = rect.width / rect.height;
        state.camera.updateProjectionMatrix();
        state.renderer.setSize(rect.width, rect.height);
    });
}

// ============================================
// Initialization
// ============================================

let initAttempts = 0;
const MAX_ATTEMPTS = 25; // 5 seconds max wait

function showError(message) {
    const loading = document.getElementById('loading-overlay');
    if (loading) {
        loading.innerHTML = `
            <div style="color: #f87171; font-size: 1.2rem;">⚠️</div>
            <span style="color: #f87171;">${message}</span>
            <button onclick="location.reload()" style="
                margin-top: 1rem;
                padding: 0.5rem 1rem;
                background: #6366f1;
                border: none;
                border-radius: 6px;
                color: white;
                cursor: pointer;
            ">Retry</button>
        `;
    }
}

function init() {
    // Check for Three.js
    if (typeof THREE === 'undefined') {
        initAttempts++;
        if (initAttempts >= MAX_ATTEMPTS) {
            console.error('Three.js failed to load after ' + MAX_ATTEMPTS + ' attempts');
            showError('Failed to load 3D library. Check your internet connection.');
            return;
        }
        setTimeout(init, 200);
        return;
    }
    
    populateReferenceList();
    setupEventListeners();
    
    // Initialize Three.js immediately
    try {
        const success = initThreeJS();
        if (success) {
            updateVisualization();
        } else {
            showError('Failed to initialize 3D scene.');
        }
    } catch (error) {
        console.error('Init error:', error);
        showError('Error: ' + error.message);
    }
}

// Start when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    // Small delay to ensure scripts are parsed
    setTimeout(init, 50);
}
