import { draftMode } from "next/headers";
import { exitPreview } from "@/app/actions";
import { Button } from "@/components/Button";
import { getPreviewAccess } from "@/lib/preview";

/** Плашка режиму превʼю з виходом. Звичайні відвідувачі її не бачать. */
export async function PreviewBanner() {
  if (!(await draftMode()).isEnabled) return null;

  const access = await getPreviewAccess();

  return (
    <aside
      aria-label="Режим превʼю"
      className="mt-4 flex flex-col items-start gap-4 rounded-card border border-accent bg-surface p-4 md:flex-row md:items-center md:justify-between"
    >
      <p className="text-body">
        {access
          ? "Режим превʼю: видно чернетки й останні збережені зміни."
          : "Режим превʼю: вхід в адмінку застарів, тому чернеток не видно. Увійди в адмінку ще раз і онови сторінку."}
      </p>
      <form action={exitPreview}>
        <Button type="submit" variant="secondary">
          Вийти з превʼю
        </Button>
      </form>
    </aside>
  );
}
