import Image from "next/image";

export default function Header() {
  return (
    <header className="site-header">
      <div className="site-header__image">
        <Image
          src="/Gemini_Generated_Gif.gif"
          alt=""
          width={640}
          height={360}
          unoptimized
          priority
        />
      </div>
      <h1>Olá, como posso te ajudar hoje?</h1>
    </header>
  );
}
