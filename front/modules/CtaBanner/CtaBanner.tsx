import { Button } from "@/components/Button";
import { Media } from "@/components/Media";
import { SectionLayout } from "@/components/SectionLayout";
import { Heading, Text } from "@/components/Typography";
import { getGlobal } from "@/lib/payload";
import type { ModuleProps } from "@/modules/RenderModules";
import type { CtaBannerModule } from "@/payload-types";

export async function CtaBanner({ data, isFirst }: ModuleProps<CtaBannerModule>) {
  // The logo is a brand asset from the Header global, not a field of the module.
  const logo = data.showLogo === false ? undefined : (await getGlobal("header")).logo;
  const hasImage = typeof data.image === "object" && data.image?.url;

  return (
    <SectionLayout background="night" className="relative isolate overflow-hidden">
      {hasImage && (
        <>
          <Media media={data.image} fill priority={isFirst} sizes="100vw" className="-z-10 object-cover" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-night/60" />
        </>
      )}

      <div className="mx-auto max-w-176 text-center">
        <Media media={logo} className="mx-auto h-13.5 w-auto lg:h-15.5" />
        <Heading as={isFirst ? "h1" : "h2"} size="h2" className="mt-element">
          {data.title}
        </Heading>
        {data.text && <Text className="mt-element">{data.text}</Text>}
        {data.ctas && data.ctas.length > 0 && (
          <div className="mt-element flex flex-col gap-3 lg:flex-row lg:justify-center lg:gap-5.5">
            {data.ctas.map((cta, index) => (
              <Button key={cta.id ?? index} link={cta.link} />
            ))}
          </div>
        )}
      </div>
    </SectionLayout>
  );
}
