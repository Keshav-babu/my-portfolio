import { About } from "@/components/about";
import { Header } from "@/components/header";

export default function Home() {
  return (
    <div
      id="app-container"
      className="app-container mx-auto w-full md:max-w-[768px] min-h-screen"
    >
      <header>
        <Header />
      </header>
      <main className="grid gap-16">
        <About />
      </main>
      <footer className="row-start-3 flex gap-[24px] flex-wrap items-center justify-center">
        <p>© 2025 Keshav Mandal. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
