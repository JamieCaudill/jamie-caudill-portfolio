// ReadMore.js //
// Collapses long copy on mobile behind a "Read more" toggle; on desktop
// (above ReadMore.scss's breakpoint) it renders children at full height with
// no toggle shown, since the collapse styling only applies under that
// breakpoint. collapsedHeight is a pixel cap tuned per call site to roughly
// match however many lines of that block's font-size/line-height should show.

import { useState } from 'react';
import './ReadMore.scss';

const ReadMore = ({ children, collapsedHeight = 100, className = '' }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className={`read-more ${className}`}>
      <div
        className={`read-more__content ${expanded ? 'is-expanded' : ''}`}
        style={{ '--read-more-collapsed-height': `${collapsedHeight}px` }}
      >
        {children}
      </div>
      <button
        type="button"
        className="read-more__toggle"
        onClick={() => setExpanded((value) => !value)}
      >
        {expanded ? 'Read less' : 'Read more'}
      </button>
    </div>
  );
};

export default ReadMore;
