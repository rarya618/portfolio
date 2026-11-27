export default function Hero() {
  return (
    <section
      style={{
        // sized to its content so the first project shows on the first screen
        padding: '16vmin 8vw 4vmin',
      }}
    >
      <h1
        style={{
          fontSize: 'clamp(3.5rem, 8vw, 7.5rem)',
          fontWeight: 300,
          lineHeight: 0.9,
          letterSpacing: '-0.03em',
          marginBottom: '2.5rem',
        }}
      >
        russal arya
      </h1>

      <p style={{ fontSize: 'var(--fs-body)', opacity: 0.8, marginBottom: '1.25rem' }}>
        // software engineer · sydney
      </p>

      <p style={{ fontSize: 'var(--fs-lead)', opacity: 0.95, maxWidth: '44ch', lineHeight: 1.75 }}>
        i design and build consumer apps, usually a few at once.
      </p>

    </section>
  );
}
