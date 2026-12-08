import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";

const font = Plus_Jakarta_Sans({ subsets: ["latin"] });

export const metadata = {
  title: { default: "MentorLagbe | Find Your Ideal Tutor", template: "%s | MentorLagbe" },
  description: "Smart tuition & mentorship platform. Find verified tutors by subject, class level, mode and budget.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${font.className} min-h-screen bg-base-100 text-base-content antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}