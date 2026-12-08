import Image from "next/image";
import Link from "next/link";
import { client } from "@/sanity/client";
import { PROFILE_QUERY } from "@/sanity/queries";
import BackToTopButton from "@/components/BackToTopButton";

export const metadata = {
  title: "Beyond the Code — Ritchie Poh",
  description:
    "The other side of Ritchie Poh: international guest services, climbing, and community building.",
};

const NAV_LINKS = [
  { label: "Guest services", href: "#guest-services" },
  { label: "Climbing", href: "#climbing" },
  { label: "Community", href: "#community" },
];

const CHAPTER_LINKS = [
  { num: "01", label: "Guest services", href: "#guest-services" },
  { num: "02", label: "Climbing", href: "#climbing" },
  { num: "03", label: "Community", href: "#community" },
];

const CLIMBING_HIGHLIGHTS = [
  "Top-rope belay",
  "Lead belay",
  "Bouldering",
  "Sport climbing",
];

const COMMUNITY_ROLES = [
  {
    eyebrow: "GDG George Town",
    title: "Co-Lead",
    description:
      "My first experience with developer communities was at Universiti Sains Malaysia. The energy and generosity of that community inspired me to take a more active role, eventually becoming a Co-Lead at GDG George Town.",
  },
  {
    eyebrow: "Assassins Robotics",
    title: "Robotics mentor",
    description:
      "I teach students aged 7–15 about robotics and help them prepare for tournaments: from brainstorming and testing to keeping test logs and practising their presentations. Watching an idea become a working robot never gets old.",
  },
  {
    eyebrow: "From USM to George Town",
    title: "Community member → Co-Lead",
    description:
      "At USM, I joined Google Developer Groups on Campus, then known as Google Developer Student Clubs. Connecting with people from different backgrounds taught me the value of collaboration, communication, and making room for everyone.",
  },
];

async function getContactEmail() {
  try {
    const profile = await client.fetch(PROFILE_QUERY, {}, { next: { revalidate: 60 } });
    return profile?.email || "ritchiepoh@gmail.com";
  } catch {
    return "ritchiepoh@gmail.com";
  }
}

export default async function BeyondTheCodePage() {
  const email = await getContactEmail();

  return (
    <div className="min-h-screen bg-[#111210] text-[#edede6] font-[family-name:var(--font-titillium-web-regular)]">
      {/* Navigation */}
      <header className="border-b border-[#30312d] bg-[#111210]">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-6 py-5 md:h-[96px] md:px-12 md:py-0 lg:px-[104px]">
          <Link
            href="/"
            className="font-[family-name:var(--font-titillium-web-semi-bold)] text-[28px] leading-[1.45] text-[#edede6] hover:text-[#c4cf9a] transition-colors"
          >
            ritchiep.
          </Link>
          <nav
            aria-label="Beyond the Code sections"
            className="flex flex-wrap items-center gap-5 text-[15px] leading-[1.45] text-[#c2c2b9] sm:gap-8 md:text-[16px] lg:gap-12"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-[#edede6] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#connect"
              className="hover:text-[#edede6] transition-colors whitespace-nowrap"
            >
              Let’s connect <span style={{ fontVariantEmoji: "text" }}>↗&#xFE0E;</span>
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-[104px]">
        {/* Introduction */}
        <section className="pt-12 lg:pt-[80px]">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,1fr)_390px]">
            <div>
              <p className="text-[15px] leading-[1.45] text-[#bcbeb3]">
                • &nbsp;THE OTHER SIDE OF RITCHIE
              </p>
              <h1 className="mt-4 text-[48px] leading-[1.06] text-[#edede6] sm:text-[64px] lg:text-[86px]">
                People. Purpose.
                <span className="block italic text-[#c4cf9a]">
                  Possibilities.
                </span>
              </h1>
              <p className="mt-7 max-w-[530px] text-[18px] leading-[1.45] text-[#b4b6ac] lg:mt-[38px] lg:text-[20px]">
                Hi, I’m Ritchie — a climber, community builder, and lifelong
                learner. From international guest services to sharing a climb,
                this is my world beyond the code.
              </p>
              <div className="mt-8 lg:mt-[36px]">
                <a
                  href="#chapters"
                  className="inline-flex w-[245px] items-center justify-between border-b border-[#30312d] pb-2 text-[18px] leading-[1.45] text-[#edede6] hover:border-[#c4cf9a] hover:text-[#c4cf9a] transition-colors"
                >
                  <span>Explore my experiences</span>
                  <span>↓</span>
                </a>
              </div>
              <p className="mt-8 text-[15px] leading-[1.45] text-[#a7aa9e] lg:mt-[42px]">
                Based in Penang, Malaysia
                <span className="mx-3">/</span>
                Always curious
              </p>
            </div>

            {/* Arch Portrait + Sage Badge */}
            <div className="relative mx-auto w-full max-w-[390px] lg:mx-0">
              <div className="relative h-[410px] w-full overflow-hidden rounded-tl-[190px] rounded-tr-[190px] bg-[#262823]">
                <Image
                  src="/beyond-the-code/ritchie-portrait.png"
                  alt="Ritchie Poh sitting with coffee"
                  fill
                  sizes="(max-width: 1024px) 100vw, 390px"
                  className="object-cover"
                  priority
                />
              </div>
              <div
                aria-hidden="true"
                className="absolute -right-1.5 -top-5 flex size-[78px] items-center justify-center rounded-full bg-[#c4cf9a]"
              >
                <span
                  className="select-none text-[50px] leading-none text-[#22251c]"
                  style={{ fontVariantEmoji: "text" }}
                >
                  ✳&#xFE0E;
                </span>
              </div>
              <div className="mt-[18px] flex items-center justify-between text-[15px] leading-[1.45] text-[#a7aa9e]">
                <span>Different hats. Same curiosity.</span>
                <span>001 — RP</span>
              </div>
            </div>
          </div>
        </section>

        {/* Chapter Index */}
        <section
          id="chapters"
          className="mt-12 flex flex-col justify-between gap-4 border-y border-[#30312d] py-6 md:flex-row md:items-center lg:mt-[36px] lg:h-[86px] lg:py-0"
        >
          <p className="text-[16px] leading-[1.45] text-[#aeb1a4]">
            Three chapters. One curious person.
          </p>
          <div className="flex flex-wrap items-center gap-6 text-[16px] leading-[1.45] text-[#d0d2c6] lg:gap-12">
            {CHAPTER_LINKS.map((chapter) => (
              <a
                key={chapter.href}
                href={chapter.href}
                className="hover:text-[#c4cf9a] transition-colors"
              >
                {chapter.num} &nbsp;{chapter.label} ↓
              </a>
            ))}
          </div>
        </section>

        {/* 01 / Guest services */}
        <section id="guest-services" className="pt-8">
          <div className="flex items-center justify-between">
            <h2 className="text-[26px] leading-[1.45] text-[#edede6] lg:text-[30px]">
              01 &nbsp;/&nbsp; Guest services
            </h2>
            <span
              aria-hidden="true"
              className="text-[36px] leading-[1.45] text-[#a3b18a] lg:text-[44px]"
              style={{ fontVariantEmoji: "text" }}
            >
              ◎
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-[575px_1fr] lg:gap-[93px]">
            <div>
              <p className="text-[15px] leading-[1.45] text-[#a9b29a]">
                WORKING HOLIDAY / INTERNATIONAL GUEST SERVICES
              </p>
              <h3 className="mt-1.5 text-[36px] leading-[47px] text-[#edede6] lg:text-[46px]">
                New places.
                <br />
                Genuine connections.
              </h3>
            </div>
            <div className="lg:pt-1">
              <p className="max-w-[532px] text-[18px] leading-[26px] text-[#b5bcab] lg:text-[20px]">
                Two very different settings. The same focus on people. My
                working holiday brought me into hospitality and recreation,
                meeting guests from around the world.
              </p>
              <p className="mt-4 max-w-[532px] text-[21px] italic leading-[29px] text-[#c4cf9a] lg:text-[23px]">
                Different settings. The same warm welcome.
              </p>
            </div>
          </div>

          {/* Food runner card */}
          <div className="relative mt-8 min-h-[238px] overflow-hidden border border-[#30312d] bg-[#111210]">
            <div
              className="pointer-events-none absolute inset-y-0 right-0 left-0 sm:left-[32%]"
              style={{
                maskImage: "url('/beyond-the-code/food-runner-mask.svg')",
                WebkitMaskImage: "url('/beyond-the-code/food-runner-mask.svg')",
                maskSize: "100% 100%",
                WebkitMaskSize: "100% 100%",
                maskRepeat: "no-repeat",
                WebkitMaskRepeat: "no-repeat",
              }}
            >
              <div className="relative size-full opacity-35 sm:opacity-[0.79]">
                <Image
                  src="/beyond-the-code/food-runner-photo.png"
                  alt=""
                  width={1024}
                  height={1024}
                  className="size-full object-cover object-[50%_15%] lg:absolute lg:left-[0.04%] lg:top-[-5.71%] lg:h-[352.1%] lg:w-full lg:max-w-none"
                />
              </div>
            </div>
            <div className="relative z-10 max-w-[548px] px-6 py-6 lg:px-[23px] lg:py-[24px]">
              <p className="text-[16px] leading-[21px] text-[#a9b29a]">
                Five-star hotel · Working Holiday
              </p>
              <h4 className="mt-1.5 text-[34px] leading-[49px] text-[#edede6] lg:text-[43px]">
                Food runner
              </h4>
              <p className="mt-3 text-[18px] leading-[25px] text-[#b9c0ae] lg:text-[20px]">
                As a food runner in a five-star hotel, I experienced the
                guest-facing side of hospitality in an international setting.
                This chapter of my working holiday was about service, connecting
                with people, and being part of a hotel team.
              </p>
            </div>
          </div>

          <div className="my-2.5 h-px bg-[#30312d]" />

          {/* Track attendant card */}
          <div className="relative min-h-[238px] overflow-hidden border border-[#30312d] bg-[#111210]">
            <div
              className="pointer-events-none absolute inset-y-0 left-0 right-0 sm:right-[32%]"
              style={{
                maskImage: "url('/beyond-the-code/track-attendant-mask.svg')",
                WebkitMaskImage:
                  "url('/beyond-the-code/track-attendant-mask.svg')",
                maskSize: "100% 100%",
                WebkitMaskSize: "100% 100%",
                maskRepeat: "no-repeat",
                WebkitMaskRepeat: "no-repeat",
              }}
            >
              <div className="relative size-full opacity-35 sm:opacity-[0.79]">
                <Image
                  src="/beyond-the-code/track-attendant-photo.png"
                  alt=""
                  width={1024}
                  height={1024}
                  className="size-full object-cover object-[50%_20%] lg:absolute lg:left-[0.01%] lg:top-[-21.36%] lg:h-[352.1%] lg:w-full lg:max-w-none"
                />
              </div>
            </div>
            <div className="relative z-10 px-6 py-6 sm:ml-[42%] lg:ml-0 lg:py-[24px] lg:pl-[683px] lg:pr-[23px]">
              <p className="text-[16px] leading-[21px] text-[#a9b29a]">
                Go-kart track · Working Holiday
              </p>
              <h4 className="mt-1.5 text-[34px] leading-[49px] text-[#edede6] lg:text-[43px]">
                Track attendant
              </h4>
              <p className="mt-3 text-[18px] leading-[25px] text-[#b9c0ae] lg:text-[20px]">
                My working holiday also took me to a go-kart track, where I
                worked as a track attendant. Alongside my hotel experience, this
                role gave me a different perspective on guest services in an
                active, recreational setting.
              </p>
            </div>
          </div>

          <div className="mt-2.5 h-px bg-[#30312d]" />
        </section>

        {/* 02 / Climbing */}
        <section
          id="climbing"
          className="relative mt-12 min-h-[680px] border-b border-[#30312d] lg:mt-[59px]"
        >
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              maskImage: "url('/beyond-the-code/climbing-mask.svg')",
              WebkitMaskImage: "url('/beyond-the-code/climbing-mask.svg')",
              maskSize: "100% 100%",
              WebkitMaskSize: "100% 100%",
              maskRepeat: "no-repeat",
              WebkitMaskRepeat: "no-repeat",
            }}
          >
            <Image
              src="/beyond-the-code/climbing-photo.png"
              alt=""
              fill
              sizes="(max-width: 1232px) 100vw, 1232px"
              className="object-cover opacity-30"
            />
          </div>

          <div className="relative z-10 py-14 lg:pb-[88px] lg:pt-[90px]">
            <div className="flex items-center justify-between">
              <h2 className="text-[26px] leading-[1.45] text-[#edede6] lg:text-[30px]">
                02 &nbsp;/&nbsp; Climbing
              </h2>
              <span
                aria-hidden="true"
                className="text-[36px] leading-[1.45] text-[#a3b18a] lg:text-[44px]"
                style={{ fontVariantEmoji: "text" }}
              >
                ↟
              </span>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-12 lg:mt-[66px] lg:grid-cols-[565px_1fr] lg:gap-[95px]">
              <div>
                <p className="text-[15px] leading-[1.45] text-[#a9b29a]">
                  BOULDERING / SPORT CLIMBING
                </p>
                <h3 className="mt-2 text-[44px] leading-[1.1] text-[#edede6] lg:text-[62px]">
                  A little trust.
                  <br />A new perspective.
                </h3>
                <p className="mt-8 max-w-[505px] text-[18px] leading-[1.45] text-[#b5bcab] lg:mt-[38px] lg:text-[20px]">
                  Climbing is more than reaching the top. It’s working through a
                  sequence, trusting your partner, and sharing the small
                  discoveries that make a move click.
                </p>
                <p className="mt-6 max-w-[540px] text-[22px] italic leading-[1.45] text-[#c4cf9a] lg:mt-[35px] lg:text-[25px]">
                  The best beta is the kind you share.
                </p>
              </div>

              <div>
                <p className="text-[16px] leading-[1.45] text-[#a9b29a]">
                  Bouldering &amp; sport climbing
                </p>
                <h4 className="mt-1 text-[28px] leading-[1.45] text-[#edede6] lg:text-[32px]">
                  Rock climber &amp; belay partner
                </h4>
                <p className="mt-4 text-[18px] leading-[1.45] text-[#b9c0ae]">
                  Climbing is something I love sharing with others. I have
                  experience in both top-rope belaying and lead belaying, and
                  enjoy exchanging tips and techniques for bouldering and sport
                  climbing — working through a sequence, finding a different
                  approach, and learning together.
                </p>
                <div className="my-6 h-px bg-[#30312d]" />
                <ul className="grid grid-cols-1 gap-x-6 gap-y-5 text-[18px] leading-[1.45] text-[#d0d8c2] sm:grid-cols-2">
                  {CLIMBING_HIGHLIGHTS.map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <span style={{ fontVariantEmoji: "text" }}>↗&#xFE0E;</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 03 / Community */}
        <section
          id="community"
          className="border-b border-[#30312d] py-14 lg:pb-[96px] lg:pt-[90px]"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-[26px] leading-[1.45] text-[#edede6] lg:text-[30px]">
              03 &nbsp;/&nbsp; Community
            </h2>
            <span
              aria-hidden="true"
              className="text-[36px] leading-[1.45] text-[#a3b18a] lg:text-[44px]"
              style={{ fontVariantEmoji: "text" }}
            >
              ✳&#xFE0E;
            </span>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-12 lg:mt-[66px] lg:grid-cols-[565px_1fr] lg:gap-[95px]">
            <div>
              <p className="text-[15px] leading-[1.45] text-[#a9b29a]">
                PEOPLE / EDUCATION / LEADERSHIP
              </p>
              <h3 className="mt-2 text-[44px] leading-[1.1] text-[#edede6] lg:text-[62px]">
                Make room.
                <br />
                Grow together.
              </h3>
              <p className="mt-8 max-w-[505px] text-[18px] leading-[1.45] text-[#b5bcab] lg:mt-[38px] lg:text-[20px]">
                From finding my people at university to bringing others together
                in George Town, community has always been a place to learn,
                contribute, and pass something on.
              </p>
              <p className="mt-6 max-w-[540px] text-[22px] italic leading-[1.45] text-[#c4cf9a] lg:mt-[35px] lg:text-[25px]">
                Connection over everything.
              </p>
            </div>

            <div>
              {COMMUNITY_ROLES.map((role, index) => (
                <div key={role.title}>
                  {index > 0 && <div className="my-8 h-px bg-[#30312d]" />}
                  <p className="text-[16px] leading-[1.45] text-[#a9b29a]">
                    {role.eyebrow}
                  </p>
                  <h4 className="mt-1 text-[28px] leading-[1.45] text-[#edede6] lg:text-[32px]">
                    {role.title}
                  </h4>
                  <p className="mt-4 text-[18px] leading-[1.45] text-[#b9c0ae]">
                    {role.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 04 / About */}
        <section
          id="about"
          className="grid grid-cols-1 gap-10 py-14 lg:grid-cols-[550px_1fr] lg:gap-[110px] lg:py-[90px]"
        >
          <div>
            <p className="text-[15px] leading-[1.45] text-[#a9ad9d]">
              04 / THE PERSON BEHIND IT ALL
            </p>
            <h2 className="mt-4 text-[38px] italic leading-[1.1] text-[#c4cf9a] lg:text-[52px]">
              Curiosity is the
              <br />
              common thread.
            </h2>
          </div>

          <div>
            <p className="text-[22px] leading-[1.45] text-[#d2d5c8] lg:text-[24px]">
              I’ve always been drawn to the things that bring people together —
              a shared idea, a new challenge, or a simple conversation.
            </p>
            <div className="mt-6 space-y-6 text-[18px] leading-[1.45] text-[#aeb3a3]">
              <p>
                My working holiday brought me into international guest services,
                from food running at a five-star hotel to working as a go-kart
                track attendant. Away from work, you’ll find me climbing —
                belaying a partner or sharing tips for bouldering and sport
                climbing.
              </p>
              <p>
                Alongside mentoring young minds and building communities in
                George Town, these experiences keep teaching me new ways to
                connect with people. Different settings, same curiosity.
              </p>
            </div>
          </div>
        </section>

        {/* Let's connect */}
        <section
          id="connect"
          className="flex flex-col justify-between gap-8 rounded-[8px] border border-[#363b2e] bg-[#20251b] px-6 py-8 md:px-[47px] md:py-[41px] lg:min-h-[256px] lg:flex-row lg:items-center"
        >
          <div>
            <p className="text-[15px] leading-[1.45] text-[#b2bba3]">
              GOOD CONVERSATIONS START SOMEWHERE
            </p>
            <h2 className="mt-2 text-[34px] leading-[1.45] text-[#edede6] lg:text-[46px]">
              Let’s make something meaningful.
            </h2>
            <p className="mt-2 text-[18px] leading-[1.45] text-[#bbc2af]">
              A community idea, a collaboration, or just a hello.
            </p>
          </div>

          <a
            href={`mailto:${email}`}
            className="inline-flex h-[56px] w-fit shrink-0 items-center justify-center gap-4 whitespace-nowrap rounded-[28px] bg-[#d2ddbc] px-7 text-[18px] leading-[1.45] text-[#22281a] hover:bg-[#c4cf9a] transition-colors"
          >
            <span>Let’s chat</span>
            <span style={{ fontVariantEmoji: "text" }}>↗&#xFE0E;</span>
          </a>
        </section>

        {/* Footer */}
        <footer className="mt-14 flex flex-col items-start justify-between gap-4 pb-12 text-[15px] leading-[1.45] sm:flex-row sm:items-center lg:mt-[70px]">
          <p className="text-[#a5aa9a]">© 2026 Ritchie Poh</p>
          <p className="text-[#a5aa9a]">
            Made with intention. Always a work in progress.
          </p>
          <BackToTopButton />
        </footer>
      </main>
    </div>
  );
}
