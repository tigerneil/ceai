import * as THREE from 'https://unpkg.com/three@0.161.0/build/three.module.js';
import {
  consciousnessLenses,
  deriveConsciousnessSignals,
  internalizationMilestones,
} from './modules/consciousness-research.js';
import {
  philosophicalFrames,
  generateHumanInternalizationProtocol,
} from './modules/philosophical-research.js';

const metrics = {
  agency: 61,
  coherence: 72,
  empathy: 54,
  alignment: 66,
  recursionDepth: 63,
  moralResolution: 58,
};

const timelineEvents = [
  'Consciousness modeled as process + causal filtering boundary.',
  'Emotion represented as compressed alignment signal (non-mystical).',
  'LLMs treated as representation layer; autonomy stack still needed.',
  'Human-AI hybrid loops integrated into cognitive workflows.',
  'Ethics engine re-scored via evolutionary game-theoretic checks.',
];

const statGrid = document.querySelector('#stat-grid');
const timeline = document.querySelector('#timeline');
const epochTag = document.querySelector('#epoch-tag');
const pulseBtn = document.querySelector('#pulse-btn');
const themeBtn = document.querySelector('#theme-btn');
const consciousnessModule = document.querySelector('#consciousness-module');
const philosophyModule = document.querySelector('#philosophy-module');
const internalizationList = document.querySelector('#internalization-list');
const protocolStatus = document.querySelector('#protocol-status');

function renderStats() {
  statGrid.innerHTML = Object.entries(metrics)
    .map(
      ([label, value]) => `
      <article class="stat">
        <span class="label">${label.replace(/([A-Z])/g, ' $1')}</span>
        <span class="value">${value}%</span>
      </article>
    `
    )
    .join('');
}

function renderTimeline() {
  timeline.innerHTML = timelineEvents.map((event) => `<li>${event}</li>`).join('');
}

function renderConsciousnessModule() {
  consciousnessModule.innerHTML = consciousnessLenses
    .map(
      (lens) => `
      <article class="module-card">
        <h3>${lens.title}</h3>
        <p>${lens.focus}</p>
        <p class="meta">Method: ${lens.method}</p>
        <p class="meta">Internalization cue: ${lens.integrationPrompt}</p>
      </article>
    `
    )
    .join('');
}

function renderPhilosophyModule() {
  philosophyModule.innerHTML = philosophicalFrames
    .map(
      (frame) => `
      <article class="module-card">
        <h3>${frame.name}</h3>
        <p>${frame.claim}</p>
        <p class="meta">Design implication: ${frame.aiDesignImplication}</p>
      </article>
    `
    )
    .join('');
}

function renderInternalizationProtocol() {
  const epoch = Number(epochTag.textContent.replace(/\D/g, ''));
  const signals = deriveConsciousnessSignals(metrics);
  const protocol = generateHumanInternalizationProtocol({ signals, epoch });
  const milestones = internalizationMilestones(signals);

  protocolStatus.textContent = signals.alignmentTrust >= 68 ? 'Stable' : 'Learning';

  internalizationList.innerHTML = [
    ...protocol.map((item) => `<li><strong>${item.step}:</strong> ${item.detail}</li>`),
    ...milestones.map((text) => `<li>${text}</li>`),
  ].join('');
}

function pulseEvolution() {
  for (const key of Object.keys(metrics)) {
    const drift = Math.floor(Math.random() * 7) - 2;
    metrics[key] = Math.max(1, Math.min(99, metrics[key] + drift));
  }

  const epoch = Number(epochTag.textContent.replace(/\D/g, '')) + 1;
  epochTag.textContent = `Epoch ${String(epoch).padStart(2, '0')}`;

  timelineEvents.unshift(
    `Epoch ${String(epoch).padStart(2, '0')}: model self-adjusted policy with blended utility + dignity constraints.`
  );

  if (timelineEvents.length > 7) timelineEvents.pop();

  renderStats();
  renderTimeline();
  renderInternalizationProtocol();
}

const themes = ['default', 'aurora', 'ember'];
let themeIndex = 0;

function shiftTheme() {
  themeIndex = (themeIndex + 1) % themes.length;
  const next = themes[themeIndex];

  if (next === 'default') {
    document.documentElement.removeAttribute('data-theme');
  } else {
    document.documentElement.setAttribute('data-theme', next);
  }
}

pulseBtn.addEventListener('click', pulseEvolution);
themeBtn.addEventListener('click', shiftTheme);

renderStats();
renderTimeline();
renderConsciousnessModule();
renderPhilosophyModule();
renderInternalizationProtocol();

const canvas = document.querySelector('#mindfield');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 7;

const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

const group = new THREE.Group();
scene.add(group);

const geometry = new THREE.IcosahedronGeometry(1.9, 2);
const material = new THREE.MeshBasicMaterial({ wireframe: true, color: 0x66d9ff });
const core = new THREE.Mesh(geometry, material);
group.add(core);

const ring = new THREE.Mesh(
  new THREE.TorusGeometry(2.8, 0.04, 12, 120),
  new THREE.MeshBasicMaterial({ color: 0x8d75ff })
);
ring.rotation.x = Math.PI * 0.37;
group.add(ring);

function animate() {
  requestAnimationFrame(animate);
  core.rotation.x += 0.0025;
  core.rotation.y += 0.0035;
  ring.rotation.z += 0.0022;

  const pulse = 1 + Math.sin(Date.now() * 0.0012) * 0.05;
  group.scale.set(pulse, pulse, pulse);

  renderer.render(scene, camera);
}

animate();

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
