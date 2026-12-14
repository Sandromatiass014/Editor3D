import { Vector3Tuple } from '../../types/editor';

export type PlayPhase = 'edit' | 'playing' | 'paused';

export interface MutablePlayer {
  position: Vector3Tuple;
  velocity: Vector3Tuple;
  spawn: Vector3Tuple;
  facing: number;
  onGround: boolean;
}

export interface AABB {
  min: Vector3Tuple;
  max: Vector3Tuple;
}

export interface PlayInput {
  forward: number;
  right: number;
  jump: boolean;
}

export const PLAY_CONSTANTS = {
  WALK_SPEED: 5,
  JUMP_SPEED: 8.5,
  GRAVITY: -22,
  PLAYER_HALF: [0.4, 0.9, 0.4] as Vector3Tuple,
  FLOOR_Y: 0,
  FLOOR_HALF_EXTENT: 20,
  RESPAWN_Y: -25,
  MAX_STEP_DT: 0.05,
} as const;
