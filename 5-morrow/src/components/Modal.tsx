import { ArrowRight, X } from "lucide-react";
import type React from "react";

interface ModalProps {
  subscribed: boolean;
  showSubscribe: boolean;
  setShowSubscribe: (name: boolean) => void;
  handleSubscribe: (event: React.SyntheticEvent<HTMLFormElement>) => void;
  email: string;
  setEmail: (name: string) => void;
}

export default function Modal({
  subscribed,
  showSubscribe,
  setShowSubscribe,
  handleSubscribe,
  email,
  setEmail,
}: ModalProps) {
  return (
    <>
      {showSubscribe && (
        <div className="modal-backdrop" onClick={() => setShowSubscribe(false)}>
          <div
            className="subscribe-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setShowSubscribe(false)}
              aria-label="Close"
            >
              <X size={18} />
            </button>
            {subscribed ? (
              <>
                <p className="eyebrow">You’re on the list</p>
                <h2>
                  Good things
                  <br />
                  <em>are coming.</em>
                </h2>
                <p>
                  We’ll keep you posted on fresh roasts, slow mornings, and the
                  occasional good idea.
                </p>
              </>
            ) : (
              <>
                <p className="eyebrow">A note from Morrow</p>
                <h2>
                  Good mornings
                  <br />
                  <em>start here.</em>
                </h2>
                <p>
                  Get coffee notes, new releases, and a little inspiration for
                  your inbox.
                </p>
                <form onSubmit={handleSubscribe}>
                  <input
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="Your email address"
                    required
                  />
                  <button className="button button-dark" type="submit">
                    Sign me up <ArrowRight size={15} />
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
