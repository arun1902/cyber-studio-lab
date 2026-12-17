export function PageHero({
  kicker,
  title,
  children,
}: {
  index?: string;
  kicker: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="relative overflow-hidden bg-[linear-gradient(180deg,#efeaff_0%,#f7f7f8_100%)] px-5 pb-14 pt-32 md:px-8 md:pb-16 md:pt-36">
      <div className="relative mx-auto max-w-[1200px] text-center">
        <p className="text-sm font-medium text-purple">{kicker}</p>
        <h1 className="mx-auto mt-4 max-w-3xl font-sans text-[clamp(2.2rem,5vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.04em] text-paper">
          {title}
        </h1>
        {children && (
          <div className="mx-auto mt-5 max-w-2xl text-base leading-7 text-mist md:text-lg">{children}</div>
        )}
      </div>
    </header>
  );
}
