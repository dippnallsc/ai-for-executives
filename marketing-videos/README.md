# AI for Executives: social videos

20 vertical videos, 1080x1920, 30 fps, captioned, with narration and background music already mixed in. No prices anywhere. Every video ends on a red "Request your seat, link in bio" card with 1 day, 20 seats, 1 plan, the March and April 2027 cohorts in London, Cape Town and Johannesburg, and the site address ai-for-executives.onrender.com.

Same look as the AI for Actuaries videos, in the site's red (#e4002b) and Archivo font. New this time: the opening line is already on screen in the very first frame (so the autoplay thumbnail is never blank), and a white progress bar runs along the top until the call to action.

| # | Length | Theme | Hook |
|---|---|---|---|
| 01 | 22s | Course pitch | AI will reshape your industry. Will you shape it, or react to it? |
| 02 | 23s | Course pitch | 08:30: questions about AI. 17:30: a plan your board can act on. |
| 03 | 23s | Course pitch | Your board will ask: "What's our AI plan?" |
| 04 | 22s | AI and leadership | Soon there will be two kinds of leader. |
| 05 | 25s | AI and leadership | AI is no longer an IT project. |
| 06 | 22s | Guess / challenge | A board paper first draft takes your team days. How long with AI? |
| 07 | 26s | AI and leadership | The gap between leaders who act and leaders who wait is widening. |
| 08 | 30s | Explain it simply | What actually is an AI agent? |
| 09 | 30s | Explain it simply | Why does AI confidently make things up? |
| 10 | 26s | Readiness diagnostic | Where does your organisation really stand on AI? |
| 11 | 22s | Guess / challenge | Why do so many AI pilots go nowhere? |
| 12 | 22s | hands | When did you last use AI yourself? Not read about it. Used it. |
| 13 | 26s | Governance | Go fast on AI. Don't break trust. |
| 14 | 24s | Course pitch | Most courses end when you leave the room. This one doesn't. |
| 15 | 22s | Guess / challenge | How many AI projects should you start with? |
| 16 | 30s | Wow series | AI got 280x cheaper in two years. |
| 17 | 30s | Wow series | In five years, AI beat the best humans at... |
| 18 | 30s | Wow series | What if you could brief a team of AI agents in plain English? |
| 19 | 30s | Wow series | How long can AI work alone? |
| 20 | 30s | Wow series | AI is moving faster than any change you've led. |

## Post captions

Suggested text for each post. Add these hashtags (or your own): #AI #Leadership #ExecutiveEducation #AIStrategy #FutureOfWork #CEO #Boardroom #DigitalTransformation

**01.** AI will reshape your industry. Will you shape it, or react to it? One day, in person, and you leave with a 90-day AI plan for your organisation. Request your seat: link in bio.

**02.** Arrive at 08:30 with questions about AI. Leave at 17:30 with a plan your board can act on. Here is the day, hour by hour. Request your seat: link in bio.

**03.** Your board is going to ask for your AI plan. Walk in with five answers: vision, bets, people, guardrails and a 90-day roadmap. Request your seat: link in bio.

**04.** Soon there will be two kinds of leader: the ones who wait for certainty, and the ones who set the direction. Which one are you? Request your seat: link in bio.

**05.** AI is no longer an IT project. IT can run the technology, but only leaders decide where to bet, which risks to accept and how fast to move. Request your seat: link in bio.

**06.** Your team spends days on a board paper first draft. How long does it take with AI? Guess before the answer lands. Request your seat: link in bio.

**07.** The gap between leaders who act on AI and leaders who wait is widening every quarter. Close it in one day. Request your seat: link in bio.

**08.** A chatbot answers questions. An AI agent gets work done. Here is what an agent actually does, in five steps. Request your seat: link in bio.

**09.** Why does AI confidently make things up? It writes one likely word at a time. Here is the fix every leader should know. Request your seat: link in bio.

**10.** Where does your organisation really stand on AI? Every participant gets a readiness diagnostic before the day. Request your seat: link in bio.

**11.** Why do so many AI pilots go nowhere? Because a pilot is not a plan. Leave with the plan. Request your seat: link in bio.

**12.** When did you last use AI yourself? Not read about it. Used it. On the day, you use it on real executive work. Request your seat: link in bio.

**13.** Not every AI idea deserves the same risk. Some go now, some need guardrails, and some decisions stay human. Request your seat: link in bio.

**14.** Most courses end when you leave the room. This one stays with you for 90 days, from diagnostic to results. Request your seat: link in bio.

**15.** How many AI projects should you start with? Fewer than you think. Pick three and back them properly. Request your seat: link in bio.

**16.** AI got 280 times cheaper in two years, while the work it can do alone keeps doubling. These curves multiply. Is your strategy built for that? Request your seat: link in bio.

**17.** In five years AI beat the best humans at maths, biology, weather, materials and code. Every one superhuman, every one narrow. Knowing where to point it is the new leadership skill. Request your seat: link in bio.

**18.** Imagine briefing a team of AI agents in plain English and getting a cited board briefing back in minutes. On the day, you do it yourself. Request your seat: link in bio.

**19.** In 2019 AI could handle tasks that take seconds. Today it works alone on tasks that take a skilled person over a day. Your org chart was not built for that. Request your seat: link in bio.

**20.** Cheaper. Smarter. Longer. Faster. AI is moving faster than any change you have led. Embrace it, shape it, lead it. Request your seat: link in bio.

## The wow series (16 to 20)

A step up in production, inspired by the Future of AI reference video: drifting particles, punch-in headlines, live counters and charts, quick flash cuts and real, sourced numbers on screen (Stanford AI Index, METR, Nature, IMO). Same brand, same CTA card. Built with `source/wow.py`.

## Sound

- **Narration:** Eva, a dynamic British female voice (Gradium, voice id ubuXFxVQwVYnZQhy), generated through Speko. This is the voice named Eva in the Speko catalogue, chosen to match the AI for Actuaries videos. Each line is placed at the moment its caption appears.
- **Music:** an original upbeat instrumental generated in code at 123 beats a minute (kick on every beat, claps, off-beat hats, pumping bass and bright plucks, with a rise and a hit into the call to action), written to match the tempo and energy of the Actuaries music. It belongs to you, so there are no licence or copyright claims on any platform. It drops in volume under the voice.
- To change the voice or music, edit `source/audio.py` and re-run it. The pictures do not need re-rendering.

## Files

- `voiceover-scripts.md`: timed voiceover lines for each video.
- `source/`: `engine.py`, `videos.py` (01 to 15) and `wow.py` (16 to 20) and `audio.py` (narration and music mix). Render with `python3 videos.py render` or `python3 wow.py render` (or `stills` for contact sheets). Needs the Archivo variable font at /tmp/vid/fonts/Archivo.ttf.
