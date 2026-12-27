import React from "react";
import Link from "@docusaurus/Link";
import { v5IsOut } from "../../release";
import styles from "./styles.module.css";

const groups = [
    { title: "BUILD", links: [{ label: "Getting started", to: v5IsOut ? "/docs/intro" : "/docs/core/first-steps" }, { label: "Documentation", to: "/" }, { label: "CLI", to: "/docs/cli/overview" }, { label: "Studio", to: "/docs/studio/overview" }] },
    { title: "EXPLORE", links: [{ label: "For AI agents", to: "https://doc.expresso-ts.com/llms.txt" }, { label: "Framework", to: v5IsOut ? "/docs/framework/overview" : "/docs/prologue/intro" }, { label: "Release notes", to: "/docs/prologue/release" }, { label: "Upgrade guide", to: v5IsOut ? "/docs/prologue/upgrade_to_v5" : "/docs/prologue/upgrade_guide" }] },
    { title: "ECOSYSTEM", links: [{ label: "GroundZero", to: "https://gzer0.app/" }, { label: "Fieldvane", to: "https://fieldvane.tech/" }, { label: "GitHub", to: "https://github.com/expressots/expressots" }, { label: "Discord", to: "https://discord.com/invite/PyPJfGK" }] },
];

export default function Footer(): JSX.Element {
    return <footer className={styles.footer}><div className={styles.wrap}>
        <div className={styles.topline}><span>BUILD WITH CLARITY.</span><span>OPEN SOURCE · ALWAYS BUILDING</span></div>
        <div className={styles.grid}><div className={styles.about}>
            <Link className={styles.brand} to="/"><img src="/img/expresso-mark.svg" alt="" /><span>EXPRESSO<span>TS</span></span></Link>
            <p>The TypeScript framework for you, your agent, and whatever you build next.</p>
            <div className={styles.socials}>{[
                { name: "GitHub", href: "https://github.com/expressots/expressots", icon: "github" },
                { name: "Discord", href: "https://discord.com/invite/PyPJfGK", icon: "discord" },
                { name: "X", href: "https://twitter.com/expressots", icon: "x" },
                { name: "LinkedIn", href: "https://www.linkedin.com/company/expresso-ts/", icon: "linkedin" },
                { name: "YouTube", href: "https://www.youtube.com/@expressots", icon: "youtube" },
            ].map(social => <a key={social.name} href={social.href} aria-label={social.name}><img src={`/img/icons/brand-${social.icon}.svg`} alt="" /></a>)}</div>
        </div>{groups.map(group => <div className={styles.group} key={group.title}><h2>{group.title}</h2>{group.links.map(link => <Link to={link.to} key={link.label}>{link.label}</Link>)}</div>)}
        <div className={styles.ecosystem}><span>PART OF THE FIELDVANE ECOSYSTEM</span><p>From building your API to deploying your app, our tools are designed to work together.</p><a href="https://fieldvane.tech/">Meet Fieldvane ↗</a></div></div>
        <div className={styles.bottom}><span>© {new Date().getFullYear()} ExpressoTS · MIT licensed</span><span>ExpressoTS is a <a href="https://fieldvane.tech/">Fieldvane Technologies</a> product.</span></div>
    </div></footer>;
}
