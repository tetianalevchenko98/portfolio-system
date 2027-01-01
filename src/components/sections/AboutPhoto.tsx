import Image from "next/image";
import aboutPhoto from "@/assets/about-photo.jpg";

export function AboutPhoto() {
  return (
    // Від lg фото в лівій колонці лишається на місці, поки прокручується права.
    <Image
      src={aboutPhoto}
      alt="Тетяна Левченко біля старовинних дерев'яних дверей під час подорожі"
      sizes="(min-width: 1280px) 515px, (min-width: 1024px) 40vw, (min-width: 768px) 50vw, 100vw"
      preload
      data-hero="photo"
      data-parallax
      className="aspect-portrait w-full self-center rounded-card md:w-1/2 lg:sticky lg:top-8 lg:col-span-5 lg:w-full lg:self-start"
    />
  );
}
