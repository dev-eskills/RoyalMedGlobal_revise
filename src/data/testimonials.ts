/**
 * TODO(client): ALL testimonials below are SAMPLES written for layout purposes.
 * Replace them with real student/parent reviews (with written permission) before launch.
 * Keep `sample: true` until a testimonial is real; the site labels samples visibly.
 */
export type Testimonial = {
  name: string;
  role: string;
  city: string;
  university: string;
  quote: string;
  rating: number;
  sample: boolean;
};

export const testimonials: Testimonial[] = [
  {
    name: "Sample Student A",
    role: "MBBS, 1st year",
    city: "Indore",
    university: "BITU, Uzbekistan",
    quote:
      "I was confused between three countries after NEET. The team explained fees, hostel and NMC rules in plain language and never pushed me. The whole process, from admission letter to landing in Bukhara, felt organised.",
    rating: 5,
    sample: true,
  },
  {
    name: "Sample Parent B",
    role: "Parent",
    city: "Bhopal",
    university: "BITU, Uzbekistan",
    quote:
      "As parents, our biggest worry was safety and food. They connected us with seniors already studying there, and someone received our daughter at the airport. We get regular updates even now.",
    rating: 5,
    sample: true,
  },
  {
    name: "Sample Student C",
    role: "MBBS, 2nd year",
    city: "Ujjain",
    university: "BITU, Uzbekistan",
    quote:
      "Documentation and apostille were handled step by step. I liked that every payment went directly to the university with a proper receipt.",
    rating: 5,
    sample: true,
  },
  {
    name: "Sample Parent D",
    role: "Parent",
    city: "Jabalpur",
    university: "BITU, Uzbekistan",
    quote:
      "They gave us a full six-year cost sheet before admission, including hostel, mess and flights, so there were no surprises later.",
    rating: 5,
    sample: true,
  },
];
