import type { IconName } from '../lib/icons';

export interface Achievement {
  title: string;
  icon: IconName;
  text: string;
}

export const achievements: Achievement[] = [
  {
    title: 'Best Paper Award',
    icon: 'trophy',
    text: 'International Symposium on AI Frontiers 2.0, for research on an ANN-based book recommendation model reaching 88.6% accuracy and a Precision@10 of 0.77.',
  },
  {
    title: '350+ Problems Solved',
    icon: 'code',
    text: 'Data structures and algorithms problems across coding platforms.',
  },
  {
    title: "SIH '25 Pre-qualifier",
    icon: 'rocket',
    text: 'Cleared the Smart India Hackathon pre-qualifier by proposing a system to analyze crop water footprints and optimize water use.',
  },
  {
    title: 'Campus Leadership',
    icon: 'users',
    text: 'Led 39 students on social work initiatives and mentored 10 freshmen at Galgotias University.',
  },
];

export const publication = {
  // Replace with the exact paper title, and add a DOI / PDF link to `url` to show the button.
  title: 'ANN-based recommendation engine for a digital library system (IntelliLib)',
  venue: 'International Symposium on AI Frontiers 2.0',
  award: 'Best Paper Award',
  url: '',
};

/** Headline numbers for the home page. Use only numbers you can explain in an interview. `work` links to a project page. */
export const highlights: { value: string; label: string; work?: string }[] = [
  { value: 'Best Paper', label: 'AI Frontiers 2.0', work: 'intellilib' },
  { value: '88.6%', label: 'accuracy of our book recommendation model', work: 'intellilib' },
  { value: '17', label: 'feature areas documented in a production codebase', work: 'whatsapp-campaign-platform' },
  { value: '350+', label: 'DSA problems solved' },
];
