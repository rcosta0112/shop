import type { Metadata } from "next";
import { TextPage } from "@/components/TextPage";

export const metadata: Metadata = {
  title: "About",
  description: "About the artist.",
};

// Body copy is real (owner-written). `meta` entries are still Lorem ipsum placeholders — see
// docs/website/website.md sitemap.
export default function AboutPage() {
  return (
    <TextPage
      title="About"
      meta={[
        { label: "Name", value: "Ricardo Costa" },
        { label: "Size", value: "Medium" },
        { label: "Mental State", value: "Confused" },
      ]}
    >
      <p>
        I was born in the same year Voyager was launched into space.
        Coincidence? Most certainly. Loads of people were born that year.
      </p>
      <p>
        Not much later, I was allowed access to art supplies and started
        immediately wasting them on any available surface and just never stoped.
        I do things mostly on the computer now. It&apos;s a lot easier to clean
        up afterwards.
      </p>
      <p>
        This site has some of the work I&apos;ve done in the past couple years
        when I wasn&apos;t busy doing proper grown up work or just, you know,
        parenting.
      </p>
      <p>
        I&apos;m not an ostensively obsessive person, but I&apos;m a bit
        embarassed by the amount of back-story I came up with in my head for
        these characters. Some of them are from unfinished game projects, some
        for work stuff. They all have names and very specific personalities.
      </p>
      <p>
        I live in <s>Tokyo</s> <s>Amsterdam</s> Lisbon with my wife and son. We
        do our best to have a good time.
      </p>
    </TextPage>
  );
}
