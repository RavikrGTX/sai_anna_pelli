import { GoldDefs } from "@/components/ornaments";
import { Blessings } from "@/components/experience/Blessings";
import { Celebrations } from "@/components/experience/Celebrations";
import { Chrome } from "@/components/experience/Chrome";
import { ExperienceProvider } from "@/components/experience/ExperienceProvider";
import { Families } from "@/components/experience/Families";
import { Finale } from "@/components/experience/Finale";
import { Invocation } from "@/components/experience/Invocation";
import { Muhurtham } from "@/components/experience/Muhurtham";
import { Patrika } from "@/components/experience/Patrika";
import { Rites } from "@/components/experience/Rites";
import { Shloka } from "@/components/experience/Shloka";
import { Threshold } from "@/components/experience/Threshold";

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
export default function Home() {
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
