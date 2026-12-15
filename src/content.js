export const studies = {
  "living-rooms": {
    id: "living-rooms",
    exe: "LIVING ROOMS.EXE",
    title: "Living Rooms",
    dek: "Users are not returning to Gameboard.",
    meta: [
      { label: "ROLE", value: "Product Design" },
      { label: "TIMELINE", value: "Oct 2026 – Dec 2026" },
      { label: "TEAM", value: "Eren Nova Kim\nGavin Han\nKailee Kaocharoen\nBranson Wong" },
      { label: "ORG", value: "Mockup (Design @ UCI) & Roblox" },
    ],
    prototype:
      "https://www.figma.com/proto/JeybKMXQzjSJHRAEHKY0Da/Final-Prototype?node-id=1260-88540&t=FxTz1QGjekIwIYIe-1&scaling=min-zoom&content-scaling=fixed&page-id=342%3A804&starting-point-node-id=1260%3A88365&show-proto-sidebar=1",
    caseStudy: "https://www.figma.com/deck/k2nYnA0d0VVPbJFI8S7zVy",
    prev: { id: "cosi", label: "<  COSI" },
    next: { id: "meep", label: "MEEP  >" },
    product: [],
    blocks: [
      { type: "divider", label: "CONTEXT" },
      { type: "heading", text: "Context + Prompt" },
      {
        type: "prose",
        html: "Gameboard is a mid-sized social gaming platform. College students build, share, and play mini-games made by other users. Most of them play a session or two and do not come back the next day.",
      },
      {
        type: "prose",
        html: "Adding more games will not fix that. College students are the group worth designing for. They have frequent free time, they are highly social, they already use group-based apps, and they respond to social accountability.",
      },
      {
        type: "prose",
        html: "The company had just closed a funding round with an 18-month runway. Investors expected clear progress on retention before the next raise. The design team was brought in to propose a feature that would move those numbers.",
      },
      {
        type: "prose",
        html: "The goal is a reason to come back daily. Day-7 retention should reach 40%, with people returning at least 4 days a week. The north star is daily active users as a share of monthly active users, at 0.35 or higher within 6 months of launch.",
      },
      {
        type: "prose",
        html: "The work is the platform for players, not the games. Games stay as placeholders. Create, Studio, chat, and settings are out of scope.",
      },
      {
        type: "links",
        items: [
          {
            href: "https://www.figma.com/proto/hWRzzC2bzEQfczJm7eQkBl/Gameboard-Platform?node-id=230-849&p=f&t=OdyMcIalabOy03k4-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=230%3A650",
            label: "SEE THE ORIGINAL PLATFORM  ↗",
          },
        ],
      },
      { type: "divider", label: "TRAILER" },
      { type: "clip", src: "/studies/living-trailer.mp4", poster: "/studies/living-trailer.jpg" },
      { type: "divider", label: "PROBLEM" },
      { type: "heading", text: "Users are not returning to Gameboard." },
      {
        type: "prose",
        html: "In October we were handed a narrow problem. Gameboard already had games people enjoyed. What it did not have was a reason to come back. Most people played once or twice and left, and the platform never became part of their week.",
      },
      {
        type: "figure",
        src: "/studies/living-problem.png",
        caption: "People enjoy a session, then leave. The platform never becomes part of the week.",
      },
      { type: "divider", label: "THE SOLUTION", id: "product" },
      { type: "heading", text: "Living Rooms" },
      {
        type: "prose",
        html: "Living Rooms is that reason: a room a friend group builds, then returns to. One group might only want to see who is free and hop into a game. Another wants a shelf of games picked for them. Another wants a place to leave clips, scores, and notes. No single feature covers every group, so the room is buildable. Time on Gameboard starts to feel like hanging out, even when everyone is apart.",
      },
      {
        type: "prose",
        html: "In one of these rooms, friends join, watch a stream, browse suggested games, open a shared collection, and leave something on the bulletin board. The room is shaped around that group, not around a generic feed.",
      },
      {
        type: "figure",
        src: "/studies/living-solution.png",
        caption: "A living room shaped around one group: couch, stream, games, and a bulletin board.",
      },
      { type: "divider", label: "RESEARCH" },
      {
        type: "heading",
        text: "Sharing games with friends drives engagement, but users are not sharing.",
      },
      {
        type: "prose",
        html: "Before we settled on the room, we asked why college students come back to games at all. The literature pointed to group identity: people return when what they do benefits the group, not only themselves.",
      },
      {
        type: "prose",
        html: "A survey of 129 students backed that up, with a catch. They identify strongly with their groups, but every group wants something different. Friends sharing gameplay is the strongest reason to reengage. And yet more than half said they never share games, by status, by word of mouth, or by posting gameplay. In an interview, one person put it plainly: “I don't know, I'm just lazy. I just don't bother.” Sharing was too much work.",
      },
      {
        type: "prose",
        html: "That was the gap. Sharing with friends is what brings people back, and people are not sharing. The room had to close that gap for them.",
      },
      { type: "heading", text: "Buildable Living Rooms" },
      {
        type: "prose",
        html: "A group can start from a template, with widgets already chosen for a goal, or from a blank room. They name it and invite friends directly, or with a link. Inside, they add and swap widgets until the room matches how they actually play. The set is built around shared activity, so it can fit a casual group or a competitive one.",
      },
      { type: "clip", src: "/studies/living-build.mp4", poster: "/studies/living-build.jpg" },
      { type: "heading", text: "The couch" },
      {
        type: "prose",
        html: "The couch is the center of the room. It shows who is online and what they are doing. Joining it drops the group into a call where they can browse and play together. It is a lobby, and every living room is built on it.",
      },
      { type: "clip", src: "/studies/living-couch.mp4", poster: "/studies/living-couch.jpg" },
      { type: "heading", text: "How did we know buildable living rooms would work?" },
      {
        type: "prose",
        html: "The surveys and interviews kept returning to the same desire: time with friends. 64% said they play to keep up with friends. 50% said they are more likely to play if a friend is already in the game. One person described the shift directly: “I used to really care about ranking up. Now I'd rather win or lose with friends than win by myself.” A buildable room is a place for that time, not another score to chase.",
      },
      {
        type: "figure",
        src: "/studies/living-research-a.png",
        caption: "64% play to keep up with friends. Half are more likely to play if a friend is already in.",
      },
      {
        type: "figure",
        src: "/studies/living-research-b.png",
        caption: "Groups do not want the same room. The space has to be buildable.",
      },
      {
        type: "heading",
        text: "When hanging with your friends online, what tools and features do you usually use?",
      },
      {
        type: "prose",
        html: "A shared identity only sticks if the room can be theirs. Some groups only want a voice call. Some only watch each other's streams. Some want clips and screenshots. Living Rooms lets each group build for that preference, so the space feels more personal than a chat server. The aim is simple: time on Gameboard should mean time with friends.",
      },
      { type: "heading", text: "Engage With Friends" },
      {
        type: "prose",
        html: "The rest of the room fills itself in. Achievements record progress as people play, and friends can react or comment. The clip library collects highlights and shared moments on its own. The bulletin board holds clips, screenshots, and notes that show up from play, not from a post. Friends can see them, react, and leave a comment.",
      },
      { type: "clip", src: "/studies/living-widgets.mp4", poster: "/studies/living-widgets.jpg" },
      { type: "heading", text: "Why minimize user input?" },
      {
        type: "prose",
        html: "People want the updates. They just will not do the work of sharing. 41.8% of respondents rely on friends when they try a game or return to one, about twice the pull of short-form content and about four times ads or announcements. Even so, 52% said they never share. The widgets update on their own as someone plays. On the bulletin board, the clips a group can pin are already collected from the session.",
      },
      {
        type: "figure",
        src: "/studies/living-share.png",
        caption: "Friends outweigh short-form, long-form, and ads. Most people still never share.",
      },
      { type: "heading", text: "How does social connection lead to retention?" },
      {
        type: "prose",
        html: "What is left behind still works when nobody is online. A friend's progress, a clip, a note on the board: these are traces. Seeing them creates a small commitment to add something back. That commitment leads into another game, which leaves a new trace for everyone else. Interaction before, during, and after play is what turns a session into a relationship. The game stops being the point and becomes the excuse to show up.",
      },
      {
        type: "figure",
        src: "/studies/living-loop.png",
        caption: "Update, commitment, gameplay, update. A trace left behind is a reason to come back.",
      },
      { type: "heading", text: "Game Launch Flow" },
      {
        type: "prose",
        html: "Getting back into a game stays short on purpose. From a friend's status, play is two clicks away. Every widget is built to return to a game in one or two clicks, so the room never becomes a place you browse instead of play.",
      },
      { type: "clip", src: "/studies/living-launch.mp4", poster: "/studies/living-launch.jpg" },
      { type: "heading", text: "Why focus on gameplay?" },
      {
        type: "prose",
        html: "The games were already the strongest thing Gameboard had, so the room is built to serve them. Research on video-game engagement ties long-term retention to intrinsic motivation: people stay because they want to play. Fortnite keeps that desire going with new seasons wrapped around the same core game. Rankings, leagues, and streaks, the kind of extrinsic loops Duolingo uses, can pull attention off the game and burn people out. Widgets in a living room start from a game and end in a game.",
      },
      {
        type: "figure",
        src: "/studies/living-gameplay.png",
        caption: "The room starts from a game and ends in a game.",
      },
      { type: "heading", text: "Smooth Onboarding Experience" },
      {
        type: "prose",
        html: "None of this matters if a new player never finds it. Most people already leave after one or two sessions. Onboarding had to make the first room easy, or Living Rooms would be missed the same way.",
      },
      {
        type: "prose",
        html: "New users often have no friends on Gameboard yet, and no idea what a living room is. A panel on the home screen introduces it as soon as they arrive. Starting from a blank canvas is a lot, so four pathways show a full setup for a way of playing: chill, competitive, social, and explorer. Customization is there from the first room, not saved for later.",
      },
      {
        type: "prose",
        html: "After that, the widgets can be overwhelming. Task cards stay tucked in Get Started. Opening one reveals a tooltip toward a next step, without taking over the room. Themes are one of those steps. A group can pick a preset, choose a color, or upload an image.",
      },
      { type: "clip", src: "/studies/living-onboarding.mp4", poster: "/studies/living-onboarding.jpg" },
      { type: "divider", label: "USER TESTING" },
      { type: "heading", text: "User Testing" },
      {
        type: "prose",
        html: "Six gamers tried it. All of them liked building a space with widgets. All but one could picture their friends in it, and all but one said living rooms would bring them back to Gameboard. One of them said, “This is really cool. I like how it feels like an actual virtual space, and you can make it your own with your friends.”",
      },
      {
        type: "figure",
        src: "/studies/living-testing.png",
        caption: "Six testers. Building a room was the part they wanted to keep.",
      },
      { type: "heading", text: "First Time User Retention" },
      {
        type: "prose",
        html: "For a brand-new player, the shift starts at the door. The home screen introduces Gameboard as a place for friends, not only a launcher. Pathways and task cards make the first room easy to claim. By the end of that first session they have a place that is theirs, which is a reason to come back and to bring people with them.",
      },
      { type: "heading", text: "Group Identity and Retention" },
      {
        type: "prose",
        html: "Once friends arrive, the room stops being one person's project. The longer a group spends there, the more it becomes their shared persona: a collection of artifacts they made together. Swappable widgets and a look they chose make the room feel like a world they built. College students are already figuring out who they are with their friends. A room that can change with them gives that identity somewhere to live, and a reason to keep showing up.",
      },
      { type: "heading", text: "Making Gameboard a Social Hub" },
      {
        type: "prose",
        html: "The widgets are how the group stays in touch between sessions. College students check on friends, and those updates only exist if they come back. When they are on at the same time, the couch turns that visit into a game together.",
      },
      {
        type: "prose",
        html: "Gameboard becomes the place to both keep up and play. Someone signs in, sees what the room has collected, and plays so they can land on the achievements list or add the next clip. Play makes the next update. Update, commitment, gameplay, update: that cycle is what makes Gameboard a routine for a friend group.",
      },
      {
        type: "figure",
        src: "/studies/living-hub.png",
        caption: "Between sessions the room keeps the group in the same place.",
      },
      {
        type: "prose",
        html: "Gameboard already had the games. Living Rooms gives a friend group a reason to come back to them.",
      },
      { type: "divider", label: "APPENDIX" },
      { type: "heading", text: "Survey Results" },
      {
        type: "figure",
        src: "/studies/living-survey.png",
        caption: "Survey of 129 college students.",
      },
      { type: "heading", text: "Competitive Analysis" },
      {
        type: "prose",
        html: "Roblox, Fortnite, Discord, Duolingo, Tumblr, Snapchat. The deck’s opportunities: a social space where sharing is quick, parties as the expectation, stronger group identity, status against peers, digital identity that is easy to customize, and group marks for shared achievements.",
      },
      {
        type: "figure",
        src: "/studies/living-comp.png",
        caption: "What neighboring products already do for groups, identity, and return visits.",
      },
      { type: "heading", text: "Concept Explorations" },
      {
        type: "figure",
        src: "/studies/living-concepts.png",
        caption: "Early directions for the room.",
      },
      {
        type: "figure",
        src: "/studies/living-concepts-2.png",
        caption: "Later passes on the same idea.",
      },
      { type: "heading", text: "Claude Code to Prototype" },
      {
        type: "figure",
        src: "/studies/living-claude.png",
        caption: "The prototype built from the hi-fi.",
      },
    ],
  },
  meep: {
    id: "meep",
    exe: "MEEP.EXE",
    title: "MEEP",
    dek: "A blind-box media discovery app. Built to break the mainstream algorithm loop and put genuinely niche media in front of people who would never have found it.",
    meta: [
      { label: "ROLE", value: "UX Design & Research" },
      { label: "TIMELINE", value: "Spring 2026" },
      { label: "TEAM", value: "Midori Dragics\nJoy Bae\nDominic Diaz\nStephanie Jing\nGenevie Vu" },
      { label: "ORG", value: "Project Teams · Design @ UCI" },
    ],
    prototype: "https://www.figma.com/proto/6cckdl0jXVeOjzhXPWCtOj",
    prev: { id: "living-rooms", label: "<  LIVING ROOMS" },
    next: { id: "memento", label: "MEMENTO  >" },
    product: [
      {
        heading: "Home/Unbox your recommendation",
        story:
          "54% of people I surveyed felt decision paralysis when browsing, so a recommendation is one crate instead of another thumbnail in a grid. Borrowing the blind-box format from POP MART, someone opens a crate, then rates, shares, or saves it. The unboxing is there to make that recommendation feel like an event and to support retention.",
        video: "/video/meep-unbox-web.mp4",
      },
      {
        heading: "Social Feed",
        story:
          "5 of 6 interviewees said friends are the most reliable path into unfamiliar media. The feed shows what friends have unboxed, rated, and returned to, so recommendations travel from person to person alongside the ones the app already makes.",
        video: "/video/meep-feed-web.mp4",
      },
      {
        heading: "Travel Log",
        story:
          "The travel log collects the recommendations someone has kept and sorts them by preference, so the media they already chose is easy to find again.",
        video: "/video/meep-travel-web.mp4",
      },
      {
        heading: "Profile page",
        story:
          "Testers responded to the exploration concept and to MEEP, so the profile is where someone customizes their MEEP, opens settings, and watches a rewind of their current media consumption.",
        video: "/video/meep-profile-web.mp4",
      },
    ],
    blocks: [
      { type: "divider", label: "THE PROBLEM" },
      {
        type: "prose",
        html: "The prompt was: interacting with the unfamiliar. I wanted an app that gets past repetitive algorithms and biased mainstream media and finds more niche media, a very common theme in today’s social media world for young Gen-Zers.",
      },
      {
        type: "problem",
        html: "Young adults want to explore new media, but current discovery platforms keep them in algorithmic comfort zones. Unfamiliar content feels risky due to decision paralysis, fear of wasting time, and a lack of trusted social guidance.",
        hmw: "How might we help young adult media consumers take confident first steps into unfamiliar content (across all media types) in a way that feels intentional, trustworthy, and low-pressure rather than algorithmic or overwhelming?",
        alien: "/studies/meep-alien.png",
      },
      { type: "divider", label: "RESEARCH" },
      { type: "prose", html: "I surveyed 122 people. Of those people," },
      {
        type: "pies",
        items: [
          { pct: 62, html: "<strong>62%</strong> of users look for new recommendations at least weekly" },
          { pct: 54, html: "<strong>54%</strong> of users experience decision paralysis when browsing for new media" },
          { pct: 64, html: "<strong>64%</strong> of users feel stuck in an algorithm loop" },
        ],
      },
      { type: "prose", html: "Users want discovery, but they lack a guided way to find it." },
      {
        type: "prose",
        html: "I interviewed 6 participants and identified three major takeaways.",
      },
      {
        type: "cards",
        items: [
          {
            icon: "clock",
            html: "<strong>Fear of wasting time keeps users stuck in their media comfort zone</strong>",
            count: "4 of 6 participants",
          },
          {
            icon: "friends",
            html: "<strong>Friends are the most reliable path to discovering unfamiliar media</strong>",
            count: "5 of 6 participants",
          },
          {
            icon: "loop",
            html: "<strong>Algorithms create the illusion of choice without real authentic discovery</strong>",
            count: "6 of 6 participants",
          },
        ],
      },
      {
        type: "prose",
        html: "To figure out how I could stand out among other media recommendation apps, I made a competitive analysis.",
      },
      { type: "figure", src: "/studies/meep-comp.png", caption: "Competitive analysis" },
      { type: "divider", label: "DIRECTION" },
      {
        type: "prose",
        html: "From that research I created MEEP, an app that introduces media outside mainstream algorithms through four functions: Unbox-A-Rec, Social Feed, Travel Log, and Profile + Rewind.",
      },
      {
        type: "gifs",
        srcs: [
          "/studies/meep-gif-1.gif",
          "/studies/meep-gif-3.gif",
          "/studies/meep-gif-4.gif",
          "/studies/meep-gif-2.gif",
        ],
        caption: "MEEP",
      },
      {
        type: "prose",
        html: "One of mankind’s greatest mysteries is the deep, dark space, and as a big video game nerd myself, I combined those thoughts and introduced MEEP (Media Exploration Extraterrestrial Pal) to the team!",
      },
      { type: "figure", src: "/studies/meep-meet.png", caption: "Meet Meep" },
      {
        type: "prose",
        html: "The team loved it, so I carried a space theme through the whole app.",
      },
      { type: "figure", src: "/studies/meep-brand.png", caption: "Branding guide" },
      {
        type: "prose",
        html: "I wanted to take advantage of the blind box craze stemming from Labubus and Sonny Angels, so I suggested unboxing new media as a feature, which makes the process of getting media recs more engaging.",
      },
      { type: "figure", src: "/process/meep-ideas.png", caption: "Unbox a recommendation" },
      { type: "divider", label: "ITERATION" },
      { type: "prose", html: "Through three rounds of usability testing, these were the findings:" },
      {
        type: "pair",
        items: [
          {
            title: "What users <strong>LOVED:</strong>",
            lines: [
              "The capsule unboxing moment",
              "Social feed and seeing friends’ activities",
              "Exploration concept and MEEP",
            ],
          },
          {
            title: "Room for <strong>improvement:</strong>",
            lines: [
              "Onboarding needed more context and guidance",
              "Social reactions were a bit unintuitive",
              "Spaceship purpose was unclear",
            ],
          },
        ],
      },
      {
        type: "prose",
        html: "Given the feedback, I strengthened onboarding with MEEP as a guide, and I scrapped the spaceship concept, which acted as part of the user profile. Users collected digital furniture and appliances to decorate the spaceship as they opened more crates. Testers reported that the gamified approach felt like too much commitment, the opposite of the stress-free, minimal-commitment experience I wanted.",
      },
      { type: "figure", src: "/studies/meep-grave.png", caption: "Spaceship graveyard" },
      { type: "figure", src: "/studies/meep-profile.png", caption: "Profile, before and after" },
      {
        type: "prose",
        html: "I also ran an A/B test on the navbar. I started with a floating green liquid-glass bar. I settled on black because the empty spaces around the green bar didn’t feel right.",
      },
      { type: "figure", src: "/studies/meep-nav.png", caption: "Navbar A/B testing" },
      {
        type: "prose",
        html: "These are early iterations of MEEP next to what they became.",
      },
      { type: "figure", src: "/studies/meep-lofi.png", caption: "Lo-fi to hi-fi" },
      { type: "product" },
      { type: "divider", label: "DEMO" },
      { type: "demo", src: "/studies/meep-screen.mp4", bg: "/studies/meep-demo-bg.png", layout: "meep", rate: 0.75, caption: "Full demo" },
      { type: "divider", label: "REFLECTION" },
      {
        type: "prose",
        html: "I would not bring the spaceship back. Testers read the furniture collection as a commitment, and the goal was a low-pressure first step. Onboarding still needed more guidance in testing, so the next thing I would test is whether MEEP-as-guide actually gets someone to a first unbox. Social reactions were still unintuitive, and that is the other open thread.",
      },
    ],
  },
  memento: {
    id: "memento",
    exe: "MEMENTO.EXE",
    title: "Memento",
    dek: "An AI memory-reliving app. Ideated, tested, prototyped, and pitched in 48 hours.",
    meta: [
      { label: "ROLE", value: "Product design" },
      { label: "TIMELINE", value: "48 hours · Apr 24–26, 2026" },
      { label: "TEAM", value: "Armin Mohammadi\nMegan Sun" },
      { label: "ORG", value: "Design-A-Thon · Design @ UCI" },
    ],
    prototype: "https://www.figma.com/proto/FA8950AGL1srxAoV0BWkuN",
    prev: { id: "meep", label: "<  MEEP" },
    next: { id: "cosi", label: "COSI  >" },
    product: [
      {
        heading: "Creating a memento",
        story:
          "The most common pain point was that photos and videos can’t capture the emotion of a memory. Creating a memento pulls in images, voice recordings, songs, location, and a detailed story. The more fragments someone brings, the closer the result gets to the actual experience.",
        video: "/video/memento-create-web.mp4",
      },
      {
        heading: "Viewing memento",
        story:
          "The goal was to get as close as possible to being there again. A memento plays as a landscape video, and it can also run in AR on a headset like Google Cardboard, with a 360° view of the memory.",
        video: "/video/memento-view-web.mp4",
      },
      {
        heading: "Community gallery",
        story:
          "A scrapbook layout felt messy and hard to navigate, so the community gallery is free-scrolling, like looking around in 360°. Someone can move through other people’s memories the way a memento itself is meant to be experienced.",
        video: "/video/memento-gallery-web.mp4",
      },
    ],
    blocks: [
      { type: "divider", label: "THE PROBLEM" },
      {
        type: "prose",
        html: "The prompt was: How might we design solutions that celebrate culture and memory, strengthen connections between people, and create meaningful experiences that feel personal and shared?",
      },
      {
        type: "problem",
        html: "Everyone carries memories worth sharing—moments that shaped us, places we've lived, experiences that belong to the people we love. Over time, memories fade into fragments of feelings, sounds, and faces, making them hard to hold onto and even harder to pass on. No matter how many photos we take or words we write, nothing quite captures what it felt like to actually be there.",
        hmw: "How might we build an app that gets as close to reliving the moment as possible?",
      },
      { type: "divider", label: "RESEARCH" },
      {
        type: "prose",
        html: "I surveyed 84 people, and the results speak for themselves.",
      },
      {
        type: "pies",
        items: [
          { pct: 90.2, html: "<strong>90.2%</strong> were frustrated when unable to recall meaningful memories" },
          {
            pct: 78.6,
            html: "<strong>78.6%</strong> wish they could experience the memories of their loved ones that they weren’t present for",
          },
        ],
      },
      {
        type: "prose",
        html: "I also asked: <strong>What memory would you want to relive more vividly?</strong> The answers were full of precious moments that carry a lot of emotional weight, and I was moved as I read all of them. Reading the responses also brought me back to simpler times, and I realized that it is human nature to try to hold our dearest memories close.",
      },
      { type: "figure", src: "/studies/mem-survey.png", caption: "Survey answers" },
      {
        type: "prose",
        html: "The most common pain point about favorite memories was that <strong>“photos and videos can’t capture the emotions I felt,”</strong> so the product had to collect more than a photo.",
      },
      { type: "divider", label: "DIRECTION" },
      {
        type: "prose",
        html: "I designed an app that turns scattered fragments of photos, voice recordings, stories, and places into immersive memory experiences using AI, which you can step into and share across communities.",
      },
      { type: "divider", label: "ITERATION" },
      {
        type: "prose",
        html: "I placed a heavy emphasis on “fragments” of memories, so I built the visual language around those fragments. My first idea was inspired by the Persona 5 design style. I wanted a scrapbook aesthetic, but it felt too chaotic, so I pivoted to uneven edges on the boxes, representing the fragments of memories.",
      },
      { type: "figure", src: "/studies/mem-fragments.png", caption: "Fragments" },
      {
        type: "prose",
        html: "As AI collects and generates the Memento, it takes a second for the end product to finish. I created the “Down memory lane” animation because I wanted the waiting to be immersive, with fragments floating past the user’s point of view. I usually get bored and annoyed staring at a circular spinning animation while things load.",
      },
      {
        type: "lane",
        still: "/studies/mem-lane-frame.png",
        video: "/video/memento-lane-screen.mp4",
        caption: "Down memory lane",
      },
      {
        type: "prose",
        html: "I originally wanted the feeling of looking through a scrapbook of memories, but it felt messy and hard to navigate. I changed it to a free-scrolling gallery for more immersion, almost like looking around in 360°, similar to the VR-adaptable experiences the mementos bring.",
      },
      {
        type: "compare",
        left: "/studies/gallery-lo.png",
        right: "/studies/gallery-hi.png",
        caption: "Community gallery",
      },
      { type: "product" },
      { type: "divider", label: "DEMO" },
      { type: "demo", src: "/studies/memento-screen.mp4", bg: "/studies/memento-demo-bg.png", layout: "memento", caption: "Full demo" },
      { type: "divider", label: "REFLECTION" },
      {
        type: "prose",
        html: "This was my first designathon. I had 48 hours to ideate, interview, survey, wireframe, prototype, and present, and the pressure and the thrill were unlike anything I had felt on a project. Limited research time pushed a lot of the design toward intuition and personal experience, and I could not test as many iterations as I wanted. Memento is not a product I would ship yet. The next test is whether a generated memento feels closer to the memory than a photo or a video. With the current pace of AI development, I would go back and run that test. I am proud of this project.",
      },
    ],
  },
  cosi: {
    id: "cosi",
    exe: "COSI.EXE",
    title: "Cosi",
    dek: "A roommate app that opens the conversations nobody wants to start.",
    meta: [
      { label: "ROLE", value: "UX Design & Research" },
      { label: "TIMELINE", value: "Jan 2026 - Mar 2026" },
      { label: "TEAM", value: "Julianna Lin\nEren Kim\nJenica Maristela\nEmily Guo\nMillicent Mei" },
      { label: "ORG", value: "Project Teams · Design @ UCI" },
    ],
    prototype: "https://www.figma.com/proto/V0JEi7N4dzIKmYgQ62L3Kw",
    prev: { id: "memento", label: "<  MEMENTO" },
    next: { id: "living-rooms", label: "LIVING ROOMS  >" },
    product: [
      {
        heading: "Roommate agreement page",
        story:
          "50% of survey respondents found it difficult to confront a roommate. The agreement page is where everyone states expectations, acknowledges responsibilities, and signs them, so the hard conversation happens before resentment builds.",
        video: "/video/cosi-agreement-web.mp4",
      },
      {
        heading: "Task page",
        story:
          "5 of 6 interviewees named a lack of accountability. The task list is chronological. Someone can add a task or claim an unassigned one, which is how the app asks a roommate to step up without a confrontation.",
        video: "/video/cosi-tasks-web.mp4",
      },
      {
        heading: "Shared calendar page",
        story:
          "Guests were one of the most commonly reported issues. The shared calendar shows upcoming conflicts and gives a heads-up before someone uses a shared space.",
        video: "/video/cosi-calendar-web.mp4",
      },
    ],
    blocks: [
      { type: "divider", label: "THE PROBLEM" },
      {
        type: "problem",
        html: "It's hard to confront people while being respectful, especially when it's people you live with. To avoid confrontation, some people end up silencing themselves, and the resentment builds up, leading to stress and discomfort. So…",
        hmw: "How might we encourage people to be better roommates by opening channels of communication, visualizing responsibilities, and emphasizing individual impact?",
      },
      { type: "divider", label: "RESEARCH" },
      {
        type: "prose",
        html: "Through 42 survey responses and 6 interviews, I identified 3 major pain points, and a screen for each:",
      },
      {
        type: "cards",
        items: [
          {
            icon: "home",
            html: "The most commonly reported issues concern <strong>cleaning, noise, and guests</strong>. The agreement is where those expectations get stated and signed, and the calendar flags shared-space conflicts, including guests.",
          },
          {
            icon: "chat",
            html: "<strong>50%</strong> of respondents found it difficult to confront their roommates and communicate issues. The agreement opens that conversation in the product instead of in the moment.",
          },
          {
            icon: "check",
            html: "5 out of 6 interviewees brought up a <strong>lack of accountability</strong> as a major issue among roommates. The task list lets someone add a task or claim an unassigned one.",
          },
        ],
      },
      {
        type: "prose",
        html: "This is what makes the app stand out among existing co-living apps.",
      },
      { type: "figure", src: "/studies/cosi-comp.png", caption: "Competitive analysis" },
      { type: "divider", label: "DIRECTION" },
      {
        type: "prose",
        html: "This is the final user flow before I fleshed out the app (scroll and drag to look around).",
      },
      { type: "flow", src: "/studies/cosi-flow.png", caption: "User flow" },
      { type: "divider", label: "ITERATION" },
      {
        type: "prose",
        html: "User testing showed that onboarding could be a bit tedious, so I created Bob the Blob to walk people through the tutorial. The simple, cute design is there to make those steps feel familiar and comfortable.",
      },
      { type: "figure", src: "/studies/cosi-bob.png", caption: "Bob the Blob" },
      {
        type: "prose",
        html: "Testers said the first visual direction reminded them of Flo, so I changed it to feel more like a home, using a warm orange overhead lamp. That palette is the style guide.",
      },
      { type: "figure", src: "/studies/cosi-style.png", caption: "Style guide" },
      { type: "figure", src: "/studies/cosi-ab.png", caption: "A/B testing" },
      {
        type: "prose",
        html: "The lo-fi to hi-fi process for the Tasks page, one of the key features.",
      },
      { type: "figure", src: "/studies/cosi-tasks.png", caption: "Tasks page, lo-fi to hi-fi" },
      { type: "product" },
      { type: "divider", label: "DEMO" },
      { type: "demo", src: "/studies/cosi-screen.mp4", bg: "/studies/cosi-demo-bg.png", layout: "cosi", rate: 0.75, caption: "Full demo" },
      { type: "divider", label: "REFLECTION" },
      {
        type: "prose",
        html: "This was my first time using Figma. I started from workshop instructions and ended by building the product from 0 to 1, including the surveys and interviews behind the decisions.",
      },
      {
        type: "pair",
        items: [
          {
            title: "<strong>Challenges:</strong>",
            lines: [
              "Getting caught up in making an app rather than understanding the problem",
              "Figuring out branding that made the app feel comfortable and encouraging to use",
              "Reducing the cognitive load of lengthy processes like onboarding and agreement creation",
            ],
          },
          {
            title: "<strong>Takeaways:</strong>",
            lines: [
              "When the work drifted toward features, I went back to the survey and the interviews",
              "The lamp palette was a late change, and it was the one that made the app feel like a home",
              "Bob came out of testing, after onboarding already felt too long",
            ],
          },
        ],
      },
    ],
  },
};
