import { AppLogo } from './app-logo';

export default function Header() {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-primary px-4 md:px-6">
      <AppLogo />
    </header>
  );
}
