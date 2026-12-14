// Real testimonials only — add an entry here (exact words, with the person's
// permission) and the home page section appears automatically. Keep it empty
// until then; never invent a quote.
export type Testimonial = {
  quote: string;
  name: string;
  /** e.g. "Team Lead, BU RADIO" — only what the person agrees to publish. */
  role: string;
};

export const testimonials: Testimonial[] = [];
