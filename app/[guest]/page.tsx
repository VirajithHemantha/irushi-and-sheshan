import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Invitation from "../components/Invitation";
import { invitation } from "../data";
import { guestFromSegment } from "../lib/guest";

type Props = { params: Promise<{ guest: string }> };

// Stray file requests (favicon.ico, robots.txt, ...) must not render an invitation.
const looksLikeFile = (s: string) => /\.(ico|png|jpe?g|webp|gif|svg|txt|xml|json|webmanifest|js|css|map)$/i.test(s);

async function resolveGuest(params: Props["params"]) {
  const guest = guestFromSegment((await params).guest);
  if (!guest || looksLikeFile(guest) || !/\p{L}/u.test(guest)) notFound();
  return guest;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const guest = await resolveGuest(params);
  return {
    title: `Dear ${guest} — ${invitation.bride} & ${invitation.groom}'s Wedding Invitation`,
    description: `${guest}, you are warmly invited to celebrate the wedding of ${invitation.bride} & ${invitation.groom} on ${invitation.dateLong}.`,
    robots: { index: false, follow: false },
  };
}

export default async function GuestPage({ params }: Props) {
  const guest = await resolveGuest(params);
  return (
    <>
      <h1 className="sr-only">
        {invitation.bride} &amp; {invitation.groom} wedding invitation for {guest}
      </h1>
      <Invitation guest={guest} />
    </>
  );
}
