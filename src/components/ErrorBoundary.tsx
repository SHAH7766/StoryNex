import React from 'react';
import { CONTACT_EMAIL } from '../data/settings';

/** Shows a way forward if a page crashes, instead of a blank screen. */
export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, { crashed: boolean }> {
  state = { crashed: false };

  static getDerivedStateFromError() {
    return { crashed: true };
  }

  render() {
    if (!this.state.crashed) return this.props.children;
    return (
      <section role="alert" className="section container-page">
        <h1 className="text-4xl md:text-5xl">This page didn’t load</h1>
        <p className="mt-4 max-w-lg text-lg text-muted">
          Reload to try again. If it keeps happening, email us at {CONTACT_EMAIL}.
        </p>
        <button type="button" onClick={() => window.location.reload()} className="btn btn-ink mt-8">
          Reload the page
        </button>
      </section>
    );
  }
}
