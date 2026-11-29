import Link from "next/link";

const PASSAGES = [
  {
    title: "Jerrie Cobb’s qualifications",
    pages: "Excerpt — pages 27–28",
    text: `Slender, with sky-blue eyes, twenty-eight-year-old Jerrie Cobb had been flying airplanes since she was twelve years old. It was in her blood. She had already logged more than 7,000 hours in the air—far more than John Glenn's 5,000 hours and Scott Carpenter's 2,900 hours. She had ferried military aircraft all over the world and set the world altitude record, as well as a world light-plane speed record. And the records she broke were among all pilots—not just women pilots.`,
  },
  {
    title: "Pressure before testing",
    pages: "Excerpt — page 30",
    text: `And then the day arrived. Five months after that fateful meeting on the beach, Cobb got word to report to the Lovelace Clinic, in Albuquerque, New Mexico. It was time to prove that women were up to the job.

Failure was not an option.
If she failed, they might never test another woman.
NASA might never get a persuasive report from an influential member of their team filled with data making the case for women as astronaut candidates.
The pressure was on.`,
  },
  {
    title: "Media response",
    pages: "Excerpt — pages 35–36",
    text: `Headlines such as MOON MAID'S READY, NO. 1 SPACE GAL SEEMS A LITTLE ASTRONAUGHTY, and 20 YEARS A PILOT, WANTS TO BE AN "ASTRONETTE" all made light of the situation.

Reporters included her physical measurements alongside her test results. Or they dropped the test results completely, asking her what kind of meats she liked to cook and marveling at how slim, blond, and dimpled a pilot could be.

NASA was not convinced. They were not even interested. The organization announced that it "has never had a plan to put a woman into space, it doesn't have one today, and it doesn't expect to have any in the foreseeable future."`,
  },
];

export default function ReadPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <nav className="mb-6 text-sm">
        <Link href="/" className="font-bold text-evidence hover:underline">
          ← Back to game
        </Link>
      </nav>

      <h1 className="font-display text-3xl font-bold text-claim">
        Reference reading
      </h1>
      <p className="mt-2 text-sm text-navy/70">
        From Almost Astronauts: 13 Women Who Dared to Dream by Tanya Lee Stone
        (classroom excerpt).
      </p>

      <div className="mt-8 space-y-8">
        {PASSAGES.map((p) => (
          <article key={p.title} className="slide-border bg-white p-6">
            <h2 className="font-bold text-navy">{p.title}</h2>
            <p className="text-xs text-navy/50">{p.pages}</p>
            <div className="accent-bar-left mt-4 whitespace-pre-line text-sm leading-relaxed text-navy/90">
              {p.text}
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
