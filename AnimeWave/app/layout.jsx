import "./globals.css"

export const metadata = {
  title: "AnimeWave — Watch Anime Online",
  description: "Auto-updating anime streaming site powered by self-hosted APIs. No database required.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className="header">
          <nav className="nav container">
            <div className="logo">Anime<span>Wave</span></div>
            <div className="muted">auto-updating · streaming</div>
          </nav>
        </header>
        
        <main className="container">{children}</main>
        <footer className="footer">
          <div className="container muted">© {new Date().getFullYear()} AnimeWave · For educational use only.</div>
        </footer>
      </body>
    </html>
  );
}