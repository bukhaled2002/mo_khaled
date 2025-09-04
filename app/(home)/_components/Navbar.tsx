import { GithubIcon, LinkedinIcon, Mail } from "lucide-react";

export default function Navbar() {
  return (
    <header className="border-b px-4 md:px-6 sticky top-0 z-50 w-full bg-background">
      <div className="flex h-16 items-center justify-between gap-4">
        {/* Left side */}
        <div className="flex flex-1 items-center gap-2">
          <div className="flex items-center gap-6">
            <a href="#" className="text-white">
              <span>Mohamed Khaled</span>
            </a>
          </div>
        </div>
        {/* Right side */}
        <div className="flex flex-1 items-center justify-end gap-4">
          <LinkedinIcon />
          <Mail />
          <GithubIcon />
        </div>
      </div>
    </header>
  );
}
