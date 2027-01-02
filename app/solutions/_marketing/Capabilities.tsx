import Image from "next/image";
import { IndexEntry } from "./IndexEntry";
import s from "./marketing.module.css";

const capabilities = [
  {
    title: "Strategy & Planning", headline: "Start with direction.",
    description: "Understand your market, define your audience and create a marketing approach aligned with your business objectives.",
    services: ["Market & audience research", "Marketing strategy", "Campaign planning", "Channel selection"],
    photo: "photography/pexels-a-darmel-7710088.jpg", position: "50% 19%", alt: "A strategist organizing ideas on a planning board.",
  },
  {
    title: "Social Media & Content", headline: "Give your brand a voice.",
    description: "Create relevant content that communicates your value and helps your business connect with its audience.",
    services: ["Social media management", "Content strategy", "Creative content", "Campaign messaging"],
    photo: "photography/product-filming.webp", position: "50% 23%", alt: "A creator filming a skincare demonstration.",
  },
  {
    title: "Paid Advertising", headline: "Reach the people who matter.",
    description: "Create and optimize advertising campaigns around relevant audiences and clear business objectives.",
    services: ["Google Ads", "Social media advertising", "Campaign management", "Audience targeting & optimization"],
    photo: "solutions/ads.webp", alt: "Illuminated advertising displays above Times Square.",
  },
  {
    title: "Search Engine Optimization", headline: "Be found when it matters.",
    description: "Improve your search visibility and help potential customers discover your business when searching for relevant products or services.",
    services: ["Keyword research", "On-page optimization", "Technical SEO", "Local SEO"],
    photo: "photography/pexels-jakubzerdzicki-36598855.jpg", alt: "Research at a laptop.",
  },
  {
    title: "Email & Customer Engagement", headline: "Keep the connection going.",
    description: "Develop relevant communications that nurture interest, strengthen customer relationships and encourage repeat engagement.",
    services: ["Email campaigns", "Customer segmentation", "Lead nurturing", "Retention campaigns"],
    photo: "photography/pexels-spoton-pos-2160258094-37594420.jpg", alt: "A café team member taking a customer order.",
  },
  {
    title: "Analytics & Conversion", headline: "Know what makes a difference.",
    description: "Understand marketing performance, identify opportunities for improvement and make better-informed decisions.",
    services: ["Conversion tracking", "Marketing analytics", "Landing page optimization", "Performance reporting"],
    photo: "photography/pexels-rdne-10376257.jpg", alt: "Reviewing reports and notes alongside a laptop.",
  },
];

export function Capabilities() {
  return (
    <div className={s.index}>
      {capabilities.map(({ title, headline, description, photo, position, alt, services }, i) => (
        <IndexEntry key={title} title={title} number={`0${i+1}`}>
          <div className={s.panel}>
            <div className={s.frame}>
              <Image src={`/images/${photo}`} alt={alt} fill sizes="(min-width:960px) 56vw, 100vw" style={{objectPosition:position}}/>
            </div>
            <h3>{headline}</h3>
            <p>{description}</p>
            <ul>{services.map(service => <li key={service}>{service}</li>)}</ul>
          </div>
        </IndexEntry>
      ))}
    </div>
  );
}
