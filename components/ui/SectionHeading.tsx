import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  body?: string;
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  body,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <p className="eyebrow mb-4">{eyebrow}</p>
      <h2 className="text-balance text-3xl font-semibold leading-[1.1] text-text md:text-4xl lg:text-5xl">
        {title}
      </h2>
      {body && (
        <p className="mt-5 text-balance text-base leading-relaxed text-text-muted md:text-lg">
          {body}
        </p>
      )}
    </div>
  );
}
