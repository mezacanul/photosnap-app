import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "@/app/globals.css";
import Header from "@/components/Layout/Header";
import Footer from "@/components/Layout/Footer";
import { fetchCMSData } from "@/lib/cms";

const Commissioner = DM_Sans({
  subsets: ["latin"],
  variable: "--next-font-commissioner",
});

export const metadata: Metadata = {
  title: "Photosnap",
  description:
    "Photosnap is a platform for sharing your photos with the world. It's a simple and easy to use platform for sharing your photos with the world.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cmsData = await fetchCMSData({
    region: "en",
    resource: "main",
  });
  console.log(cmsData);
  return (
    <html
      lang="en"
      className={`${Commissioner.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header data={cmsData} />
        <main>{children}</main>
        <Footer data={cmsData} />
        {/* <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(cmsData.jsonLD).replace(
              /</g,
              "\\u003c"
            ),
          }}
        /> */}
      </body>
    </html>
  );
}
