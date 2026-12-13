# FitnessHaki

A React Native / Expo Go fitness companion, written in JavaScript. No account, API keys, backend, or paid services required.

## Open on your phone

```powershell
npm.cmd install
npm.cmd start
```

Connect your computer and phone to the same Wi-Fi, then scan the terminal QR code with Expo Go on Android or your camera on iPhone. This project uses Expo SDK 58; your Expo Go installation must support that SDK. See https://expo.dev/go for compatible versions. If LAN access is blocked, try `npx.cmd expo start --tunnel` (Expo may offer to install its tunnel dependency). For iOS account requirements, follow https://docs.expo.dev/get-started/set-up-your-environment/.

PowerShell on this machine blocks npm.ps1, so the examples use npm.cmd and npx.cmd.

## Features

- Three-step setup: name, goal, experience, available weekdays, session duration, and food preference.
- Gym splits start with upper body, then lower body. Three spaced sessions add full body; four alternate upper/lower. Recovery follows two consecutive sessions and protects the weekly boundary.
- Twelve locally bundled photo guides with start/end positions, detailed setup, breathing, tempo, form mistakes, and easier alternatives.
- Searchable exercise library with equipment filters.
- Editable kg/rep logging, last-performance comparison, rest countdowns, and a completed workout journal.
- Unfinished workouts persist across reloads and can be resumed.
- Flexible breakfast, lunch, and dinner ideas with swaps, including vegetarian and Filipino-inspired menus.
- Food diary with gram-based calorie/protein estimates, custom label totals, meal photo attachments, daily targets, and food suggestions for remaining targets. Review a planned meal before confirming it as eaten.
- Dated front/side/back check-ins with optional weight and notes, side-by-side photo selection, and session/set reports for the comparison period.
- On-device profile and journal persistence through AsyncStorage.

The photo viewer alternates two still positions; it is not a continuous exercise video. Plans are general adult beginner guidance, not medical or rehabilitation programs. Meal ideas do not calculate calorie targets or automatically filter allergies. Review ingredient lists. The goal choice changes coaching emphasis; scheduling, session length, and experience determine workout structure.

Meal photos are references, not automatic food recognition. Confirm foods and gram portions or enter label/recipe totals. Targets are user-supplied and nutrition estimates use a small offline generic food list; mixed dishes require custom totals. No image or personal data is sent to an AI service. Photo comparison does not infer body fat or muscle gain.

Native photos are copied into app document storage. Browser photos use local storage with a per-photo size limit; browser quotas can still fill, and save errors appear in the app. Clearing app/browser data removes local records; there is no cloud backup. Test camera permissions and persistence on a physical device. Rebuild a development client after adding these native packages or changing permission configuration.

Feature reference: [wger](https://github.com/wger-project/wger) inspired the combined diary/gallery workflow; no wger code was copied. Generic nutrition reference: [USDA FoodData Central](https://fdc.nal.usda.gov/). Expo APIs were checked against the SDK 58 documentation.

## Development and checks

```powershell
node --test tests/plan.test.mjs
npx.cmd expo-doctor
npx.cmd expo export --platform android --platform ios --platform web
npm.cmd run web
```

Expo Router screens live in `src/app/`. Shared state is in `src/state.js`; `src/plan.js` contains scheduling and meals; `src/catalog.js` and `src/coaching.js` define guides; `src/Demo.js` renders local photos. The app migrates the previous profile and journal from v1 storage.

Design references and asset licensing are documented in [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md).

`npm.cmd run test:smoke` runs a browser walkthrough against an already-running server on port 8081, using locally installed Chrome. This complements the platform bundles; it does not replace testing on a physical phone.

Checks include all 127 nonempty weekday combinations and a browser walkthrough of setup, set validation, workout resumption, exercise guides, meal swaps, and journal persistence. Run `npx.cmd expo lint` and `npm.cmd run typecheck` for source checks.

Guidance references: [CDC adult physical activity](https://www.cdc.gov/physical-activity-basics/guidelines/adults.html) and [Canada's food guide plate](https://www.canada.ca/en/health-canada/services/food-guide/eating-support/cooking/make-healthy-meals-plate.html). These sources support general activity and eating guidance, not endorsement of the generated workouts.
