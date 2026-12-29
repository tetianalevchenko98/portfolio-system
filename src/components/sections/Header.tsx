import Link from "next/link";
import { Button } from "@/components/Button";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { Navigation } from "@/components/Navigation";

export function Header() {
  return (
    <header id="header" className="flex items-center gap-2 border-b border-line py-6 md:gap-3">
      {/* На 375 імʼя переходить на два рядки, щоб UA і «Меню» лишилися в тому самому ряду. */}
      <div className="mr-auto flex min-w-0 lg:flex-1">
        <Link
          href="/#top"
          className="rounded-control font-heading text-title hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Тетяна Левченко
        </Link>
      </div>
      {/* Нижче lg «Меню» стоїть праворуч від UA. У коді порядок лишається як на широкому екрані. */}
      <div className="order-last lg:order-none">
        <Navigation />
      </div>
      <div className="flex items-center justify-end gap-3 lg:flex-1">
        {/* Нижче lg «Написати» живе всередині меню. */}
        <div className="hidden lg:flex">
          <Button variant="secondary" href="/#contacts">
            Написати
          </Button>
        </div>
        <LanguageSwitcher />
      </div>
    </header>
  );
}
