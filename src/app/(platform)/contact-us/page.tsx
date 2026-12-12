import type { Metadata } from "next";
import ContactUsContent from "./ContactUsContent";

export const metadata: Metadata = {
  title: "Contact Us | Zova Store",
  description:
    "Get in touch with Zova Store for help with your orders, products, or shopping experience.",
};

export default function ContactUsPage() {
  return <ContactUsContent />;
}