'use client';

import { usePathname } from 'next/navigation';

const matchPath = (pattern, pathname) => {
  if (pattern.endsWith('*')) {
    return pathname.startsWith(pattern.slice(0, -1));
  }
  return pathname === pattern;
};

const DefaultBackIcon = ({ size, color }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15 18 9 12 15 6" />
  </svg>
);

const DefaultForwardIcon = ({ size, color }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

const DefaultReloadIcon = ({ size, color }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 4 23 10 17 10" />
    <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
  </svg>
);

const NextBrowserNav = ({
  iconSize = 32,
  iconColor = '#333',
  excludePaths = [],
  backIcon: BackIcon = DefaultBackIcon,
  forwardIcon: ForwardIcon = DefaultForwardIcon,
  reloadIcon: ReloadIcon = DefaultReloadIcon,
}) => {
  const pathname = usePathname();

  if (excludePaths.some((pattern) => matchPath(pattern, pathname))) {
    return null;
  }

  return (
    <nav className="webview_nav">
      <button
        className="webview_nav_btn"
        onClick={() => window.history.back()}
        aria-label="Back"
      >
        <BackIcon size={iconSize} color={iconColor} />
      </button>

      <button
        className="webview_nav_btn"
        onClick={() => window.location.reload()}
        aria-label="Reload"
      >
        <ReloadIcon size={iconSize} color={iconColor} />
      </button>

      <button
        className="webview_nav_btn"
        onClick={() => window.history.forward()}
        aria-label="Forward"
      >
        <ForwardIcon size={iconSize} color={iconColor} />
      </button>
    </nav>
  );
};

export default NextBrowserNav;
