"use client";

import Link from "next/link";
import { useEffect } from "react";
import { primaryPhone } from "@/data/site";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <section className="bg-surface py-24">
      <div className="container-x max-w-xl text-center">
        <h1 className="text-3xl font-bold text-primary">Something went wrong</h1>
        <p className="mt-3 text-muted">Sorry, this page hit an unexpected error. Please try again, or call us on {primaryPhone.label}.</p>
        <div className="mt-8 flex justify-center gap-3">
          <button type="button" onClick={reset} className="btn-primary min-h-12">Try again</button>
          <Link href="/" className="btn-outline min-h-12">Go home</Link>
        </div>
      </div>
    </section>
  );
}
