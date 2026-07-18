export default function Newsletter() {
  return (
    <section className="mx-auto max-w-[1240px] px-5 py-15 sm:px-7">
      <div className="grid items-center gap-8 rounded-3xl bg-gradient-to-r from-ink to-[#3a1d70] p-9 text-white sm:p-13 md:grid-cols-2">
        <div>
          <h3 className="text-[30px] font-extrabold leading-tight tracking-tight">Get $15 off your first order.</h3>
          <p className="mt-2.5 max-w-[380px] text-[15px] text-[#b9bcc6]">
            Join for early drops, member pricing, and restock alerts. No spam — unsubscribe anytime.
          </p>
        </div>
        <div>
          {/* Demo storefront: this sign-up is presentational and does not submit anywhere. */}
          <div className="flex gap-2.5 rounded-2xl border border-white/10 bg-[#1e2029] py-2 pl-4 pr-2">
            <input
              placeholder="you@email.com"
              className="flex-1 bg-transparent text-[15px] text-white placeholder:text-[#8a8d96] focus:outline-none"
            />
            <button
              type="button"
              className="whitespace-nowrap rounded-[10px] bg-brand px-5 py-3 text-[14.5px] font-semibold text-white transition hover:bg-brand-dark"
            >
              Sign up
            </button>
          </div>
          <div className="mt-3 text-[12px] text-[#8a8d96]">
            By signing up you agree to our terms &amp; privacy policy.
          </div>
        </div>
      </div>
    </section>
  );
}
