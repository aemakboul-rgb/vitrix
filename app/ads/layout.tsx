import type { ReactNode } from "react";
import type { Viewport } from "next";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#082b4f",
  colorScheme: "light",
};

export default function AdsLayout({ children }: { children: ReactNode }) {
  return children;
}
