import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { existsSync, writeFileSync } from "node:fs";

const name = "Nandana Haranahally Shekar";
const email = "nharanahallyshekar@gmail.com";
const linkedin = "https://www.linkedin.com/in/nandanahs10/";
const cv = "Nandana-Shekar-CV.pdf";
const photo = "portrait.jpg"; // Optional professional photo, beside index.html.
const jobs = [
  ["April 2025 to October 2025", "EHS & Sustainability Intern", "ET Elastomer Technik GmbH", "Hammelburg, Germany", "Supported DIN EN ISO 50001 implementation and ISO 14001:2015 recertification. Participated in audits and prepared clause-specific checklists. Maintained compliance records, helped evaluate EHS software and supported the Quality Manager’s daily work."],
  ["October 2024 to March 2025", "EHS Intern", "Bosch Rexroth AG", "Würzburg, Germany", "Reviewed documents for gaps ahead of ISO 14001 and ISO 45001 audits. Validated CSRD data in Enablon HSE, developed training materials and assessed water-scarcity measures with the global HSE team."],
  ["August 2022 to September 2023", "Junior Engineer", "Nirmal Spaces Architects & Construction", "Bengaluru, India", "Inspected construction quality and regulatory compliance. Kept technical records and coordinated contractors and engineers to resolve site issues and track progress and resources."]
];
const tracks = [
  ["Occupational safety", "My work at Bosch Rexroth included preparing for ISO 45001 audits and developing training materials on occupational standards."],
  ["HSE documentation", "I prepared clause-specific checklists, reviewed gaps in audit records and maintained compliance reports and templates."],
  ["Sustainability & ESG", "I validated CSRD data for global reporting. I want to build on that experience by studying CO₂ accounting."],
  ["Doctoral research", "My master’s thesis examined industrial energy use. I am interested in doctoral research on water resources, solar energy and hydrogen systems."],
  ["Water & civil engineering", "My water engineering studies build on a civil engineering degree and construction experience in Bengaluru."]
];
const skills = [
  ["Management systems", "ISO 14001, ISO 45001, ISO 50001, audit preparation, gap analysis and document control"],
  ["Sustainability", "CSRD and ESG data, energy efficiency, environmental performance and water scarcity"],
  ["Reporting tools", "Enablon HSE, Microsoft Excel and Power BI"],
  ["Engineering models", "IBER, SMS and GeoStudio"],
  ["Collaboration", "Technical documentation, data analysis and coordination across engineering and HSE teams"]
];
function Figure() {
  if (existsSync(photo)) return <img className="portrait" src={photo} alt={name} />;
  return <figure><svg viewBox="0 0 400 290" aria-hidden="true">
    <defs><pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="#adbdca" strokeWidth=".6"/></pattern></defs>
    <rect width="400" height="290" fill="#eaf0ef"/><rect width="400" height="290" fill="url(#grid)"/>
    {Array.from({length:30},(_,i)=><path key={i} d={`M${-310+i*16} -35 c210 55 74 105 205 135 s18 122 225 220`} fill="none" stroke={i%5===0?"#677f86":"#a5b6b8"} strokeWidth={i%5===0?1.4:1}/>)}
    <path d="M240 -20 C180 35 304 76 231 120 S159 174 200 209 S222 250 151 310" fill="none" stroke="#eaf0ef" strokeWidth="13"/><path d="M240 -20 C180 35 304 76 231 120 S159 174 200 209 S222 250 151 310" fill="none" stroke="#315d79" strokeWidth="6"/>
  </svg><figcaption>Water resources <span>Conceptual terrain study</span></figcaption></figure>
}
function Portfolio(){return <>
  <a className="skip" href="#main">Skip to content</a>
  <header><div className="wrap bar"><a className="brand" href="#main" aria-label="Nandana Haranahally Shekar, home">NHS<span> / Portfolio</span></a><nav aria-label="Main"><a href="#experience">Experience</a><a href="#research">Research</a><a href="#contact">Contact</a></nav></div></header>
  <main id="main">
    <div className="hero"><div className="wrap intro"><div><p className="label">Magdeburg, Germany</p><h1>Nandana<br/>Haranahally Shekar</h1><h2>EHS / HSE and Sustainability Professional</h2><p>Environmental management, occupational safety,<br className="wide"/> energy efficiency and water engineering.</p><div className="actions"><a className="button" download href={cv}>Download CV ↓</a><a href="#contact">Contact</a><a href={linkedin}>LinkedIn ↗</a></div></div><Figure/></div></div>
    <div className="wrap">
      <section className="split"><h2>Professional profile</h2><p className="lead">I bring a civil and water engineering background to environmental management. At Bosch Rexroth and ET Elastomer Technik, I helped prepare for ISO audits, maintained compliance records and validated sustainability data.</p></section>
      <section><h2>Career focus</h2><div className="tracks">{tracks.map(([title,desc])=><details key={title}><summary>{title}</summary><p>{desc}</p></details>)}</div></section>
      <section id="experience" className="split"><h2>Experience</h2><div>{jobs.map(([date,title,company,location,desc])=><article key={company}><small>{date}</small><h3>{title}</h3><b>{company}</b><p className="muted">{location}</p><p>{desc}</p></article>)}</div></section>
      <section id="research" className="split"><h2>Research</h2><div><div className="thesis"><small>Completed master’s thesis</small><h3>Energy efficiency and environmental performance in silicone manufacturing</h3><p>I used the ISO 50001 and ISO 14001 frameworks to examine industrial energy use and environmental performance at ET Elastomer Technik.</p></div><h3>Research interests</h3><p>Environmental management systems, industrial energy efficiency, sustainable manufacturing and ESG reporting. I am also interested in water scarcity, water and wastewater engineering, and renewable energy systems including solar and hydrogen.</p></div></section>
      <section className="split"><h2>Education</h2><div><article><small>October 2023 to present</small><h3>M.Eng. Water Engineering</h3><p>Hochschule Magdeburg-Stendal, Germany · Master’s thesis completed</p></article><article><small>July 2018 to July 2022</small><h3>B.Eng. Civil Engineering</h3><p>Bangalore University, India</p></article></div></section>
      <section className="split"><h2>Skills</h2><dl>{skills.map(([title,desc])=><div key={title}><dt>{title}</dt><dd>{desc}</dd></div>)}</dl></section>
      <section className="split"><h2>Selected training</h2><ul><li>ISO 14001:2015 · Udemy, 2024</li><li>ISO 50001:2018 · Udemy, 2025</li><li>CSRD Fundamentals, Level 1 · CSRD Institute, 2025</li><li>Construction Management: Safety and Health · LinkedIn Learning, 2026</li></ul></section>
    </div>
    <footer id="contact"><div className="wrap"><p className="label">Magdeburg, Germany</p><h2>Contact & documents</h2><div className="actions"><a href={'mailto:'+email}>{email}</a><a href={linkedin}>LinkedIn profile ↗</a><a download href={cv}>Download CV ↓</a></div></div></footer>
  </main></>}
const title = name+" | EHS, Sustainability and Water Engineering";
const description = "Experience, training and research interests in environmental management, occupational safety, industrial energy efficiency and water engineering.";
writeFileSync("index.html","<!doctype html>"+renderToStaticMarkup(<html lang="en"><head><meta charSet="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1"/><title>{title}</title><meta name="description" content={description}/><meta property="og:type" content="website"/><meta property="og:title" content={title}/><meta property="og:description" content={description}/><meta property="og:url" content="https://nandanashekar.github.io/"/><link rel="stylesheet" href="style.css"/></head><body><Portfolio/></body></html>));
