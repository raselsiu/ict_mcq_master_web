import { APP_INFO } from '../data/appData';

export function Footer() {
  return (
    <footer className="bg-[#F9FDFB] py-10">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <div className="font-display text-base font-bold text-[#0F2922]">
            {APP_INFO.playStoreName}
          </div>
          <p className="mt-1 text-xs text-[#46635A]">
            Developed by {APP_INFO.developer} · © {new Date().getFullYear()} All rights reserved.
          </p>
        </div>

        <nav
          aria-label="Footer links"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#3B544D]"
        >
          <a href="#features" className="hover:text-[#046C4E] hover:underline">
            Features
          </a>
          <a href="#interactive" className="hover:text-[#046C4E] hover:underline">
            Interactive Demo
          </a>
          <a href="#screens" className="hover:text-[#046C4E] hover:underline">
            App Screens
          </a>
          <a
            href={APP_INFO.privacyPolicyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#046C4E] hover:underline"
          >
            Privacy Policy
          </a>
          <a href={`mailto:${APP_INFO.email}`} className="hover:text-[#046C4E] hover:underline">
            {APP_INFO.email}
          </a>
        </nav>
      </div>
    </footer>
  );
}
