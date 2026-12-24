"use client";

import { smartStoreButtonText, smartStoreDestination } from "@/lib/smartstore";

type Props = {
  productId: string;
  productName: string;
  value: number;
  children: React.ReactNode;
};

export default function MetaCheckoutButton({ productId, productName }: Props) {
  return (
    <a
      href={smartStoreDestination(productId)}
      onClick={() => window.fbq?.("trackCustom", "SmartStoreClick", { content_ids: [productId], content_name: productName })}
      className="flex items-center justify-center rounded-2xl bg-blue-600 px-6 py-4 text-center text-base font-bold text-white transition hover:bg-blue-700"
    >
      {smartStoreButtonText(productId)}
    </a>
  );
}
