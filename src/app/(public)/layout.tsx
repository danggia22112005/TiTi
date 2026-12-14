import { ReactNode } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MotionProvider } from "@/components/motion/MotionPrimitives";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { LanguageProvider } from "@/contexts/LanguageContext";

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <LanguageProvider>
      <MotionProvider>
        <SmoothScroll />
        <div className="flex min-h-screen flex-col bg-[#070709] text-white">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </MotionProvider>
    </LanguageProvider>
  );
}
