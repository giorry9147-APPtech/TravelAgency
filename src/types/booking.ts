export type BookingFormData = {
  fullName: string;
  email: string;
  phone: string;
  guests: number;
  preferredDate: string;
  pickupPreference: "yes" | "no" | "unsure";
  extras: string;
  notes: string;
};

export type BookingFormErrors = Partial<Record<keyof BookingFormData, string>>;

export type BookingFormStatus = "idle" | "submitting" | "success" | "error";

export type TourSummary = {
  slug: string;
  title: string;
  image: string;
  price: string;
  duration: number;
  availability: string;
  location?: string;
};
