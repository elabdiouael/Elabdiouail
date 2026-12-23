'use client';

import { Component } from 'react';
import { recoverScene } from '@/lib/recovery';

/**
 * If the WebGL scene throws (failed download, driver shader error), restart it once on
 * the Lite preset, then fall back to the 2D site with an explanation.
 */
export class SceneErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    console.error('[gallery] 3D scene failed, recovering:', error);
    recoverScene('failed');
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}
