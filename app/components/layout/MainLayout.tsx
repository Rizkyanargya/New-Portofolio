import type { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { SmoothScroll } from "../animations/SmoothScroll";
import { PageTransition } from "../animations/PageTransition";

export function MainLayout({ children }: { children: ReactNode }) {
  return (
    <SmoothScroll>
      <div className="min-h-screen flex flex-col bg-paper text-ink overflow-x-clip">
        <Navbar />
        <main className="flex-1">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
      </div>
    </SmoothScroll>
  );
}