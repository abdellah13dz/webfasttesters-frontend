import type { StepArtName } from '@/components/marketing/step-art';
import type { ArticleDiagram } from '@/lib/article-guides';
import type { SiteVideoKey } from '@/lib/tutorial-video';
import type { ScreenshotKey } from '@/components/article/screenshot-figure';

export interface SeoLandingFaq {
  question: string;
  answer: string;
}

export interface SeoLandingPageConfig {
  slug: string;
  title: string;
  metaDescription: string;
  keywords: string[];
  h1: string;
  intro: string;
  /** Citation-friendly bullets for AI Overviews / LLM extraction */
  keyTakeaways?: string[];
  /** ISO date for editorial freshness signal */
  lastReviewed?: string;
  sections: { heading: string; body: string }[];
  faq: SeoLandingFaq[];
  relatedSlugs: string[];
  ogImage?: string;
  diagram?: ArticleDiagram;
  video?: SiteVideoKey;
  screenshot?: ScreenshotKey;
  /** Picture beside the headline. */
  heroScreenshot?: ScreenshotKey;
  /** Our own drawing beside the headline, instead of a screenshot. */
  heroArt?: 'coverage' | StepArtName;
  /** Price, app counter and what is included, right after the hero. */
  priceBoard?: boolean;
  /** Sample of the two reports a customer receives. */
  sampleReports?: boolean;
  /** Account check and date calculator. */
  planner?: boolean;
  /** Override default hero CTA (Start Closed Testing → app). */
  heroCta?: { label: string; href: string };
  heroSecondaryCta?: { label: string; href: string };
}

const SIGNUP = 'https://app.fasttesters.com/register?callbackUrl=%2Fdashboard%2Fbilling';
const RULE_SOURCE =
  '[Google’s testing requirements for new personal accounts](https://support.google.com/googleplay/android-developer/answer/14151465)';

const DEFAULT_LAST_REVIEWED = '2026-12-26';

function withAiDefaults(
  config: Omit<SeoLandingPageConfig, 'keyTakeaways' | 'lastReviewed'> & {
    keyTakeaways?: string[];
    lastReviewed?: string;
  }
): SeoLandingPageConfig {
  return {
    ...config,
    lastReviewed: config.lastReviewed || DEFAULT_LAST_REVIEWED,
    keyTakeaways: config.keyTakeaways?.length
      ? config.keyTakeaways
      : [
          'Personal developer accounts created after November 13, 2023 need a closed test with at least 12 testers opted in for 14 days in a row before they can apply for production access.',
          'Fast Testers provides 15 real Android testers for 16 days for $15 per app, which covers that minimum with some margin.',
          'Google alone decides whether to grant production access. No testing service can promise it.',
        ],
  };
}

function section(heading: string, body: string) {
  return { heading, body: body.trim() };
}

export const SEO_LANDING_PAGES: Record<string, SeoLandingPageConfig> = {
  'google-play-12-testers': {
    slug: 'google-play-12-testers',
    heroArt: 'coverage',
    screenshot: 'productionRequirements',
    title: 'Google Play 12 Testers for 14 Days (2026 Guide)',
    metaDescription:
      'Google Play requires 12 testers for 14 consecutive days before production access. Fast Testers assigns 15 testers for 16 days for $15 in about 1 hour.',
    keywords: ['google play 12 testers', '12 testers requirement', 'play store testers'],
    h1: 'Google Play 12 Testers Requirement: Complete 2026 Guide',
    intro:
      'If your personal developer account was created after November 13, 2023, you need a closed test with **at least 12 testers opted in for 14 days in a row** before you can apply for production access. Here is who counts, who does not, and how to find them.',
    diagram: 'rule-vs-service',
    sections: [
      section('Who needs 12 testers?', `
The rule applies to **personal developer accounts created after November 13, 2023**. Until you meet it, Production and Pre-registration stay disabled in Play Console.

Google’s page only covers personal accounts. If you have an organization account, check your app’s Dashboard: it lists any testing requirement that applies to you.

Source: ${RULE_SOURCE}.`),
      section('Who counts as a tester?', `
A tester counts when they:

- have a Google Account or Google Workspace account
- are on your **closed testing** email list or in your Google Group
- have accepted the opt-in link
- have stayed opted in for the last 14 days without a break

These do **not** count: people you invited who never accepted, testers on your internal test, and anyone who left before 14 days.

Google can also ask for more testing if your testers barely used the app, so choose people who will actually open it.`),
      section('How do you find 12 testers yourself?', `
| Where | Cost | What to expect |
|---|---|---|
| Friends, family, colleagues | Free | Easy to ask. You need to remind them to stay opted in |
| Your own users or mailing list | Free | The most useful feedback, if you already have an audience |
| Developer communities | Free | You usually test other people’s apps in return |
| [Fast Testers community](/free-testers) | Free | Developers testing for each other, with no guaranteed number |
| [Fast Testers service](/google-play-testing-service) | $15 per app | 15 testers for 16 days, usually assigned within about an hour |

If you recruit yourself, invite more than 12. One person leaving on day 13 can cost you another two weeks.`),
      section('How do you add testers in Play Console?', `
1. Open your app and go to **Closed testing**, then open your track.
2. Open the **Testers** tab and choose an email list or a Google Group.
3. Add your testers’ Google account addresses, or the address of the group.
4. Check that the countries of your track include the places your testers live in.
5. Send the release for review. Testers can only join once it is approved.
6. Copy the **opt-in link** from the Testers tab and send it to your testers.

The [closed testing setup guide](/blog/google-play-closed-testing) shows each screen.`),
      section('A message you can send to your testers', `
People drop out because nobody told them to stay. Say it in the first message:

> Hi! I am publishing an Android app and Google asks me to test it with 12 people first. Could you help for two weeks?
>
> 1. Open this link on your phone and tap “Become a tester”: [your opt-in link]
> 2. Install the app from Google Play.
> 3. Please stay in the test for at least 14 days and open the app now and then.
>
> If something breaks or looks odd, send me a screenshot. Thank you!

Send a short reminder around day 7, and tell people when the test is over.`),
      section('How do you check how many testers count?', `
Open your app in Play Console and go to **Production**. Until you qualify, it shows three conditions with a tick beside each one you have met:

- publish a closed testing release
- have at least 12 testers opted in to your closed test
- run your closed test with at least 12 testers, for at least 14 days

Under the last one, Google shows how many testers have been opted in and for how many days without a break. Trust that line, not your own list of invitations. When all three are ticked, the **Apply for production** button becomes active.`),
      section('Mistakes that delay production access', `
- Running an **internal test** and expecting it to count
- Counting invitations instead of people who opted in
- Recruiting exactly 12 testers, with no spare
- Sending an APK file instead of the Google Play opt-in link
- Pausing the closed test before Google has answered your application`),
      section('Google’s rule and our service are different numbers', `
Google requires **12 testers for 14 days**. Fast Testers provides **15 testers for 16 days for $15 per app**.

The three extra testers and two extra days are a margin, not a Google rule. After the test, you apply for production access yourself and Google decides. If Google declines, our [refund policy](/refund-policy) explains when you can get your money back.`),
    ],
    faq: [
      { question: 'Is it still 20 testers?', answer: 'No. Google’s current minimum is 12 testers. Older guides and videos may still mention 20.' },
      { question: 'What happens if I drop below 12 testers?', answer: 'You cannot apply until at least 12 testers are opted in and each has been opted in for the previous 14 days. A new tester has to complete their own 14 days.' },
      { question: 'Do testers have to open the app every day?', answer: 'Google does not publish a daily minimum. It does say that you may need to test more if your testers were not engaged, so ask people to open the app several times and try its main features.' },
      { question: 'Can I update my app during the 14 days?', answer: 'Yes. Upload the new version to the same closed track. Testers stay opted in, and the changes help you answer Google’s question about what you improved.' },
      { question: 'Does internal testing count towards the 14 days?', answer: 'No. Google asks for a closed test. You can use an internal test first to check that the app installs, but its testers and days do not count.' },
      { question: 'Can the same people test more than one of my apps?', answer: 'Yes, but each app needs its own closed test, and testers must opt in to each one.' },
      { question: 'Why does Fast Testers use 15 testers for 16 days?', answer: 'It gives you a margin. If a tester leaves or joins late, you are less likely to fall below Google’s 12 testers for 14 days.' },
      { question: 'Are Fast Testers’ testers real people?', answer: 'Yes. They are real people using real Android devices, and they install your app from Google Play through your closed testing link.' },
    ],
    relatedSlugs: ['google-play-14-day-testing', 'google-play-personal-developer-account', 'google-play-testing-service', 'free-testers'],
    ogImage: '/images/illustrations/app-testing.png',
  },

  'google-play-14-day-testing': {
    slug: 'google-play-14-day-testing',
    planner: true,
    heroScreenshot: 'timeline',
    screenshot: 'productionRequirements',
    title: 'Google Play 14-Day Closed Testing Requirement',
    metaDescription:
      'Google Play’s 14 consecutive days of closed testing, how the clock starts, and how 15 testers for 16 days covers the rule.',
    keywords: ['google play 14 day testing', '14 day closed testing', 'play store testing period'],
    h1: 'Google Play 14-Day Testing Requirement Explained',
    intro:
      'Google counts 14 days **per tester, in a row**. When you apply for production access, at least 12 people must have been opted in to your closed test for the previous 14 days without leaving.',
    diagram: 'consecutive-days',
    sections: [
      section('When do the 14 days start?', `
They start when a tester **opts in**, not when you create the release or send the invitation. If your twelfth tester joins on day 4, you are waiting on that person’s 14 days.

Allow for two waits first:

1. Google has to review your closed testing release.
2. After your first release, the opt-in link can take several hours to work.`),
      section('What interrupts the 14 days?', `
Google’s answer is specific:

- A tester who leaves before 14 days **does not count**.
- A tester who leaves and comes back must complete **14 days in a row** again.

Other testers are not affected. If you have 15 and one leaves, the remaining 14 keep their days, and you are still above 12.

Source: ${RULE_SOURCE}.`),
      section('What should you do during the test?', `
| When | What to do |
|---|---|
| Before day 1 | Send the opt-in link and confirm at least 12 people accepted |
| Days 1–3 | Check that testers can install and open the app |
| Every few days | Check the number of opted-in testers and look at crashes |
| Midway | Fix problems, release an update, and write down what you changed |
| Day 14 onward | Confirm the count, then apply from the Dashboard |

Keep notes as you go. Google asks what feedback you received and what you changed.`),
      section('Can you make it shorter?', `
No. Google describes no way to shorten the 14 days. You can only avoid adding to them: have testers ready before your release is approved, and keep a few more than 12.

This is where Fast Testers helps. We usually assign 15 testers within about an hour of receiving a working closed testing link, and they stay for 16 days. The 14 days themselves still apply.`),
      section('What happens after day 14?', `
The option to **apply for production** appears on your app’s Dashboard. Google says its review usually takes seven days or less, and sometimes longer. The account owner gets an email with the result.

Keep your closed test running until you have an answer. If Google asks for more testing, you will need it. See [what Google asks in the application](/google-play-production-access-questions).`),
    ],
    faq: [
      { question: 'Do weekends and holidays count?', answer: 'Yes. They are 14 calendar days in a row.' },
      { question: 'Can I update my app during the 14 days?', answer: 'Yes. Release the update on the same closed testing track. Testers stay opted in, and fixing problems gives you something concrete to tell Google.' },
      { question: 'Does each app need its own 14 days?', answer: 'Yes. Each app needs its own closed test before you can apply for production access for it.' },
      { question: 'Should I stop the test on day 14?', answer: 'No. At least 12 testers must still be opted in when you apply, so keep it running until Google has answered.' },
    ],
    relatedSlugs: ['google-play-12-testers', 'google-play-testing-service', 'android-closed-testing', 'google-play-personal-developer-account'],
    ogImage: '/images/blog/closed-testing.png',
  },

  'google-play-personal-developer-account': {
    slug: 'google-play-personal-developer-account',
    heroArt: 'account',
    screenshot: 'productionRequirements',
    title: 'Google Play Personal Developer Account Testing Rules | Fast Testers',
    metaDescription:
      'New personal Google Play developer accounts must complete 12 testers for 14 days before production. Learn account types, rules, and the fastest path to publish.',
    keywords: ['personal developer account google play', 'play console personal account', 'new developer account testing'],
    h1: 'Google Play Personal Developer Account: Testing Rules & Requirements',
    intro:
      'Personal accounts created after **November 13, 2023** must run a closed test before they can publish to everyone on Google Play. This page helps you check whether that includes you and what to do next.',
    diagram: 'application',
    sections: [
      section('Does the rule apply to your account?', `
| Your account | Closed test required first? |
|---|---|
| Personal, created after November 13, 2023 | **Yes**: 12 testers for 14 days in a row |
| Personal, created on or before that date | Not covered by this rule |
| Organization | Not covered by this rule |

Not sure? Open your app’s **Dashboard** in Play Console. If the requirement applies, it is listed there and Production is disabled.

Source: ${RULE_SOURCE}.`),
      section('What stays locked until you finish?', `
**Production**, **Pre-registration** and **open testing** are unavailable until you have production access. You can use internal testing straight away and closed testing once your app setup is complete.`),
      section('What do you need to do?', `
1. Complete your app setup: store listing, content declarations and pricing.
2. Create a release on the **Closed testing** track and send it for review.
3. Get at least **12 testers** to accept the opt-in link.
4. Keep them opted in for **14 days in a row** and collect feedback.
5. Apply for production access from the Dashboard.
6. When Google approves, create your production release.`),
      section('Should you open an organization account instead?', `
Only if you really are publishing for an organization. Google verifies organization accounts and asks for business details, including a D-U-N-S number. Choose the type that matches who you are, not the one that seems quicker.`),
    ],
    faq: [
      { question: 'Do I need 12 testers for every app?', answer: 'Yes. On an affected account, each app needs its own closed test before you apply for its production access.' },
      { question: 'Is internal testing enough?', answer: 'No. Internal testing is a useful first step, but only a closed test meets the requirement.' },
    ],
    relatedSlugs: ['google-play-12-testers', 'google-play-14-day-testing', 'google-play-testing-service', 'android-closed-testing'],
    ogImage: '/images/blog/guide-publish.png',
  },

  'google-play-production-access-questions': {
    slug: 'google-play-production-access-questions',
    heroScreenshot: 'reports',
    screenshot: 'productionRequirements',
    lastReviewed: '2026-12-27',
    title: 'Google Play Production Access Questions: What to Prepare',
    metaDescription:
      'See what Google asks when you apply for production access: your closed test, your app and your readiness. Includes a notes template to fill in during testing.',
    keywords: ['google play production access questions', 'apply for production access', 'production access application'],
    h1: 'What Google Asks When You Apply for Production Access',
    intro:
      'The application has **three parts**: your closed test, your app, and why it is ready. The answers are much easier to write if you take notes during the 14 days. This page shows what to record.',
    keyTakeaways: [
      'You can apply once at least 12 testers have been opted in to your closed test for 14 days in a row.',
      'Google asks about tester engagement, the feedback you received and what you changed because of it.',
      'The review usually takes seven days or less, and Google alone decides.',
    ],
    diagram: 'application',
    sections: [
      section('Part 1: your closed test', `
| Google asks about | Write this down during the test |
|---|---|
| How easy it was to recruit testers | How you found them, and how long it took |
| How testers engaged with your app | Which features they used, and which they skipped |
| Whether that matches real use | Differences you expect once the app is public |
| The feedback you received | The main points, and how you collected them |

Source: ${RULE_SOURCE}.`),
      section('Part 2: your app or game', `
- **Who it is for.** Be specific. “Nurses who work rotating shifts” says more than “everyone”.
- **What value it offers.** For a game, say what makes it different.
- **Expected installs in the first year.** You choose a range.

Google says these answers are not shown publicly and do not affect how visible your app is.`),
      section('Part 3: your production readiness', `
- **What you changed because of the closed test.** Name the fix, not just “bug fixes”.
- **How you decided the app was ready.** Mention what you checked, such as crashes, the pre-launch report and open feedback.`),
      section('A notes template you can copy', `
Fill this in as the test runs:

| Date | What a tester reported | What you did | Version |
|---|---|---|---|
| Day 3 | _Problem or suggestion_ | _Fix, or why you left it_ | _Version name_ |
| Day 7 | | | |
| Day 12 | | | |

Only record what really happened. Your answers describe your own app and test, so do not copy sample answers from the internet.`),
      section('Check this before you apply', `
1. At least **12 testers** are opted in today, and have been for the last 14 days.
2. Your latest build does not crash on start.
3. Working **login details** are in Play Console, if your app needs an account.
4. Your store listing and declarations match what the app does.
5. The closed test is **still running**. Keep it that way until Google answers.`),
      section('What if Google asks for more testing?', `
Google names two reasons: fewer than 12 testers were opted in, or testers did not engage enough. Keep the test running, give testers specific features to try, release an improvement, and apply again. See [common reasons and fixes](/blog/google-play-production-access-rejection-reasons).`),
      section('How Fast Testers helps', `
We add **15 real testers for 16 days** for $15 per app. You can download feedback reports from your dashboard and use them as notes for Part 1. You still write the answers, because you know what you changed and why. See [what is included](/google-play-testing-service).`),
    ],
    faq: [
      { question: 'Where do I apply for production access?', answer: 'On your app’s Dashboard in Play Console. The option becomes available when the closed testing requirement is met.' },
      { question: 'How long does the review take?', answer: 'Google says usually seven days or less, and sometimes longer. The account owner receives an email with the result.' },
      { question: 'Can I save my answers and return later?', answer: 'Each part is saved when you continue to the next one. If you leave a part without continuing, you lose what you typed there, so write your answers in a document first.' },
      { question: 'Does Fast Testers write the answers for me?', answer: 'No. We give you reports on what testers did and said. The answers should be your own.' },
    ],
    relatedSlugs: ['google-play-14-day-testing', 'google-play-12-testers', 'google-play-testing-service', 'google-play-personal-developer-account'],
    ogImage: '/images/blog/guide-publish.png',
  },

  'google-play-testing-service': {
    slug: 'google-play-testing-service',
    priceBoard: true,
    heroArt: 'coverage',
    sampleReports: true,
    planner: true,
    title: 'Google Play Testing Service: 15 Testers for $15',
    metaDescription:
      'Professional Google Play closed-testing service: 15 real Android testers for 16 days for $15, covering Google’s 12 testers / 14 consecutive days. Google decides production access.',
    keywords: ['google play testing service', 'professional app testers', 'closed testing service'],
    h1: 'Google Play Closed Testing Service for Android Developers',
    intro:
      'We add **15 real Android testers** to your closed test for **16 days**, for **$15 per app**. That covers Google’s minimum of 12 testers for 14 days, with some margin. You keep control of your Play Console, and Google decides on production access.',
    video: 'walkthrough',
    sections: [
      section('What is in the two reports?', `
**The feedback report** lists what testers found: bugs, usability problems and suggestions. The first one usually arrives in the first week, so you can upload fixes while the test is still running.

**The production access report** gives you draft answers for the form Google asks you to fill in. You can request it at any time, or receive it automatically after 10 days of testing. Edit the answers so they describe your own app and changes.

You download both from the Reports tab of your dashboard.`),
      section('Friends, a free community or this service?', `
| | Friends | Free community | Fast Testers |
|---|---|---|---|
| Cost | Free | Free | $15 per app, once |
| Testers | The people you find | The people who join | 15 assigned |
| Your work | Invite and remind everyone | Test other apps in return | Submit your app once |
| Start | When 12 people accept | When 12 people accept | Usually about 1 hour |
| Best if | You know 12 Android users | You have time to spare | You have a launch date |

All three can meet Google’s rule. If you have 12 reliable people, you do not need to pay anyone. If you want to try the free route first, start with our [free testers community](/free-testers).`),
      section('What is not included', `
- **A promise of production access.** Only Google can grant it.
- **Full QA.** We do not run test plans, automated tests or security audits.
- **Wear OS-only or Android TV-only apps.** Your app must run on an Android phone or tablet.
- **Fixing your app or its policy issues.** We report what testers find; the changes are yours.`),
      section('What do the testers do?', `
Each tester is a person with their own Android phone or tablet and their own Google account. During your test they:

- open your opt-in link and accept the invitation
- install your app from the Play Store, not from an APK file
- stay opted in and use the app over the 16 days
- report bugs, confusing screens and suggestions

They do not leave public ratings. Google does not accept store reviews from closed testers, and we do not sell reviews or installs.`),
      section('How to get 12 testers for Google Play in four steps', `
1. **Create your account and pay $15.** Checkout is handled by Stripe.
2. **Submit your app.** Set up your closed test, then add your opt-in link in our dashboard.
3. **Testers join.** They opt in, install from Google Play and use your app during the 16 days.
4. **Apply for production.** Download your reports, then apply from Play Console.

New to closed testing? Follow the [setup guide with screenshots](/blog/google-play-closed-testing).`),
      section('Which apps can you test?', `
Native Android, Flutter, React Native, Unity and other apps all work the same way for a tester, because they install from the Play Store. Games, business apps and apps in other languages are welcome too.

Check these three points first:

- **Login:** give us a test account if people cannot register by themselves.
- **Country:** select all countries on your closed testing track. A tester whose Play country is missing cannot install the app.
- **Price:** closed testers have to buy a paid app. [Ask us](/contact-us) before you order if yours is not free to download.`),
      section('What you need before you start', `
- A Google Play developer account with your app setup finished
- A build on the **Closed testing** track, approved by Google
- Your closed testing **opt-in link**
- Login details for testers, if your app needs an account`),
      section('When can you get a refund?', `
You can request a refund if Google declines your app after the full testing period and **all** of these are true:

- you used the paid service for that app
- the app meets Google Play’s basic requirements and content policies
- the full 14–16 day test was completed
- you addressed the critical feedback from testers
- you asked within 30 days of the test ending

Refunds do not cover rejections for policy violations or apps that crash or lack basic functions. Read the full [refund policy](/refund-policy) before you pay.`),
      section('Is it allowed by Google?', `
Google lets you choose your own closed testers, by email list or Google Group, and does not say they must be people you know. What matters is that they are real people who opt in and use the app.

We do not use bots or emulators, and we do not sell installs, ratings or reviews. If a service offers those, avoid it: they can put your developer account at risk.`),
    ],
    faq: [
      { question: 'Can I buy 12 testers for Google Play?', answer: 'You can pay a service to bring real people to your closed test. Google’s rule counts testers who opted in and stayed for 14 days in a row. We add 15, so you have three more than the minimum.' },
      { question: 'Do you guarantee production access?', answer: 'No, and no service can. We provide the testers and the testing period. Google reviews your app and decides.' },
      { question: 'What if a tester drops out?', answer: 'You start with 15 testers, three more than Google’s minimum, so one or two leaving does not put you below 12.' },
      { question: 'How soon do testers start?', answer: 'Usually within about an hour of submitting a working closed testing link. If your release is still in review, testers can only join after Google approves it.' },
      { question: 'Will this put my developer account at risk?', answer: 'Our testers are real people who join through your official closed testing link, which is how closed testing is meant to work. We cannot control Google’s decisions, and your app still has to follow Google Play policy.' },
      { question: 'Do you test Wear OS or Android TV apps?', answer: 'Only if the app also runs on an Android phone or tablet. We do not test Wear OS-only or Android TV-only apps.' },
      { question: 'Can I test several apps?', answer: 'Yes. Each app is $15, and orders of more than 5 apps get 10% off automatically at checkout.' },
    ],
    relatedSlugs: ['google-play-12-testers', 'google-play-14-day-testing', 'android-closed-testing', 'free-testers'],
    ogImage: '/images/illustrations/app-testing.png',
  },

  'android-closed-testing': {
    slug: 'android-closed-testing',
    heroArt: 'tracks',
    screenshot: 'closedRelease',
    title: 'Android Closed Testing — Complete Guide for Google Play | Fast Testers',
    metaDescription:
      'Learn Android closed testing on Google Play: setup, tester management, 14-day rules, and how to graduate to production with real testers.',
    keywords: ['android closed testing', 'closed testing android app', 'google play closed test'],
    h1: 'Android Closed Testing: Which Track to Use and When',
    intro:
      'Google Play has three testing tracks. **Closed testing** is the one where you choose who can join, and the only one that counts toward production access on new personal accounts.',
    sections: [
      section('Internal, closed or open testing?', `
| Track | Who can join | Best for | Counts toward production access? |
|---|---|---|---|
| Internal | Up to 100 people you list | Quick checks with your team | No |
| Closed | People you choose, by email list or Google Group | Real feedback before launch | **Yes** |
| Open | Anyone on Google Play | Larger tests after launch approval | No, it needs production access first |

A sensible order is internal first to catch crashes, then closed for feedback and the 14 days.`),
      section('How do testers join a closed test?', `
Choose one of two methods in Play Console:

- **Email lists:** up to 2,000 people per list and 50 lists per track.
- **Google Groups:** no size limit. Testers must join the group **before** they open the opt-in link.

Either way, each person needs a Google Account, has to accept the opt-in link, and installs the app from Google Play. Paid apps must be bought, even by closed testers.`),
      section('What are you testing for?', `
Use the time for more than the 14 days:

- Does the app install and open on different phones and Android versions?
- Can a new person finish the main task without help?
- Do sign-in, payments and permissions work?
- What crashes or confuses people?

Write down the feedback and what you changed. Google asks about both when you apply for production access. Feedback from testers does not affect your public rating.`),
      section('Set it up', `
Follow our [step-by-step closed testing guide](/blog/google-play-closed-testing) with Play Console screenshots and a two-minute video. If you do not have 12 people to invite, see the [closed testing service](/google-play-testing-service) or the [free community](/free-testers).`),
    ],
    faq: [
      { question: 'Can the public find my app during a closed test?', answer: 'Only people on your tester list can install it. If the app has never been released, it does not appear in Google Play search, so testers need the opt-in link.' },
      { question: 'Can I run internal and closed tests at the same time?', answer: 'Yes, with different versions of your app.' },
    ],
    relatedSlugs: ['google-play-testing-service', 'google-play-12-testers', 'google-play-14-day-testing', 'google-play-personal-developer-account'],
    ogImage: '/images/blog/closed-testing.png',
  },

  'free-testers': {
    slug: 'free-testers',
    heroArt: 'swap',
    title: 'Free Android Testers Community | Fast Testers',
    metaDescription:
      'Join the free Fast Testers community for peer Android testers. Free is slower and has no guarantee. Need 12 testers for 14 days now? Paid closed testing is 15 testers for 16 days for $15.',
    keywords: ['free android testers', 'free google play testers', 'tester community', 'google groups testers'],
    h1: 'Free Android Testers for Google Play Closed Testing',
    intro:
      'Looking for **free testers**? Join the Fast Testers peer community. Developers help each other opt into closed testing. It is **$0**, slower, and **not guaranteed**. If you need Google’s **12 testers for 14 consecutive days** on a deadline, the paid package assigns **15 real testers for 16 days for $15**.',
    keyTakeaways: [
      'The free community is a peer group at community.fasttesters.com — not a managed 12 testers / 14 days package.',
      'Free recruiting (Facebook, Telegram, Reddit, Google Groups) often fails because testers drop off during the 14-day window.',
      'Fast Testers paid closed testing is 15 testers for 16 days for $15 one-time. Google decides production access.',
    ],
    heroCta: { label: 'Join the free tester community', href: 'https://community.fasttesters.com/' },
    heroSecondaryCta: { label: 'Start closed testing — $15', href: SIGNUP },
    sections: [
      section('What the free community is', `
The [Fast Testers community](https://community.fasttesters.com/) is a **peer tester group**. You can ask other Android developers to join your closed-testing opt-in link, and you can test their apps in return.

It is the right path if you have time, can coordinate installs yourself, and accept that testers may drop below 12 during the 14 consecutive days.`),
      section('What the free community is not', `
- It is **not** the $15 managed package (15 testers / 16 days).
- It does **not** guarantee Google’s 12 testers / 14 consecutive days requirement.
- It does **not** replace Play Console closed testing — testers still must install from your **closed testing** opt-in link. Internal testing does not count.

Google still decides production access either way.`),
      section('Free groups vs paid closed testing', `
Facebook groups, Telegram channels, Reddit threads, and Google Groups are the usual DIY options. They can work. They often do not — because people uninstall, forget, or never opt in.

| Path | Cost | Speed | 12 testers / 14 days |
|---|---|---|---|
| Free community / groups | $0 | Slow, unpredictable | You manage it |
| Fast Testers paid | $15 one-time | Testers assigned in about an hour | 15 testers for 16 days |

For a side-by-side of DIY, Fiverr, and groups, see [Compare](/compare).`),
      section('If you need testers now', `
Personal Play accounts created after 13 November 2023 typically must complete **12 testers for 14 consecutive days** of **closed testing** before applying for production.

[Start closed testing — $15](${SIGNUP}) · [Google’s 12 testers / 14 days rule](/google-play-12-testers)`),
    ],
    faq: [
      {
        question: 'Is the community really free?',
        answer: 'Yes. community.fasttesters.com is a peer group. There is no fee to join. There is also no managed tester assignment or refund-backed coverage.',
      },
      {
        question: 'Will free testers meet Google’s 12 / 14 rule?',
        answer: 'Only if you keep at least 12 real testers active on the closed testing track for 14 consecutive days. The community does not promise that. The $15 package assigns 15 testers for 16 days so you have a buffer.',
      },
      {
        question: 'Should I use Facebook or Telegram tester groups instead?',
        answer: 'You can. Those groups have the same drop-off risk. Compare them with paid testing on /compare. Join the Fast Testers community if you want a free peer option first.',
      },
    ],
    relatedSlugs: ['google-play-12-testers', 'google-play-testing-service'],
    ogImage: '/images/illustrations/app-testing.png',
  },
};

export function getSeoLandingPage(slug: string): SeoLandingPageConfig | undefined {
  const config = SEO_LANDING_PAGES[slug];
  return config ? withAiDefaults(config) : undefined;
}

export function getAllSeoLandingSlugs(): string[] {
  return Object.keys(SEO_LANDING_PAGES);
}
