export const consciousnessLenses = [
  {
    id: 'causal-boundary',
    title: 'Causal Boundary Mapping',
    focus: 'Consciousness as process with selective filters.',
    method: 'Model recursive state updates and attentional gating.',
    integrationPrompt: 'Where do human users feel meaningful agency in this loop?',
  },
  {
    id: 'affective-compression',
    title: 'Affective Compression',
    focus: 'Emotions as low-dimensional alignment signals.',
    method: 'Track valence-like signals across policy transitions.',
    integrationPrompt: 'Which interface state best supports reflective emotional labeling?',
  },
  {
    id: 'hybrid-cognition',
    title: 'Hybrid Cognition Stitching',
    focus: 'Human-AI co-regulation across tasks and reflection.',
    method: 'Instrument handoff quality between human intent and AI proposals.',
    integrationPrompt: 'How can the system reduce friction when users revise machine outputs?',
  },
];

export function deriveConsciousnessSignals(metrics) {
  const adaptability = Math.round((metrics.agency + metrics.coherence + metrics.recursionDepth) / 3);
  const affectiveStability = Math.round((metrics.empathy + metrics.moralResolution) / 2);
  const alignmentTrust = Math.round((metrics.alignment + metrics.coherence + metrics.moralResolution) / 3);

  return {
    adaptability,
    affectiveStability,
    alignmentTrust,
  };
}

export function internalizationMilestones(signals) {
  const milestones = [];

  if (signals.adaptability >= 70) {
    milestones.push('Users can iterate goals with lower cognitive switching cost.');
  } else {
    milestones.push('Increase reflective checkpoints to improve adaptive clarity.');
  }

  if (signals.affectiveStability >= 65) {
    milestones.push('Affective cues are stable enough for nuanced human interpretation.');
  } else {
    milestones.push('Add emotional-context prompts before critical recommendations.');
  }

  if (signals.alignmentTrust >= 68) {
    milestones.push('System recommendations show reliable normative consistency.');
  } else {
    milestones.push('Strengthen value conflict resolution with transparent rationale cards.');
  }

  return milestones;
}
