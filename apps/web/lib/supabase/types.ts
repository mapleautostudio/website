export type { BookingBrand, BookingRow, BookingStatus, BookingTimeWindow } from "@maple/core/supabase/types";
import type { BookingRow } from "@maple/core/supabase/types";

export type BookingInsert = Omit<
  BookingRow,
  "id" | "status" | "brand" | "sms_consent_text" | "email_sent_at" | "created_at" | "updated_at"
> & {
  status?: import("@maple/core/supabase/types").BookingStatus;
  brand?: import("@maple/core/supabase/types").BookingBrand;
  sms_consent_text?: string | null;
};
