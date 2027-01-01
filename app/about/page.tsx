import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "About Dyvos Tech",
  description:
    "Dyvos builds AI software for healthcare diagnosis support, clinical content, reporting, and operations.",
};

const AboutPage = () => {
  return (
    <>
      <div className="bg-[#f4f7f8] text-[#102028]">
        <section className="relative flex min-h-[60vh] items-end overflow-hidden bg-[#07151c] pt-24 text-white">
          <Image
            src="/about.png"
            alt=""
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[#07151c]/65" />
          <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-14 sm:px-8">
            <p className="text-sm font-medium text-[#d7e6ea]">About</p>
            <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">
              Software for the people who run care.
            </h1>
          </div>
        </section>

        <section className="px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2">
            <h2 className="text-4xl font-semibold tracking-tight">Who we are</h2>
            <p className="text-lg leading-8 text-[#3a5058]">
              Dyvos is a healthcare software studio. We build AI-assisted tools
              for diagnosis support, clinical content, reporting, and the
              operations around patient care. The work starts with the team that
              will use the system, then the model and the interface follow.
            </p>
          </div>
        </section>

        <section className="bg-[#07151c] px-5 py-20 text-white sm:px-8 sm:py-28">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2">
            <h2 className="text-4xl font-semibold tracking-tight">Our vision</h2>
            <div>
              <p className="text-lg leading-8 text-[#d7e6ea]">
                Healthcare teams should not have to fight their software to see
                a record, file a report, or train a colleague. We want the
                systems around care to be clear, secure, and quiet enough that
                the clinical work stays in front.
              </p>
              <Link
                href="/#target-project"
                className="mt-8 inline-flex min-h-11 items-center bg-white px-5 py-3 text-sm font-semibold text-[#07151c]"
              >
                Start a project
              </Link>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
};

export default AboutPage;
