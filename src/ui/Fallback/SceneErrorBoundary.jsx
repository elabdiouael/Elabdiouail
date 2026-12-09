'use client';

import { Component } from 'react';
import { useGameStore } from '@/store/useGameStore';

/**
 * If the WebGL scene throws (lost context, failed asset, driver shader error),
 * fall back to the semantic Classic view instead of leaving a frozen start screen.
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
    console.error('[gallery] 3D scene failed, switching to Classic view:', error);
    useGameStore.getState().openClassicView();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}
