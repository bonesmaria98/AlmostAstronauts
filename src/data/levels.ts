import type { Level } from "@/lib/types";

/**
 * Content aligned with Tanya Lee Stone's *Almost Astronauts* excerpt
 * and the teacher's CER lesson slides (Jerrie Cobb / Mercury 13).
 */
export const levels: Level[] = [
  {
    id: "model",
    title: "Model Practice",
    subtitle: "Sort like our class example — Jerrie Cobb’s qualifications",
    instructions:
      "Read the excerpt, then drag each sentence into Claim, Evidence, or Reasoning. Use the model we studied together.",
    sourceExcerpt: `Slender, with sky-blue eyes, twenty-eight-year-old Jerrie Cobb had been flying airplanes since she was twelve years old. It was in her blood. She had already logged more than 7,000 hours in the air—far more than John Glenn's 5,000 hours and Scott Carpenter's 2,900 hours. She had ferried military aircraft all over the world and set the world altitude record, as well as a world light-plane speed record.`,
    sourceCitation:
      "From Almost Astronauts: 13 Women Who Dared to Dream by Tanya Lee Stone",
    cards: [
      {
        id: "m-claim",
        text: "Jerrie Cobb was already highly qualified for astronaut testing.",
        correctCategory: "claim",
      },
      {
        id: "m-ev-1",
        text: "She had been flying since age 12.",
        correctCategory: "evidence",
      },
      {
        id: "m-ev-2",
        text: "She logged more than 7,000 flight hours.",
        correctCategory: "evidence",
      },
      {
        id: "m-ev-3",
        text: "She had more hours than John Glenn and Scott Carpenter.",
        correctCategory: "evidence",
      },
      {
        id: "m-reason",
        text: "These details matter because NASA valued skill, training, and experience. The comparison to famous male pilots shows Cobb met — and even exceeded — that standard.",
        correctCategory: "reasoning",
      },
    ],
  },
  {
    id: "evidence-hunt",
    title: "Evidence Hunt",
    subtitle: "Match claims, text evidence, and what it shows",
    instructions:
      "Each row from our Evidence Hunt chart is split into cards. Sort all nine pieces into the correct columns.",
    sourceExcerpt: `Failure was not an option. If she failed, they might never test another woman. NASA might never get a persuasive report from an influential member of their team filled with data making the case for women as astronaut candidates. The pressure was on.

Headlines such as MOON MAID'S READY, NO. 1 SPACE GAL SEEMS A LITTLE ASTRONAUGHTY, and 20 YEARS A PILOT, WANTS TO BE AN "ASTRONETTE" all made light of the situation. Reporters included her physical measurements alongside her test results.`,
    sourceCitation:
      "From Almost Astronauts: 13 Women Who Dared to Dream by Tanya Lee Stone",
    cards: [
      {
        id: "h1-claim",
        text: "Cobb was highly qualified.",
        correctCategory: "claim",
      },
      {
        id: "h1-ev",
        text: '"7,000 hours in the air..."',
        correctCategory: "evidence",
      },
      {
        id: "h1-reason",
        text: "She had the experience NASA valued.",
        correctCategory: "reasoning",
      },
      {
        id: "h2-claim",
        text: "Cobb faced intense pressure.",
        correctCategory: "claim",
      },
      {
        id: "h2-ev",
        text: '"Failure was not an option."',
        correctCategory: "evidence",
      },
      {
        id: "h2-reason",
        text: "Her success mattered for other women too.",
        correctCategory: "reasoning",
      },
      {
        id: "h3-claim",
        text: "The response was not fully fair.",
        correctCategory: "claim",
      },
      {
        id: "h3-ev",
        text: "The media focused on jokes and appearance.",
        correctCategory: "evidence",
      },
      {
        id: "h3-reason",
        text: "Strong evidence did not automatically lead to respect.",
        correctCategory: "reasoning",
      },
    ],
  },
  {
    id: "challenge",
    title: "Challenge Round",
    subtitle: "Sort trickier sentences from the reading",
    instructions:
      "Some cards sound like opinions, and some sound like facts. Think: Is this a main idea, a detail from the text, or an explanation of why it matters?",
    sourceExcerpt: `NASA announced that it "has never had a plan to put a woman into space, it doesn't have one today, and it doesn't expect to have any in the foreseeable future."

Lovelace delivered his news, telling the world about Cobb's outstanding test results. She had "successfully completed the tests given to the seven men in the United States man-in-space project."

The consensus of opinion . . . was that there was too little to learn of value.`,
    sourceCitation:
      "From Almost Astronauts: 13 Women Who Dared to Dream by Tanya Lee Stone",
    cards: [
      {
        id: "c-claim-1",
        text: "NASA was not ready to include women as astronaut candidates.",
        correctCategory: "claim",
      },
      {
        id: "c-ev-1",
        text: 'NASA said it "doesn\'t expect to have any" plan to put a woman in space.',
        correctCategory: "evidence",
      },
      {
        id: "c-reason-1",
        text: "This official statement shows the organization rejected Cobb even after strong test results.",
        correctCategory: "reasoning",
      },
      {
        id: "c-claim-2",
        text: "Jerrie Cobb proved she could pass the same tests as the Mercury 7 men.",
        correctCategory: "claim",
      },
      {
        id: "c-ev-2",
        text: 'She "successfully completed the tests given to the seven men."',
        correctCategory: "evidence",
      },
      {
        id: "c-reason-2",
        text: "Passing those tests should have made her a serious candidate, not a punchline.",
        correctCategory: "reasoning",
      },
      {
        id: "c-ev-3",
        text: "Reporters asked what kind of meats she liked to cook.",
        correctCategory: "evidence",
      },
      {
        id: "c-reason-3",
        text: "Those questions focused on stereotypes instead of her flying skills.",
        correctCategory: "reasoning",
      },
    ],
  },
];

export function getLevel(id: string): Level | undefined {
  return levels.find((l) => l.id === id);
}
