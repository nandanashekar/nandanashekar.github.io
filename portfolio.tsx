import { translator, type Locale } from "./locales";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { writeFileSync } from "node:fs";

const name = "Nandana Haranahally Shekar";
const email = "nharanahallyshekar@gmail.com";
const linkedin = "https://www.linkedin.com/in/nandanahs10/";
const cv = "Nandana-Shekar-CV.pdf";
const photo = "portrait.jpg";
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
  ["EHS & sustainability standards", "ISO 14001, ISO 45001 and ISO 50001. CSRD reporting, ESG, OSHA standards and Lean Six Sigma methods."],
  ["Data & technical tools", "Microsoft Excel (advanced), Power BI, Microsoft Office Suite and Enablon HSE for CSRD data validation."],
  ["Environmental & engineering modelling", "IBER, SMS (Surface-water Modelling System) and GeoStudio."],
  ["Core competencies", "Analytical thinking, problem-solving, data analysis, technical documentation and program development. Collaboration across disciplines and international teams."],
  ["Audit & environmental management", "Audit support and preparation, gap analysis, document control and training materials. Energy efficiency, environmental performance and water scarcity assessment."]
];
function Portfolio({lang}: {lang: Locale}){
  const t = translator(lang);
  return <>
  <a className="skip" href="#main">{t("Skip to content")}</a>
  <header><div className="wrap bar"><a className="brand" href="#main" aria-label={t("Nandana Haranahally Shekar, home")}>NHS<span> / Portfolio</span></a><nav aria-label={t("Main navigation")}><a href="#experience">{t("Experience")}</a><a href="#research">{t("Research")}</a><a href="#contact">{t("Contact")}</a></nav><nav className="switch" aria-label={t("Website language")}><a href="./" lang="en" hrefLang="en" aria-label="English" aria-current={lang==="en"?"page":undefined}>EN</a><a href="de.html" lang="de" hrefLang="de" aria-label="Deutsch" aria-current={lang==="de"?"page":undefined}>DE</a></nav></div></header>
  <main id="main">
    <div className="hero"><div className="wrap intro"><div><p className="label">{t("Magdeburg, Germany")}</p><h1>Nandana<br/>Haranahally Shekar</h1><h2>{t("EHS / HSE and Sustainability Professional")}</h2><p>{t("Environmental management, occupational safety, energy efficiency and water engineering.")}</p><div className="actions"><a className="button" download href={cv}>{t("Download CV ↓")}</a><a href="#contact">{t("Contact")}</a><a href={linkedin}>LinkedIn ↗</a></div></div><img className="intro-portrait" src={photo} alt={name} width="320" height="320"/></div></div>
    <div className="wrap">
      <section className="split"><h2>{t("Professional profile")}</h2><p className="lead">{t("I bring a civil and water engineering background to environmental management. At Bosch Rexroth and ET Elastomer Technik, I helped prepare for ISO audits, maintained compliance records and validated sustainability data.")}</p></section>
      <section><h2>{t("Career focus")}</h2><div className="tracks">{tracks.map(([title,desc])=><details key={title}><summary>{t(title)}</summary><p>{t(desc)}</p></details>)}</div></section>
      <section id="experience" className="split"><h2>{t("Experience")}</h2><div>{jobs.map(([date,title,company,location,desc])=><article key={company}><small>{t(date)}</small><h3>{t(title)}</h3><b>{t(company)}</b><p className="muted">{t(location)}</p><p>{t(desc)}</p></article>)}</div></section>
      <section id="research" className="split"><h2>{t("Research")}</h2><div><div className="thesis"><small>{t("Completed master’s thesis")}</small><h3>{t("Energy efficiency and environmental performance in silicone manufacturing")}</h3><p>{t("I used the ISO 50001 and ISO 14001 frameworks to examine industrial energy use and environmental performance at ET Elastomer Technik.")}</p></div><h3>{t("Research interests")}</h3><p>{t("Environmental management systems, industrial energy efficiency, sustainable manufacturing and ESG reporting. I am also interested in water scarcity, water and wastewater engineering, and renewable energy systems including solar and hydrogen.")}</p></div></section>
      <section className="split"><h2>{t("Education")}</h2><div><article><small>{t("October 2023 to present")}</small><h3>{t("M.Eng. Water Engineering")}</h3><p>{t("Hochschule Magdeburg-Stendal, Germany")}</p></article><article><h3>{t("Erasmus exchange semester")}</h3><p>{t("Universidade da Coruña, Spain")}</p></article><article><small>{t("July 2018 to July 2022")}</small><h3>{t("B.Eng. Civil Engineering")}</h3><p>{t("Bangalore University, India")}</p></article></div></section>
      <section className="split"><h2>{t("Skills")}</h2><dl>{skills.map(([title,desc])=><div key={title}><dt>{t(title)}</dt><dd>{t(desc)}</dd></div>)}</dl></section>
      <section className="split"><h2>{t("Selected training")}</h2><ul><li>{t("ISO 14001:2015 · Udemy, 2024")}</li><li>{t("ISO 50001:2018 · Udemy, 2025")}</li><li>{t("CSRD Fundamentals, Level 1 · CSRD Institute, 2025")}</li><li>{t("Construction Management: Safety and Health · LinkedIn Learning, 2026")}</li></ul></section>
    </div>
    <footer id="contact"><div className="wrap"><p className="label">{t("Magdeburg, Germany")}</p><h2>{t("Contact & documents")}</h2><div className="actions"><a href={'mailto:'+email}>{email}</a><a href={linkedin}>{t("LinkedIn profile ↗")}</a><a download href={cv}>{t("Download CV ↓")}</a></div><div className="languages"><h2>{t("Languages")}</h2><ul><li>{t("English · C1")}</li><li>{t("German · B1")}</li><li>{t("Spanish · A1")}</li></ul></div></div></footer>
  </main></>}
for (const lang of ["en","de"] as const) {
const t = translator(lang);
const title = name+" | "+t("EHS, Sustainability and Water Engineering");
const description = t("Experience, training and research interests in environmental management, occupational safety, industrial energy efficiency and water engineering.");
const page = lang==="en" ? "index.html" : "de.html";
writeFileSync(page,"<!doctype html>"+renderToStaticMarkup(<html lang={lang}><head><meta charSet="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1"/><link rel="alternate" hrefLang="en" href="https://nandanashekar.github.io/"/><link rel="alternate" hrefLang="de" href="https://nandanashekar.github.io/de.html"/><title>{title}</title><meta name="description" content={description}/><meta property="og:type" content="website"/><meta property="og:title" content={title}/><meta property="og:description" content={description}/><meta property="og:url" content={"https://nandanashekar.github.io/"+(lang==="de"?"de.html":"")}/><link rel="stylesheet" href="style.css?v=portrait-circle"/></head><body><Portfolio lang={lang}/></body></html>));
}
