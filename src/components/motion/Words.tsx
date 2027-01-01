import { Fragment } from "react";

/** Ділить заголовок на слова, щоб вони зʼявлялися по черзі. Пробіли лишаються звичайними. */
export function Words({ text }: { text: string }) {
  return text.split(" ").map((word, index) => (
    <Fragment key={index}>
      {index > 0 && " "}
      <span data-word className="inline-block">
        {word}
      </span>
    </Fragment>
  ));
}
