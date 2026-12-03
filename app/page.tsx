"use client";

import { useState } from "react";
import { ArrowRight, ArrowUpRight, Menu, X, Globe2, SearchCheck, Zap, ServerCog, Check, CheckCircle2, ShieldCheck } from "lucide-react";
import { DotField } from "@/components/ui/dot-field";
import { IntegrationNetwork } from "@/components/ui/integration-network";

import NativeInquiryForm from "@/components/inquiry-form";
import LegalFooter from "@/components/legal-footer";

const services = [
  { icon: Globe2, id: "websites", number: "01", title: "Website design & development", body: "Custom websites that reflect your brand, help customers find what they need, and make it easy to take the next step." },
  { icon: Zap, id: "automation", number: "02", title: "Connected business systems", body: "Connect inquiries, bookings, customer records, and follow-ups using the tools you already work with." },
  { icon: SearchCheck, id: "seo", number: "03", title: "SEO & search visibility", body: "Help search engines find and understand your site. We can review page titles, descriptions, and how your pages are organized." },
  { icon: ServerCog, id: "hosting", number: "04", title: "Managed hosting & care", body: "Keep your website running smoothly with compatible hosting, monitoring, maintenance, and clearly defined support." },
];

const work = [
  { name: "Ms. Horace Tutoring", type: "Tutoring website", description: "An online tutoring site that explains the math programs and gives parents a clear way to request an assessment.", url: "https://mshoracetutoring.com/" },
  { name: "MDB Industrial", type: "Industrial services website", description: "A website that organizes four service lines and gives customers one place to ask for help.", url: "https://mdbindustrial.com/" },
  { name: "Covert Tactical Six", type: "Security operations website", description: "A website that explains the company’s back-office services for security firms and invites prospective clients to get in touch.", url: "https://covertacticalsix.com/" },
];

const process = [
  { n: "01", title: "Tell us what you need", body: "We look at your goals, existing tools, and the everyday tasks that slow your business down." },
  { n: "02", title: "Get a clear plan", body: "We recommend what to build, connect, or maintain, with clear deliverables and responsibilities before work begins." },
  { n: "03", title: "Build, launch & support", body: "We build and test the agreed solution, then hand it over or support it under a defined service plan." },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  return <main id="top"><a className="skip-link" href="#services">Skip to content</a>
    <header className="site-header">
      <nav className="site-nav wrap" aria-label="Main navigation">
        <a href="#top" aria-label="Baymori home" className="logo-link"><img src="/brand/baymori-horizontal-black.webp" alt="Baymori" /></a>
        <div className="nav-links"><a href="#services">Services</a><a href="#work">Our work</a><a href="#hosting">Hosting & transfers</a><a href="#integrations">Integrations</a><a href="#care">Monthly care</a></div>
        <a className="btn btn-copper nav-cta" href="#contact">Start a project <ArrowUpRight size={16}/></a>
        <button className="menu-button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={()=>setMenuOpen(v=>!v)}>{menuOpen?<X size={23}/>:<Menu size={23}/>}</button>
      </nav>
      {menuOpen && <div className="mobile-menu" id="mobile-menu"><a href="#services" onClick={()=>setMenuOpen(false)}>Services</a><a href="#work" onClick={()=>setMenuOpen(false)}>Our work</a><a href="#hosting" onClick={()=>setMenuOpen(false)}>Hosting & transfers</a><a href="#integrations" onClick={()=>setMenuOpen(false)}>Integrations</a><a href="#care" onClick={()=>setMenuOpen(false)}>Monthly care</a><a href="#contact" onClick={()=>setMenuOpen(false)}>Start a project</a></div>}
    </header>

    <DotField className="baymori-hero" style={{height:"155svh"}} headline="Websites that help customers find you and get in touch." eyebrow="BAYMORI / WEBSITE DESIGN & CARE" description="We build websites for businesses and creators, and can handle hosting, updates, and maintenance after launch." accent="#B86D49" grid={[22,15]} repelRadius={110} scrollScatter scrollHint={{scatter:"Scroll to explore",gather:"Back to the beginning"}} actions={<><a className="btn btn-copper" href="#contact">Start a project <ArrowUpRight size={16}/></a><a className="btn btn-ghost" href="/transfer">Transfer your website <ArrowRight size={16}/></a></>}/>

    <section id="services" className="section surface-white"><div className="wrap">
      <div className="section-head"><div><span className="kicker">BUILD / CONNECT / MANAGE</span><h2>Website services</h2></div><p>Start with a new site, improve the one you already have, or get help keeping it up to date.</p></div>
      <div className="service-grid">{services.map(({icon:Icon,id,number,title,body})=><article className="service-card" key={id}><div className="service-meta"><span className="service-icon"><Icon size={23} strokeWidth={1.65}/></span><span>{number} / 04</span></div><div><h3>{title}</h3><p>{body}</p></div><a href="#contact" aria-label={`Inquire about ${title}`} className="service-arrow"><ArrowUpRight size={20}/></a></article>)}</div>
    </div></section>

    <section id="work" className="section surface-white work-section" aria-labelledby="work-heading"><div className="wrap">
      <div className="section-head"><div><span className="kicker">SELECTED WORK</span><h2 id="work-heading">Websites we’ve built.</h2></div><p>See how Baymori presents services and contact options for different kinds of businesses.</p></div>
      <div className="process-grid work-grid">{work.map(({name,type,description,url})=><article key={name}><span>{type}</span><h3>{name}</h3><p>{description}</p><a className="inline-link" href={url} aria-label={`Visit the ${name} website`}>Visit website <ArrowUpRight size={16} aria-hidden="true"/></a></article>)}</div>
    </div></section>

    <section id="hosting" className="section surface-cream"><div className="wrap hosting-grid"><div><span className="kicker">HOSTING & WEBSITE MIGRATION</span><h2>Switch hosting.<br/><em>Keep moving.</em></h2><p className="lead">Already have a website? We’ll look at your existing setup and recommend whether to transfer it, manage it in place, or rebuild it on a compatible platform.</p><div className="action-row"><a href="/transfer" className="btn btn-copper">Get a free migration assessment <ArrowUpRight size={16}/></a><a href="#contact" className="inline-link">Ask about hosting <ArrowRight size={17}/></a></div><p className="fineprint"><ShieldCheck size={15}/> No changes without your approval. Hosting options depend on your website platform and plan.</p></div>
      <div className="hosting-panel"><div className="panel-label">THE BAYMORI TRANSFER PROCESS</div>{[["01","Share your site","Tell us where it lives and what you want to change."],["02","We assess the setup","We review compatibility, email, DNS, and migration risk."],["03","You approve the plan","We agree on scope, cost, and launch steps before moving anything."]].map(([n,t,d])=><div className="hosting-step" key={n}><span>{n}</span><div><h3>{t}</h3><p>{d}</p></div><Check size={18}/></div>)}<div className="panel-foot">Migration and hosting care are scoped separately.</div></div>
    </div></section>

    <section id="care" className="section surface-white"><div className="wrap">
      <div className="section-head"><div><span className="kicker">MONTHLY WEBSITE CARE</span><h2>A reliable site.<br/><em>A clear plan.</em></h2></div><p>Keep your website running after launch. We’ll review your site and recommend the care option that fits.</p></div>
      <div className="care-grid">
        <article className="care-card"><div className="care-card-top"><span className="care-label">ESSENTIAL CARE</span><h3>Keep the essentials handled.</h3><p>For eligible websites that need dependable hosting and a technical point of contact.</p></div><ul><li>Managed hosting for one eligible website</li><li>SSL and hosting configuration oversight</li><li>Availability monitoring and routine technical checks</li><li>Hosting-related troubleshooting</li><li>Email support for hosting issues</li></ul><p className="care-limit">Content edits, redesigns, and new features are quoted separately.</p><a className="btn btn-ghost" href="#contact">Ask about Essential <ArrowUpRight size={16}/></a></article>
        <article className="care-card care-card-featured"><div className="care-card-top"><span className="care-label">BUSINESS CARE</span><h3>Stay current as you grow.</h3><p>For active businesses and creators who need occasional updates to an existing site.</p></div><ul><li>Everything in Essential Care</li><li>Minor updates to existing website content</li><li>Site health, form, and link checks</li><li>Basic performance and search-health monitoring</li><li>Email support for covered website issues</li></ul><p className="care-limit">Examples of minor edits include updating existing text, images, buttons, and links.</p><a className="btn btn-copper" href="#contact">Ask about Business <ArrowUpRight size={16}/></a></article>
      </div>
      <p className="care-disclaimer">We confirm pricing, what’s included, and support expectations in writing after reviewing your website. Migrations, redesigns, and ongoing SEO are scoped separately.</p>
    </div></section>

    <section id="integrations" className="section surface-white"><div className="wrap">
      <div className="section-head"><div><span className="kicker">CONNECTED BUSINESS SYSTEMS</span><h2>Less chasing.<br/><em>More doing.</em></h2></div><p>Stop moving the same information between tools. Explore how customer inquiries, follow-ups, bookings, and project updates could work together for your business.</p></div>
      <IntegrationNetwork/>
      <div className="integration-summary"><div><h3>Keep the tools that work for you.</h3><p>We start with your existing software, identify the gaps, and recommend practical integrations. These examples are illustrative; each workflow is scoped and tested for your business.</p></div><a href="#contact" className="inline-link">Discuss your workflow <ArrowUpRight size={17}/></a></div>
    </div></section>

    <section id="process" className="section surface-cream"><div className="wrap"><div className="section-head"><div><span className="kicker">HOW WE WORK</span><h2>Clear steps.<br/><em>Better systems.</em></h2></div><p>We keep the process straightforward, from the first conversation to launch and ongoing support.</p></div><div className="process-grid">{process.map(s=><article key={s.n}><span>{s.n}</span><h3>{s.title}</h3><p>{s.body}</p></article>)}</div></div></section>

    <section id="faq" className="section surface-white"><div className="wrap faq-grid"><div><span className="kicker">COMMON QUESTIONS</span><h2>A few things<br/><em>worth knowing.</em></h2><p>Good partnerships begin with clear expectations.</p></div><div className="faq-items">
      <details><summary>Can you host a website I already have?</summary><p>Possibly. It depends on the platform, domain setup, and features. We assess the site before recommending a transfer, rebuild, or management-in-place. <a href="/transfer">Request an assessment.</a></p></details>
      <details><summary>Is SEO part of every website?</summary><p>New builds include technical SEO basics. Ongoing SEO, local search work, new content, and reporting are quoted separately.</p></details>
      <details><summary>Do I need to switch all my software?</summary><p>No. We start with your existing tools and only recommend replacements when the benefits justify the change.</p></details>
      <details><summary>Can you connect tools if I already have a website?</summary><p>Yes, subject to compatibility and access. We can assess your current website and tools before recommending a separately scoped integration or workflow project.</p></details>
      <details><summary>Do you use AI in business workflows?</summary><p>When it is useful and appropriate, we can assess AI-assisted steps alongside conventional automation. Data access, human review, and ongoing support are agreed before implementation.</p></details>
      <details><summary>What does monthly website care include?</summary><p>Essential Care focuses on hosting, monitoring, and technical support. Business Care adds minor content updates and site checks. We confirm the price and what’s included after reviewing your site. <a href="#care">Compare care options.</a></p></details>
      <details><summary>Are unlimited edits or new features included?</summary><p>No. Business Care can cover minor changes to existing content. We confirm the limits in writing. New pages, redesigns, ecommerce changes, SEO campaigns, and automation development are separately scoped and approved before work begins.</p></details>
      <details><summary>How are projects and support priced?</summary><p>We quote builds, migrations, ongoing SEO, and automation based on your scope. If you need ongoing care, we’ll review your site before recommending an option and confirming the price.</p></details>
    </div></div></section>

    <section id="contact" className="section contact-area"><div className="wrap contact-grid"><div><span className="kicker">LET'S BUILD SOMETHING USEFUL</span><h2>Tell us about<br/><em>your website.</em></h2><p>Whether you need a new site, help with the one you have, or a better way to handle inquiries, tell us what you want to improve.</p><div className="contact-trust"><CheckCircle2 size={17}/> Clear scope before work begins</div><div className="contact-trust"><CheckCircle2 size={17}/> Recommendations matched to your needs</div></div><InquiryForm/></div></section>

    <footer className="site-footer"><div className="wrap footer-row"><a href="#top" aria-label="Baymori home"><img src="/brand/baymori-horizontal-black.webp" alt="Baymori"/></a><div><a href="#services">Services</a><a href="/transfer">Transfer your site</a><a href="#contact">Contact</a></div><span>© {new Date().getFullYear()} Baymori</span></div><div className="wrap"><LegalFooter/></div></footer>
  </main>;
}

function InquiryForm(){return <NativeInquiryForm/>;}
