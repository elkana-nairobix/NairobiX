import { useEffect, useRef } from "react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";

export function OpportunityApplicationReceived() {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => { heading.current?.focus(); }, []);
  return (
    <Container width="prose" className="py-24 sm:py-36">
      <Eyebrow>Opportunity Network</Eyebrow>
      <h1 ref={heading} tabIndex={-1} className="mt-6 scroll-mt-28 font-display text-5xl tracking-tight">Application received.</h1>
      <p className="mt-6 text-lg leading-8 text-white/80">Thank you for telling us about your work. We’ll review your application and may contact you by email to discuss a potential partnership.</p>
      <p className="mt-4 text-white/70">A partnership begins only after verification and agreement on commercial terms.</p>
      <Button href="/partnership" className="mt-8">Back to the Opportunity Network →</Button>
    </Container>
  );
}
