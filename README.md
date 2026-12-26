# StrideBooks product website

Standalone English and French static site for StrideBooks. English is the default at `/`; French is under `/fr/`. The intended custom domain is `stridebooks.paraita.io`.

## Build locally

Requirements: Node.js 22.12 or newer and npm.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

Astro writes static files to `dist/`. The site has no analytics, cookie banner, or external font request. Pages include the product overview, support/contact, privacy policy, data use, privacy choices, and terms in both languages.

## App Store Connect URLs

After the domain and DNS are live, configure the matching fields as follows:

| App Store Connect field | English | French |
| --- | --- | --- |
| Marketing URL | `https://stridebooks.paraita.io/` | `https://stridebooks.paraita.io/fr/` |
| Support URL | `https://stridebooks.paraita.io/support/` | `https://stridebooks.paraita.io/fr/assistance/` |
| Privacy Policy URL | `https://stridebooks.paraita.io/privacy/` | `https://stridebooks.paraita.io/fr/confidentialite/` |
| Privacy Choices URL | `https://stridebooks.paraita.io/privacy-choices/` | `https://stridebooks.paraita.io/fr/choix-de-confidentialite/` |

The support page includes the publisher email and postal address. The terms page links Apple's Standard EULA. Keep App Store privacy answers in sync with the exact submitted app build and any added SDKs.

## App Store CTA

Until StrideBooks has an App Store product page, buttons point to the App Store search for StrideBooks and say “Find on the App Store”. When the listing is available, build with its canonical URL:

```sh
PUBLIC_APP_STORE_URL='https://apps.apple.com/app/stridebooks/id<APP_ID>' npm run build
```

With this variable set, buttons use download wording and open the product page. Replace the example with the real App Store URL before deployment.

## GitHub Pages and custom domain

The standalone repository deploys this Astro site with `.github/workflows/deploy.yml`. Each push to `main` builds the site and publishes `dist/` through GitHub Actions. In the repository's Pages settings, select **GitHub Actions** as the deployment source. Set the custom domain to `stridebooks.paraita.io` and enable **Enforce HTTPS** once GitHub makes it available. The domain's DNS must have a CNAME record pointing `stridebooks.paraita.io` to `Paraita-io.github.io`; confirm DNS and HTTPS before entering the URLs in App Store Connect.

## Purchase configuration

The iPhone app uses the non-consumable product ID `com.paraita.StrideBooks.unlimitedLibrary`. `StrideBooks.storekit` provides a local €1.99 product for development. Create the matching non-consumable in App Store Connect and set its French storefront price to €1.99 before release; the App Store product and displayed local price are authoritative.
