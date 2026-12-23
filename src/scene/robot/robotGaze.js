import * as THREE from 'three';
import { ROBOT } from '@/config/robot.config';
import { robotPose } from '@/lib/robot/robotPose';

const { clamp } = THREE.MathUtils;
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

/**
 * While its dialog is open the visitor's gaze turns to the robot, framed beside the
 * panel on wide screens and above the sheet on phones. Writes the look targets only,
 * so the camera eases there with its usual damping.
 */
export function aimAtRobot(look, camera, width, delta) {
  if (!robotPose.ready) return;
  const { lambda, wideFrom, panelYaw, sheetPitch, headAim } = ROBOT.gaze;
  const wide = width >= wideFrom;
  const dx = robotPose.x - camera.position.x;
  const dz = robotPose.z - camera.position.z;
  const yaw = Math.atan2(-dx, -dz) - (wide ? panelYaw : 0);
  const pitch = Math.atan2(robotPose.headY * headAim - camera.position.y, Math.max(0.5, Math.hypot(dx, dz))) + (wide ? 0 : sheetPitch);
  const k = 1 - Math.exp(-lambda * delta);
  look.targetYaw.current = look.yaw.current + wrap(look.targetYaw.current + wrap(yaw - look.targetYaw.current) * k - look.yaw.current);
  look.targetPitch.current += (clamp(pitch, -1, 1) - look.targetPitch.current) * k;
}
