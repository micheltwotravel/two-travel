import type { Metadata } from "next";
import { SectionLayout } from "@/components/common/SectionLayout";
import { Button } from "@/components/common/UI/Buttons";
import { Pill, PillGroup } from "@/components/common/UI/Pills";
import type { Cta } from "@/types/cms";

export const metadata: Metadata = {
  title: "UI",
};

const ctas: Cta[] = [
  { label: "Plan your trip", href: "#", style: "primary" },
  { label: "Explore venues", href: "#", style: "outlined" },
  { label: "View all villas", href: "#", style: "link" },
];

const destinations = ["All", "Cartagena", "Medellín", "Mexico City", "Tulum", "Cabo"];

/** Every UI primitive on every section background (development only). */
export default function DevUiPage() {
  return (["ivory", "cream", "soft-cream", "night"] as const).map((background) => (
    <SectionLayout key={background} background={background}>
      <div className="flex flex-col gap-8">
        <p className="text-small">{background}</p>
        <div className="flex flex-col gap-4 lg:flex-row">
          {ctas.map((cta) => (
            <Button key={cta.label} cta={cta} />
          ))}
        </div>
        <PillGroup kind="tab" label="Categories">
          <Pill kind="tab" label="Experiences" active />
          <Pill kind="tab" label="Services" />
        </PillGroup>
        <PillGroup label="Destinations">
          {destinations.map((name, index) => (
            <Pill key={name} label={name} active={index === 0} />
          ))}
        </PillGroup>
      </div>
    </SectionLayout>
  ));
}
