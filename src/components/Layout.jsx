import { Link } from 'react-router-dom';
import LogoutButton from './LogoutButton';

export default function Layout({ children }) {
  return (
    <div>
      <nav>
        <Link to="/branches">Branches</Link> |{" "}
        <Link to="/products">Products</Link> |{" "}
        <Link to="/factory">Factory</Link> |{" "}
        <LogoutButton />
      </nav>
      <main>{children}</main>
    </div>
  );
}
