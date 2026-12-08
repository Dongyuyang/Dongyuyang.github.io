---
title: "Big tech is racing to build personal assistants. What should enterprise intelligence actually look like?"
description: "Handing out 100 AI seats doesn't make a company smarter. Moving from personal agents to organizations: why big-tech solutions feel too heavy for most companies, and whether a company can grow an intelligence of its own."
date: 2026-12-08
lang: en
translationKey: enterprise-intelligence
socialImage: /assets/blog/enterprise-intelligence/cover.jpg
baseViews: 241
draft: false
---

## We bought enterprise AI seats, so why is everyone still working in silos?

<img src="/assets/blog/enterprise-intelligence/01-silos.webp" alt="Three colleagues work side by side on laptops separated by glass dividers, each surrounded by isolated trays of folders and notes with no connecting threads" width="1672" height="941" fetchpriority="high" decoding="async">

After writing my last post on personal agents, I kept thinking one step further.

Even for a single person, using AI is already tricky enough: it's smart, yet it has no idea what I did yesterday, with emails, calendars, and chats scattered everywhere.

Now put that same problem inside a company.

Everything immediately gets ten times more complicated.

Plenty of companies have already moved pretty fast. Leadership signs off on ChatGPT Enterprise or Claude for Enterprise for the whole team, feeling like, "Great, we're using AI now."

Then a few months pass, and a slightly awkward reality shows up: everyone is indeed using AI to draft emails, skim documents, and summarize weekly reports—yet **the company itself doesn't seem to have gotten any smarter.**

You talk to your chat window; I talk to mine.

For the same customer, half the story lives in email, half in group chat, and another half in a salesperson's local folders. Even if two colleagues ask AI about the same project, the AI in your window can't see the proposal I updated yesterday, and the one in mine doesn't know what you just confirmed with the client.

More realistically, whoever figures out a workflow and builds up a good set of prompts and habits keeps all of that inside their own account and their own head.

The day that colleague leaves, the experience walks out the door with them.

When you think about it, paying for 100 enterprise AI seats doesn't give a company "enterprise intelligence." It mostly gives you **100 personal assistants that don't talk to each other.**

Models keep getting stronger, sure. Inside a company, though, they still feel like a brilliant intern showing up for their very first day every single morning—you have to explain the whole backstory all over again before they can get anything done.

## Big tech hasn't ignored enterprises—their answers are just too heavy

<img src="/assets/blog/enterprise-intelligence/02-heavy.webp" alt="Outside a cozy small wooden office stands a towering industrial machine tended by tiny technicians, far too huge to fit through the doorway" width="1672" height="941" loading="lazy" decoding="async">

At first I wondered whether big tech was so busy fighting over personal assistants that they had simply overlooked enterprise intelligence.

Looking closer, that isn't really true.

They haven't overlooked it at all—they're already competing hard for it. Microsoft is pushing organizational context and feedback-driven tuning; Salesforce, Databricks, IBM, and Palantir are all emphasizing enterprise memory, semantic layers, and private deployments; hardware giants are rolling out enterprise AI infrastructure of their own.

In terms of direction, everyone is staring at the same gap: general-purpose models don't know your company, so you have to wire in your own data and workflows.

Yet when you look at how these solutions land in an ordinary company, they still feel strangely out of place.

They tend to split into two extremes.

At one end is the all-in-one cloud suite: it works best if your entire office—email, docs, chat, and business data—lives inside one giant's ecosystem. Real companies are rarely that tidy. Most teams juggle seven or eight different SaaS tools: one for email, another for chat, another for documents, and something else entirely for operations.

At the other end is heavy enterprise infrastructure: GPU clusters, dedicated data platforms, and specialized teams doing custom project deployments. It sounds comprehensive, but for most small and mid-sized companies, it's a bit like someone recommending a private jet for your daily commute.

It's not that they don't want it—they simply can't afford to maintain or wrestle with it.

On top of that, data-sensitive industries are understandably reluctant to hand all their core records over to an external cloud. So a huge number of companies end up stuck in the middle: cloud personal assistants are too shallow to leave anything behind, while heavy enterprise platforms are too expensive and complex to actually adopt.

## What if a company had a memory that doesn't leave when people do?

<img src="/assets/blog/enterprise-intelligence/03-company-memory.webp" alt="Scattered emails, calendars, and notebooks on a communal wooden table connect via red threads to a central wooden memory box, with tied bundles and small keys extending outward" width="1672" height="941" loading="lazy" decoding="async">

In my previous post, I wondered why a personal agent's memory should belong to a single AI provider instead of the user.

Inside a company, there seems to be a natural parallel.

Employees use AI every day to handle emails, run meetings, follow up on projects, and organize files. What if the context, methods, and lessons learned along the way didn't just stay trapped inside individual chat histories, but—with proper filtering and access controls—gradually accumulated into **a shared memory for the whole team**?

Of course, that doesn't mean making everyone's private chats public. Nobody would dare say a word if you did that.

What's actually useful is separating "personal work context" from "shared company knowledge," while still letting them connect.

Personal things stay personal. Reusable project threads, customer background, and proven ways of getting work done settle into the company layer according to permissions. Whoever is allowed to see something gets exactly the context they—and their AI—need, and nothing more.

I've come to think one of the easiest traps in enterprise AI is dumping every file into one giant folder and doing a quick search whenever someone asks a question, stuffing a few snippets into the prompt.

You can retrieve text that way, sure, but you often miss the backstory, and sometimes pull up outdated documents—or files the user shouldn't be seeing in the first place.

If you first put in the effort to untangle scattered information and connect it into clear threads—who owns which project, which contract was just revised, what was decided in last week's meeting—and then pass only the relevant context to AI based on task and permission, a surprising share of what looked like "the model isn't smart enough" simply disappears.

Most importantly, experience finally stays behind. New hires don't have to interrogate every veteran just to catch up, and when someone leaves, the company doesn't reset to square one overnight.

## Running a model locally isn't the same as owning your intelligence

<img src="/assets/blog/enterprise-intelligence/04-local-growth.webp" alt="On a wooden desk beside a laptop and a compact mini-box with a soft red indicator light, a green sprout grows from a ceramic pot of folded notes while distant skyscrapers rise beyond the window" width="1672" height="941" loading="lazy" decoding="async">

Once you start thinking about data security and control, the first reaction many people have is: why not just deploy an open-source model locally?

"Local AI" has been everywhere lately. Grab a machine, load a small open-source model, run offline inference—plenty of people are doing it.

Coming from a model-training background, though, it's hard not to feel that **moving a model onto local hardware only solves where it runs, not who the intelligence belongs to.**

If you just run a static open-source model on-premise, whatever it can do today is roughly what it will still do six months from now. When you want it to get meaningfully better, you still end up waiting for some major lab to release the next general-purpose upgrade.

That's really just local inference—not yet a company's own intelligence.

A much more interesting question is whether a company can use **limited local compute**—not racks of top-end GPUs, just ordinary PCs, a small server, or a compact local box—to let its own data and everyday feedback steadily make the system smarter.

That growth doesn't have to start by training some massive model from scratch.

At a lighter layer, it can be skills and workflows that refine themselves: after running the same kind of task ten times, the system remembers the edge cases and handles the eleventh more reliably.

A layer deeper, it can be memory and data that maintain themselves: outdated facts fade out, contradictions get flagged, and the knowledge base gets cleaner with use instead of rotting six months after launch like traditional wikis.

And deeper still: could a small model sitting inside the company learn continuously from real business feedback—without data ever leaving the building—until, on the company's own specific work, it starts catching up to or even beating much larger general-purpose models?

Having spent years working on model training and local model optimization, I find that question genuinely fascinating.

Not trying to out-scale the frontier labs on general intelligence, but asking whether, with modest compute, a company can gradually grow something truly its own out of its own data, memory, and experience.

## Maybe one day every company will raise an AI of its own

<img src="/assets/blog/enterprise-intelligence/05-evening-desk.webp" alt="In golden evening light, a person in a red knit sweater packs a tote bag to leave work, glancing back at a desk where a compact device glows with a gentle red light beside notebooks and a sleeping cat" width="1672" height="941" loading="lazy" decoding="async">

Reading back over what I just wrote, I realize it sounds a little idealistic.

Actually building any of this in the real world is guaranteed to be full of messy, unglamorous work: legacy systems with awkward interfaces, permission boundaries that stay safe without slowing everyone down, getting busy people to leave useful feedback, and figuring out whether small models can truly keep learning on real business tasks without breaking. None of that gets solved with a clever prompt.

And model labs are still moving so fast that six months from now, half of what feels hard today might just get washed away by the next release.

Even so, I keep feeling that **enterprise intelligence and personal intelligence are fundamentally different things.**

As an individual, you want AI to be convenient and save you time. As a company, what you really want isn't just employees typing faster—it's an organization that can turn what happens every day, what worked, and what went wrong into capability that stays even as people come and go.

Models can be swapped. Tools can be swapped. Even the cloud engine underneath can be one provider today and another tomorrow.

But when a company holds its own connected context, its own accumulated know-how, and maybe eventually a small model growing quietly inside its own walls—that's when it starts to have an intelligence that actually belongs to it.

As for how to pull that off in practice, honestly, I'm still figuring it out myself.

Still, compared to chasing whichever new model dropped this morning, thinking about how an ordinary company might grow a brain that truly understands it feels a lot more interesting.

<p class="illustration-note">Illustrations generated with AI.</p>
