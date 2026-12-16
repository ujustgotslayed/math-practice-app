import type { DifficultyLevel, MathOperation, SessionLength } from './index';

export interface PracticeConfig {
  operations: MathOperation[];
  difficulty: DifficultyLevel;
  sessionLength: SessionLength;
}
