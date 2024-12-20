'use client';

import siteMetadata from 'content/siteMetadata';
// import ScrambleText from '../ScrambleText';

export default function Contact() {
  return (
    <section className="relative h-screen w-screen py-10 px-12 md:px-32 xl:px-36 dark:bg-black dark:text-white bg-white text-black">
      <div className="flex flex-col justify-evenly h-5/6">
        <span className="text-3xl md:text-6xl xl:text-8xl">
          Let's make something <br></br> great together
        </span>
        <span className="text-3xl md:text-6xl xl:text-8xl text-end">
          Hi@
          <a
            href={`mailto:${siteMetadata.email}`}
            className="underline decoration-[#de1d8d] decoration-3"
          >
            Tejal
          </a>
        </span>
      </div>
    </section>
  );
}
