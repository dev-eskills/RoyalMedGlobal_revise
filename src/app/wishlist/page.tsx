import { PageHero } from "@/components/ui";
import WishlistView from "@/components/WishlistView";
import { pageMetadata } from "@/lib/seo";

export const metadata = { ...pageMetadata({ title: "Your Wishlist", description: "Universities you've saved on this device.", path: "/wishlist" }), robots: { index: false } };

export default function WishlistPage() {
  return (
    <>
      <PageHero crumbs={[{ name: "Wishlist" }]} eyebrow="Saved" title="Your wishlist" text="Universities you've saved on this device. Tap the heart on any university card to add it." />
      <section className="section bg-surface"><div className="container-x"><WishlistView /></div></section>
    </>
  );
}
