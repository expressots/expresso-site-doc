import * as Preset from "@docusaurus/preset-classic";
import type { Config } from "@docusaurus/types";
import expressotsDarkTheme from "./src/css/prism.dark-theme";
import expressotsLightTheme from "./src/css/prism.light-theme";
import { redirects } from "./redirects";
import { v5IsOut } from "./src/release";

// Where the navigation leads. 5.0 is the current version as soon as 5.0.0 is in
// versions.json (`npm run version`); until then the site is the one of 4.x.
const nav = v5IsOut
    ? {
          framework: "/docs/framework/overview",
          start: "/docs/intro",
          upgrade: "/docs/prologue/upgrade_to_v5",
          frameworkPages: "intro|framework|core|prologue|why-expressots|features|guides|compat",
      }
    : {
          framework: "/docs/prologue/intro",
          start: "/docs/core/first-steps",
          upgrade: "/docs/prologue/upgrade_guide",
          frameworkPages: "core|prologue|why-expressots|features|guides",
      };

const config: Config = {
    title: "ExpressoTS",
    tagline: "A lightweight, fast and easy to use TypeScript framework",
    favicon: "img/favicon.ico",

    url: "https://doc.expresso-ts.com",
    baseUrl: "/",

    organizationName: "expressots",
    projectName: "expresso-site-doc",
    deploymentBranch: "gh-pages",
    trailingSlash: false,

    onBrokenLinks: "throw", // 'throw' | 'warn' | 'ignore'

    i18n: {
        defaultLocale: "en",
        locales: ["en"],
    },

    presets: [
        [
            "classic",
            {
                docs: {
                    sidebarPath: "./sidebars.ts",
                    editUrl:
                        "https://github.com/expressots/expresso-site-doc/edit/main/",
                    showLastUpdateTime: true,
                    showLastUpdateAuthor: true,
                    breadcrumbs: true,
                    remarkPlugins: [
                        [require("@docusaurus/remark-plugin-npm2yarn"), { sync: true }],
                    ],
                    lastVersion: v5IsOut ? "5.0.0" : "4.0.0",
                    onlyIncludeVersions: [
                        ...(v5IsOut ? ["5.0.0"] : []),
                        "4.0.0",
                        "3.0.0",
                        "2.0.0",
                    ],
                    versions: {
                        ...(v5IsOut && {
                            "5.0.0": { label: "5.x", banner: "none" },
                        }),
                        // The 4.x line (4.0.0 to current) is documented here;
                        // the folder keeps its 4.0.0 name. Beside 5.0 it stays
                        // maintained: src/theme/DocVersionBanner says that 5.0
                        // is out.
                        "4.0.0": {
                            label: "4.x",
                            banner: "none",
                            ...(v5IsOut && { path: "4.x" }),
                        },
                        // Older majors stay browsable but are marked unmaintained
                        // and excluded from search-engine and sitemap indexing, so
                        // people (and language models) land on 4.x first.
                        "3.0.0": {
                            label: "3.0.0",
                            banner: "unmaintained",
                            noIndex: true,
                        },
                        "2.0.0": {
                            label: "2.0.0",
                            banner: "unmaintained",
                            noIndex: true,
                        },
                    },
                },
                sitemap: {
                    ignorePatterns: ["/docs/3.0.0/**", "/docs/2.0.0/**"],
                },
                theme: {
                    customCss: require.resolve("./src/css/custom.css"),
                },
            } satisfies Preset.Options,
        ],
    ],

    plugins: v5IsOut
        ? [
              [
                  "@docusaurus/plugin-client-redirects",
                  {
                      redirects: Object.entries(redirects).map(([from, to]) => ({
                          from,
                          to,
                      })),
                  },
              ],
          ]
        : [],

    themeConfig: {
        image: "img/expressots-discord-banner-darkbg.png",
        metadata: [
            {
                name: "keywords",
                content: "expressots, framework, nodejs, typescript, javascript",
            },
        ],
        colorMode: {
            defaultMode: "dark",
            disableSwitch: true,
            respectPrefersColorScheme: false,
        },
        algolia: {
            apiKey: "dbc1e8899aa815b7cfdf66b7d4627e74",
            indexName: "expresso-ts",
            contextualSearch: true,
            insights: true,
            appId: "3UANWN5EUQ",
        },
        navbar: {
            title: "EXPRESSO",
            hideOnScroll: false,
            logo: {
                alt: "ExpressoTS",
                src: "img/expresso-mark.svg",
            },
            items: [
                {
                    to: nav.framework,
                    position: "left",
                    label: "Framework",
                    activeBaseRegex: `^/docs/(?:[\\w.-]+/)?(?:${nav.frameworkPages})(?:/|$)`,
                },
                {
                    to: "/docs/cli/overview",
                    position: "left",
                    label: "CLI",
                    activeBaseRegex: "^/docs/(?:[\\w.-]+/)?cli(?:/|$)",
                },
                {
                    to: "/docs/studio/overview",
                    position: "left",
                    label: "Studio",
                    activeBaseRegex: "^/docs/(?:[\\w.-]+/)?studio(?:/|$)",
                },
                {
                    to: "/docs/governance",
                    position: "left",
                    label: "Governance",
                    activeBaseRegex: "^/docs/(?:[\\w.-]+/)?governance(?:/|$)",
                },
                {
                    href: "https://github.com/expressots/expressots",
                    position: "left",
                    "aria-label": "GitHub repository",
                    className: "header-github-link",
                },
                {
                    type: "search",
                    position: "right",
                },
                {
                    type: "docsVersionDropdown",
                    label: "latest",
                    position: "right",
                    dropdownActiveClassDisabled: true,
                },
                {
                    to: nav.start,
                    position: "right",
                    label: "Get started",
                    className: "header-get-started",
                },
            ],
        },
        footer: {
            style: "dark",
            logo: {
                alt: "ExpressoTS",
                src: "img/logo.png",
                href: "https://www.expresso-ts.com",
                height: 48,
            },
            links: [
                {
                    title: "Docs",
                    items: [
                        {
                            label: "Getting Started",
                            to: nav.start,
                        },
                        {
                            label: "CLI",
                            to: "/docs/cli/overview",
                        },
                        {
                            label: "Studio",
                            to: "/docs/studio/overview",
                        },
                        {
                            label: "Upgrade Guide",
                            to: nav.upgrade,
                        },
                    ],
                },
                {
                    title: "Community",
                    items: [
                        {
                            label: "Discord",
                            href: "https://discord.gg/PyPJfGK",
                        },
                        {
                            label: "X (Twitter)",
                            href: "https://twitter.com/expressots",
                        },
                        {
                            label: "LinkedIn",
                            href: "https://www.linkedin.com/company/expresso-ts/?viewAsMember=true",
                        },
                        {
                            label: "YouTube",
                            href: "https://www.youtube.com/@expressots",
                        },
                    ],
                },
                {
                    title: "Code",
                    items: [
                        {
                            label: "GitHub",
                            href: "https://github.com/expressots",
                        },
                        {
                            label: "@expressots/core",
                            href: "https://www.npmjs.com/package/@expressots/core",
                        },
                        {
                            label: "@expressots/cli",
                            href: "https://www.npmjs.com/package/@expressots/cli",
                        },
                        {
                            label: "@expressots/studio",
                            href: "https://www.npmjs.com/package/@expressots/studio",
                        },
                    ],
                },
            ],
            copyright: `Copyright © ${new Date().getFullYear()} Official ExpressoTS, Released under the MIT License.`,
        },
        prism: {
            theme: expressotsLightTheme,
            darkTheme: expressotsDarkTheme,
        },
    } satisfies Preset.ThemeConfig,
    themes: ["@docusaurus/theme-mermaid"],
    markdown: {
        mermaid: true,
        hooks: {
            onBrokenMarkdownLinks: "throw",
        },
    },
};

export default config;
