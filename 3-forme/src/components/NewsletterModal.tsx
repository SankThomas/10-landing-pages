import { ArrowUpRight, X } from "lucide-react";
import type { SyntheticEvent } from "react";

interface NewsletterModalProps {
  newsletterOpen: boolean;
  setNewsletterOpen: (open: boolean) => void;
  subscribed: boolean;
  submitNewsletter: (event: SyntheticEvent<HTMLFormElement>) => void;
  email: string;
  setEmail: (event: string) => void;
}

export default function NewsletterModal({
  newsletterOpen,
  setNewsletterOpen,
  subscribed,
  submitNewsletter,
  email,
  setEmail,
}: NewsletterModalProps) {
  return (
    <div>
      {newsletterOpen && (
        <div
          className="modal-backdrop"
          role="presentation"
          onClick={() => setNewsletterOpen(false)}
        >
          <div
            className="newsletter-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setNewsletterOpen(false)}
              aria-label="Close"
            >
              <X size={18} />
            </button>
            {subscribed ? (
              <>
                <span className="kicker">THANK YOU</span>
                <h2>You're on the list.</h2>
                <p>
                  We'll send occasional notes from the studio, never more than
                  is useful.
                </p>
              </>
            ) : (
              <>
                <span className="kicker">THE QUIET LIST</span>
                <h2>A little less noise.</h2>
                <p>
                  Occasional notes on good objects, thoughtful spaces, and the
                  lives they hold.
                </p>
                <form onSubmit={submitNewsletter}>
                  <label htmlFor="email">Your email address</label>
                  <div className="email-row">
                    <input
                      id="email"
                      type="email"
                      required
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder="you@example.com"
                    />
                    <button className="dark-button" type="submit">
                      Join <ArrowUpRight size={15} />
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
