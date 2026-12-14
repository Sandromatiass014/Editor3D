import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import type { Mesh, Group } from 'three';
import { useEditorStore } from '../../stores/editorStore';
import { usePlayStore } from './play.store';
import { buildColliders, createPlayer, spawnPosition, stepPlayer } from './physics';

const MOVE_EPS = 0.15;

export const PlaySimulation = (): JSX.Element => {
  const bodyRef = useRef<Mesh>(null);
  const groupRef = useRef<Group>(null);
  const objects = useEditorStore((state) => state.objects);
  const phase = usePlayStore((state) => state.phase);
  const syncHud = usePlayStore((state) => state.syncHud);

  const colliders = useMemo(() => buildColliders(objects), [objects]);
  const player = useMemo(() => createPlayer(spawnPosition(objects)), [objects]);
  const spawnKey = useMemo(() => objects.find((object) => object.type === 'spawn')?.id ?? 'floor', [objects]);

  useEffect(() => {
    const respawn = createPlayer(spawnPosition(objects));
    player.position = [...respawn.position];
    player.velocity = [0, 0, 0];
    player.spawn = [...respawn.spawn];
    player.facing = 0;
    player.onGround = false;
  }, [spawnKey, player, objects]);

  useFrame((_, delta) => {
    if (usePlayStore.getState().phase !== 'playing') return;
    const { input } = usePlayStore.getState();
    // Movimento relativo à câmera (órbita em torno do alvo).
    const camera = (groupRef.current?.parent as { camera?: { position: { x: number; z: number } } } | null)?.camera;
    let moveX = input.right;
    let moveZ = input.forward;
    if (camera) {
      const fx = camera.position.x - player.position[0];
      const fz = camera.position.z - player.position[2];
      const len = Math.hypot(fx, fz) || 1;
      const nx = fx / len;
      const nz = fz / len;
      moveX = input.right * nz + input.forward * nx;
      moveZ = input.forward * nz - input.right * nx;
      const l = Math.hypot(moveX, moveZ);
      if (l > 1) { moveX /= l; moveZ /= l; }
    }
    const moving = Math.hypot(input.forward, input.right) > MOVE_EPS;
    stepPlayer(player, colliders, { moveX: moving ? moveX : 0, moveZ: moving ? moveZ : 0, jump: input.jump }, delta);

    const group = groupRef.current;
    if (group) {
      group.position.set(player.position[0], player.position[1] - 0.9, player.position[2]);
      group.rotation.y = player.facing;
    }
    syncHud(player.position, player.onGround);
  });

  return (
    <group ref={groupRef}>
      <mesh ref={bodyRef} position={[0, 0.9, 0]}>
        <boxGeometry args={[0.8, 1.8, 0.8]} />
        <meshStandardMaterial color="#f2c14e" roughness={0.6} />
      </mesh>
      <mesh position={[0, 2.05, 0]}>
        <boxGeometry args={[0.55, 0.55, 0.55]} />
        <meshStandardMaterial color="#ffd98a" roughness={0.5} />
      </mesh>
    </group>
  );
};
