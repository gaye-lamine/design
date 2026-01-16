
import React from 'react';
import { Shield, Target, Zap, Heart, Award, Users } from 'lucide-react';
import { Discipline, ClubValue } from './types';

export const DISCIPLINES: Discipline[] = [
  {
    id: 'kumite',
    title: 'Kumite',
    description: 'Le combat conventionnel. Apprenez la réactivité, le timing et la précision des frappes.',
    icon: 'Zap',
    image: 'https://picsum.photos/seed/kumite/800/600'
  },
  {
    id: 'kata',
    title: 'Kata',
    description: 'La forme pure. Travaillez la fluidité, l’équilibre et la mémorisation des techniques.',
    icon: 'Target',
    image: 'https://picsum.photos/seed/kata/800/600'
  },
  {
    id: 'kihon',
    title: 'Kihon',
    description: 'Les fondamentaux. La base de toute puissance martiale réside dans la répétition parfaite.',
    icon: 'Shield',
    image: 'https://picsum.photos/seed/kihon/800/600'
  },
  {
    id: 'self-defense',
    title: 'Self-Défense',
    description: 'Techniques pragmatiques adaptées aux situations réelles pour assurer votre sécurité.',
    icon: 'Award',
    image: 'https://picsum.photos/seed/selfdefense/800/600'
  },
  {
    id: 'fitness',
    title: 'Fitness Karaté',
    description: 'Conditionnement physique intense mêlant cardio et mouvements de combat.',
    icon: 'Heart',
    image: 'https://picsum.photos/seed/fitness/800/600'
  }
];

export const VALUES: ClubValue[] = [
  {
    id: 'respect',
    title: 'Respect',
    description: 'Le respect de soi, des autres et du dojo est le premier pilier de notre enseignement.',
    icon: 'Users'
  },
  {
    id: 'discipline',
    title: 'Discipline',
    description: 'La rigueur dans l’entraînement forge un esprit fort et une volonté inébranlable.',
    icon: 'Shield'
  },
  {
    id: 'perseverance',
    title: 'Persévérance',
    description: 'N’abandonnez jamais. Chaque échec est une leçon vers la ceinture noire.',
    icon: 'Target'
  },
  {
    id: 'maitrise',
    title: 'Maîtrise',
    description: 'Le contrôle de sa force et de ses émotions est la marque des grands maîtres.',
    icon: 'Award'
  }
];

export const ICON_MAP = {
  Zap: <Zap className="w-6 h-6" />,
  Target: <Target className="w-6 h-6" />,
  Shield: <Shield className="w-6 h-6" />,
  Heart: <Heart className="w-6 h-6" />,
  Award: <Award className="w-6 h-6" />,
  Users: <Users className="w-6 h-6" />
};
