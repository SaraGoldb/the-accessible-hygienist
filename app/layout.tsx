import type { Metadata } from "next";
import { ClerkProvider, Show, UserButton } from '@clerk/nextjs'
import { Playfair_Display, Lato } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-playfair",
  display: "swap",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-lato",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Accessible Hygienist",
  description: "Oral care session tracker for dementia caregivers · by Erica Solomon, RDH",
};

// use font variable names instead of className so the variable can be used anywhere in the app, not just on the body
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
      <html lang="en" suppressHydrationWarning>
        <body className={`${playfairDisplay.variable} ${lato.variable}`}>  
            <ClerkProvider>
              <Show when="signed-in">
                <UserButton appearance={{ elements: { rootBox: "fixed top-4 right-4 z-50"}}}/>
              </Show>
              {/* for light and dark mode switching */}
              <ThemeProvider
                attribute="class"
                defaultTheme="system"
                enableSystem
                disableTransitionOnChange
              >
                {children}
              </ThemeProvider>
            </ClerkProvider>
        </body>
      </html>
  );
}