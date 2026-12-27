import React, { useState } from "react";
import Link from "@docusaurus/Link";
import Layout from "@theme/Layout";
import { v5IsOut } from "../release";
import styles from "./index.module.css";

const to = v5IsOut
    ? { start: "/docs/intro", what: "/docs/framework/overview", concepts: "/docs/framework/application", guide: "/docs/framework/sign-in", reference: "/docs/framework/routes" }
    : { start: "/docs/core/first-steps", what: "/docs/prologue/intro", concepts: "/docs/core/module", guide: "/docs/guides/authentication", reference: "/docs/features/decorators" };

const command = "npx @expressots/cli new my-app";

export default function Home(): JSX.Element {
    const [copied, setCopied] = useState(false);
    return (
        <Layout title="Documentation" description="Build, understand, and ship with ExpressoTS.">
            <main className={styles.page}>
                <section className={styles.hero}><div className={styles.wrap}>
                    <div className={styles.heroGrid}><div>
                        <h1>Build with clarity.<br /><span>Start right here.</span></h1>
                        <p className={styles.lead}>A better starting point for you and your agent.</p>
                        <p>From your first request to an application ready to grow, find the concepts, examples, and tools you need.</p>
                        <div className={styles.actions}><Link className={styles.primary} to={to.start}>Start building <span>↗</span></Link><Link className={styles.secondary} to={to.what}>What is ExpressoTS?</Link></div>
                        <div className={styles.install}><span>$</span><code>{command}</code><button type="button" onClick={async () => { try { await navigator.clipboard.writeText(command); setCopied(true); } catch { setCopied(false); } }} aria-label="Copy install command">{copied ? "Copied" : "Copy"}</button></div>
                        <div className={styles.heroMeta}>OPEN SOURCE <span>✳</span> TYPESCRIPT FIRST <span>✳</span> {v5IsOut ? "NODE AND WORKERS" : "BUILT ON EXPRESS"}</div>
                    </div><div className={styles.preview}><div className={styles.previewTop}><span>● &nbsp; ● &nbsp; ●</span><span>YOUR FIRST EXPRESSOTS APP</span><span>TERMINAL</span></div><div className={styles.previewBody}><div className={styles.previewLabel}>A CLEAR PATH TO YOUR FIRST API</div><div className={styles.previewStep}><b>01</b><div><strong>Create a project</strong><small>Choose a template and npm when prompted.</small><code>$ {command}</code></div></div><div className={styles.previewStep}><b>02</b><div><strong>Run your app</strong><small>Start the development server locally.</small><code>$ cd my-app &amp;&amp; npm run dev</code></div></div><div className={styles.previewStep}><b>03</b><div><strong>Make a request</strong><small>Follow the guide and see your API respond.</small><code>$ curl http://localhost:3000/api/health</code></div></div></div><div className={styles.previewBottom}>✳ &nbsp; YOUR NEXT IDEA STARTS HERE</div></div></div>
                    <div className={styles.heroBottom}><span>LEARN THE FUNDAMENTALS</span><span>BUILD WITH YOUR AGENT</span><span>EXPLORE WHAT’S POSSIBLE</span></div>
                </div></section>
                <section className={styles.paths}><div className={styles.wrap}><div className={styles.sectionTop}><span>FIND YOUR PATH</span><span>WHERE WOULD YOU LIKE TO START?</span></div><div className={styles.sectionHeading}><div><div className={styles.label}>A PLACE FOR EVERY NEXT STEP</div><h2>Find what you need.<br /><span>Keep building.</span></h2></div><p>New to the framework or looking for something specific? Start wherever makes sense for you.</p></div><div className={styles.grid}>
                    <Link className={styles.path} to={to.start}><span className={styles.icon}>⌘</span><div className={styles.cardTag}>START HERE</div><h3>Your first app</h3><p>Set up a project, run your server, and make your first request.</p><strong>Follow the first steps ↗</strong></Link>
                    <Link className={styles.path} to={to.concepts}><span className={styles.icon}>◇</span><div className={styles.cardTag}>UNDERSTAND</div><h3>Learn the concepts</h3><p>Explore modules, controllers, providers, and how they fit together.</p><strong>Explore the fundamentals ↗</strong></Link>
                    <Link className={styles.path} to={to.guide}><span className={styles.icon}>⌁</span><div className={styles.cardTag}>BUILD SOMETHING</div><h3>Follow a guide</h3><p>Work through practical examples for common application needs.</p><strong>Explore authentication ↗</strong></Link>
                    <Link className={styles.path} to={to.reference}><span className={styles.icon}>{'{ }'}</span><div className={styles.cardTag}>GO DEEPER</div><h3>Find a reference</h3><p>{v5IsOut ? "Look up routes, their options, schemas, and what a handler returns." : "Look up decorators, framework features, and detailed usage."}</p><strong>{v5IsOut ? "Explore routes" : "Explore decorators"} ↗</strong></Link>
                </div></div></section>
                <section className={styles.agent} id="agent-workflow"><div className={styles.wrap}><div className={styles.sectionTop}><span>BUILD WITH YOUR AGENT</span><span>CONTEXT THAT GOES TO WORK</span></div><div className={styles.agentGrid}><div><div className={styles.label}>A MORE INFORMED WAY TO BUILD</div><h2>Good context.<br /><span>Better collaboration.</span></h2><p>Give your coding agent a starting point grounded in the structure and version of your project.</p><a className={styles.textLink} href="/llms.txt">Explore agent-readable docs ↗</a></div><div className={styles.agentPanel}><div className={styles.panelHead}><span>✳ &nbsp; AGENT WORKFLOW</span><span>EXPRESSOTS / {v5IsOut ? "V5" : "V4"}</span></div><div><span>PROJECT CONTEXT</span><h3>Start with AGENTS.md</h3><p>Application templates provide entry points, conventions, and commands.</p><a href={`https://github.com/expressots/expressots/blob/main/templates/${v5IsOut ? "v5-preview" : "application"}/AGENTS.md`}>View an example ↗</a></div><div><span>VERSION GUIDANCE</span><h3>Read the installed version</h3><p>Run <code>expressots llms</code> for the installed package’s guidance. Requires a CLI with the command and core 4.3.0 or later.</p></div><div><span>VERIFY</span><h3>Inspect and check</h3><p>Explore your project structure and check startup wiring. Review and test agent-generated changes.</p><Link to="/docs/cli/inspect">Inspect ↗</Link> &nbsp; <Link to="/docs/cli/check">Check ↗</Link></div></div></div></div></section>
                <section className={styles.studio}><div className={styles.wrap}><div className={styles.sectionTop}><span>MEET EXPRESSOTS STUDIO</span><span>YOUR LOCAL DEVELOPMENT COMPANION</span></div><div className={styles.studioGrid}><div><div className={styles.label}>A CLEARER VIEW OF YOUR APP</div><h2>See what your<br /><span>app is doing.</span></h2><p>Explore requests, logs, and your application architecture from your local development environment.</p><Link className={styles.primary} to="/docs/studio/overview">Explore Studio ↗</Link></div><div className={styles.studioFrame}><div>● &nbsp; ● &nbsp; ● <span>EXPRESSOTS STUDIO / REQUESTS</span></div><img src="/img/studio/requests.png" alt="Request timeline in ExpressoTS Studio" /></div></div></div></section>
                <section className={styles.final}><div className={styles.wrap}><div><span className={styles.label}>READY WHEN YOU ARE</span><h2>Let’s build something<br /><span>that makes sense.</span></h2><p>Start with a working API, then grow at your own pace.</p><div className={styles.actions}><Link className={styles.primary} to={to.start}>Start building ↗</Link><a className={styles.secondary} href="https://github.com/expressots/expressots">Explore GitHub ↗</a></div></div><img src="/img/expresso-mark.svg" alt="" /></div></section>
            </main>
        </Layout>
    );
}
