import { GoldDefs } from "./components/ornaments";
import { Blessings } from "./components/Blessings";
import { Celebrations } from "./components/Celebrations";
import { Chrome } from "./components/Chrome";
import { ExperienceProvider } from "./components/ExperienceProvider";
import { Families } from "./components/Families";
import { Finale } from "./components/Finale";
import { Invocation } from "./components/Invocation";
import { Muhurtham } from "./components/Muhurtham";
import { Patrika } from "./components/Patrika";
import { Rites } from "./components/Rites";
import { Shloka } from "./components/Shloka";
import { Threshold } from "./components/Threshold";

/**
 * శుభ ముహూర్తం — the story of one auspicious moment.
 *
 *   Threshold     the guest opens carved doors beneath a toranam
 *   ౦ Invocation  the patrika's first lines: blessings, Vinayaka, the two names
 *   ౧ Shloka      the prayer to the planets, lit word by word
 *   ౨ Families    two houses joined by a thread, knotted at the seal
 *   ౩ Muhurtham   the sky turns until Dhanussu lagnam rises; the countdown
 *   ౪ Rites       what the guest will witness at the mandapam
 *   ౫ Celebrations  morning kalyanam, evening reception
 *   ౬ Patrika     the printed card itself
 *   ౭ Blessings   the hosts and the family circle
 *   Finale        akshintalu, the lamp, passing the invitation on
 */
export default function RamyaWedsSaiPage() {
  return (
    <ExperienceProvider>
      <GoldDefs />
      <Threshold />
      <main>
        <Invocation />
        <Shloka />
        <Families />
        <Muhurtham />
        <Rites />
        <Celebrations />
        <Patrika />
        <Blessings />
        <Finale />
      </main>
      <Chrome />
    </ExperienceProvider>
  );
}
