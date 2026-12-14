import { EditorObject, Vector3Tuple } from '../../types/editor';
import { AABB, MutablePlayer, PLAY_CONSTANTS } from './play.types';

const { PLAYER_HALF, GRAVITY, JUMP_SPEED, WALK_SPEED, FLOOR_Y, FLOOR_HALF_EXTENT, RESPAWN_Y, MAX_STEP_DT } = PLAY_CONSTANTS;

export const buildColliders = (objects: EditorObject[]): AABB[] => {
  const boxes: AABB[] = [];
  for (const object of objects) {
    const box = objectAABB(object);
    if (box) boxes.push(box);
  }
  return boxes;
};

// Aproximação AABB: rotações dos objetos são ignoradas e a rampa é tratada como caixa cheia.
const objectAABB = (object: EditorObject): AABB | null => {
  if (!object.collidable) return null;
  let half: Vector3Tuple;
  switch (object.type) {
    case 'cube': half = [1, 1, 1]; break;
    case 'sphere': half = [1.15, 1.15, 1.15]; break;
    case 'cylinder': half = [1, 1.4, 1]; break;
    case 'ramp': half = [1, 1, 1]; break;
    case 'spawn': half = [1, 0.09, 1]; break;
    default: return null;
  }
  const centerY = object.type === 'spawn' ? object.position[1] + 0.12 : object.position[1];
  return {
    min: [
      object.position[0] - half[0] * object.scale[0],
      centerY - half[1] * object.scale[1],
      object.position[2] - half[2] * object.scale[2],
    ],
    max: [
      object.position[0] + half[0] * object.scale[0],
      centerY + half[1] * object.scale[1],
      object.position[2] + half[2] * object.scale[2],
    ],
  };
};

export const spawnPosition = (objects: EditorObject[]): Vector3Tuple => {
  const spawn = objects.find((object) => object.type === 'spawn');
  if (!spawn) return [0, FLOOR_Y + PLAYER_HALF[1], 0];
  return [spawn.position[0], spawn.position[1] + 0.21 + PLAYER_HALF[1] + 0.02, spawn.position[2]];
};

export const createPlayer = (position: Vector3Tuple): MutablePlayer => ({
  position: [...position],
  velocity: [0, 0, 0],
  spawn: [...position],
  facing: 0,
  onGround: false,
});

const isOverFloor = (position: Vector3Tuple): boolean =>
  Math.abs(position[0]) <= FLOOR_HALF_EXTENT && Math.abs(position[2]) <= FLOOR_HALF_EXTENT;

const overlaps = (player: MutablePlayer, box: AABB): boolean => {
  for (let axis = 0; axis < 3; axis += 1) {
    const half = PLAYER_HALF[axis];
    const center = player.position[axis];
    if (center - half >= box.max[axis] || center + half <= box.min[axis]) return false;
  }
  return true;
};

const resolveAxis = (player: MutablePlayer, box: AABB, axis: 0 | 1 | 2): void => {
  if (!overlaps(player, box)) return;
  const half = PLAYER_HALF[axis];
  const center = (box.min[axis] + box.max[axis]) / 2;
  if (player.position[axis] >= center) player.position[axis] = box.max[axis] + half;
  else player.position[axis] = box.min[axis] - half;
  player.velocity[axis] = 0;
};

const resolveVertical = (player: MutablePlayer, box: AABB): void => {
  if (!overlaps(player, box)) return;
  const half = PLAYER_HALF[1];
  if (player.velocity[1] <= 0) {
    player.position[1] = box.max[1] + half;
    player.velocity[1] = 0;
    player.onGround = true;
  } else {
    player.position[1] = box.min[1] - half;
    player.velocity[1] = 0;
  }
};

export const stepPlayer = (
  player: MutablePlayer,
  colliders: AABB[],
  input: { moveX: number; moveZ: number; jump: boolean },
  dt: number,
): void => {
  const clampedDt = Math.min(Math.max(dt, 0), MAX_STEP_DT);
  const vx = input.moveX * WALK_SPEED;
  const vz = input.moveZ * WALK_SPEED;
  player.velocity[0] = vx;
  player.velocity[2] = vz;
  if (input.jump && player.onGround) {
    player.velocity[1] = JUMP_SPEED;
    player.onGround = false;
  }
  player.velocity[1] += GRAVITY * clampedDt;

  player.position[0] += vx * clampedDt;
  for (const box of colliders) resolveAxis(player, box, 0);
  player.position[2] += vz * clampedDt;
  for (const box of colliders) resolveAxis(player, box, 2);

  player.position[1] += player.velocity[1] * clampedDt;
  player.onGround = false;
  if (player.velocity[1] <= 0 && isOverFloor(player.position) && player.position[1] - PLAYER_HALF[1] <= FLOOR_Y) {
    player.position[1] = FLOOR_Y + PLAYER_HALF[1];
    player.velocity[1] = 0;
    player.onGround = true;
  }
  for (const box of colliders) resolveVertical(player, box);

  if (vx !== 0 || vz !== 0) player.facing = Math.atan2(vx, vz);
  if (player.position[1] < RESPAWN_Y) {
    player.position = [...player.spawn];
    player.velocity = [0, 0, 0];
    player.onGround = false;
  }
};
