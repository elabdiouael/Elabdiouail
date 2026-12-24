import * as THREE from 'three';

const ray = new THREE.Raycaster();
const ndc = new THREE.Vector2();
const ball = new THREE.Sphere();
const hit = new THREE.Vector3();

/** The place of a ball (center, radius) under a point of the screen, as a direction from its center; null beside it. */
export function touchBall(point, camera, center, radius, out) {
  ray.setFromCamera(ndc.set(point.x, point.y), camera);
  ball.center.copy(center);
  ball.radius = radius;
  return ray.ray.intersectSphere(ball, hit) ? out.subVectors(hit, center).normalize() : null;
}
