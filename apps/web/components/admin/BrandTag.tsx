import { BRAND_LABEL } from "@/lib/brands";
import type { BookingBrand } from "@/lib/supabase/types";

/** Marks a booking for the sibling shop, so the owner can tell the two apart at a glance. */
export function BrandTag({ brand }: { brand: BookingBrand }) {
  return (
    <span
      className="inline-flex items-center"
      style={{
        padding: "4px 10px",
        borderRadius: 2,
        border: "1px solid var(--color-hairline-2)",
        color: "var(--color-fg-1)",
        fontFamily: "var(--font-mono)",
        fontSize: 10,
        fontWeight: 500,
        letterSpacing: "0.16em",
        whiteSpace: "nowrap",
      }}
    >
      {BRAND_LABEL[brand].toUpperCase()}
    </span>
  );
}
