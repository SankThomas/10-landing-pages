export default function Footer() {
  return (
    <footer className="py-20">
      <div className="max-width px-8 space-y-8 grid gap-8 lg:grid-cols-2">
        <div>
          <img src="/logo.svg" alt="Arc logo" className="mb-6" />
          <p className="mb-4">Electric by design. Human by nature.</p>
          <p className="text-sm">ride@arc.example</p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="eyebrow mb-4">Ride</p>
            <ul className="text-text space-y-3.5 text-sm">
              <li>Arc One</li>
              <li>Arc One Step</li>
              <li>Accessories</li>
              <li>Test rides</li>
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-4">Own</p>
            <ul className="text-text space-y-3.5 text-sm">
              <li>Delivery</li>
              <li>Warranty</li>
              <li>Service partners</li>
              <li>Ride guides</li>
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-4">Arc</p>
            <ul className="text-text space-y-3.5 text-sm">
              <li>Our story</li>
              <li>City journal</li>
              <li>Careers</li>
              <li>Contact</li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
