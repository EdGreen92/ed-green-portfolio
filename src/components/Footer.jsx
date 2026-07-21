export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      className="px-6 md:px-10 py-8"
      style={{ borderTop: '1px solid #252636' }}
    >
      <div
        className="mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2"
        style={{ maxWidth: '1200px' }}
      >
        <p
          className="text-xs text-muted"
          style={{ letterSpacing: '0.02em' }}
        >
          © {year} Ed Green
        </p>
        <p
          className="text-xs text-muted"
          style={{ letterSpacing: '0.02em' }}
        >
          York, UK
        </p>
      </div>
    </footer>
  )
}
