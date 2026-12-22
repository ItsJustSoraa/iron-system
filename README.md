# Iron System

A free workout, nutrition and strength-rank tracker styled like a game system.

**Open it:** https://itsjustsoraa.github.io/iron-system/

## Using it

- Open the link on your phone. On iPhone, tap **Share → Add to Home Screen**; on Android, tap **Install app** or **Add to Home screen** in the browser menu. It then opens full screen like an app and works offline.
- **With a free account** (email and password), your log syncs to every device you sign in on. It's stored in this site's Firebase database, and the database rules let each account read and write only its own records. You can delete your account and everything in it from **Settings**.
- **Without an account**, everything stays on your own device and nothing is sent anywhere.
- Either way, the app keeps a copy on the device, so it opens and logs offline. Changes made offline upload when you reconnect.
- You can download a backup in **Settings → Download backup** and restore it from the same screen.

## What's inside

- A home screen that shows which muscles have recovered, what's left to do today, and what your log says (stalled lifts, low protein, weight trend)
- A one-minute setup that builds your calorie target and weekly workout plan
- A boss each week with health set from your own plan. Sets, records, cardio, quests and food logging all damage it
- Focus mode for workouts: one set at a time, with rest and effort rating in the same spot (the full list is one tap away)
- Color themes that unlock with levels and beaten bosses
- Workout logging with rest timer, strain ratings and suggested weights, and a shareable card when you finish
- Routine builder, muscle map with exercise guides, and E to S strength ranks for each lift and muscle
- Calorie and macro tracking with the USDA food database, about 573,000 packaged products (searchable, sortable by store, or by barcode, including store-weighed packages), restaurant menus and a goal planner
- Your real maintenance calories, worked out from what you ate and how your weight moved
- Saved meals, one-tap repeats, and a quick-log button for food, cardio and body weight
- Cardio log, daily quests, titles, levels, a training calendar and a weekly report

## Credits

- Fonts: [Archivo](https://github.com/Omnibus-Type/Archivo) and [Chakra Petch](https://github.com/cadsondemak/Chakra-Petch), SIL Open Font License (see `fonts/`)
- Food data: USDA National Nutrient Database for Standard Reference (public domain)
- Strength standards: [Strength Level](https://strengthlevel.com/strength-standards)
- Exercise drawings: [Workout Guide](https://github.com/bryllim/workout-guide) by Bryl Lim, based on pose artwork from [Everkinetic](https://github.com/everkinetic/data), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The drawings in `img/` were recoloured, merged and compressed for this app and stay under CC BY-SA 4.0.
- Body figure on the muscle map: [react-native-body-highlighter](https://www.npmjs.com/package/react-native-body-highlighter) by Hicham ELABBASSI (MIT, see `vendor/body-highlighter-LICENSE.txt`)
- Accounts and sync: [Firebase](https://firebase.google.com) JavaScript SDK (Apache 2.0, see `vendor/firebase-LICENSES.txt`)
- Barcode reading: [zxing-wasm](https://github.com/Sec-ant/zxing-wasm) (MIT, see `vendor/zxing-wasm-LICENSE.txt`), built from [ZXing C++](https://github.com/zxing-cpp/zxing-cpp) (Apache 2.0); [html5-qrcode](https://github.com/mebjas/html5-qrcode) as a fallback (Apache 2.0, see `vendor/html5-qrcode-LICENSE.txt`)
- Reading Nutrition Facts photos on the device: [Tesseract.js](https://github.com/naptha/tesseract.js) and [Tesseract OCR](https://github.com/tesseract-ocr/tesseract) with its English model (Apache 2.0, see `vendor/tess/LICENSE.txt`)
- Packaged products (`food/stores/` and `food/b/`): USDA FoodData Central [Global Branded Food Products Database](https://fdc.nal.usda.gov/) (public domain) and [Open Food Facts](https://world.openfoodfacts.org), read from the October 2026 US build by [CodeJetNet/food-data](https://github.com/CodeJetNet/food-data) and checked against the USDA’s December 2025 file. Because it includes Open Food Facts data, this combined product database is available under the [Open Database License](https://opendatacommons.org/licenses/odbl/1-0/). Store and brand names belong to their owners; this project isn’t affiliated with them.
- Barcodes not in that data are looked up on Open Food Facts

The science behind the training and nutrition numbers is listed inside the app.
