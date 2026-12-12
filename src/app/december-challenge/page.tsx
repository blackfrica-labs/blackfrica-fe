import type { Metadata } from "next";
import {
  Megaphone,
  CalendarDays,
  Trophy,
  ArrowUpRight,
  FileText,
  Video,
  Camera,
} from "lucide-react";

const ENTRY_FORM_URL = "https://forms.gle/gcbFssqcNFnxtKK5A";

export const metadata: Metadata = {
  title: "December Challenge: A Naija Christmas Story | BLACKfrica",
  description:
    "Registration is live for the BLACKfrica December Challenge: A Naija Christmas Story. ₦150k+ in prizes and rewards for creative writers and visual artists.",
};

const categories = ["Creative Writing", "Visual Arts"];

const guidelines: { title: string; body: React.ReactNode }[] = [
  {
    title: "Introduction Video",
    body: (
      <>
        Record a 60 seconds video in an environment with good lighting and no
        noise stating your name, age, state, geopolitical zone, creative
        category and why your entry should be considered.
      </>
    ),
  },
  {
    title: "Register",
    body: (
      <>
        Visit{" "}
        <a
          href="#register"
          className="font-semibold text-brand-gold hover:underline"
        >
          www.blackfrica.xyz
        </a>{" "}
        to register using the entry form at the end of these guidelines. Complete your details and upload your introduction video
        and a clear headshot.
      </>
    ),
  },
  {
    title: "Submit Your Creative Entry",
    body: (
      <ul className="mt-2 space-y-1.5 list-disc pl-5">
        <li>
          <span className="font-semibold text-text-primary">Creative Writers</span>{" "}
          (Essay, poetry, poem, etc.): PDF format
        </li>
        <li>
          <span className="font-semibold text-text-primary">Visual Artists</span>{" "}
          (Digital art, Illustrations, Painting, etc.): JPEG, JPG or PNG format
        </li>
      </ul>
    ),
  },
  {
    title: "Follow Us",
    body: (
      <>
        Follow <span className="font-semibold text-text-primary">BLACKfrica</span>{" "}
        and all our{" "}
        <span className="font-semibold text-text-primary">partners/sponsors</span>{" "}
        across every social media platform.{" "}
        <span className="font-semibold text-brand-red">This is mandatory!</span>
      </>
    ),
  },
  {
    title: "Collaboration Post",
    body: (
      <>
        Create a video announcing your participation on your personal social
        media page and tag{" "}
        <span className="font-semibold text-text-primary">BLACKfrica</span> for
        collaboration.
      </>
    ),
  },
  {
    title: "Use the Official Hashtags",
    body: (
      <div className="mt-2 flex flex-wrap gap-2">
        {[
          "#naijachristmasstory",
          "#blackfricadecemberchallenge",
          "#blackfrica",
        ].map((tag) => (
          <span
            key={tag}
            className="px-3 py-1 rounded-full bg-brand-gold-glow border border-brand-gold-border text-brand-gold text-xs sm:text-sm font-medium"
          >
            {tag}
          </span>
        ))}
      </div>
    ),
  },
];

const videoQuestions = [
  "What's your name and how old are you?",
  "Where are you based? State of residence and geopolitical zone in Nigeria.",
  "What do you do creatively and how long have you been practising as a creative writer or a visual artist?",
  "How did you hear about the BLACKfrica December Challenge? Was it through social media, a friend, the BLACKfrica team, or another source?",
  "Tell us about your submission. What inspired your artwork or writing, what makes it stand out, and why do you believe it deserves to win?",
];

const dates = [
  { label: "Submission Opens", value: "13th December, 2026 to 3rd January, 2027" },
  { label: "Winners Announcement", value: "27th January, 2027" },
];

const prizes = [
  { medal: "🥇", place: "Winner", amount: "₦70,000" },
  { medal: "🥈", place: "First Runner-up", amount: "₦50,000" },
  { medal: "🥉", place: "Second Runner-up", amount: "₦30,000" },
];

export default function DecemberChallengePage() {
  return (
    <div className="bg-bg-primary transition-colors">
      {/* 1. Announcement */}
      <section className="bg-[#673301] text-[#F5EEEE]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full border border-[#F2B705]/40 text-[#F2B705] text-xs font-semibold uppercase tracking-widest">
            <Megaphone className="w-3.5 h-3.5" />
            Registration is live
          </div>

          <h1 className="font-mamakilo text-3xl sm:text-5xl lg:text-6xl leading-tight">
            The BLACKfrica December Challenge: A Naija Christmas Story
          </h1>

          <p className="inline-block px-6 py-2 rounded-full bg-[#F2B705] text-[#673301] font-bold text-base sm:text-lg">
            ₦150k+ in prizes and rewards.
          </p>

          <p className="text-sm sm:text-base font-medium">
            Submission Opens: 13th December, 2026 to 3rd January, 2027
          </p>

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            {categories.map((c) => (
              <span
                key={c}
                className="px-5 py-2 rounded-full bg-[#F5EEEE] text-[#673301] text-sm font-semibold"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-20">
        {/* 2. Submission guidelines */}
        <section className="space-y-8">
          <h2 className="font-mamakilo text-2xl sm:text-4xl text-text-primary text-center">
            Contestants Submission Guidelines
          </h2>

          <div className="p-5 rounded-2xl border border-brand-gold-border bg-brand-gold-glow text-sm sm:text-base text-text-secondary leading-relaxed">
            <span className="font-bold text-text-primary">IMPORTANT NOTE:</span>{" "}
            Read these guidelines carefully and follow all instructions as
            stated. Ensure you meet every requirement to avoid
            disqualification. Incomplete submissions or failure to comply may
            result in disqualification.
          </div>

          <ol className="space-y-4">
            {guidelines.map((g, i) => (
              <li
                key={g.title}
                className="flex gap-4 p-5 rounded-2xl bg-card-bg border border-card-border"
              >
                <span className="shrink-0 w-9 h-9 rounded-full bg-brand-gold text-black font-bold flex items-center justify-center">
                  {i + 1}
                </span>
                <div className="text-sm sm:text-base text-text-secondary leading-relaxed">
                  <h3 className="font-bold uppercase tracking-wide text-text-primary mb-1">
                    {g.title}
                  </h3>
                  {g.body}
                </div>
              </li>
            ))}
          </ol>

          {/* What to prepare: mirrors the upload instructions in the entry form */}
          <div className="space-y-5 pt-6">
            <div className="text-center space-y-2">
              <h2 className="font-mamakilo text-2xl sm:text-4xl text-text-primary">
                Prepare Before You Enter
              </h2>
              <p className="text-sm sm:text-base text-text-secondary">
                The entry form will ask you to upload these three things. Get
                them ready first.
              </p>
            </div>

            {/* Entry */}
            <div className="p-5 sm:p-6 rounded-2xl bg-card-bg border border-card-border space-y-3 text-sm sm:text-base text-text-secondary leading-relaxed">
              <h3 className="flex items-center gap-3 font-bold uppercase tracking-wide text-text-primary">
                <FileText className="w-5 h-5 text-brand-gold shrink-0" />
                1. Your Entry
              </h3>
              <p>
                Upload your original piece, and share the story behind your
                work. Please ensure your file meets the format requirements
                before uploading.
              </p>
              <div>
                <p className="font-semibold text-text-primary">Accepted file formats:</p>
                <ul className="mt-1 space-y-1 list-disc pl-5">
                  <li>
                    <span className="font-semibold text-text-primary">Creative Writing:</span>{" "}
                    PDF only (.pdf)
                  </li>
                  <li>
                    <span className="font-semibold text-text-primary">Visual Art:</span>{" "}
                    Image files only (.jpg, .jpeg, .png, etc.)
                  </li>
                </ul>
              </div>
              <p className="p-3 rounded-xl border border-brand-red/40 bg-brand-red/10 text-text-primary">
                Please ensure your file matches your selected category.{" "}
                <span className="font-semibold text-brand-red">
                  Entries submitted in the wrong format will not be reviewed or
                  judged.
                </span>
              </p>
            </div>

            {/* Video */}
            <div className="p-5 sm:p-6 rounded-2xl bg-card-bg border border-card-border space-y-3 text-sm sm:text-base text-text-secondary leading-relaxed">
              <h3 className="flex items-center gap-3 font-bold uppercase tracking-wide text-text-primary">
                <Video className="w-5 h-5 text-brand-gold shrink-0" />
                2. A 60-Second Introduction Video
              </h3>
              <p>
                Please introduce yourself in a 60-second video using the
                following questions as a guide:
              </p>
              <ol className="space-y-1.5 list-decimal pl-5">
                {videoQuestions.map((q) => (
                  <li key={q}>{q}</li>
                ))}
              </ol>
              <p>
                <span className="font-semibold text-text-primary">
                  Keep your video within 60 seconds.
                </span>{" "}
                Be clear, concise and expressive. We want to know you,
                understand your creative journey and hear why you believe your
                submission deserves to be recognised.
              </p>
            </div>

            {/* Headshot */}
            <div className="p-5 sm:p-6 rounded-2xl bg-card-bg border border-card-border space-y-3 text-sm sm:text-base text-text-secondary leading-relaxed">
              <h3 className="flex items-center gap-3 font-bold uppercase tracking-wide text-text-primary">
                <Camera className="w-5 h-5 text-brand-gold shrink-0" />
                3. A Clear Photograph of Yourself
              </h3>
              <p>
                Please upload a professional headshot or a clear portrait of
                yourself. Make sure your face is visible, the image is
                well-lit, and it is not heavily filtered. Please upload a JPG,
                JPEG, or PNG file.
              </p>
            </div>
          </div>

          {/* Register CTA: placed after the guidelines so entrants read them first */}
          <div
            id="register"
            className="scroll-mt-24 p-6 sm:p-8 rounded-3xl bg-[#673301] text-[#F5EEEE] text-center space-y-4"
          >
            <h3 className="font-mamakilo text-2xl sm:text-3xl">
              Ready to enter?
            </h3>
            <p className="text-sm sm:text-base text-[#F5EEEE]/85 max-w-xl mx-auto">
              Make sure you have followed every step above, then fill the entry
              form and upload your entry, introduction video and headshot.
            </p>
            <a
              href={ENTRY_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-[#F2B705] hover:bg-[#ffc61a] text-[#673301] font-extrabold uppercase tracking-wider transition-all active:scale-95"
            >
              Register &amp; Submit Your Entry
              <ArrowUpRight className="w-5 h-5" />
            </a>
            <p className="text-xs text-[#F5EEEE]/70">
              Opens in Google Forms. You will need to sign in with a Google
              account to upload files.
            </p>
          </div>
        </section>

        {/* 3. Dates & 4. Prizes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <section className="p-6 sm:p-8 rounded-3xl bg-card-bg border border-card-border space-y-5">
            <h2 className="font-mamakilo text-2xl sm:text-3xl text-text-primary flex items-center gap-3">
              <CalendarDays className="w-6 h-6 text-brand-gold" />
              Important Dates
            </h2>
            <ul className="space-y-4">
              {dates.map((d) => (
                <li key={d.label}>
                  <span className="block text-xs font-semibold uppercase tracking-widest text-text-muted">
                    {d.label}
                  </span>
                  <span className="text-text-primary font-medium">{d.value}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="p-6 sm:p-8 rounded-3xl bg-card-bg border border-card-border space-y-5">
            <h2 className="font-mamakilo text-2xl sm:text-3xl text-text-primary flex items-center gap-3">
              <Trophy className="w-6 h-6 text-brand-gold" />
              Prize Pool
            </h2>
            <ul className="space-y-3">
              {prizes.map((p) => (
                <li
                  key={p.place}
                  className="flex items-center justify-between gap-4 py-2 border-b border-border-primary last:border-0"
                >
                  <span className="flex items-center gap-3 text-text-secondary">
                    <span className="text-xl" aria-hidden>
                      {p.medal}
                    </span>
                    {p.place}
                  </span>
                  <span className="font-bold text-text-primary">{p.amount}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* 5. Closing */}
        <section className="text-center space-y-2">
          <p className="font-mamakilo text-2xl sm:text-4xl text-brand-gold">
            Keep Tradition Alive!!!
          </p>
          <p className="font-mamakilo text-lg sm:text-2xl text-text-primary">
            Wear the Culture. On-Chain. On-Style.
          </p>
        </section>
      </div>
    </div>
  );
}
