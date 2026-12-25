# voxharness-web

[![tests](https://github.com/Aarti-panchal01/voxharness-web/actions/workflows/ci.yml/badge.svg)](https://github.com/Aarti-panchal01/voxharness-web/actions/workflows/ci.yml)

**The website for [voxharness](https://github.com/Aarti-panchal01/voxharness), a tool that phones your voice agent, plays the customer and scores every reply.** Set up a test here and watch the call live.

**Live:** https://voxharness-web.vercel.app

![The home page, with an example test run](docs/images/home.png)

![Setting up a test: voxharness can call your agent, or your agent can call voxharness](docs/images/new-test.png)

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Good to know

- Real calls go through the voxharness server and need Twilio and Sarvam keys there. The [main repo](https://github.com/Aarti-panchal01/voxharness) explains the setup.
- The hosted server sleeps when nobody uses it, so the first test can take about 45 seconds to start.
- Test runs are not saved yet, so the dashboard starts empty.
- The run on the home page is an example, not a recording of a real call.

Built with Next.js, TypeScript, Tailwind CSS and Framer Motion.

## The story

**Why I built it.** The command line tool was hard to show to anyone. This page lets you start a test and watch the call happen.

**What I learned**

- Showing a call live is mostly about handling the slow and broken moments
- An example run on the page explains the tool faster than text

**With more time**

- Save past runs, so you can compare two versions of an agent

**Where it stands.** Finished, and live. See the [main repo](https://github.com/Aarti-panchal01/voxharness) for the full story.
