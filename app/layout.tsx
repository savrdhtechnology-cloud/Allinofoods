import type { Metadata } from "next";
import "@fontsource/dm-serif-display/400.css";
import "@fontsource/dm-serif-display/400-italic.css";
import "@fontsource-variable/inter";
import "./globals.css";
import AnimatedBackground from "@/components/background/AnimatedBackground";
import {MotionProvider,ScrollProgress} from "@/components/fx";

export const metadata: Metadata = {
  title: "ALLINO FOODS & RESTAURANTS",
  description: "ALLINO FOODS & RESTAURANTS — Fresh Food. Local Kitchens. One Platform."
};

export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body className="relative isolate">
    <MotionProvider>
      <ScrollProgress/>
      <AnimatedBackground variant="auto"/>
      <div className="relative z-10">{children}</div>
    </MotionProvider>
  </body></html>;
}
