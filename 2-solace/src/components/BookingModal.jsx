import {
  CalendarDays,
  Check,
  ChevronDown,
  ArrowUpRight,
  X,
} from "lucide-react";

export default function BookingModal({ open, booked, onClose, onSubmit }) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 px-5 py-8"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-lg bg-paper p-6 md:p-10">
        <button
          onClick={onClose}
          aria-label="Close reservation form"
          className="absolute right-5 top-5 text-ink/60 hover:text-ink"
        >
          <X className="size-5" />
        </button>
        {booked ? (
          <div className="py-10 text-center">
            <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-olive text-white">
              <Check className="size-6" />
            </div>
            <h2 className="section-title mt-6">A beautiful choice.</h2>
            <p className="body-copy mx-auto mt-4 max-w-xs">
              Your request is with us. We will be in touch shortly to make the
              details feel just right.
            </p>
            <button className="button-primary mt-8" onClick={onClose}>
              Back to the house
            </button>
          </div>
        ) : (
          <>
            <p className="eyebrow">Make it yours</p>
            <h2 className="section-title mt-4">Reserve your stay.</h2>
            <p className="body-copy mt-4">
              Tell us when you would like to come and we will find the right
              room for you.
            </p>
            <form className="mt-8 grid gap-5" onSubmit={onSubmit}>
              <label className="grid gap-2 text-sm">
                <span className="eyebrow">Your name</span>
                <input
                  required
                  className="border-b border-line bg-transparent py-2 outline-none focus:border-olive"
                />
              </label>
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="grid gap-2 text-sm">
                  <span className="eyebrow">Check in</span>
                  <span className="relative">
                    <CalendarDays className="absolute right-0 top-2 size-4 text-olive" />
                    <input
                      required
                      type="date"
                      className="w-full border-b border-line bg-transparent py-2 outline-none focus:border-olive"
                    />
                  </span>
                </label>
                <label className="grid gap-2 text-sm">
                  <span className="eyebrow">Check out</span>
                  <span className="relative">
                    <CalendarDays className="absolute right-0 top-2 size-4 text-olive" />
                    <input
                      required
                      type="date"
                      className="w-full border-b border-line bg-transparent py-2 outline-none focus:border-olive"
                    />
                  </span>
                </label>
              </div>
              <label className="grid gap-2 text-sm">
                <span className="eyebrow">Room preference</span>
                <span className="relative">
                  <ChevronDown className="pointer-events-none absolute right-0 top-2 size-4 text-olive" />
                  <select className="w-full appearance-none border-b border-line bg-transparent py-2 outline-none focus:border-olive">
                    <option>The Sea Room</option>
                    <option>The Garden Room</option>
                    <option>The House Room</option>
                  </select>
                </span>
              </label>
              <button className="button-primary mt-3 w-full">
                Request availability <ArrowUpRight className="size-4" />
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
