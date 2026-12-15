// Shown only to signed-in editors while the site is hidden from the public.
export default function PreviewBar() {
  return (
    <div
      role="status"
      style={{
        background: 'var(--hi-vis)',
        color: 'var(--antifoul)',
        fontFamily: 'var(--font-body)',
        fontSize: 14,
        lineHeight: 1.4,
        padding: '10px var(--gutter)',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '4px 16px',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
    >
      <span>
        <strong>Preview</strong> — this site is not public yet. Visitors see the coming-soon page.
      </span>
      <a href="/keystatic/branch/main/singleton/settings" style={{ color: 'inherit', textDecoration: 'underline' }}>
        Go live in Keystatic
      </a>
    </div>
  )
}
