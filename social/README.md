# Social visuals

Images for the social accounts (profile photo, covers) and for the beta tester search (one Facebook post, three WhatsApp statuses). The profile texts that go with them live in the "Kit réseaux Tallyno" page.

| File | Size | Use |
| --- | --- | --- |
| `facebook-4x5.html` | 1080 x 1350 | Facebook groups, also fine in a WhatsApp group message |
| `whatsapp-statut-1-probleme.html` | 1080 x 1920 | Status 1: the question to the treasurer |
| `whatsapp-statut-2-preuve.html` | 1080 x 1920 | Status 2: the round screen and the summary it shares |
| `whatsapp-statut-3-offre.html` | 1080 x 1920 | Status 3: the offer and the call to write |
| `profil-1080.html` | 1080 x 1080 | Profile photo on every network: the app icon, full square |
| `couverture-facebook-1640x624.html` | 1640 x 624 | Facebook Page cover, everything in the centre (phones crop the sides) |
| `couverture-linkedin-1128x191.html` | 1128 x 191 | LinkedIn Page cover, text after the logo |
| `couverture-linkedin-2256x382.html` | 2256 x 382 | The same, sharper |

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
