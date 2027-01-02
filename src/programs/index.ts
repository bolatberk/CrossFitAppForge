import block1Week1 from './block1/week1';
import block1Week2 from './block1/week2';
import block1Week3 from './block1/week3';
import block1Week4 from './block1/week4';
import block1Week5 from './block1/week5';
import block1Week6 from './block1/week6';
import block1Week7 from './block1/week7';
import block1Week8 from './block1/week8';
import block1Week9 from './block1/week9';
import block2Week1 from './block2/week1';
import block2Week2 from './block2/week2';
import block2Week3 from './block2/week3';
import block2Week4 from './block2/week4';
import block2Week5 from './block2/week5';
import block2Week6 from './block2/week6';
import block3Week1 from './block3/week1';
import block3Week2 from './block3/week2';
import block3Week3 from './block3/week3';
import block3Week4 from './block3/week4';
import block3Week5 from './block3/week5';
import block3Week6 from './block3/week6';
import block3Week7 from './block3/week7';
import block3Week8 from './block3/week8';

import type { TrainingBlock, TrainingWeek } from '../types/training';

export const trainingProgram: TrainingWeek[] = [
  block1Week1, block1Week2, block1Week3, block1Week4, block1Week5,
  block1Week6, block1Week7, block1Week8, block1Week9,
  block2Week1, block2Week2, block2Week3, block2Week4, block2Week5, block2Week6,
  block3Week1, block3Week2, block3Week3, block3Week4, block3Week5, block3Week6, block3Week7, block3Week8,
];

export const trainingBlocks: TrainingBlock[] = [
  {
    id: 'block-1', block: 1, title: 'Butterfly Integration',
    description: 'Olympic teknik, butterfly kapasitesi, temel kuvvet ve competition engine gelişim bloğu.',
    weeks: trainingProgram.filter(week => week.block === 1).sort((a, b) => a.week - b.week),
  },
  {
    id: 'block-2', block: 2, title: 'Performance Development',
    description: 'Technique → Load · Strength → Power · Gymnastics → Capacity · Engine → Repeatability · All → CrossFit Performance.',
    weeks: trainingProgram.filter(week => week.block === 2).sort((a, b) => a.week - b.week),
  },
  {
    id: 'block-3', block: 3, title: 'Baseline & Strength Transfer',
    description: '8-week block: W1 baseline, W2–4 progression, W5 reduced load, W6–7 consolidation, W8 deload + benchmark retest. Two weekly Olympic lifting exposures; quality-first gymnastics, strength, conditioning and hypertrophy.',
    weeks: trainingProgram.filter(week => week.block === 3).sort((a, b) => a.week - b.week),
  },
];

export function getTrainingWeek(blockNumber: number, weekNumber: number): TrainingWeek | undefined {
  return trainingProgram.find(program => program.block === blockNumber && program.week === weekNumber);
}

export function getAvailableWeeks(blockNumber: number): TrainingWeek[] {
  return trainingProgram.filter(program => program.block === blockNumber).sort((a, b) => a.week - b.week);
}

export function getTrainingBlock(blockNumber: number): TrainingBlock | undefined {
  return trainingBlocks.find(block => block.block === blockNumber);
}
