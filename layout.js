import './globals.css';

export const metadata = {
  title: process.env.NEXT_PUBLIC_BRAND_NAME || 'Dursti',
  description: 'Wasser, einfach geliefert.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="de">
      <body>
        <header className="header">
          <div className="container">
            <div className="logo">
              <span className="drop">💧</span>
              <span className="brand">{process.env.NEXT_PUBLIC_BRAND_NAME || 'Dursti'}</span>
            </div>
            <nav className="nav">
              <a href="/">Home</a>
              <a href="/cart">Warenkorb</a>
              <a href="/login">Login</a>
              <a href="/admin">Admin</a>
            </nav>
          </div>
        </header>
        <main className="container">{children}</main>
        <footer className="footer">
          <div className="container">© {new Date().getFullYear()} {process.env.NEXT_PUBLIC_BRAND_NAME || 'Dursti'} · Wasser, einfach geliefert.</div>
        </footer>
      </body>
    </html>
  );
}
