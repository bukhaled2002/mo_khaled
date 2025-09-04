import { GithubIcon, LinkedinIcon, Mail } from "lucide-react";

export default function Navbar() {
  return (
    <header className="border-b sticky top-0 z-50 w-full bg-background px-10 max-w-8xl mx-auto">
      <div className="flex h-16 items-center justify-between">
        {/* Left side */}
        <div className="flex flex-1 items-center gap-2">
          <div className="flex items-center gap-6">
            <a href="#" className="text-white">
              <span>Mohamed Khaled</span>
            </a>
          </div>
        </div>
        {/* Right side */}
        <div className="flex items-center justify-end gap-4">
          <LinkedinIcon />
          <Mail />
          <GithubIcon />
        </div>
      </div>
    </header>
  );
}
