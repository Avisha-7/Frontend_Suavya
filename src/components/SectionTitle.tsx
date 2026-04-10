interface SectionTitleProps {
  title: string;
  subtitle?: string;
}

const SectionTitle = ({ title, subtitle }: SectionTitleProps) => {
  return (
    <div className="text-center py-16 md:py-24">
      <h2 className="font-display text-2xl md:text-4xl tracking-luxury uppercase text-foreground">
        {title}
      </h2>
      {subtitle && (
        <p className="font-body text-sm text-muted-foreground mt-4 tracking-wide-luxury uppercase">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionTitle;
