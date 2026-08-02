/**
 * Premium page loader shown on initial mount.
 *
 * The fade-out is driven entirely by CSS (`page-loader-hide` keyframes in
 * globals.css), so the loader is guaranteed to disappear after ~1.1s even if
 * client-side JavaScript fails, hydration is interrupted, or browser
 * extensions patch the server-rendered HTML. Zero state, zero JS.
 */
export function PageLoader() {
  return (
    <div className="page-loader" role="status" aria-label="Loading">
      <div className="flex items-center gap-3">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="loader-dot" />
          <span className="loader-dot" />
          <span className="loader-dot" />
        </div>
        <span className="text-on-surface-variant text-sm font-bold tracking-[0.3em] uppercase">
          LOADING
        </span>
      </div>
    </div>
  );
}
