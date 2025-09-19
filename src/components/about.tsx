import Image from "next/image";
import owlLogo from "../app/logo_owl.png";

export function About() {
  return (
    <section id="about" className="grid gap-4 md:grid-cols-2 items-center">
      <h2 className="col-span-full font-bold text-center">About Me</h2>
      <div className="p-4 text-center">
        <h4>Hi</h4>
        <p>
          I&apos;m <span className="text-amber-300">Keshav Mandal</span>
        </p>
        <p className="mt-2 text-gray-300 text-left">
          A passionate Frontend Developer with 3 years of experience building
          modern, responsive, and user-friendly web applications. Skilled in
          React, Next.js, and Tailwind CSS, I enjoy turning ideas into smooth,
          interactive experiences. Always learning and exploring new ways to
          write cleaner, faster, and more scalable code.
        </p>
      </div>

      <Image
        src={owlLogo}
        alt="logo"
        className="h-80 w-80 rounded-full mx-auto"
      />
    </section>
  );
}
