import Link from "next/link";

export default function PromoBanners() {
  return (
    <section className="mx-auto max-w-[1240px] px-5 pt-13 sm:px-7">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="flex min-h-[220px] flex-col justify-between rounded-3xl bg-gradient-to-br from-[#251743] to-[#141020] p-9 text-white">
          <div>
            <div className="mb-3 text-[12.5px] font-semibold uppercase tracking-wider text-[#b79cff]">
              Wearables
            </div>
            <h3 className="text-[28px] font-extrabold leading-tight tracking-tight">
              Track everything.
              <br />
              Charge less often.
            </h3>
            <p className="mt-2 max-w-[320px] text-[14.5px] text-[#b9bcc6]">
              NovaWatch SE &amp; Pro — from $229.
            </p>
          </div>
          <Link
            href="/?category=Wearables#catalog"
            className="mt-6 self-start rounded-xl bg-white px-5 py-2.5 text-[14px] font-semibold text-ink transition hover:bg-[#f0f0ef]"
          >
            Shop wearables
          </Link>
        </div>

        <div className="flex min-h-[220px] flex-col justify-between rounded-3xl border border-black/[0.06] bg-gradient-to-br from-[#eef2fb] to-[#e4ebfa] p-9">
          <div>
            <div className="mb-3 text-[12.5px] font-semibold uppercase tracking-wider text-brand">Audio</div>
            <h3 className="text-[28px] font-extrabold leading-tight tracking-tight text-ink">
              Noise off.
              <br />
              The good stuff on.
            </h3>
            <p className="mt-2 max-w-[320px] text-[14.5px] text-[#4a4d57]">
              Headphones, earbuds &amp; speakers — up to 20% off.
            </p>
          </div>
          <Link
            href="/?category=Audio#catalog"
            className="mt-6 self-start rounded-xl bg-ink px-5 py-2.5 text-[14px] font-semibold text-white transition hover:bg-brand"
          >
            Shop audio
          </Link>
        </div>
      </div>
    </section>
  );
}
