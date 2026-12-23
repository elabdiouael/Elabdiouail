'use client';

import { Component } from 'react';

/** One scanned model that cannot be downloaded leaves an empty spot, not a broken museum. */
export class AssetBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    console.warn('[assets] model skipped:', error.message);
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}
