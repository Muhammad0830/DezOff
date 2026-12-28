interface SectionHeaderProps {
  title: string;
  description: string;
  className?: string;
}

export function SectionHeader({ title, description, className = "max-w-2xl mb-10 sm:mb-12" }: SectionHeaderProps) {
  return (
    <div className={className}>
      <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-foreground tracking-tight mb-3">
        {title}
      </h2>
      <p className="text-muted-foreground text-base">{description}</p>
    </div>
  );
}
