import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ButtonLink } from "@/components/Button";

export default function NotFound() {
  return (
    <PageHero
      title="This route doesn't exist."
      intro="The page you are looking for may have moved. Let us guide you back on course."
      image="/images/wing-clouds.jpg"
      imageAlt=""
    >
      <div className="flex flex-col gap-4 sm:flex-row">
        <ButtonLink href="/" icon={<ArrowRight className="h-4 w-4" />}>
          Back to Home
        </ButtonLink>
        <ButtonLink href="/contact" variant="outline-light">
          Contact Us
        </ButtonLink>
      </div>
    </PageHero>
  );
}
