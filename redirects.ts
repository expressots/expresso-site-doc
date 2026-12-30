/**
 * Addresses of the 4.x site that have another place since 5.0. Packages on npm,
 * templates and error messages link to them, so none may go away.
 * Used only when 5.0.0 is in versions.json. `npm run check-addresses` checks them.
 */
export const redirects: Record<string, string> = {
    // The v5 preview is the framework.
    "/docs/category/v5-preview": "/docs/framework/overview",
    "/docs/v5-preview/application": "/docs/framework/application",
    "/docs/v5-preview/beside-v4": "/docs/prologue/beside-v4",
    "/docs/v5-preview/environment": "/docs/framework/environment",
    "/docs/v5-preview/guards": "/docs/framework/guards",
    "/docs/v5-preview/interceptors-events": "/docs/framework/interceptors-events",
    "/docs/v5-preview/middleware": "/docs/framework/middleware",
    "/docs/v5-preview/migrate-to-v5": "/docs/prologue/migrate-to-v5",
    "/docs/v5-preview/overview": "/docs/framework/overview",
    "/docs/v5-preview/routes": "/docs/framework/routes",
    "/docs/v5-preview/sign-in": "/docs/framework/sign-in",
    "/docs/v5-preview/testing": "/docs/framework/testing",

    // v4's API is @expressots/compat.
    "/docs/category/core": "/docs/category/compat-core",
    "/docs/category/features": "/docs/category/compat-features",
    "/docs/category/comparison": "/docs/compat/comparison",
    "/docs/core/app-container": "/docs/compat/core/app-container",
    "/docs/core/app-provider": "/docs/compat/core/app-provider",
    "/docs/core/bootstrap": "/docs/compat/core/bootstrap",
    "/docs/core/controller": "/docs/compat/core/controller",
    "/docs/core/di": "/docs/compat/core/di",
    "/docs/core/entities": "/docs/compat/core/entities",
    "/docs/core/first-steps": "/docs/compat/core/first-steps",
    "/docs/core/lifecycle": "/docs/compat/core/lifecycle",
    "/docs/core/module": "/docs/compat/core/module",
    "/docs/core/providers": "/docs/compat/core/providers",
    "/docs/core/usecase": "/docs/compat/core/usecase",
    "/docs/features/api-versioning": "/docs/compat/features/api-versioning",
    "/docs/features/authorization": "/docs/compat/features/authorization",
    "/docs/features/configuration": "/docs/compat/features/configuration",
    "/docs/features/content-negotiation": "/docs/compat/features/content-negotiation",
    "/docs/features/decorators": "/docs/compat/features/decorators",
    "/docs/features/dto-validator": "/docs/compat/features/dto-validator",
    "/docs/features/envvalidator": "/docs/compat/features/envvalidator",
    "/docs/features/error-handling": "/docs/compat/features/error-handling",
    "/docs/features/events": "/docs/compat/features/events",
    "/docs/features/exception-filters": "/docs/compat/features/exception-filters",
    "/docs/features/guards": "/docs/compat/features/guards",
    "/docs/features/health-monitoring": "/docs/compat/features/health-monitoring",
    "/docs/features/in-memory-db": "/docs/compat/features/in-memory-db",
    "/docs/features/interceptors": "/docs/compat/features/interceptors",
    "/docs/features/lazy-loading": "/docs/compat/features/lazy-loading",
    "/docs/features/logging": "/docs/compat/features/logging",
    "/docs/features/middleware": "/docs/compat/features/middleware",
    "/docs/features/render": "/docs/compat/features/render",
    "/docs/features/route-patterns": "/docs/compat/features/route-patterns",
    "/docs/features/testing": "/docs/compat/features/testing",
    "/docs/features/validation": "/docs/compat/features/validation",
    "/docs/guides/authentication": "/docs/compat/guides/authentication",
    "/docs/guides/database-integration": "/docs/compat/guides/database-integration",
    "/docs/guides/file-upload": "/docs/compat/guides/file-upload",
    "/docs/guides/micro-api": "/docs/compat/guides/micro-api",
    "/docs/guides/provider-ecosystem": "/docs/compat/guides/provider-ecosystem",
    "/docs/guides/provider-package": "/docs/compat/guides/provider-package",
    "/docs/prologue/upgrade_guide": "/docs/compat/upgrade_guide",
    "/docs/why-expressots/overview": "/docs/compat/comparison",

    // The rest.
    "/docs/prologue/intro": "/docs/intro",
    "/docs/category/features-1": "/docs/category/studio-features",
    "/docs/cli/architecture": "/docs/cli/templates",

    // These versions have no page of their own at their root. The page written
    // here answers the address with a slash too.
    "/docs/4.x": "/docs/4.x/prologue/intro",
    "/docs/3.0.0": "/docs/3.0.0/prologue/intro",
    "/docs/2.0.0": "/docs/2.0.0/intro",
};

/**
 * The way back: addresses of 5.0 that its packages, starter and READMEs link to
 * already, and the pages that say the same today. Used only while 5.0.0 is not
 * in versions.json: then each `from` is a page of its own.
 */
export const redirectsBefore5: Record<string, string> = {
    "/docs/intro": "/docs/v5-preview/overview",
    "/docs/framework/application": "/docs/v5-preview/application",
    "/docs/framework/environment": "/docs/v5-preview/environment",
    "/docs/framework/guards": "/docs/v5-preview/guards",
    "/docs/framework/interceptors-events": "/docs/v5-preview/interceptors-events",
    "/docs/framework/middleware": "/docs/v5-preview/middleware",
    "/docs/framework/overview": "/docs/v5-preview/overview",
    "/docs/framework/routes": "/docs/v5-preview/routes",
    "/docs/framework/sign-in": "/docs/v5-preview/sign-in",
    "/docs/framework/testing": "/docs/v5-preview/testing",
    "/docs/prologue/beside-v4": "/docs/v5-preview/beside-v4",
    "/docs/prologue/migrate-to-v5": "/docs/v5-preview/migrate-to-v5",
    "/docs/prologue/upgrade_to_v5": "/docs/v5-preview/migrate-to-v5",
};

// GitHub Pages answers a `from` of redirectsBefore5 with a 301 to the same
// address with a slash, because the plugin writes <from>/index.html. Browsers and
// search engines may have kept that address, and a page of 5.0, <from>.html, does
// not answer it. So in 5.0 a page there leads on to the real one, which is its
// canonical address. <from> itself stays the real page: GitHub Pages looks for
// <from>.html first.
for (const from of Object.keys(redirectsBefore5)) redirects[`${from}/`] = from;
