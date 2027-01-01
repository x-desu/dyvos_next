import Image from "next/image";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-[#07151c] px-5 py-12 text-[#d7e6ea] sm:px-8">
      <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Image src="/logo.jpeg" height={48} width={86} alt="Dyvos" className="h-12 w-[86px] object-contain" />
          <p className="mt-4 text-sm leading-6">
            Dyvostech Consulting Private Ltd.
          </p>
        </div>
        <nav aria-label="Services">
          <h2 className="text-sm font-semibold text-white">Services</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li>AI in diagnosis</li>
            <li>Clinical content systems</li>
            <li>Reporting</li>
            <li>Team training</li>
          </ul>
        </nav>
        <nav aria-label="Company">
          <h2 className="text-sm font-semibold text-white">Company</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/about" className="hover:text-white">
                About
              </Link>
            </li>
            <li>
              <a href="mailto:info@dyvostech.com" className="hover:text-white">
                Contact
              </a>
            </li>
          </ul>
        </nav>
        <nav aria-label="Legal">
          <h2 className="text-sm font-semibold text-white">Legal</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/terms&condition" className="hover:text-white">
                Terms of use
              </Link>
            </li>
            <li>
              <Link href="/privacy-policy" className="hover:text-white">
                Privacy policy
              </Link>
            </li>
            <li>
              <Link href="/cookies" className="hover:text-white">
                Cookie policy
              </Link>
            </li>
          </ul>
        </nav>
      </div>
      <p className="mx-auto mt-10 max-w-6xl text-sm">
        Copyright © {new Date().getFullYear()} Dyvos. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
