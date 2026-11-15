import { describe, expect, it } from "vitest";
import { findings } from "./sample";

/**
 * The sample is hand-written, so nothing upstream holds its explanations to
 * the sentence they cite. A claim that the employer gets to decide, define or
 * determine the scope of a restriction is only allowed when the quoted
 * sentence itself grants that power.
 */
const unilateralPower =
  /whatever the Company|Company (later )?(says|decides|defines|determines|chooses)/i;
const grantsPower = /sole discretion|as (determined|defined) by the Company|Company (shall|may) determine/i;

describe("sample findings", () => {
  for (const f of findings) {
    it(`${f.code} does not credit the Company with a power its sentence does not grant`, () => {
      if (grantsPower.test(f.sentence)) return;
      const claims = [f.meaning, ...f.measures.map((m) => m.value)];
      for (const claim of claims) expect(claim).not.toMatch(unilateralPower);
    });
  }

  /**
   * A counter-offer is shown under "Counter-offer to send back", so it has to
   * be replacement wording for the clause, not directions for drafting one.
   * No sentence of it may open with an editing instruction.
   */
  const editingVerb =
    /^(Reduce|Limit|Strike|Carve|Make|Require|Set|Remove|Prorate|Cap|Attach|Apply|Add|Delete|Replace|Change|Narrow|Shorten|Insert|Ask)\b/;

  for (const f of findings) {
    it(`${f.code} counter-offer is replacement wording, not editing directions`, () => {
      const sentences = f.counter.split(/(?<=[.;])\s+/).map((x) => x.trim());
      for (const sentence of sentences) expect(sentence).not.toMatch(editingVerb);
    });
  }
});
