import React from "react";
import Link from "@docusaurus/Link";
import { ThemeClassNames } from "@docusaurus/theme-common";
import { useDocsVersion } from "@docusaurus/plugin-content-docs/client";
import DocVersionBanner from "@theme-original/DocVersionBanner";
import { v5IsOut } from "../../release";

/** 4.x is not unmaintained once 5.0 is out, so it gets a line of its own. */
export default function DocVersionBannerWrapper(props: {
    className?: string;
}): JSX.Element {
    const { version } = useDocsVersion();
    if (!v5IsOut || version !== "4.0.0") return <DocVersionBanner {...props} />;
    return (
        <div
            className={`${ThemeClassNames.docs.docVersionBanner} alert alert--info margin-bottom--md`}
            role="note"
        >
            ExpressoTS 5.0 is out. These pages are about 4.x, which still gets security fixes.
            Read the <Link to="/docs/intro">documentation of 5.0</Link> or{" "}
            <Link to="/docs/prologue/upgrade_to_v5">upgrade from 4.x</Link>.
        </div>
    );
}
