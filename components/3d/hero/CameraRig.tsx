'use client';

import { useCallback, useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

interface CameraRigProps {
  progress: number; // 0-1 scroll progress
}

/**
 * Cinematic camera controller with smooth keyframe interpolation
 * - 5 distinct camera positions for each scene
 * - Smooth bezier-style transitions between keyframes
 * - Dynamic lookAt target for cinematic focus
 * - Subtle floating/breathing motion for organic feel
 */

// Define camera keyframes for 5 scenes
interface CameraKeyframe {
  position: [number, number, number];
  target: [number, number, number];
  progress: number;
  fov?: number; // Optional field of view override
}

const cameraPath: CameraKeyframe[] = [
  // Scene 1: Aerial establishing shot - high and wide
  { position: [0, 50, 100], target: [0, 0, 0], progress: 0, fov: 75 },
  
  // Scene 2: Approaching the manor - descending
  { position: [0, 10, 50], target: [0, 5, 0], progress: 0.2, fov: 70 },
  
  // Scene 3: Manor entrance - eye level
  { position: [0, 3, 15], target: [0, 3, 0], progress: 0.4, fov: 65 },
  
  // Scene 4: Interior approach - intimate
  { position: [0, 2, 5], target: [0, 2, 0], progress: 0.6, fov: 60 },
  
  // Scene 5: Close-up detail - focused
  { position: [0, 2, 3], target: [0, 2, -2], progress: 0.8, fov: 55 },
  
  // Final position - complete journey
  { position: [0, 2, 2], target: [0, 2, -3], progress: 1.0, fov: 50 },
];

export function CameraRig({ progress }: CameraRigProps) {
  const { camera } = useThree();
  const targetRef = useRef(new THREE.Vector3());
  const currentPosRef = useRef(new THREE.Vector3());
  const currentTargetRef = useRef(new THREE.Vector3());
  
  // Smooth easing function (easeInOutCubic)
  const easeInOutCubic = useCallback((t: number): number => {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }, []);

  // Reused temp vectors to avoid per-frame allocations.
  const tmpPos = useMemo(() => new THREE.Vector3(), []);
  const tmpTarget = useMemo(() => new THREE.Vector3(), []);

  // Find the two keyframes to interpolate between (mutates temp vectors)
  const getInterpolatedKeyframe = useCallback((prog: number): {
    position: THREE.Vector3;
    target: THREE.Vector3;
    fov: number;
  } => {
    // Clamp progress
    const clampedProgress = Math.max(0, Math.min(1, prog));
    
    // Find surrounding keyframes
    let startFrame = cameraPath[0];
    let endFrame = cameraPath[1];
    
    for (let i = 0; i < cameraPath.length - 1; i++) {
      if (clampedProgress >= cameraPath[i].progress && clampedProgress <= cameraPath[i + 1].progress) {
        startFrame = cameraPath[i];
        endFrame = cameraPath[i + 1];
        break;
      }
    }
    
    // Calculate local progress between keyframes (0-1)
    const frameProgress = (clampedProgress - startFrame.progress) / 
                         (endFrame.progress - startFrame.progress);
    
    // Apply easing to make movements more cinematic
    const easedProgress = easeInOutCubic(frameProgress);
    
    // Interpolate position (reuse temp vectors)
    tmpPos.set(
      THREE.MathUtils.lerp(startFrame.position[0], endFrame.position[0], easedProgress),
      THREE.MathUtils.lerp(startFrame.position[1], endFrame.position[1], easedProgress),
      THREE.MathUtils.lerp(startFrame.position[2], endFrame.position[2], easedProgress)
    );

    // Interpolate target (reuse temp vectors)
    tmpTarget.set(
      THREE.MathUtils.lerp(startFrame.target[0], endFrame.target[0], easedProgress),
      THREE.MathUtils.lerp(startFrame.target[1], endFrame.target[1], easedProgress),
      THREE.MathUtils.lerp(startFrame.target[2], endFrame.target[2], easedProgress)
    );
    
    // Interpolate FOV
    const fov = THREE.MathUtils.lerp(
      startFrame.fov || 75,
      endFrame.fov || 75,
      easedProgress
    );
    
    return { position: tmpPos, target: tmpTarget, fov };
  }, [easeInOutCubic, tmpPos, tmpTarget]);

  // Initialize camera position
  useEffect(() => {
    const initial = getInterpolatedKeyframe(progress);
    currentPosRef.current.copy(initial.position);
    currentTargetRef.current.copy(initial.target);
    camera.position.copy(initial.position);
    camera.lookAt(initial.target);

    if ('fov' in camera) {
      (camera as THREE.PerspectiveCamera).fov = initial.fov;
      (camera as THREE.PerspectiveCamera).updateProjectionMatrix();
    }
  }, [camera, getInterpolatedKeyframe, progress]);

  // Smooth camera animation with additional floating motion
  useFrame((state) => {
    const targetKeyframe = getInterpolatedKeyframe(progress);
    
    // Smooth damping towards target position (0.1 = smooth, higher = snappier)
    const dampingFactor = 0.08;
    currentPosRef.current.lerp(targetKeyframe.position, dampingFactor);
    currentTargetRef.current.lerp(targetKeyframe.target, dampingFactor);
    
    // Add subtle floating/breathing motion (reduces as we get closer)
    const time = state.clock.elapsedTime;
    const floatIntensity = Math.max(0.2, 1 - progress); // Less float as we get closer
    const floatY = Math.sin(time * 0.5) * 0.2 * floatIntensity;
    const floatX = Math.cos(time * 0.3) * 0.15 * floatIntensity;
    
    // Apply floating offset to camera position
    camera.position.set(
      currentPosRef.current.x + floatX,
      currentPosRef.current.y + floatY,
      currentPosRef.current.z
    );
    
    // Look at target with subtle drift
    targetRef.current.set(
      currentTargetRef.current.x + Math.sin(time * 0.4) * 0.1 * floatIntensity,
      currentTargetRef.current.y + Math.cos(time * 0.35) * 0.08 * floatIntensity,
      currentTargetRef.current.z
    );
    camera.lookAt(targetRef.current);
    
    // Smooth FOV transition
    if ('fov' in camera) {
      const perspCamera = camera as THREE.PerspectiveCamera;
      const targetFov = targetKeyframe.fov;
      const fovDiff = targetFov - perspCamera.fov;
      
      if (Math.abs(fovDiff) > 0.1) {
        perspCamera.fov += fovDiff * dampingFactor;
        perspCamera.updateProjectionMatrix();
      }
    }
  });

  return null; // This component only manipulates the camera, no visual output
}
