/**
 * Full replacement text for articles rewritten on 28 December 2026 at the owner's request.
 * Used by the server page only, so it adds nothing to the browser bundle. The CMS keeps the
 * original text: remove an entry to bring it back. Descriptions are in blog.ts, and short answers
 * and sources are in article-guides.ts.
 *
 * Policy dates were checked against Google's own pages on 28 December 2026.
 */

const HELP = 'https://support.google.com/googleplay/android-developer';
const DOCS = 'https://developer.android.com';

const POLICY_CHANGES = `
<h2>Google Play deadlines in 2027</h2>
<p>These dates come from Google’s <a href="${HELP}/table/12921780">Developer Program Deadlines</a> page, as it stood on December 28, 2026. Google can change them, so check the page before you plan a release.</p>
<div class="table-wrap"><table>
<thead><tr><th>Deadline</th><th>What changes</th><th>Who should act</th></tr></thead>
<tbody>
<tr><td>January 27, 2027</td><td>Contacts, location, call log and foreground service rules; clearer terms for eligibility discounts</td><td>Apps that use any of these permissions, and apps that sell student or similar discounts</td></tr>
<tr><td>February 15, 2027</td><td>Limits on memory use, and a minimum level of code optimization for large apps</td><td>All apps for memory; apps with more than 10 MB of DEX code and games with more than 50 MB for optimization</td></tr>
<tr><td>April 14, 2027</td><td>Rules for the AppFunctions API</td><td>Apps that offer functions to AI agents</td></tr>
<tr><td>August 25, 2027</td><td>Declarations for the Local Network and Manage Contacts permissions</td><td>Apps that need either permission for a core feature</td></tr>
</tbody></table></div>

<h2>January 27: check your permissions first</h2>
<p>This is the closest deadline, and it covers several common permissions.</p>
<ul>
<li><strong>Contacts.</strong> If your app does not need a user’s whole contact list, it must use the Android Contact Picker. Inviting one friend, for example, does not need access to everyone.</li>
<li><strong>Location.</strong> Google is introducing a location button as the recommended minimum for precise location. Look at every place where you ask for precise location and ask whether an approximate or one-time location is enough.</li>
<li><strong>Call log.</strong> Verifying an account through a phone call will no longer be an accepted reason to use <code>READ_CALL_LOG</code>. Google points developers to the Digital Credentials API or the SMS Retriever API.</li>
<li><strong>Foreground services.</strong> Geofencing will no longer be an approved use. Google says to use the Geofence API.</li>
<li><strong>Discounted subscriptions.</strong> If a price depends on being a student, for example, explain who qualifies, how you check it, and what happens to the price and benefits afterwards.</li>
</ul>

<h2>February 15: memory use and code size</h2>
<p>This one can affect an app that uses no sensitive permission at all. Google will set limits for memory use, measured at the 90th percentile. In plain terms, the heaviest sessions matter, not only the average one.</p>
<p>Large apps also need at least 25% coverage for optimization, shrinking and obfuscation, using a tool such as R8. If you turned R8 off because it broke a release, now is the time to fix the keep rules. Test the optimized build, not the debug build, because this kind of error often appears only in release.</p>

<h2>Rules that already apply</h2>
<div class="table-wrap"><table>
<thead><tr><th>Rule</th><th>What it means now</th></tr></thead>
<tbody>
<tr><td>Target API level</td><td>Since August 31, 2026, new phone apps and updates must target Android 16 (API level 36). The optional extension ended on November 1, 2026</td></tr>
<tr><td>Existing apps you do not update</td><td>They must target Android 15 (API level 35), or new users on newer Android versions cannot find them</td></tr>
<tr><td>App registration</td><td>Apps on Google Play must be registered for Android developer verification. Google registered 99% automatically; the Play Console Home page shows any that remain</td></tr>
<tr><td>Account deletion</td><td>If people can create an account, they must be able to request its deletion inside the app and on the web</td></tr>
</tbody></table></div>
<p>Wear OS, Android TV, Automotive and XR apps have their own target levels. See our <a href="/blog/target-api-level-requirements-for-google-play-2026">target API level guide</a>.</p>

<h2>Has the 12-tester rule changed?</h2>
<p>The deadlines page lists no change to it. Personal accounts created after November 13, 2023 still need at least 12 testers opted in to a closed test for 14 days in a row before they can apply for production access. Older guides may still ask for twenty. That was the first version of the rule.</p>
<p>If you are testing now, a policy update does not restart your 14 days. The <a href="/blog/google-play-12-testers-14-days-requirement">12 testers guide</a> explains how the days are counted.</p>

<h2>A quick check for your own app</h2>
<ol>
<li>Open the merged manifest of your release build and list every permission. Libraries can add permissions you never wrote.</li>
<li>Compare that list with the January and August rows above.</li>
<li>Confirm the target API level of the build you plan to upload.</li>
<li>Look at Policy status and App content in Play Console for open declarations.</li>
<li>Check that the Data safety form still matches what the app and its SDKs collect.</li>
<li>Write the deadline that affects you in your release calendar, with at least one release before it.</li>
</ol>

<h2>How to hear about changes in time</h2>
<p>Google often gives at least 30 days for a policy change, and more for larger ones. Three places are enough for most developers: the deadlines page linked above, the Play Console inbox, and the email address on your developer account. Make sure someone reads that address. An agency or a team should not send it to a person who has left.</p>

<h2>Frequently asked questions</h2>
<h3>Which Google Play deadline comes next?</h3>
<p>January 27, 2027. It covers contacts, location, call log and foreground service rules, plus subscriptions with eligibility discounts.</p>
<h3>What happens if I miss a deadline?</h3>
<p>It depends on the rule. Google may reject an update, limit who can find the app, or remove it. Read the notice in Play Console, because it names the app and the action needed.</p>
<h3>Do these rules apply during closed testing?</h3>
<p>Yes. Google Play policies also apply to closed tests, so fix a problem during the test instead of waiting for the production review.</p>`;

const PRODUCTIVITY = `
<h2>What testers should try to break</h2>
<p>People forgive a plain design. They do not forgive a lost note. For a task manager, calendar, notes or document app, test in this order:</p>
<div class="table-wrap"><table>
<thead><tr><th>Priority</th><th>Question</th><th>Example of a failure</th></tr></thead>
<tbody>
<tr><td>1</td><td>Is the user’s work always saved?</td><td>A note disappears after a phone call</td></tr>
<tr><td>2</td><td>Do reminders arrive on time?</td><td>A 9:00 reminder arrives at 9:40</td></tr>
<tr><td>3</td><td>Can people get their data out?</td><td>The exported file opens empty</td></tr>
<tr><td>4</td><td>Does it work with a keyboard and a large screen?</td><td>The Enter key does nothing on a tablet</td></tr>
</tbody></table></div>

<h2>Test 1: interrupt the user while they type</h2>
<p>Android can close an app in the background to free memory. If text exists only on the screen or in a ViewModel, it can be lost. Google’s guide to <a href="${DOCS}/topic/libraries/architecture/saving-states">saving UI state</a> explains which storage survives.</p>
<ol>
<li>Type a long note and do not press Save.</li>
<li>Press Home and open several other apps.</li>
<li>Run <code>adb shell am kill your.package.name</code> to imitate Android closing the app.</li>
<li>Open the app from Recents and check the text, the cursor position and the open screen.</li>
</ol>
<p>Repeat it while rotating the phone, during a call, and with the battery almost empty. Ask testers to report the last action they took before any text went missing.</p>

<h2>Test 2: make reminders fire on a sleeping phone</h2>
<p>Reminders often work on a developer’s phone, which is plugged in and awake, then fail on a real one. Two Android features cause most of the difference.</p>
<ul>
<li><strong>Exact alarms.</strong> On Android 14 and later, most newly installed apps do not get the <code>SCHEDULE_EXACT_ALARM</code> permission by default. Check the permission before you set an alarm, and explain to the user why you need it. Calendar and alarm clock apps may qualify for <code>USE_EXACT_ALARM</code>, which has its own Google Play rules.</li>
<li><strong>Doze.</strong> Android delays background work when the phone is not being used. Force it with <code>adb shell dumpsys deviceidle force-idle</code>, wait for a reminder, then leave it with <code>adb shell dumpsys deviceidle unforce</code>.</li>
</ul>
<p>Also restart the phone and change its time zone. Both should leave every future reminder in place.</p>

<h2>Test 3: move the data out and back in</h2>
<ul>
<li>Export to each format you offer, then open the file in another app.</li>
<li>Import a file with 1,000 items, an empty file and a file with accents, Arabic text or emoji.</li>
<li>Install the app on a second phone and restore the backup. Google documents how to <a href="${DOCS}/guide/topics/data/testingbackup">test backup and restore</a>. Automatic cloud backup is limited to 2 MB, so large attachments need another plan.</li>
<li>Delete the account and confirm what is removed. Apps with accounts need a deletion request inside the app and on the web.</li>
</ul>
<p>If your app syncs between devices or works without a connection, use the separate <a href="/blog/offline-first-apps-and-closed-testing-best-practices">offline and sync test plan</a>. It covers conflicts and poor networks in detail.</p>

<h2>Test 4: use a tablet with a keyboard</h2>
<p>Google’s <a href="${DOCS}/docs/quality-guidelines/adaptive-app-quality">adaptive app quality</a> guidelines start with a simple baseline: the app fills the window, works in multi-window mode, and has basic support for a keyboard, mouse, trackpad and stylus.</p>
<ul>
<li>Open your app next to a browser and resize it slowly. Nothing should reset or be cut off.</li>
<li>Create, edit and complete a task without touching the screen.</li>
<li>Try the shortcuts people expect, such as Ctrl+Z, Ctrl+C and Ctrl+F.</li>
</ul>
<p>The <a href="/blog/tablet-layout-testing-for-google-play-apps">tablet layout guide</a> covers screen sizes and layout problems.</p>

<h2>Give testers tasks for two weeks</h2>
<p>If your app is on a new personal account, you also need 12 testers opted in for 14 days in a row. A productivity app has an advantage here: it has a reason to be opened every day. Use it.</p>
<div class="table-wrap"><table>
<thead><tr><th>Days</th><th>Ask testers to</th></tr></thead>
<tbody>
<tr><td>1–2</td><td>Create an account, add ten real tasks or notes, and set a reminder for tomorrow</td></tr>
<tr><td>3–6</td><td>Use it for something they really need to do, and report any late reminder</td></tr>
<tr><td>7–9</td><td>Install your update and check that the old data is still there</td></tr>
<tr><td>10–12</td><td>Export their data, search for an old item and change the settings</td></tr>
<tr><td>13–14</td><td>Tell you what they would miss if they stopped using it</td></tr>
</tbody></table></div>
<p>Days 7–9 matter most. An update that changes the database can erase work that a fresh install never shows.</p>

<h2>Before you send it for review</h2>
<ul>
<li>If people must sign in, add working login details in Play Console so the reviewer can enter. Google accepts up to five sets of instructions.</li>
<li>List notes, files, calendar data and contacts correctly on the Data safety form if your app sends them off the device.</li>
<li>Do not ask for access to all files to open a few documents. The system file picker already does that.</li>
</ul>

<h2>Frequently asked questions</h2>
<h3>Do productivity apps have special closed testing rules?</h3>
<p>No. The rule depends on your developer account, not the type of app. New personal accounts need 12 testers opted in for 14 days in a row.</p>
<h3>Why do my reminders arrive late on some phones?</h3>
<p>Usually because the app has no exact alarm permission, or because Android is limiting background work. Test on phones from several brands, since some add their own battery limits.</p>
<h3>What is the most important test for a notes app?</h3>
<p>Closing the app while text is unsaved, then opening it again. Repeat that test after every update that changes how you store data.</p>`;

const UTILITY = `
<h2>Four things every utility app should get right</h2>
<ol>
<li>Does the app do something useful, and does it work?</li>
<li>Does it need every permission it asks for?</li>
<li>Is each claim in the store listing true?</li>
<li>Do the declarations in Play Console match the app?</li>
</ol>
<p>A small app can pass all four. Problems start when a simple tool asks for wide access or promises something Android does not allow.</p>

<h2>Match each permission to a feature</h2>
<p>Find your type of app below. The last column shows what to try first; on a phone, slide the table sideways to see it.</p>
<div class="table-wrap"><table>
<thead><tr><th>Type of utility</th><th>Permission that needs care</th><th>Try this first</th></tr></thead>
<tbody>
<tr><td>File manager</td><td><code>MANAGE_EXTERNAL_STORAGE</code> (all files access)</td><td>Allowed for file managers, but you must declare it in Play Console</td></tr>
<tr><td>PDF or document scanner</td><td>All files access, photo permissions</td><td>The system file picker and the photo picker</td></tr>
<tr><td>Image converter or compressor</td><td>Photo permissions</td><td>The <a href="${DOCS}/training/data-storage/shared/photopicker">photo picker</a>, which shares only the selected images</td></tr>
<tr><td>App manager or launcher</td><td><code>QUERY_ALL_PACKAGES</code></td><td>A <code>&lt;queries&gt;</code> entry for the apps you really need to see</td></tr>
<tr><td>Automation or screen tool</td><td>Accessibility API</td><td>A normal Android API. Otherwise explain the use in the app and get clear consent</td></tr>
<tr><td>Printer, TV or device finder</td><td>Local network permission</td><td>A device picker. From August 25, 2027, apps that target Android 17 need a declaration for this permission</td></tr>
<tr><td>Flashlight, calculator or converter</td><td>Usually none</td><td>Remove what a library added</td></tr>
</tbody></table></div>
<p>Google lists the accepted uses for <a href="${HELP}/answer/10467955">all files access</a> and for <a href="${HELP}/answer/10158779">seeing every installed app</a>. For both, the access must be part of the app’s main purpose.</p>

<h2>Is the app too simple for Google Play?</h2>
<p>Being small is not the problem. Google’s <a href="${HELP}/answer/9898783">functionality policy</a> gives examples of apps that are not allowed, such as an app with a single wallpaper, one that only shows a text or PDF file, or one that does nothing. It also covers apps that crash, freeze or do not load.</p>
<p>A unit converter that works offline, remembers the last units and lets people copy the result is still small, but it does a complete job. Ask testers to finish this sentence: “I would keep this app because…”. If nobody can, improve the app before you apply.</p>

<h2>Claims that cause trouble</h2>
<div class="table-wrap"><table>
<thead><tr><th>Risky claim</th><th>Safer wording, if it is true</th></tr></thead>
<tbody>
<tr><td>“Makes your phone 200% faster”</td><td>“Finds large files so you can decide what to delete”</td></tr>
<tr><td>“Doubles battery life”</td><td>“Shows which apps you used most today”</td></tr>
<tr><td>“Removes all viruses”</td><td>Say what the scan checks, or remove the claim</td></tr>
<tr><td>“Works with every device”</td><td>List the devices or formats you tested</td></tr>
</tbody></table></div>
<p>Look at your screenshots too. A warning such as “Your phone is infected” in a cleaner app is a claim, even if the description never says it.</p>

<h2>A test plan for a one-purpose app</h2>
<p>With few screens, testers finish in two minutes unless you give them more to try.</p>
<ul>
<li><strong>Refuse every permission.</strong> The app should explain what will not work and stay open.</li>
<li><strong>Give it bad input.</strong> Try a damaged PDF, a 200 MB image, an empty folder and a file name in another alphabet.</li>
<li><strong>Fill the storage.</strong> Save a result when the phone has almost no free space. The original file must stay safe.</li>
<li><strong>Stop it halfway.</strong> Lock the phone or switch apps during a long scan or conversion.</li>
<li><strong>Check the undo.</strong> Before a tool deletes anything, it should show what will go and ask.</li>
<li><strong>Turn off the internet.</strong> A calculator or flashlight should not need it, even to load an ad.</li>
</ul>
<p>Test the hardware feature on several brands. Flashlights, sensors and cameras vary more than ordinary screens do.</p>

<h2>Ads in a tool people open for ten seconds</h2>
<p>A full-screen ad on a flashlight annoys people at the worst moment. Keep ads away from the main button, never make them look like part of the tool, and let the user finish the task first. Our <a href="/blog/ad-supported-apps-and-google-play-ad-policy-testing">guide to testing ads</a> covers the policy in more detail.</p>

<h2>Checklist before you apply for production</h2>
<ul>
<li>The merged manifest contains no permission you cannot explain in one sentence.</li>
<li>Every sensitive permission has its declaration in Play Console.</li>
<li>The Data safety form includes data collected by ad and analytics SDKs.</li>
<li>A privacy policy is linked in Play Console and in the app.</li>
<li>On a new personal account, 12 testers have been opted in for 14 days in a row.</li>
</ul>

<h2>Frequently asked questions</h2>
<h3>Can Google reject a flashlight or calculator app?</h3>
<p>Yes, if it crashes, does almost nothing, or asks for access it does not need. A simple app that works well and asks for little is allowed.</p>
<h3>Can a cleaner app use all files access?</h3>
<p>Only if it fits one of Google’s accepted uses and you declare it. Check the policy before you build around the permission, because approval is not automatic.</p>
<h3>How can I see which permissions a library added?</h3>
<p>Open your app’s manifest in Android Studio and choose the Merged Manifest tab. It shows each permission and the library it came from.</p>`;

const EDUCATION = `
<h2>First decide who the app is for</h2>
<p>The age you choose in Play Console decides which rules apply, so settle it before you test anything else. Google offers six age groups: 5 and under, 6–8, 9–12, 13–15, 16–17, and 18 and over.</p>
<div class="table-wrap"><table>
<thead><tr><th>Your learners</th><th>What follows</th></tr></thead>
<tbody>
<tr><td>Adults only, such as exam or work training</td><td>General Google Play policies. Make sure the icon and screenshots do not look made for children</td></tr>
<tr><td>Teenagers</td><td>General policies, plus local law. Some countries treat 13–17 as children</td></tr>
<tr><td>Children and older learners together</td><td>The Families policy applies. You need a neutral age screen if children and adults are treated differently</td></tr>
<tr><td>Only children under 13</td><td>The Families policy applies in full. The app cannot ask for location</td></tr>
</tbody></table></div>
<p>Choose the group that really uses the app. A cartoon alphabet game marked “18 and over” can be rejected because its marketing appeals to children. If your answer is children, continue with the <a href="/blog/kids-apps-and-google-play-families-policy-testing">Families policy testing guide</a>, which covers ads, identifiers and parental consent.</p>

<h2>Test the learning, not only the buttons</h2>
<p>A wrong answer marked as correct is worse than a crash, because the learner may never notice. Ask someone who knows the subject to check:</p>
<ul>
<li>every answer key, including answers that should also be accepted, such as “colour” and “color” or 0.5 and ½;</li>
<li>the score after skipping, going back and changing an answer;</li>
<li>what happens when the timer reaches zero in the middle of a question;</li>
<li>whether progress is still there after closing the app, updating it or changing phones;</li>
<li>whether the explanation helps someone who got the answer wrong.</li>
</ul>
<p>General app testers can find crashes, confusing screens and lost progress. They cannot confirm that a chemistry lesson is right. Plan a separate review by a teacher or subject expert.</p>

<h2>If schools will use it</h2>
<p>A classroom creates problems that one tester at home will not see.</p>
<ul>
<li><strong>Shared devices.</strong> Sign out and let a second student sign in. Nothing from the first student should remain.</li>
<li><strong>Weak Wi-Fi.</strong> Open the same lesson on many devices at once, then disconnect a few of them.</li>
<li><strong>Managed accounts.</strong> A school may block sign-in methods, video sites or notifications. Provide another way in.</li>
<li><strong>Old tablets.</strong> Schools keep devices for years. Test with little memory and a small amount of free storage.</li>
<li><strong>Teacher tools.</strong> Check that one teacher cannot see another teacher’s class.</li>
</ul>

<h2>Student data needs a smaller list</h2>
<p>Write down every piece of data you collect, then ask whether a lesson fails without it. A nickname often works as well as a full name. A school year may be enough instead of a date of birth.</p>
<p>In the United States, COPPA covers personal information collected online from children under 13. The FTC explains that a school can give consent in place of parents only when the data is used for the school’s educational purpose, not for other commercial uses such as advertising. Read the <a href="https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions">FTC’s answers about schools</a>, and ask a lawyer about the countries you serve. This guide is not legal advice.</p>
<p>Then check that three places say the same thing: the app’s real behaviour, the privacy policy and the Data safety form. If students can create an account, they also need a way to request its deletion inside the app and on the web.</p>

<h2>Paid plans and student discounts</h2>
<p>From January 27, 2027, Google Play requires subscriptions with a continuing eligibility discount, such as a student plan, to explain clearly:</p>
<ul>
<li>who can get the discount;</li>
<li>how you check that they qualify;</li>
<li>what the price and benefits become when they no longer qualify.</li>
</ul>
<p>Show this before payment, and let a tester who is not a student go through the same screen. Our <a href="/blog/subscription-apps-and-google-play-billing-testing">subscription testing guide</a> explains how to use test purchases.</p>

<h2>Running the closed test</h2>
<p>A new personal developer account needs 12 testers opted in for 14 days in a row, whatever the app teaches. For an education app, split the work:</p>
<div class="table-wrap"><table>
<thead><tr><th>Group</th><th>What they check</th></tr></thead>
<tbody>
<tr><td>General testers on different phones</td><td>Installation, sign-up, speed, lost progress and unclear screens</td></tr>
<tr><td>One or two teachers or experts</td><td>Correct content, level of difficulty and usefulness</td></tr>
<tr><td>You</td><td>Teacher accounts, payments, data deletion and school devices</td></tr>
</tbody></table></div>
<p>Keep children out of the tester list unless a parent is involved and has agreed. Adults can test a children’s app for bugs, while a parent sits with a child for a separate usability session.</p>

<h2>What Google’s reviewer needs</h2>
<ul>
<li>A login that opens every role. Add student and teacher details under sign-in details in Play Console.</li>
<li>A class or course that already contains lessons, not an empty account.</li>
<li>A target age, content rating and store listing that agree with each other.</li>
</ul>
<p>Apps made for children can also ask to be considered for Google’s Teacher Approved program. Google does not guarantee a place, so do not mention it in your listing before you have it.</p>

<h2>Frequently asked questions</h2>
<h3>Does every education app follow the Families policy?</h3>
<p>No. It applies when children are part of the target audience. A course for adults follows the general policies.</p>
<h3>Can a school’s students be my 12 testers?</h3>
<p>Adult students can, if each one opts in with a Google account and stays for 14 days in a row. Do not use children as testers without a parent’s agreement, and check the school’s rules first.</p>
<h3>Do I need teachers for the closed test?</h3>
<p>Google does not ask for teachers. You need them for your own quality check, because ordinary testers cannot confirm that the lessons are correct.</p>`;

export const ARTICLE_REWRITES: Record<string, string> = {
  'google-play-policy-changes-developers-should-watch': POLICY_CHANGES,
  'productivity-apps-meeting-google-play-testing-rules': PRODUCTIVITY,
  'testing-utility-apps-play-store-compliance-tips': UTILITY,
  'education-apps-and-google-play-compliance-testing': EDUCATION,
};
