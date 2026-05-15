import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TimeSync — Find Optimal Meeting Times Across Timezones",
  description: "Input team locations and get the best meeting slots considering work hours, holidays, and daylight saving time. Built for remote team leads."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="bb7aa69f-95af-4e78-b1c6-a708eca81b7a"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
