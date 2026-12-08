export default function Footer() {
  return (
    <footer>
      <div className="site-footer">
        <div>
          <a className="logo" href="#top">
            <img src="/logo.png" alt="Forme" />
          </a>
          <p>Objects for living. Designed to stay.</p>
          <p className="text-ink/70 mt-4 block text-sm">studio@forme.example</p>
        </div>

        <div>
          <span className="kicker">Collection</span>
          <ul className="text-ink/70 mt-4 space-y-3 text-sm">
            <li>
              <a>Seating</a>
            </li>
            <li>
              <a>Tables</a>
            </li>
            <li>
              <a>Shelving</a>
            </li>
            <li>
              <a>Objects</a>
            </li>
          </ul>
        </div>

        <div>
          <span className="kicker">Studio</span>
          <ul className="text-ink/70 mt-4 space-y-3 text-sm">
            <li>
              <a>Our approach</a>
            </li>
            <li>
              <a>Trade program</a>
            </li>
            <li>
              <a>Journal</a>
            </li>
            <li>
              <a>Showroom</a>
            </li>
          </ul>
        </div>

        <div>
          <span className="kicker">Support</span>
          <ul className="text-ink/70 mt-4 space-y-3 text-sm">
            <li>
              <a>Delivery and returns</a>
            </li>
            <li>
              <a>Care and repair</a>
            </li>
            <li>
              <a>Material samples</a>
            </li>
            <li>
              <a>Contact</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-ink/30 text-ink/70 flex flex-wrap items-center justify-between gap-4 border-t px-12 py-8 text-xs">
        <p>&copy; {new Date().getFullYear()} forme.</p>
        <ul className="flex flex-wrap items-center justify-center gap-4">
          <li>Privacy policy</li>
          <li>Terms</li>
          <li>Accessibility</li>
        </ul>
      </div>
    </footer>
  );
}
