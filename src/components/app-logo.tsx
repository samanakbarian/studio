import Image from 'next/image';

export function AppLogo() {
  return (
    <div className="flex items-center gap-2">
      <Image src="/icon.svg" alt="StatsAnalys Logo" width={32} height={32} />
      <h1 className="text-xl font-bold font-headline text-primary-foreground tracking-tighter">
        StatsAnalys
      </h1>
    </div>
  );
}
