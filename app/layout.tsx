// import type { Metadata } from "next";
// import "./globals.css";

// export const metadata: Metadata = {
//   title: "Skycon Infra | Building Repair, Rehabilitation & Waterproofing",
//   description:
//     "Skycon Infra — specialised building repair, structural rehabilitation, waterproofing, painting and civil restoration services in Mumbai.",
//   keywords: [
//     "Skycon Infra",
//     "building repair Mumbai",
//     "building rehabilitation Mumbai",
//     "waterproofing Mumbai",
//     "structural repair Mumbai",
//     "external painting Mumbai",
//   ],
//   icons: {
//     icon: "/images/logo.png",
//   },
// };

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <html lang="en">
//       <body>{children}</body>
//     </html>
//   );
// }



import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Skycon Infra | Building Repair, Rehabilitation & Waterproofing",

  description:
    "Skycon Infra — specialised building repair, structural rehabilitation, waterproofing, painting and civil restoration services in Mumbai.",

  keywords: [
    "Skycon Infra",
    "building repair Mumbai",
    "building rehabilitation Mumbai",
    "waterproofing Mumbai",
    "structural repair Mumbai",
    "external painting Mumbai",
  ],

  icons: {
    icon: [
      {
        url: "/images/logo/logo.png",
        type: "image/png",
      },
    ],
    shortcut: "/images/logo/logo.png",
    apple: [
      {
        url: "/images/logo/logo.png",
        type: "image/png",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}