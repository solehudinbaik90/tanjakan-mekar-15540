export default function PageHeader({ title, subtitle, icon }) {
  return (
    <header className="mb-4">
      <h1 className="h3 fw-bold mb-1">{icon && <i className={`fa-solid ${icon} me-2 text-primary`} aria-hidden="true"></i>}{title}</h1>
      {subtitle && <p className="text-muted mb-0">{subtitle}</p>}
    </header>
  );
}
