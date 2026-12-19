import { Suspense } from "react";
import { BookingsHome } from "@/components/bookings/BookingsHome";

export const metadata = { title: "Bookings · Creators.app" };

export default function BookingsPage() {
  return (
    <Suspense>
      <BookingsHome />
    </Suspense>
  );
}
