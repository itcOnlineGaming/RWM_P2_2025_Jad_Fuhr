# Study Tracker with Level Progression

Everything you need to build a Svelte project, powered by [`sv`](https://github.com/sveltejs/cli).

## Features

- 📊 **Study Session Analytics**: Track duration, completion status, and earned stars
- 📈 **Level Progression System**: Gain XP from study sessions and level up
- 🎁 **Reward Unlocking**: Unlock rewards and customizations as you level up
- 📱 **Responsive Design**: Works on mobile and desktop
- ⚡ **Reusable Component**: The `@jadfuhr/level-progression` package can be used in other projects

## Getting Started

If you're seeing this, you've probably already done this step. Congrats!

```sh
# create a new project in the current directory
npx sv create

# create a new project in my-app
npx sv create my-app
```

Once you've created a project and installed dependencies with `npm install` (or `pnpm install` or `yarn`), start a development server:

```sh
npm run dev

# or start the server and open the app in a new browser tab
npm run dev -- --open
```

To create a production version of your app:

```sh
npm run build
```

You can preview the production build with `npm run preview`.

> To deploy your app, you may need to install an [adapter](https://svelte.dev/docs/kit/adapters) for your target environment.

## Project Structure

```
my-srl-project/
├── packages/
│   └── stress-timer/
│       ├── src/
│       │   ├── StressTimer.svelte
│       │   └── index.ts
│       ├── package.json
│       └── README.md
├── demo/                   # A small SvelteKit app showing it in use
├── .storybook/              # For Storybook stories
└── package.json
```

## PROJECT DOCUMENTATION

You will design and ship a reusable Svelte component for supporting an SRL strategy that you will also use in P1.

Requirements

It needs to be integrated into P1 or at the least be able to be integrated into the P1 user tests.
It needs to run on mobile or desktop (unless specially approved for one of these due to the nature of the component)
In this context a package is: a small self-contained Svelte library folder with its own package.json that exports one or more Svelte components, utilities, or stores.
This package will be in its own repo and will be used in a small standalone demo app showing the component in action. (import MyComponent from '@yourname/my-component'), and
It needs to be customisable (parameterised so it could be used in different ways)
It will include a Demo app : SvelteKit route that shows the component solving a real UX slice. Include at least one authenticated interaction.

Next steps

Proposal selection
Pick a component you’d like to work that fits with your P1. Note everyone needs to make a different component. Some ideas are here.
Submit your proposal
I will review these and discuss with you individually as they come in. Possible responses:
Suitable - go ahead
Suitable after modifications
Unsuitable
Component has already been approved by another student

Project setup
You will be invited to an individual project repo for this project
You have access to a SvelteKit starter with authentication provided; it lets you GET/POST per-user data via the API.
For using within the P1 use:
npm i git+https://github.com/itcOnlineGaming/your-project.git#v0.1.0
Structure of your project:
my-srl-project/
├── packages/
│   └── stress-timer/
│       ├── src/
│       │   ├── StressTimer.svelte
│       │   └── index.ts
│       ├── package.json
│       └── README.md
├── demo/                   # A small SvelteKit app showing it in use
├── .storybook/              # For Storybook stories
└── package.json
Make a new page in your P1 Team’s Figma for the design work for this component - see the assessment breakdown below for details and pay particular attention to the Partial Design Example (Figma).

Assessment Breakdown

| weight | skill | important aspects |
| --- | --- | --- |
| 20 | Design | Need |
|  |  | Is the need clearly defined? |
|  | Rough Design | Are a variety of relevant references provided? |
|  |  | Does each reference include its source and have specific comments on what is being observed in the reference? |
|  |  | Are options provided? (e.g. as a sketch on paper or on a digital tool, and as a rule of thumb 3 diverse options should be considered) |
|  |  | Is it clear where specifically the solution fits on the user journey? |
|  |  | Is the chosen design likely to fully address the need/issue? |
|  | Final design | Is the design fully specified? (That is, could someone build it from the spec and the visuals without having to ask questions) |
|  |  | For each feature: |
|  |  | Is there a card on trello with a short description of the feature, a checklist showing the conditions of satisfaction. Example |
| 30 | Development | Product |
|  |  | Does the real product match the design? |
|  |  | Is it sufficiently big? (approx 3 working days) |
|  |  | Is there a demo app showing how the component works? |
|  |  | Does it work as intended? (bug free) |
|  |  | Is it easy to use? (developers can from the user guide (README.md) easily setup and add the component to their project and configure its feature to suit the project) |
|  |  | Is it well designed? (from a software design perspective, so it is easy to add to) |
| 20 | Development | Tasks |
|  |  | Based on a sample of tasks from selected weeks: |
|  |  | For each task |
|  |  | Does the task have a Trello card with the id of the feature as the start of its title? |
|  |  | (use this for card numbers) |
|  |  | Is the task description on the Trello card clear and ready to code? (must include the CoS/CoSs under a checklist called CoS) |
|  |  | Did this task meet its condition(s) of satisfaction (on main branch, in the released build)? |
|  |  | Is there a single git commit (using rebasing) with the Trello task id in the commit message (e.g. #42), and containing everything that was needed to complete the task |
|  |  | Are there one or more automated tests that test the condition(s) of satisfaction of the task? |
| 10 | Testing: | user test design |
|  |  | Based on a sample of tests from selected weeks: |
|  |  | Is there a clear plan and materials for the playtest? (so someone else could carry it out) |
| 20 | Testing: | user test analysis |
|  |  | Do the user test notes include valid observations of the parts that worked well? In particular: |
|  |  | Those relating to satisfying the need and |
|  |  | Issues that were identified in a previous test that are now resolved. |
|  |  | Have all issues of note been identified? |
|  |  | For each issue identified: |
|  |  | Is the issue clearly described? |
|  |  | Is there an accompanying screenshot / short video showing the issue? |
|  |  | Does it have valid steps to reproduce? |
|  |  | Is the severity rating suitable? |




