import type { Metadata } from "next";
import { Show, SignInButton, SignUpButton, UserButton } from '@clerk/nextjs'
import { ClerkProvider } from "@/components/clerk-provider";
import { ThemeProviderWrapper } from "@/components/theme-provider";
import { Montserrat } from "next/font/google";
import "./globals.css";

const montserratFont = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  title: "Exes-os AI Executive Assistant",
  description: "Exes-os AI Executive Assistant is a platform that helps you manage your business efficiently and effectively.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${montserratFont.className} antialiased`}
      >
        <ThemeProviderWrapper>
          <ClerkProvider>
           
            {children}
            <footer className="flex flex-col md:flex-row justify-between items-center p-6 h-auto mt-8 bg-gray-100 border-t border-gray-200 text-gray-700 text-sm">
              <div className="flex items-center mb-3 md:mb-0">
                <span className="font-semibold text-base tracking-wide mr-2">Create Next App</span>
                <span className="mx-2 inline text-gray-400">&bull;</span>
                <span>© {new Date().getFullYear()} All rights reserved.</span>
              </div>
              <div className="flex gap-4 mb-3 md:mb-0">
                <a href="/privacy" className="hover:text-[#6c47ff] transition" aria-label="Privacy Policy">Privacy Policy</a>
                <span className="mx-1 text-gray-300">|</span>
                <a href="/terms" className="hover:text-[#6c47ff] transition" aria-label="Terms of Service">Terms</a>
                <span className="mx-1 text-gray-300">|</span>
                <a href="/contact" className="hover:text-[#6c47ff] transition" aria-label="Contact">Contact</a>
              </div>
              <div className="flex gap-2">
                <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="hover:text-[#6c47ff] transition">
                  <svg height={20} width={20} viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19.633 7.997c.014.199.014.399.014.598 0 6.098-4.644 13.13-13.13 13.13-2.609 0-5.042-.762-7.092-2.062.362.041.715.055 1.094.055 2.167 0 4.162-.736 5.759-1.977-2.021-.041-3.728-1.371-4.312-3.205.284.055.574.09.874.09.418 0 .832-.055 1.22-.161-2.124-.425-3.727-2.303-3.727-4.553v-.058a4.61 4.61 0 002.09.579 4.44 4.44 0 01-1.964-3.697c0-.816.221-1.585.616-2.249a12.784 12.784 0 009.308 4.735c-.07-.326-.107-.664-.107-1.011C7.675 7.636 9.311 6 11.33 6c1.303 0 2.484.549 3.31 1.434a8.735 8.735 0 002.796-1.066 4.449 4.449 0 01-1.957 2.453 8.98 8.98 0 002.584-.676 9.506 9.506 0 01-2.187 2.16z" />
                  </svg>
                </a>
                <a href="https://github.com/grm-gh" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-[#6c47ff] transition">
                  <svg height={20} width={20} viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.418 2.865 8.166 6.839 9.504.5.09.682-.216.682-.481 0-.237-.009-.868-.013-1.703-2.782.605-3.369-1.342-3.369-1.342-.454-1.154-1.11-1.462-1.11-1.462-.909-.621.069-.609.069-.609 1.004.07 1.533 1.032 1.533 1.032.892 1.529 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.339-2.221-.253-4.555-1.112-4.555-4.951 0-1.093.39-1.988 1.029-2.686-.103-.254-.447-1.273.098-2.655 0 0 .84-.27 2.75 1.025A9.564 9.564 0 0112 6.844c.849.004 1.705.115 2.504.337 1.909-1.296 2.748-1.025 2.748-1.025.547 1.382.203 2.401.1 2.655.64.698 1.027 1.593 1.027 2.686 0 3.849-2.337 4.695-4.566 4.943.359.309.678.923.678 1.861 0 1.343-.012 2.426-.012 2.758 0 .268.18.576.688.479C19.138 20.18 22 16.433 22 12.017 22 6.484 17.523 2 12 2z" />
                  </svg>
                </a>
                <a href="mailto:gyanurajmaniar@gmail.com" aria-label="Email" className="hover:text-[#6c47ff] transition">
                  <svg height={20} width={20} viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm0 2v.01L12 13 4 6.01V6h16zM4 20V8.236l7.384 6.49a1 1 0 001.232 0L20 8.236V20H4z" />
                  </svg>
                </a>
              </div>
            </footer>
          </ClerkProvider>
        </ThemeProviderWrapper>
      </body>
    </html>
  );
}