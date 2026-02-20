"use client";

import Image from "next/image";
import type { ProcedureData } from "@/app/content/procedures";
import ProcedurePageStandard from "./ProcedurePageStandard";

const procedureSection = (
  <section className="bg-[#f4f1ea] py-24 sm:py-28 lg:py-32">
    <div className="mx-auto w-full max-w-[1200px] px-6 sm:px-10 lg:px-12">
      <div className="text-center">
        <h2 className="text-4xl font-normal leading-tight tracking-tight text-zinc-900 md:text-5xl">
          Our Medical Weight Loss Program Includes
        </h2>
        <p className="mx-auto mt-4 max-w-[640px] text-[17px] leading-relaxed text-zinc-800">
          Physician-supervised weight loss with prescription medications, hormone optimization, and personalized nutrition.
        </p>
      </div>

      <div className="mt-12 sm:mt-14 lg:mt-16">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.08)] sm:aspect-square">
            <Image
              src="/assets/images/wl-glp1.png"
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" aria-hidden />
            <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
              <p className="text-lg font-semibold leading-tight">GLP-1 Medications</p>
              <p className="mt-1.5 text-[14px] leading-relaxed text-white/95">
                FDA-approved injectable medications that reduce appetite, increase feelings of fullness, and help regulate blood sugar.
              </p>
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.08)] sm:aspect-square">
            <Image
              src="/assets/images/wl-hormone.png"
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" aria-hidden />
            <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
              <p className="text-lg font-semibold leading-tight">Hormone Optimization</p>
              <p className="mt-1.5 text-[14px] leading-relaxed text-white/95">
                We test and balance key hormones that affect metabolism and weight. Optimized hormones support faster, more sustainable weight loss.
              </p>
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.08)] sm:aspect-square sm:col-span-2 md:col-span-1">
            <Image
              src="/assets/images/wl-nutrition.png"
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 100vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" aria-hidden />
            <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
              <p className="text-lg font-semibold leading-tight">Personalized Nutrition</p>
              <p className="mt-1.5 text-[14px] leading-relaxed text-white/95">
                Custom nutrition plans designed for your lifestyle and metabolic needs. Learn sustainable eating habits for long-term success.
              </p>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.08)] sm:aspect-square">
            <Image
              src="/assets/images/wl-monitoring.png"
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" aria-hidden />
            <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
              <p className="text-lg font-semibold leading-tight">Regular Monitoring</p>
              <p className="mt-1.5 text-[14px] leading-relaxed text-white/95">
                Ongoing check-ins, lab work, and medication adjustments ensure you're losing weight safely and effectively.
              </p>
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.08)] sm:aspect-square">
            <Image
              src="/assets/images/wl-labs.png"
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" aria-hidden />
            <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
              <p className="text-lg font-semibold leading-tight">Lab Work &amp; Testing</p>
              <p className="mt-1.5 text-[14px] leading-relaxed text-white/95">
                Comprehensive blood work to assess metabolic health, hormone levels, and nutritional status.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 flex justify-center sm:mt-14 lg:mt-16">
        <button
          type="button"
          onClick={() => {
            const el = document.getElementById("consultation-form");
            if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
          }}
          className="h-12 rounded-full bg-black px-10 text-[14px] font-medium text-white shadow-sm transition hover:bg-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/30"
        >
          Book a Consultation
        </button>
      </div>
    </div>
  </section>
);

type ProcedurePageCatchAllProps = {
  data: ProcedureData;
};

export default function ProcedurePageCatchAll({ data }: ProcedurePageCatchAllProps) {
  return (
    <ProcedurePageStandard
      data={data}
      injectedSectionPosition="afterWhyChoose"
      injectedSection={procedureSection}
    />
  );
}
