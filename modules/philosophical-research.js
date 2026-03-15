export const philosophicalFrames = [
  {
    id: 'functionalism',
    name: 'Computational Functionalism',
    claim: 'Mind-like behavior emerges from causal organization, not substrate mysticism.',
    aiDesignImplication: 'Prioritize architecture that preserves causal coherence across modules.',
  },
  {
    id: 'evolutionary-ethics',
    name: 'Evolutionary Ethics Lens',
    claim: 'Moral systems are adaptive game-theoretic strategies shaped by context.',
    aiDesignImplication: 'Treat ethics as revisable policy under transparent social constraints.',
  },
  {
    id: 'cyborg-leviathan',
    name: 'Cyborg Leviathan Hypothesis',
    claim: 'Collective intelligence may emerge through tightly coupled human-AI systems.',
    aiDesignImplication: 'Design interfaces for shared cognition, accountability, and legibility.',
  },
];

export function generateHumanInternalizationProtocol({ signals, epoch }) {
  return [
    {
      step: 'Observe',
      detail: `Epoch ${String(epoch).padStart(2, '0')}: surface confidence and uncertainty side-by-side to aid metacognition.`,
    },
    {
      step: 'Interpret',
      detail:
        signals.affectiveStability >= 65
          ? 'Invite users to map emotional reactions to explicit value tradeoffs.'
          : 'Slow down high-stakes outputs with guided reflection prompts before action.',
    },
    {
      step: 'Integrate',
      detail:
        signals.alignmentTrust >= 68
          ? 'Convert insights into reusable personal alignment heuristics.'
          : 'Use disagreement logs to build shared norms between users and agents.',
    },
  ];
}
