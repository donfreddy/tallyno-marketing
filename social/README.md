# Social visuals

Images for the beta tester search: one Facebook post and three WhatsApp statuses.

| File | Size | Use |
| --- | --- | --- |
| `facebook-4x5.html` | 1080 x 1350 | Facebook groups, also fine in a WhatsApp group message |
| `whatsapp-statut-1-probleme.html` | 1080 x 1920 | Status 1: the question to the treasurer |
| `whatsapp-statut-2-preuve.html` | 1080 x 1920 | Status 2: the round screen and the summary it shares |
| `whatsapp-statut-3-offre.html` | 1080 x 1920 | Status 3: the offer and the call to write |

Post the three statuses the same day, a few hours apart: WhatsApp shows unseen statuses oldest first, so they read as one story.

## Render

```sh
pnpm social    # social/*.html to social/out/*.png (not committed)
```

It needs macOS and Google Chrome: the emojis of status 2 and the handwriting of status 1 (Noteworthy) come from macOS. Each page gives its own size in `<meta name="size">`. Keep text out of the top and bottom 260 px of a status, where WhatsApp draws its bars.

The offer (8 places, 1 year free, Android) is written in the pages: change it there when it changes.

## The app screen

`screens/round.png` is the real round screen of the app, seen by a treasurer, rendered from the app code with fake names. To render it again after a change in the app, from this folder's parent:

```sh
cp social/screens/round_screen_test.dart ../tallyno-mobile/test/goldens/zz_social_round_test.dart
(cd ../tallyno-mobile && SOCIAL_SCREEN_OUT="$OLDPWD/social/screens/round.png" \
  flutter test test/goldens/zz_social_round_test.dart --update-goldens)
rm ../tallyno-mobile/test/goldens/zz_social_round_test.dart
```

The test must sit among the app goldens: their `flutter_test_config.dart` loads the real fonts. It is removed right after, it never stays in the app.

The summary in status 2 follows the text the API writes for a round (`tallyno-api` `round-summary.text.ts`), without the Mobile Money numbers so no real number shows. Its link `app.tallyno.com/s/k3f9a` is fake.
