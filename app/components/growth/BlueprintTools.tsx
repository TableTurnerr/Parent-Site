"use client";
// Free tools for estimate-heavy trades (2026-12-02): an estimate follow-up text pack with the visitor's own business
// name filled in, and an unsold-estimate calculator. Both read ?trade= for example numbers and wording. Everything
// runs in the browser; nothing is sent anywhere.
import { useState } from "react";
import { Input, Shell, Stat, TemplateList, clamp, num, usd, type TemplateGroup } from "@/app/components/growth/Calculators";
import { TRADE_PRESETS, useApplyPreset, useTradePreset } from "@/app/lib/trade-presets";

const field = "mt-1 w-full rounded-lg border border-line bg-surface px-3 py-2 text-sm text-ink outline-none focus:border-primary";

function followUps(biz: string, name: string, job: string): TemplateGroup[] {
  const b = biz.trim() || "{business}";
  const n = name.trim() || "{your name}";
  const j = job.trim() || "{the job}";
  return [
    {
      group: "Texts after the estimate",
      items: [
        { name: "1. Same day", when: "Within an hour of sending the estimate.", text: `Hi {first name}, it's ${n} from ${b}. I just sent your estimate for ${j}. Any questions, text me here. Happy to walk through it.` },
        { name: "2. Day 2", when: "If you haven't heard back.", text: `Hi {first name}, ${n} at ${b}. Did the estimate come through okay? Some people like a quick call to go over the options. Would that help?` },
        { name: "3. Day 4", when: "Answer the question most people don't ask.", text: `Hi {first name}, one thing people often ask about ${j}: {common question, e.g. how long it takes / what the warranty covers}. Short answer: {answer}. Anything else I can clear up?` },
        { name: "4. Day 7", when: "Make it easy to say yes or no.", text: `Hi {first name}, ${n} here. No pressure at all. Are you still thinking about ${j}, or did you go another way? Either answer helps me plan our schedule.` },
        { name: "5. Day 10", when: "Give a real reason to decide now, only if it's true.", text: `Hi {first name}, our schedule for {month} is filling up. If you'd like ${j} done before {date / the season}, I can hold a spot for you this week.` },
        { name: "6. Day 14", when: "The polite close.", text: `Hi {first name}, I'll stop checking in after this one. If the timing isn't right, no problem. Your estimate is good until {date}, and you can text this number any time.` },
        { name: "7. 60 to 90 days later", when: "Old estimates still close.", text: `Hi {first name}, ${n} from ${b}. You got an estimate from us for ${j} a while back. Is it still on your list? Happy to update the price or the options.` },
      ],
    },
    {
      group: "Voicemails",
      items: [
        { name: "First call", when: "Day 2 or 3, if they haven't replied to texts.", text: `Hi {first name}, it's ${n} with ${b}, calling about the estimate for ${j}. I wanted to see if you had any questions. You can call or text me back at {number}. Thanks!` },
        { name: "Last call", when: "Around day 14.", text: `Hi {first name}, ${n} from ${b} again. Just closing the loop on your estimate. If you'd like to go ahead or change anything, call or text {number}. Otherwise, no worries, and thanks for considering us.` },
      ],
    },
  ];
}

export function EstimateFollowUpTexts() {
  const trade = useTradePreset();
  const [biz, setBiz] = useState("");
  const [name, setName] = useState("");
  const [job, setJob] = useState("");
  useApplyPreset(trade, (p) => setJob((j) => j || `your ${p.job.replace(/^(a|an) /, "")}`));
  return (
    <div className="space-y-10">
      <form className="card grid gap-4 p-5 md:grid-cols-3 md:p-8" onSubmit={(e) => e.preventDefault()} aria-label="Fill in your details">
        <label className="text-sm font-medium text-ink">Business name<input className={field} value={biz} onChange={(e) => setBiz(e.target.value)} placeholder="Summit Roofing" /></label>
        <label className="text-sm font-medium text-ink">Your first name<input className={field} value={name} onChange={(e) => setName(e.target.value)} placeholder="Mike" /></label>
        <label className="text-sm font-medium text-ink">The job<input className={field} value={job} onChange={(e) => setJob(e.target.value)} placeholder="your new roof" /></label>
        <p className="text-xs text-muted md:col-span-3">The texts update as you type. Only text customers who gave you their number for this job, and stop when they ask you to.</p>
      </form>
      <TemplateList groups={followUps(biz, name, job)} />
    </div>
  );
}

export function UnsoldEstimateCalculator() {
  const trade = useTradePreset();
  const [perMonth, setPerMonth] = useState(20);
  const [ticket, setTicket] = useState(4500);
  const [close, setClose] = useState(30);
  const [target, setTarget] = useState(35);
  const [old, setOld] = useState(120);
  const [revive, setRevive] = useState(5);
  useApplyPreset(trade, (p) => {
    setTicket(p.ticket);
    setClose(p.close);
    setTarget(p.close + 5);
  });

  const est = clamp(perMonth, 0, 1e5);
  const t = clamp(ticket, 0, 1e8);
  const extraJobs = est * Math.max(0, clamp(target, 0, 100) - clamp(close, 0, 100)) / 100;
  const extraMo = extraJobs * t;
  const revivedJobs = clamp(old, 0, 1e6) * (clamp(revive, 0, 100) / 100);
  const revivedRev = revivedJobs * t;
  const label = trade ? TRADE_PRESETS[trade.key].label : null;

  return (
    <Shell
      inputs={
        <>
          {label && <p className="rounded-xl bg-primary-soft/60 px-4 py-3 text-sm text-ink">Example numbers for {label}. Type your own over them.</p>}
          <div className="grid gap-5 sm:grid-cols-2">
            <Input id="ue-per" label="Estimates you send a month" value={perMonth} onChange={setPerMonth} />
            <Input id="ue-ticket" label="Average job value" value={ticket} onChange={setTicket} step={100} prefix="$" />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <Input id="ue-close" label="Close rate today" value={close} onChange={setClose} max={100} suffix="%" />
            <Input id="ue-target" label="Close rate with steady follow-up" value={target} onChange={setTarget} max={100} suffix="%" hint="A few points is realistic." />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <Input id="ue-old" label="Old estimates that never closed" value={old} onChange={setOld} hint="Last 6 to 24 months." />
            <Input id="ue-revive" label="Share you could revive" value={revive} onChange={setRevive} max={100} suffix="%" />
          </div>
        </>
      }
      results={
        <>
          <Stat big value={usd(extraMo)} label="more each month from follow-up" />
          <Stat big value={usd(extraMo * 12)} label="more each year" />
          <Stat value={num(revivedJobs)} label="old estimates revived" />
          <Stat value={usd(revivedRev)} label="from one old-estimate campaign" />
        </>
      }
      summary={`Going from ${clamp(close, 0, 100)}% to ${clamp(target, 0, 100)}% on ${num(est)} estimates a month is about ${extraJobs.toFixed(1)} more jobs a month. Reviving ${clamp(revive, 0, 100)}% of ${num(old)} old estimates is ${num(revivedJobs)} jobs you already paid to quote. Plenty of estimates go cold only because nobody followed up.`}
    />
  );
}
