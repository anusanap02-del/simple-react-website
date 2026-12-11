export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>© {new Date().getFullYear()} Horizon — Static React Website</span>
        <span>Built with React &amp; Vite • No backend required</span>
      </div>
    </footer>
  );
}
