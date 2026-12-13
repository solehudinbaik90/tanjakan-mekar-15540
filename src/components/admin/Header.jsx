import { useAuth } from '@/context';
import Button from '@/components/common/Button';

export default function Header({ judul, onMenu }) {
  const { profile, user, signOut } = useAuth();
  return (
    <header className="adm-header">
      <button type="button" className="btn btn-light d-lg-none" aria-label="Buka menu" onClick={onMenu}><i className="fa-solid fa-bars"></i></button>
      <div className="judul">{judul}</div>
      <div className="text-end d-none d-sm-block lh-sm">
        <div className="fw-semibold small">{profile?.nama}</div>
        <small className="text-muted">{profile?.peran} · {user?.email}</small>
      </div>
      <Button variant="outline-secondary" size="sm" icon="fa-right-from-bracket" onClick={signOut}>Keluar</Button>
    </header>
  );
}
