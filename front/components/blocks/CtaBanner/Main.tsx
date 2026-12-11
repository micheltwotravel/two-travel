import Image from "next/image";
import { SectionLayout } from "@/components/common/SectionLayout";
import { Button } from "@/components/common/UI/Buttons";
import { Heading, Text } from "@/components/common/UI/Typography";
import { getGlobal } from "@/lib/cms";
import type { BlockProps } from "@/types/blocks";
import type { CtaBannerBlock } from "@/types/CtaBannerBlock";

export async function CtaBanner({ data, isFirst }: BlockProps<CtaBannerBlock>) {
  // The logo is a brand asset from the global settings, not a field of the block.
  const logo = data.showLogo === false ? undefined : (await getGlobal()).logo;

  return (
    <SectionLayout background="night" className="relative isolate overflow-hidden">
      {data.image && (
        <>
          <Image
            src={data.image.url}
            alt={data.image.alt}
            fill
            priority={isFirst}
            sizes="100vw"
            className="-z-10 object-cover"
          />
          <div aria-hidden className="absolute inset-0 -z-10 bg-night/60" />
        </>
      )}

      <div className="mx-auto max-w-176 text-center">
        {logo && (
          <Image
            src={logo.url}
            alt={logo.alt}
            width={logo.width}
            height={logo.height}
            className="mx-auto h-13.5 w-auto lg:h-15.5"
          />
        )}
        <Heading as={isFirst ? "h1" : "h2"} size="h2" className="mt-8 lg:mt-7">
          {data.title}
        </Heading>
        {data.text && <Text className="mt-8">{data.text}</Text>}
        {data.ctas && data.ctas.length > 0 && (
          <div className="mt-9 flex flex-col gap-3 lg:flex-row lg:justify-center lg:gap-5.5">
            {data.ctas.map((cta) => (
              <Button key={cta.label} cta={cta} />
            ))}
          </div>
        )}
      </div>
    </SectionLayout>
  );
}
