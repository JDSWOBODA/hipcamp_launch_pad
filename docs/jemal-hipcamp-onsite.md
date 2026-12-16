# Hipcamp Launch Pad Beta — Jemal’s onsite deck notes

**Senior PM take-home · editable source for an eight-slide deck · 25-minute presentation**

The short bullets are for the deck. The first-person notes are what I’d say out loud. The prototype is the supporting demo, not the deliverable itself.

## 1. Give ready new listings a fair shot — without asking campers to take a worse bet

**Time: 2 minutes**

**On the slide**

- Get more ready listings to a first booking within 30 days.
- Match them with campers who already showed interest in the area and whose trip fits the site.
- First test: a relevant alert. No ranking change. No subsidy.
- The outcome I care about: the first **completed, reviewed stay**.

**What I’d say**

> I started with the question of how to get a new host a first booking. I kept coming back to what happens after that booking. If the camper cancels, the site isn’t what they expected, or the stay never happens, we’ve moved a number but haven’t built trust. I want to help a ready host get a fair shot at a first stay that happens and earns an honest review. My first bet is a better match, not a cheaper trip.

I wouldn’t try to make every new listing book faster. A site can be a good fit for some campers and a bad fit for others. That’s what the product should make easier to see.

## 2. The brief tells me when to intervene, not why bookings are slow

**Time: 3 minutes · visual: cohort chart from the brief**

**On the slide**

- 2025 new-listing cohort: **39%** booked in month one, **54%** by month three, **62%** by month six. **38%** still unbooked after six months.
- **61%** still unbooked at 30 days (`100% − 39%`); the booked share added **15 percentage points** in months two and three (`54% − 39%`) and **8** in months four through six (`62% − 54%`).
- The opportunity is early. The cause isn’t established.

**What I’d say**

> Thirty days gives me a useful intervention window, not a promise to hosts. The brief doesn’t tell me whether they’re waiting because campers never see the listing, can’t tell whether it fits, don’t like the price, or can’t book the dates they want. It also doesn’t tell us whether waiting causes a host to leave. I’d separate those questions instead of asking one tactic to solve all of them.

Hosts need a fair chance to be found and something actionable to fix. Campers need a relevant option and a clear idea of what they’re signing up for. Hipcamp needs more stays, not just bookings shifted between listings or dates. I’d use the brief as the overall reference, **not** as the measured rate for gated listings. The prototype models the assumption that gated listings perform at least as well as the overall cohort; I’d replace that assumption with a measured eligible baseline before sizing a pilot.

## 3. Build on what Hipcamp already does

**Time: 3 minutes · visual: observations and implications, not a screenshot collage**

**On the slide**

| What I saw | What I’d do with it |
|---|---|
| One public new, unreviewed listing showed **First Hipcamper Club** recognition. | Keep existing recognition in both groups. A badge isn’t the new idea, and a proposed credit is separate. |
| The listing already showed **all-in pricing**. | If price becomes a question, compare displayed totals for similar stays and dates. Don’t assume hidden fees are the problem. |
| It said which amenities it didn’t offer and described the stay as a fit for self-contained campers. | Treat an explicit “no” as useful information, not automatically as a failed quality check. |
| A shield appeared next to the listing name. The screenshots didn’t explain it. | Confirm its meaning. Show specific disclosures in the demo instead of proposing another verification badge. |

**What I’d say**

> The public listing changed my pitch. I don’t need to introduce first-guest recognition or basic amenity disclosure as if those are missing. I need to ask whether better matching makes what’s already there more useful. I also had my own experience in mind: I camped about 20 nights and started to host, and toilet setup stalled me. That’s one person’s experience, not evidence of how common the barrier is. It did make me ask whether the right requirement is to install something or to make the situation clear enough for the right camper to decide.

The screenshots are **one qualitative observation**, not a representative study. They don’t show feature coverage, ranking behavior, booking outcomes, or what caused conversion. The real listing’s name, price, host details, photos, and availability aren’t part of the fictional prototype dataset.

## 4. Readiness gets a listing into the test. Fit decides who should see it.

**Time: 4 minutes · demo: Guided demo → Needs coaching → Fix the checks → Passes the gate**

**On the slide**

- Check the information and bookability that Hipcamp can substantiate.
- Coach hosts on the failed checks in order. Don’t boost an unready listing.
- “No toilet on site” can be a complete disclosure if applicable requirements allow it. Blank isn’t complete.

**What I’d say**

> Fern Hollow starts in coaching. I wanted to show what happens when the answer is no, not just the happy path. The demo begins with the photo count and price-comparison checks needing work. The coach gives the host an order to fix them. Passing doesn’t mean the experience is guaranteed; it means we’ve cleared the checks we’re using for this pilot.

The gate covers photo count, description and arrival information, structured toilet availability, privacy and shared access, response time computed from messaging where available, bookable calendar dates, and an all-in comparison with nearby stays. A photo count doesn’t verify a photo’s accuracy. A price band isn’t a universal price recommendation. In a sparse market or for a host without message history, I’d validate a review or coaching path before treating missing evidence as poor quality. The demo doesn’t solve those operating policies.

**Tradeoff:** This narrows the reach of the first test and adds work for hosts and Ops. I’d accept that over sending campers to listings that aren’t ready. I’d track who fails, why, and whether the coaching helps them qualify, so the same gate doesn’t quietly favor established host types or well-covered markets.

## 5. Demo the match — including the alert I wouldn’t send

**Time: 4 minutes · demo: Camper view**

**On the slide**

- Start with saved area interest and a campsite that meets the trip’s needs.
- Experience and trip priorities change **what appears first**. Must-haves change **whether there’s a match**.
- No ranking change, no new verification badge, and no subsidy in the first test.

**What I’d say**

> Fern Hollow is a woodland site for a self-contained camper. It tells me there’s no on-site toilet or drinking water. The listing can pass readiness and still be wrong for this trip. If this camper needs a toilet on site, I wouldn’t send the alert just because they saved the area. That's the line between helping discovery and creating noise.

**Demo cues**

1. Once the listing passes, keep **No incentive** selected. Advance to **Camper view**; the tour opens the fictional alert preview. It’s not a live send.
2. Select **Experienced camper** and **Bathrooms & flexible plans**. An experienced camper on a family trip can want the bathroom answer first. **Occasional camper** is also available; “Family” isn’t an experience level.
3. Turn on **Camper needs an on-site toilet**. Show **No match · No alert**. Turn it off if you want to show the eligible alert again. The separate alert cap is editable, and the matching-camper count remains **Not provided**.
4. If asked, show that the established comparison relies on past reviews while the new listing explains its disclosures. Reordering details doesn’t hide anything or change search results. Don’t spend presentation time picking a paid offer unless the panel asks.

In a real test I’d confirm whether saved searches, wishlists, permissions, and preference signals can support this. I’d use only appropriate interest signals, cap exposure, and watch alert opt-outs and fatigue. I wouldn’t infer a mandatory amenity from a persona or casually turn saves into a notification subscription.

## 6. Diagnose price before paying for demand

**Time: 3 minutes · demo: Cohort & levers**

**On the slide**

- Eligible impressions → listing visits → bookings → completed stays → reviews.
- Low visits: start with matching, relevance, or listing clarity.
- Healthy visits and weak bookings: investigate comparable totals, availability, amenities, and trust. **Test a subsidy only if price remains a credible barrier.**

**What I’d say**

> A visit without a booking doesn’t prove the price was wrong. I’d check dates and the total for a comparable stay, whether the camper wanted amenities this site doesn’t have, and whether there was enough information to book. If price still looks like the constraint, I’d compare the same alert experience with and without one offer. I wouldn’t swap the audience, change ranking, and add a credit at the same time.

The calculator starts at **No incentive** and is independent of the offer preview on the listing. It’s a way to ask what we’d need to believe about cost, value, and lift. An editable example of 1,000 eligible listings makes the units concrete: **one percentage point of lift means 10 additional first bookings**, not a forecast. For budgeting, the model charges every modeled treatment first booking, including those that would have happened without the incentive, and credits value only to incremental bookings. It uses the brief’s **39%** as a reference, not a gated control estimate. Actual costs, completion and review conversion, and value are not supplied.

The preview includes a targeted discount, local founding-guest credit, and gear-sponsored night so I can talk through alternatives, not so we launch them together. The proposed founding-guest credit is separate from the existing patch and would reward a **completed stay and an honest review, never a positive one**. I’d hold sponsorship for later because it adds operational complexity before I know whether there’s a price problem.

## 7. Same booking lift. Two different decisions.

**Time: 4 minutes · demo: Test plan → Try a scenario → Load sample scenario**

**On the slide**

- Compare concurrent eligible cohorts in the same pilot markets. Holdout: current experience. Test: add an alert for a fit. Keep recognition, amenity disclosures, all-in pricing, and ranking the same.
- Primary: first booking within 30 days. Follow-through: completed first stay, first reviewed stay, and later host activity.
- Stop if booking lift doesn’t turn into stays, camper guardrails worsen, or the lift is mostly displaced bookings.

**What I’d say**

> Here’s why I wouldn’t scale on booking lift alone. Both fictional tests move first bookings from 40 to 50 per 100 ready listings. In the first, completed stays move from 32 to 42. In the second, they stay at 32 and host cancellations rise from 1 in 40 bookings to 4 in 50. The headline is the same. The decision isn’t. I’d keep learning in the first example; I’d stop and diagnose in the second.

| Fictional inputs only — **Assumption (edit me)** | No-alert control | More completed stays | Booking lift only |
|---|---:|---:|---:|
| Gate-passing listings | 100 | 100 | 100 |
| First bookings within 30 days | 40 | 50 | 50 |
| Completed first stays after equal follow-up | 32 | 42 | 32 |
| Recommend / Mixed Feelings / Not Recommended | 20 / 3 / 1 | 27 / 4 / 1 | 17 / 5 / 2 |
| Host cancellations / qualifying refunds / support contacts | 1 / 1 / 2 | 1 / 1 / 2 | 4 / 3 / 6 |

These are **not measured baselines, forecasts, or evidence of lift**. There’s also a **Healthy visits, weak booking conversion** sample for questions about the price trigger. No preset marks evidence reviewed. The product shows the full review mix and participation before using a fall in Recommend share as a guardrail. Suggested threshold increases for host cancellations, qualifying refunds, and support contacts are respectively **1, 0.5, and 2 percentage points**—editable discussion assumptions, not benchmarks. The Recommend threshold deliberately starts blank. Low counts or immature stays can make the answer inconclusive. A credible serious safety incident is a reason to pause and investigate immediately, not wait for a rate threshold.

**What I’d settle before launch:** choose the unit of assignment with Analytics. A listing-level holdout is easy to explain, but campers can compare both groups in the same market. Track spillover and net marketplace bookings; consider market-level assignment if interference is material and the traffic can support it. Agree on sample needs and follow-up windows in advance. Compare equally mature cohorts, track bookings displaced from established listings or later dates, and evaluate incentive cost per incremental booking and completed stay only if we run a paid test. A guardrail inside its proposed tolerance isn’t proof the experience is safe to scale.

## 8. What I’d ask Hipcamp and how I used AI

**Time: 2 minutes · close on the decision, not the prototype**

**On the slide**

- What already happens to a new listing in search or alerts? What does the current shield mean?
- How many listings would pass, how many campers could be reached with a meaningful fit, and where does the eligible funnel drop off?
- How long from booking to stay to review? How does host activity vary by time to first booking?
- Decision: run the smallest no-subsidy test that can tell us whether matching adds completed stays without making things worse for campers.

**What I’d say**

> If the team tells me new listings already get plenty of relevant visits, I’d rethink the alert. If the gate blocks most good hosts for missing data, I’d fix the gate or the coaching before I add reach. And if a relevant alert brings in more bookings but no more completed stays, I wouldn’t call it a win. I’m not asking Hipcamp to pay for first bookings. I’m asking whether we can give ready hosts a better shot at a first stay and show that it’s still a good experience for the camper.

**AI disclosure — submission-ready draft**

> I used AI to turn the idea into a fictional, interactive prototype and to make the calculator and pilot comparisons easy to inspect. I directed and corrected how it framed the problem: the listing had to start in coaching, the first test had to work without a subsidy, and the prototype needed to reflect the public Hipcamp example instead of presenting existing recognition as new. I also replaced star ratings with Hipcamp’s recommendation language in the demo and separated camping experience from trip needs. AI helped build and edit the artifact; it didn’t produce customer research, actual Hipcamp baselines, or evidence of impact. I used AI to draft these speaker notes and will edit them for the final deck.

---

## Appendix: What changed en route to the current prototype

| Earlier direction | What changed and why |
|---|---|
| Gate new listings, show trust before reviews, and model exposure and incentives. Originally scope the build to those three screens. | The gate and reviewed-stay anchor stayed. I narrowed the first lever from a general boost to an alert for saved area interest plus trip fit. A test plan and a guided demo made the decision process easier to show. I kept only a compact host path instead of building a full host workflow or loop screen. |
| Lead with a “New and verified” concept and highlight a founding-guest credit. | The public example already showed recognition and an unexplained shield. I removed the competing verification label, kept clear disclosure and existing features in the test design, and put the proposed credit behind a price diagnosis. |
| Treat toilet specifics as a readiness check and use first-time, experienced, and family personas. | Explicitly missing amenities can still be valid disclosures. Separating experience from trip priorities made the demo more realistic. A separate hard requirement blocks the alert; a browsing preference just changes the order of details. |
| Show calculator economics and blank stop thresholds. | I kept real values as **Not provided**, introduced editable pilot tolerances and a concurrent no-alert control, and added synthetic presets that hold the headline lift constant while changing the decision. I replaced star averages with Recommend / Mixed Feelings / Not Recommended plus review participation. |
| Let reviewers fix a checklist and look at a static unlocked state. | The gate state and selected offer survive a refresh in the same browser tab. If any check fails, offers disappear again. The offer is only a listing preview and doesn’t change the calculator. The guided demo can reset the example so reviewers see coaching first. |
| Use abstract photo placeholders. | Added AI-generated campsite imagery for context, not borrowed listing photos. The prototype still runs without a backend, ranking changes, message delivery, or payments. The persistent disclaimer is **“Concept prototype for a product exercise. Not Hipcamp data.”** |

### Before the onsite

- Take screenshots of the chart and the two sample outcomes as a backup. Leave the actual baselines **Not provided** on the slides, and label all sample counts as fictional wherever they appear.
- Rehearse the guided demo from a fresh coaching state; use **Reset example** if the listing has already passed. Keep **No incentive** selected. Open **More completed stays**, then **Booking lift only**, and leave the price preset for Q&A.
- If time is tight, cut the calculator walkthrough, not the no-match example or the two-scenario decision. Put the detailed thresholds and the iteration log in the appendix rather than crowding the main slides.
- Send the deck as a PDF or view-only link with the prototype alongside it. Use the rest of the onsite to ask what evidence would change the recommendation.
