import Image from "next/image";

export default function Home() {
  return (
    // <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
     
    // </div>

    <div className="home-bg">
      <img
        src="https://www.ionos.fr/digitalguide/fileadmin/DigitalGuide/Teaser/logo-design-t.jpg"
        alt="background"
        className="bg-image"
      />

      <h1 className="welcome-text">
        WELCOME IN MY WEBSITE
      </h1>
    </div>
  );
}
