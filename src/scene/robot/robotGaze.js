import * as THREE from 'three';
import { ROBOT } from '@/config/robot.config';
import { guidePose } from '@/lib/robot/guidePose';
import { robotPose } from '@/lib/robot/robotPose';
import { useRobotStore } from '@/store/useRobotStore';

const { clamp } = THREE.MathUtils;
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

/** Turns the look targets toward `yaw` / `pitch` by the share `k`, the short way round. */
function turnTo(look, yaw, pitch, k) {
  look.targetYaw.current = look.yaw.current + wrap(look.targetYaw.current + wrap(yaw - look.targetYaw.current) * k - look.yaw.current);
  look.targetPitch.current += (clamp(pitch, -1, 1) - look.targetPitch.current) * k;
}

/**
 * While its dialog is open the visitor's gaze turns to the robot, framed beside the
 * panel in landscape, above the sheet in portrait, and above the bar when it welcomes
 * you. Writes the look targets only, so the camera eases there with its usual damping.
 */
export function aimAtRobot(look, camera, delta) {
  if (!robotPose.ready) return;
  const { lambda, panelYaw, sheetPitch, headAim, welcomePitch } = ROBOT.gaze;
  const welcome = useRobotStore.getState().view === 'welcome';
  const beside = camera.aspect > 1 && !welcome;
  const dx = robotPose.x - camera.position.x;
  const dz = robotPose.z - camera.position.z;
  const yaw = Math.atan2(-dx, -dz) - (beside ? panelYaw : 0);
  const lowered = welcome ? welcomePitch : beside ? 0 : sheetPitch;
  const pitch = Math.atan2(robotPose.headY * headAim - camera.position.y, Math.max(0.5, Math.hypot(dx, dz))) + lowered;
  turnTo(look, yaw, pitch, 1 - Math.exp(-lambda * delta));
}

export const createHandGaze = () => ({ free: 0, yaw: null });

/**
 * While the robot leads, the head turns gently after it as it sets off, along the walk when
 * you hold its hand, then to what it shows. Looking around yourself pauses it for a moment.
 */
export function updateHandGaze(gaze, look, camera, delta) {
  const { look: target, pull } = guidePose;
  if (!target) {
    gaze.yaw = null;
    return;
  }
  const { turnLambda, faceLambda, lookFreeSeconds } = ROBOT.guide.hand;
  const touched = gaze.yaw !== null && Math.abs(wrap(look.targetYaw.current - gaze.yaw)) > 1e-4;
  gaze.free = touched ? lookFreeSeconds : Math.max(0, gaze.free - delta);
  if (!gaze.free) {
    const dx = target.x - camera.position.x;
    const dz = target.z - camera.position.z;
    const far = Math.hypot(dx, dz);
    const pitch = target.y == null || !Number.isFinite(target.y) ? 0 : Math.atan2(target.y - camera.position.y, far);
    if (far > 0.3) turnTo(look, Math.atan2(-dx, -dz), pitch, 1 - Math.exp(-(pull ? turnLambda : faceLambda) * delta));
  }
  gaze.yaw = look.targetYaw.current;
}
