import { LogoMark } from "@/components/brand/logo"

/**
 * First-visit intro, in CSS only so it never waits on JavaScript:
 * the mark draws itself, a counter runs to 100, then the curtain lifts.
 * The inline script skips it for the rest of the browser session.
 */
const skip = `try{if(sessionStorage.getItem("fm-intro")){document.documentElement.classList.add("intro-seen")}else{sessionStorage.setItem("fm-intro","1")}}catch(e){}`

export function Preloader({ place }: { place: string }) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: skip }} />
      <div aria-hidden className="preloader">
        <div className="flex flex-col items-center gap-6">
          <LogoMark className="size-20 text-[#F4F1EA]" tile={false} animate />
          <p className="font-display text-[15px] font-semibold tracking-[-0.01em] text-[#F4F1EA]">
            Félicien Mukamba<span className="text-[#FF6A3D]">.</span>
          </p>
        </div>
        <div className="absolute inset-x-6 bottom-6 flex items-end justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-[#F4F1EA]/60 md:inset-x-10 md:bottom-10">
          <span>{place}</span>
          <span className="preloader-count font-display text-[clamp(3rem,9vw,7rem)] font-semibold leading-none tracking-[-0.05em] text-[#F4F1EA]" />
        </div>
      </div>
    </>
  )
}
