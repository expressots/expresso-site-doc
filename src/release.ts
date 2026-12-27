import versions from "../versions.json";

/**
 * `docusaurus docs:version 5.0.0` adds 5.0.0 to versions.json. That alone makes
 * 5.0 the current version: the configuration, the navigation, the redirects and
 * the first page all ask here. scripts/generate-llms.mjs reads the same file.
 */
export const v5IsOut = (versions as Array<string>).includes("5.0.0");
