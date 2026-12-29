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
  ["April 2025 to October 2025", "EHS & Sustainability Intern", "ET Elastomer Technik GmbH", "Hammelburg, Germany", "Supported DIN EN ISO 50001 implementation and ISO 14001:2015 recertification. Participated in audits and prepared clause-specific checklists. Maintained compliance records, helped finalise external software solutions and supported the Quality Manager’s daily work."],
  ["October 2024 to March 2025", "EHS Intern", "Bosch Rexroth AG", "Würzburg, Germany", "Reviewed CSRD data in the HSE software Enablon and supported preparation of ISO 14001 and ISO 45001 audits. Created training materials, assessed water-scarcity projects and acted as a contact for the global HSE team."],
  ["August 2022 to September 2023", "Junior Engineer", "Nirmal Spaces Architects & Construction", "Bengaluru, India", "Inspected construction quality and regulatory compliance. Kept technical records and coordinated contractors and engineers to resolve site issues and track progress and resources."]
];
const tracks = [
  ["Occupational safety", "At Bosch Rexroth I supported preparation of ISO 45001 audits and created training materials."],
  ["HSE documentation", "I supported clause-specific audit checklists and kept documents consistent with templates and traceability requirements."],
  ["Sustainability & energy", "I reviewed CSRD data and, in my thesis, built an energy baseline and performance indicators. I want to learn CO₂ accounting."],
  ["Water & civil engineering", "My water engineering studies build on a civil engineering degree and construction experience in Bengaluru."]
];
const skills = [
  ["Management systems & audits", "ISO 14001, ISO 45001 and ISO 50001. Audit preparation support, audit checklists, document control and training materials."],
  ["Energy & environment", "Energy baseline, energy performance indicators, waste assessment and water-scarcity assessment."],
  ["Data & reporting", "Microsoft Excel, Power BI, Microsoft Office and Enablon HSE (CSRD data review)."],
  ["Engineering modelling", "IBER, SMS (Surface-water Modelling System) and GeoStudio."],
  ["Course knowledge", "OSHA, ESG and Lean Six Sigma."]
];
function Portfolio({lang}: {lang: Locale}){
  const t = translator(lang);
  return <>
  <a className="skip" href="#main">{t("Skip to content")}</a>
  <header><div className="wrap bar"><a className="brand" href="#main" aria-label={t("Nandana Haranahally Shekar, home")}>NHS<span> / Portfolio</span></a><nav aria-label={t("Main navigation")}><a href="#experience">{t("Experience")}</a><a href="#research">{t("Research")}</a><a href="#projects">{t("Projects")}</a><a href="#contact">{t("Contact")}</a></nav><nav className="switch" aria-label={t("Website language")}><a href="./" lang="en" hrefLang="en" aria-label="English" aria-current={lang==="en"?"page":undefined}>EN</a><a href="de.html" lang="de" hrefLang="de" aria-label="Deutsch" aria-current={lang==="de"?"page":undefined}>DE</a></nav></div></header>
  <main id="main">
    <div className="hero"><div className="wrap intro"><div><p className="label">{t("Magdeburg, Germany")}</p><h1>Nandana<br/>Haranahally Shekar</h1><h2>{t("EHS / HSE and Sustainability Professional")}</h2><p>{t("Environmental management, occupational safety, energy efficiency and water engineering.")}</p><p><strong>{t("Open to EHS/HSE and sustainability roles in Germany and Europe.")}</strong></p><div className="actions"><a className="button" download href={cv}>{t("Download CV ↓")}</a><a href="#contact">{t("Contact")}</a><a href={linkedin}>LinkedIn ↗</a></div></div><img className="intro-portrait" src={photo} alt={name} width="320" height="320"/></div></div>
    <div className="wrap">
      <section className="split"><h2>{t("Professional profile")}</h2><p className="lead">{t("I bring a civil and water engineering background to EHS and sustainability. In internships at Bosch Rexroth and ET Elastomer Technik, I supported ISO audit preparation, maintained compliance documents and reviewed sustainability data.")}</p></section>
      <section><h2>{t("Career focus")}</h2><div className="tracks">{tracks.map(([title,desc])=><details key={title}><summary>{t(title)}</summary><p>{t(desc)}</p></details>)}</div></section>
      <section id="experience" className="split"><h2>{t("Experience")}</h2><div>{jobs.map(([date,title,company,location,desc])=><article key={company}><small>{t(date)}</small><h3>{t(title)}</h3><b>{t(company)}</b><p className="muted">{t(location)}</p><p>{t(desc)}</p></article>)}</div></section>
      <section id="projects"><h2>{t("Projects")}</h2><div className="project-grid">
<article><img src="hse-risk-preview.png" alt={t("Example risk scores before and after measures")}/><h3>{t("HSE Safety KPI and Risk Assessment Tool")}</h3><p>{t("Transforms synthetic incident and working-hours data into safety KPIs and a risk register, highlighting how proposed measures change illustrative risk scores.")}</p><a href="hse-safety-dashboard.zip" download>{t("Download project")}</a></article>
<article><img src="ghg-preview.png" alt={t("Example monthly greenhouse gas emissions chart")}/><h3>{t("GHG Emissions Calculator")}</h3><p>{t("Calculates an illustrative Scope 1, Scope 2 and selected Scope 3 inventory from synthetic activity data, with site and monthly summaries for reporting. Emission factors are illustrative.")}</p><a href="ghg-emissions-calculator.zip" download>{t("Download project")}</a></article>
<article><h3>{t("Industrial Energy Review")}</h3><p>{t("Examines industrial electricity consumption using public plant data to compare monthly trends, weekday and weekend profiles, and peak intervals. A time-of-week baseline highlights unusual demand, while an opportunity register records evidence, follow-up questions and the information needed to evaluate potential savings. The review applies an ISO 50001–informed approach to energy performance.")}</p></article>
<article><h3>{t("Incident Patterns and Corrective Actions")}</h3><p>{t("Analyses public occupational injury records to identify recurring incident patterns by event, injury type and affected body part. An illustrative corrective action register connects priority issues with proposed controls, responsibilities, due dates and effectiveness checks. The findings support structured discussion of prevention measures and audit follow-up.")}</p></article>
<article><h3>{t("Elbe Water Risk Monitor")}</h3><p>{t("Uses public river-gauge data from the Elbe near Magdeburg to examine the frequency, duration and seasonal distribution of low-flow periods. The analysis compares documented thresholds and considers rainfall context, helping explain how changing river conditions relate to water-resource risk and further investigation.")}</p></article>
<article><h3>{t("Industrial Environmental Performance Benchmark")}</h3><p>{t("Uses European public industrial reporting data to compare a selected environmental metric across facilities and reporting years. Consistent units, sector definitions and coverage checks support interpretation, while an environmental aspects register links the metric to monitoring sources and review actions. The comparison highlights questions for further assessment.")}</p></article>
<article><h3>{t("Sustainability Reporting Evidence Pack")}</h3><p>{t("Structures energy, emissions and waste information for a fictional manufacturing company in a reporting workbook. Each metric records its source, reporting period, units, calculation and review status, with checks for missing or inconsistent data. The evidence trail demonstrates a practical approach to preparing and validating sustainability disclosures.")}</p></article>
</div></section>
      <section id="research" className="split"><h2>{t("Research")}</h2><div><div className="thesis"><small>{t("Master’s thesis · completed, defence pending")}</small><h3>{t("Improving Energy and Environmental Sustainability in Silicone Manufacturing: Implementation of ISO 50001:2018 and Recertification of ISO 14001:2015")}</h3><p><b>{t("My own work")}</b></p><ul><li>{t("Analysed multi-year electricity, water, fuel and waste data in Excel")}</li><li>{t("Set up the energy baseline and energy performance indicators")}</li><li>{t("Converted electricity use to CO₂ with an emission factor")}</li><li>{t("Carried out the waste assessment")}</li></ul><p><b>{t("Work I supported")}</b></p><ul><li>{t("Internal combined audit following ISO 19011, with checklists and on-site inspections")}</li><li>{t("Legal register review (KrWG, WHG, GefStoffV)")}</li><li>{t("Preparation for GridVis energy-monitoring software")}</li></ul></div><h3>{t("Research interests")}</h3><p>{t("Environmental management systems, industrial energy efficiency and sustainable manufacturing, as well as water resources, wastewater engineering, solar energy and hydrogen systems.")}</p></div></section>
      <section className="split"><h2>{t("Education")}</h2><div><article><small>{t("October 2023 to present")}</small><h3>{t("M.Eng. Water Engineering")}</h3><p>{t("Hochschule Magdeburg-Stendal, Germany")}</p></article><article><small>{t("October 2023 to January 2024")}</small><h3>{t("Erasmus exchange semester")}</h3><p>{t("Universidade da Coruña, Spain")}</p></article><article><small>{t("July 2018 to July 2022")}</small><h3>{t("B.Eng. Civil Engineering")}</h3><p>{t("Bangalore University, India")}</p></article></div></section>
      <section className="split"><h2>{t("Skills")}</h2><dl>{skills.map(([title,desc])=><div key={title}><dt>{t(title)}</dt><dd>{t(desc)}</dd></div>)}</dl></section>
      <section className="split"><h2>{t("Certificates")}</h2><ul><li>{t("ISO 14001:2015 · Udemy, 2024")}</li><li>{t("ISO 50001:2018 · Udemy, 2025")}</li><li>{t("CSRD Fundamentals, Level 1 · CSRD Institute, 2025")}</li><li>{t("Safety Leadership: Industry Workplace Health and Safety 2.0 · Udemy, 2025")}</li><li>{t("Master Microsoft Excel · LinkedIn Learning, 2025")}</li><li>{t("Become a Power BI Specialist · LinkedIn Learning, 2025")}</li><li>{t("Construction Management: Safety and Health · LinkedIn Learning, 2026")}</li></ul></section>
    </div>
    <footer id="contact"><div className="wrap"><p className="label">{t("Magdeburg, Germany")}</p><h2>{t("Contact & documents")}</h2><div className="actions"><a href={'mailto:'+email}>{email}</a><a href={linkedin}>{t("LinkedIn profile ↗")}</a><a download href={cv}>{t("Download CV ↓")}</a></div><div className="languages"><h2>{t("Languages")}</h2><ul><li>{t("English · C1")}</li><li>{t("German · B1")}</li><li>{t("Spanish · A1")}</li></ul></div></div></footer>
  </main></>}
for (const lang of ["en","de"] as const) {
const t = translator(lang);
const title = name+" | "+t("EHS, Sustainability and Water Engineering");
const description = t("Experience, training and research interests in environmental management, occupational safety, industrial energy efficiency and water engineering.");
const page = lang==="en" ? "index.html" : "de.html";
writeFileSync(page,"<!doctype html>"+renderToStaticMarkup(<html lang={lang}><head><meta charSet="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1"/><link rel="alternate" hrefLang="en" href="https://nandanashekar.github.io/"/><link rel="alternate" hrefLang="de" href="https://nandanashekar.github.io/de.html"/><title>{title}</title><meta name="description" content={description}/><meta property="og:type" content="website"/><meta property="og:title" content={title}/><meta property="og:description" content={description}/><meta property="og:url" content={"https://nandanashekar.github.io/"+(lang==="de"?"de.html":"")}/><link rel="stylesheet" href="style.css?v=projects"/></head><body><Portfolio lang={lang}/></body></html>));
}
