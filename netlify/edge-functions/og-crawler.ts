import { SEO_ROUTES, type PageSEO } from "../../server/routes/seo-routes.ts";

const SOCIAL_CRAWLER_UA =
  /facebookexternalhit|Twitterbot|LinkedInBot|Slackbot|TelegramBot|WhatsApp|Discordbot|Applebot|Pinterest|redditbot|rogerbot|embedly|Googlebot-Image|PostInspector|Iframely|SocialPreview|prerender/i;

const BASE_URL = "https://com-sec.io";

interface OgData {
  title: string;
  description: string;
  image: string;
  url: string;
  author?: string;
  publishedTime?: string;
}

// ─── Social media OG routes ───────────────────────────────────────────────────

const OG_ROUTES: Record<string, OgData> = {
  "/blog/pentagon-suspended-cmmc-phase-2": {
    title: "The Pentagon Just Suspended CMMC Phase 2 — Here's What It Means and What Doesn't Change",
    description:
      "DoD has suspended CMMC Phase 2 third-party certification requirements. Here's what changed, what didn't, and what defense contractors should do now.",
    image: `${BASE_URL}/images/blog-images/pentagon-suspended-cmmc-phase-2.png`,
    url: `${BASE_URL}/blog/pentagon-suspended-cmmc-phase-2`,
    author: "Farbod Fakhrai",
    publishedTime: "2026-07-15T00:00:00Z",
  },
  "/blog/rippling-entered-compliance-market": {
    title: "Rippling Just Entered the Compliance Market. Here's Why the Numbers Matter.",
    description:
      "Rippling launched its Automated Compliance module in 2026. With 25,000 customers who match the exact profile of companies buying SOC 2 today, the market math is significant — and the disruption to Drata and Vanta is real.",
    image: `${BASE_URL}/images/blog-images/rippling-compliance-market.png`,
    url: `${BASE_URL}/blog/rippling-entered-compliance-market`,
    author: "Farbod Fakhrai",
    publishedTime: "2026-05-29T00:00:00Z",
  },
  "/blog/we-almost-partnered-with-delve": {
    title: "We Almost Partnered With Delve. Here's What Stopped Us.",
    description:
      "Com-Sec was weeks away from being Delve's lead vCISO partner for HITRUST clients. Then things started feeling off. Here's what we saw, what happened next, and the lessons for anyone vetting a compliance partner.",
    image: `${BASE_URL}/images/blog-images/delve-compliance-scandal.png`,
    url: `${BASE_URL}/blog/we-almost-partnered-with-delve`,
    author: "Farbod Fakhrai",
    publishedTime: "2026-05-15T00:00:00Z",
  },
  "/blog/mythos-changed-the-game-part-1": {
    title: "Mythos Changed the Game. Here's What to Do About It. — Part 1",
    description:
      "Part 1: What Mythos actually is (and isn't). Anthropic's Claude Mythos changed the cybersecurity landscape — here's what it means for startups and founders.",
    image: `${BASE_URL}/images/blog-images/mythos-part-1.png`,
    url: `${BASE_URL}/blog/mythos-changed-the-game-part-1`,
  },
  "/blog/mythos-changed-the-game-part-2": {
    title: "Mythos Changed the Game. Here's What to Do About It. — Part 2",
    description:
      "Part 2: The Patching Window Just Collapsed. AI-driven vulnerability discovery is shrinking patch windows — here's what to do about it.",
    image: `${BASE_URL}/images/blog-images/mythos-patching-window-collapsed.png`,
    url: `${BASE_URL}/blog/mythos-changed-the-game-part-2`,
    author: "Farbod Fakhrai",
    publishedTime: "2026-05-14T00:00:00Z",
  },
  "/blog/mythos-compliance-alone-wont-save-you-part-3": {
    title: "Mythos Changed the Game. Here's What to Do About It. — Part 3",
    description:
      "Part 3: Compliance Alone Won't Save You. Your SOC 2 report won't protect you from an AI that exploits zero-days in hours. Here's what the gap looks like — and what to do about it.",
    image: `${BASE_URL}/images/blog-images/mythos-compliance-alone-wont-save-you.png`,
    url: `${BASE_URL}/blog/mythos-compliance-alone-wont-save-you-part-3`,
    author: "Farbod Fakhrai",
    publishedTime: "2026-05-15T00:00:00Z",
  },
  "/blog/mythos-changed-the-game-part-4": {
    title: "Mythos Changed the Game. Here's What to Do About It. — Part 4",
    description:
      "Part 4: The Basics Still Matter More Than the Headlines. AI-powered attacks exploit weak security posture. The most effective response is locking down fundamentals: asset management, access controls, patching, and logging.",
    image: `${BASE_URL}/images/blog-images/mythos-changed-the-game-part-4.png`,
    url: `${BASE_URL}/blog/mythos-changed-the-game-part-4`,
    author: "Farbod Fakhrai",
    publishedTime: "2026-06-04T00:00:00Z",
  },
  "/blog/mythos-changed-the-game-part-5": {
    title: "Mythos Changed the Game. Here's What to Do About It. — Part 5",
    description:
      "Part 5: What a Mythos-Ready Security Program Looks Like. A practical, actionable security program for startups and growth-stage companies — asset visibility, accelerated patching, threat modeling, incident response, and AI governance.",
    image: `${BASE_URL}/images/blog-images/mythos-changed-the-game-part-5.png`,
    url: `${BASE_URL}/blog/mythos-changed-the-game-part-5`,
    author: "Farbod Fakhrai",
    publishedTime: "2026-06-05T00:00:00Z",
  },
  "/blog/rolling-out-ai-the-right-way-part-1": {
    title: "Rolling Out AI the Right Way: Part 1: AI Governance Isn't Optional Anymore",
    description:
      "Part 1 of a 5-part playbook for companies that can't afford to get AI wrong. AI governance isn't optional anymore — enterprise buyers, regulators, and auditors are all paying attention.",
    image: `${BASE_URL}/images/blog-images/rolling-out-ai-the-right-way-part-1.png`,
    url: `${BASE_URL}/blog/rolling-out-ai-the-right-way-part-1`,
    author: "Farbod Fakhrai",
    publishedTime: "2026-06-22T00:00:00Z",
  },
  "/blog/the-cowork-problem-when-ai-gets-admin-access": {
    title: "The Cowork Problem — When AI Gets Admin Access to Your Infrastructure",
    description:
      "Part 2: Anthropic's Cowork is one of the most powerful AI tools available today — and one of the most risky if deployed without thinking through the implications. Here's what security and compliance teams need to know.",
    image: `${BASE_URL}/images/blog-images/the-cowork-problem-when-ai-gets-admin-access.png`,
    url: `${BASE_URL}/blog/the-cowork-problem-when-ai-gets-admin-access`,
    author: "Farbod Fakhrai",
    publishedTime: "2026-06-22T00:00:00Z",
  },
  "/blog/rolling-out-ai-the-right-way-part-3": {
    title: "Rolling Out AI the Right Way: Part 3: BAAs, Zero Data Retention, and the Data Layer You Need to Understand",
    description:
      "Part 3: Can you use Claude and still be HIPAA compliant? The answer depends entirely on how you use it and which product surface you're on. Here's what health tech companies need to know about BAAs, ZDR, and the data layer.",
    image: `${BASE_URL}/images/blog-images/rolling-out-ai-the-right-way-part-3.png`,
    url: `${BASE_URL}/blog/rolling-out-ai-the-right-way-part-3`,
    author: "Farbod Fakhrai",
    publishedTime: "2026-06-30T00:00:00Z",
  },
  "/blog/your-soc-2-auditor-matters-more-than-your-grc-platform": {
    title: "Your SOC 2 Auditor Matters More Than Your GRC Platform",
    description:
      "Every founder asks 'Drata or Vanta?' first. Wrong question. The GRC platform is a tool — the auditor is what determines whether your controls hold up and your report is worth the paper it's printed on.",
    image: `${BASE_URL}/images/blog-images/your-soc-2-auditor-matters-more-than-your-grc-platform.png`,
    url: `${BASE_URL}/blog/your-soc-2-auditor-matters-more-than-your-grc-platform`,
    author: "Farbod Fakhrai",
    publishedTime: "2026-07-06T00:00:00Z",
  },
  "/blog/the-security-questionnaire-is-a-sales-tool-not-a-compliance-exercise": {
    title: "The Security Questionnaire Is a Sales Tool, Not a Compliance Exercise",
    description:
      "Post 2: Things I've Learned Running a Cybersecurity Firm. A well-answered security questionnaire builds trust, differentiates you from competitors, and shortens the sales cycle by removing security as a blocker.",
    image: `${BASE_URL}/images/blog-images/the-security-questionnaire-is-a-sales-tool-not-a-compliance-exercise.png`,
    url: `${BASE_URL}/blog/the-security-questionnaire-is-a-sales-tool-not-a-compliance-exercise`,
    author: "Farbod Fakhrai",
    publishedTime: "2026-07-13T00:00:00Z",
  },
  "/blog/rolling-out-ai-the-right-way-part-4": {
    title: "Rolling Out AI the Right Way: Part 4: The AI Rollout Playbook",
    description:
      "Part 4: You've understood the governance need and the risks. Now let's build the actual program. A practical 5-step playbook for rolling out AI at a company that takes security and compliance seriously.",
    image: `${BASE_URL}/images/blog-images/rolling-out-ai-the-right-way-part-4.png`,
    url: `${BASE_URL}/blog/rolling-out-ai-the-right-way-part-4`,
    author: "Farbod Fakhrai",
    publishedTime: "2026-07-02T00:00:00Z",
  },
  "/blog/soc-2-is-simpler-than-you-think": {
    title: "SOC 2 Is Simpler Than You Think",
    description:
      "SOC 2 isn't a certification or a pass/fail test. It's an independent auditor verifying that what you told your customers about your security is true.",
    image: `${BASE_URL}/images/blog-images/soc-2-is-simpler-than-you-think.png`,
    url: `${BASE_URL}/blog/soc-2-is-simpler-than-you-think`,
    author: "Farbod Fakhrai",
    publishedTime: "2026-07-08T00:00:00Z",
  },
  "/blog/rolling-out-ai-the-right-way-part-5": {
    title: "Rolling Out AI the Right Way: Part 5: Common Mistakes and the Path Forward",
    description:
      "Part 5: Common Mistakes and the Path Forward. The mistakes companies most often make when rolling out AI — and how to avoid them — plus what a realistic governance program actually looks like.",
    image: `${BASE_URL}/images/blog-images/rolling-out-ai-the-right-way-part-5.png`,
    url: `${BASE_URL}/blog/rolling-out-ai-the-right-way-part-5`,
    author: "Farbod Fakhrai",
    publishedTime: "2026-07-09T00:00:00Z",
  },
  "/blog/openai-launched-daybreak": {
    title: "OpenAI Launched Daybreak. Here's What It Means for Your Company.",
    description:
      "A month after Anthropic locked Mythos behind Project Glasswing, OpenAI launched Daybreak — a publicly available AI-powered cybersecurity platform. Here's what it means for startups and mid-market companies.",
    image: `${BASE_URL}/images/blog-images/openai-launched-daybreak.png`,
    url: `${BASE_URL}/blog/openai-launched-daybreak`,
    author: "Farbod Fakhrai",
    publishedTime: "2026-06-18T00:00:00Z",
  },
  "/blog/implementing-an-ai-governance-model-part-1": {
    title: "Implementing an AI Governance Model — Part 1",
    description:
      "Part 1: Start With the Inventory. You can't govern what you don't know about. Learn how to run an AI tool inventory, check your systems, and build the AI register that auditors and enterprise buyers will ask for.",
    image: `${BASE_URL}/images/blog-images/implementing-an-ai-governance-model-part-1.png`,
    url: `${BASE_URL}/blog/implementing-an-ai-governance-model-part-1`,
    author: "Com-Sec",
    publishedTime: "2026-06-17T00:00:00Z",
  },
  "/blog/implementing-an-ai-governance-model-part-2": {
    title: "Implementing an AI Governance Model — Part 2: Writing an AI Policy That People Actually Follow",
    description:
      "Part 2: Most AI policies are too vague to enforce or too long to read. A practical, four-section structure for an AI acceptable use policy your team will actually follow.",
    image: `${BASE_URL}/images/blog-images/implementing-an-ai-governance-model-part-2.png`,
    url: `${BASE_URL}/blog/implementing-an-ai-governance-model-part-2`,
    author: "Farbod Fakhrai",
    publishedTime: "2026-07-20T00:00:00Z",
  },
  "/blog/implementing-an-ai-governance-model-part-3": {
    title: "Implementing an AI Governance Model — Part 3: Technical Controls That Make Your Policy Enforceable",
    description:
      "Part 3: A policy without technical controls is a suggestion. How to enforce your AI policy through identity and access, MDM, network and DLP, platform configuration, and logging.",
    image: `${BASE_URL}/images/blog-images/implementing-an-ai-governance-model-part-3.png`,
    url: `${BASE_URL}/blog/implementing-an-ai-governance-model-part-3`,
    author: "Farbod Fakhrai",
    publishedTime: "2026-07-24T00:00:00Z",
  },
  "/blog/aiuc-1-the-compliance-framework-nobodys-heard-of": {
    title:
      "AIUC-1: The Compliance Framework Nobody's Heard of That's About to Matter a Lot",
    description:
      "AIUC-1 is the first certifiable security standard built specifically for AI agents. Within the next 12 months, enterprise buyers are going to start asking about it — here's what it covers and why existing frameworks fall short.",
    image: `${BASE_URL}/images/blog-images/aiuc-1-the-compliance-framework-nobodys-heard-of.png`,
    url: `${BASE_URL}/blog/aiuc-1-the-compliance-framework-nobodys-heard-of`,
    author: "Farbod Fakhrai",
    publishedTime: "2026-07-27T00:00:00Z",
  },
  "/blog/what-founders-get-wrong-about-hiring-their-first-security-person": {
    title: "What Founders Get Wrong About Hiring Their First Security Person",
    description:
      "The instinct to hire a security person is right. The execution is usually wrong. Three common mistakes, and the case for going fractional first.",
    image: `${BASE_URL}/images/blog-images/what-founders-get-wrong-about-hiring-their-first-security-person.png`,
    url: `${BASE_URL}/blog/what-founders-get-wrong-about-hiring-their-first-security-person`,
    author: "Farbod Fakhrai",
    publishedTime: "2026-07-22T00:00:00Z",
  },
  "/blog/how-to-choose-a-soc-2-auditor": {
    title: "How to Choose a SOC 2 Auditor Without Overpaying or Getting Burned",
    description:
      "A founder gets two SOC 2 audit quotes — one is $30,000, the other $12,000, same scope. Here's how to tell a legitimate low-cost auditor from one cutting corners.",
    image: `${BASE_URL}/images/blog-images/how-to-choose-a-soc-2-auditor.png`,
    url: `${BASE_URL}/blog/how-to-choose-a-soc-2-auditor`,
    author: "Farbod Fakhrai",
    publishedTime: "2026-08-03T00:00:00Z",
  },
  "/blog/implementing-an-ai-governance-model-part-4": {
    title: "Implementing an AI Governance Model — Part 4: Vendor AI Governance and Third-Party Risk",
    description:
      "Part 4: Vendor AI Governance and Third-Party Risk. Your AI governance program doesn't stop at the tools your employees use directly — it extends to every vendor in your stack that uses AI.",
    image: `${BASE_URL}/images/blog-images/implementing-an-ai-governance-model-part-4.png`,
    url: `${BASE_URL}/blog/implementing-an-ai-governance-model-part-4`,
    author: "Farbod Fakhrai",
    publishedTime: "2026-07-29T00:00:00Z",
  },
  "/blog/implementing-an-ai-governance-model-part-5": {
    title: "Implementing an AI Governance Model — Part 5: Keeping It Running: Ongoing AI Governance Operations",
    description:
      "Part 5: Keeping It Running. Building an AI governance program takes a few weeks — keeping it running is the actual work. Here's how to operationalize it so it doesn't decay.",
    image: `${BASE_URL}/images/blog-images/implementing-an-ai-governance-model-part-5.png`,
    url: `${BASE_URL}/blog/implementing-an-ai-governance-model-part-5`,
    author: "Farbod Fakhrai",
    publishedTime: "2026-08-01T00:00:00Z",
  },
  "/blog/when-the-ceo-says-no-to-your-security-recommendation": {
    title: "When the CEO Says No to Your Security Recommendation",
    description:
      "The role of security, compliance, and legal is to advise, not to decide. Here's how to tell the difference between risk acceptance and negligence.",
    image: `${BASE_URL}/images/blog-images/when-the-ceo-says-no-to-your-security-recommendation.png`,
    url: `${BASE_URL}/blog/when-the-ceo-says-no-to-your-security-recommendation`,
    author: "Farbod Fakhrai",
    publishedTime: "2026-08-05T00:00:00Z",
  },
  "/blog/expanding-to-the-eu-what-you-need-to-get-right": {
    title: "Expanding to the EU? Here's What You Need to Get Right Before You Start.",
    description:
      "GDPR, the EU AI Act, NIS2, data residency, and ISO 27001 — the practical compliance checklist for US companies expanding into the EU market.",
    image: `${BASE_URL}/images/blog-images/expanding-to-the-eu-what-you-need-to-get-right.png`,
    url: `${BASE_URL}/blog/expanding-to-the-eu-what-you-need-to-get-right`,
    author: "Farbod Fakhrai",
    publishedTime: "2026-08-06T00:00:00Z",
  },
  "/blog/think-youre-too-small-for-security-think-again": {
    title: "Think You're Too Small for Security? Think Again.",
    description:
      "Wealth management firms, family offices, VC funds, law firms, and medical practices don't need a compliance certification. Here's what they actually need to protect the sensitive data they hold.",
    image: `${BASE_URL}/images/blog-images/think-youre-too-small-for-security-think-again.png`,
    url: `${BASE_URL}/blog/think-youre-too-small-for-security-think-again`,
    author: "Farbod Fakhrai",
    publishedTime: "2026-08-07T00:00:00Z",
  },
  "/blog/what-247-security-monitoring-actually-looks-like-for-a-small-company": {
    title: "What 24/7 Security Monitoring Actually Looks Like for a Small Company",
    description:
      "Most startups answer “yes” to the 24/7 monitoring question on a security questionnaire and mean “we have a tool that generates alerts.” The three-layer model that provides genuine 24/7 coverage without building an internal SOC.",
    image: `${BASE_URL}/images/blog-images/what-247-security-monitoring-actually-looks-like-for-a-small-company.png`,
    url: `${BASE_URL}/blog/what-247-security-monitoring-actually-looks-like-for-a-small-company`,
    author: "Farbod Fakhrai",
    publishedTime: "2026-09-10T00:00:00Z",
  },
  "/blog/hitrust-certification-e1-i1-r2-explained": {
    title: "HITRUST Certification: e1, i1, and r2 Explained",
    description:
      "HITRUST is the gold standard for healthcare security certification, but it's confusing to navigate. The plain English breakdown of e1, i1, and r2, and how to know which one you need.",
    image: `${BASE_URL}/images/blog-images/hitrust-certification-e1-i1-r2-explained.png`,
    url: `${BASE_URL}/blog/hitrust-certification-e1-i1-r2-explained`,
    author: "Farbod Fakhrai",
    publishedTime: "2026-09-14T00:00:00Z",
  },
  "/blog/introducing-our-security-vulnerability-research-program": {
    title: "Introducing Our Security Vulnerability Research Program",
    description:
      "Continuous external threat hunting from vetted researchers, included in every vCISO and managed security engagement. How the program works, why we built it, and what it does and doesn't replace.",
    image: `${BASE_URL}/images/blog-images/introducing-our-security-vulnerability-research-program.png`,
    url: `${BASE_URL}/blog/introducing-our-security-vulnerability-research-program`,
    author: "Farbod Fakhrai",
    publishedTime: "2026-09-15T00:00:00Z",
  },
  "/blog/how-a-fractional-ciso-builds-a-strong-cybersecurity-strategy": {
    title: "How a Fractional CISO Builds a Strong Cybersecurity Strategy",
    description:
      "What building a cybersecurity strategy actually looks like in practice — from the first two weeks through ongoing execution.",
    image: `${BASE_URL}/images/blog-images/how-a-fractional-ciso-builds-a-strong-cybersecurity-strategy.png`,
    url: `${BASE_URL}/blog/how-a-fractional-ciso-builds-a-strong-cybersecurity-strategy`,
    author: "Farbod Fakhrai",
    publishedTime: "2026-09-18T00:00:00Z",
  },
  "/blog/10-steps-to-building-an-effective-security-program": {
    title: "10 Steps to Building an Effective Security Program",
    description:
      "Building a security program is a sequence of practical steps that build on each other. Here's the order we use with every client.",
    image: `${BASE_URL}/images/blog-images/10-steps-to-building-an-effective-security-program.png`,
    url: `${BASE_URL}/blog/10-steps-to-building-an-effective-security-program`,
    author: "Farbod Fakhrai",
    publishedTime: "2026-09-22T00:00:00Z",
  },
  "/blog/cybersecurity-strategy-vs-cybersecurity-roadmap-whats-the-difference": {
    title: "Cybersecurity Strategy vs. Cybersecurity Roadmap: What's the Difference?",
    description:
      "These two terms get used interchangeably. They're not the same thing. Understanding the difference matters.",
    image: `${BASE_URL}/images/blog-images/cybersecurity-strategy-vs-cybersecurity-roadmap-whats-the-difference.png`,
    url: `${BASE_URL}/blog/cybersecurity-strategy-vs-cybersecurity-roadmap-whats-the-difference`,
    author: "Farbod Fakhrai",
    publishedTime: "2026-09-23T00:00:00Z",
  },
  "/blog/why-security-awareness-training-matters-for-every-employee": {
    title: "Why Security Awareness Training Matters for Every Employee",
    description:
      "Security awareness training won't stop breaches on its own, but it still matters. Here's why, and how to do it right.",
    image: `${BASE_URL}/images/blog-images/why-security-awareness-training-matters-for-every-employee.png`,
    url: `${BASE_URL}/blog/why-security-awareness-training-matters-for-every-employee`,
    author: "Farbod Fakhrai",
    publishedTime: "2026-09-28T00:00:00Z",
  },
  "/blog/what-does-a-fractional-ciso-do-roles-and-responsibilities": {
    title: "What Does a Fractional CISO Do? Roles and Responsibilities",
    description:
      "The CISO title gets thrown around loosely. Here's what the role should actually include, week to week.",
    image: `${BASE_URL}/images/blog-images/what-does-a-fractional-ciso-do-roles-and-responsibilities.png`,
    url: `${BASE_URL}/blog/what-does-a-fractional-ciso-do-roles-and-responsibilities`,
    author: "Farbod Fakhrai",
    publishedTime: "2026-09-30T00:00:00Z",
  },
  "/blog/7-signs-your-business-needs-fractional-security-leadership": {
    title: "7 Signs Your Business Needs Fractional Security Leadership",
    description:
      "There's a point where the 'we'll figure it out' approach to security breaks. Here are the seven signs your company has outgrown it.",
    image: `${BASE_URL}/images/blog-images/7-signs-your-business-needs-fractional-security-leadership.png`,
    url: `${BASE_URL}/blog/7-signs-your-business-needs-fractional-security-leadership`,
    author: "Farbod Fakhrai",
    publishedTime: "2026-10-03T00:00:00Z",
  },
  "/blog/the-hipaa-security-rule-is-getting-its-biggest-overhaul-in-20-years": {
    title: "The HIPAA Security Rule Is Getting Its Biggest Overhaul in 20 Years. Here's What's Actually Changing.",
    description:
      "The proposed HIPAA Security Rule overhaul is the most significant revision since the rule was written. Here's what's in it and what to do now.",
    image: `${BASE_URL}/images/blog-images/the-hipaa-security-rule-is-getting-its-biggest-overhaul-in-20-years.png`,
    url: `${BASE_URL}/blog/the-hipaa-security-rule-is-getting-its-biggest-overhaul-in-20-years`,
    author: "Farbod Fakhrai",
    publishedTime: "2026-10-09T00:00:00Z",
  },
  "/blog/what-the-change-healthcare-breach-should-have-taught-every-health-tech-company": {
    title: "What the Change Healthcare Breach Should Have Taught Every Health Tech Company",
    description:
      "The largest healthcare data breach in U.S. history was caused by a missing MFA control. Here are the five lessons every health tech company should take from it.",
    image: `${BASE_URL}/images/blog-images/what-the-change-healthcare-breach-should-have-taught-every-health-tech-company.png`,
    url: `${BASE_URL}/blog/what-the-change-healthcare-breach-should-have-taught-every-health-tech-company`,
    author: "Farbod Fakhrai",
    publishedTime: "2026-10-09T00:00:00Z",
  },
  "/blog/your-q4-compliance-planning-checklist-so-q1-isnt-a-scramble": {
    title: "Your Q4 Compliance Planning Checklist (So Q1 Isn't a Scramble)",
    description:
      "Every year, security and compliance get pushed to January, then suddenly everything is urgent. Q4 is the time to set up Q1 for success. Here's how.",
    image: `${BASE_URL}/images/blog-images/your-q4-compliance-planning-checklist-so-q1-isnt-a-scramble.png`,
    url: `${BASE_URL}/blog/your-q4-compliance-planning-checklist-so-q1-isnt-a-scramble`,
    author: "Farbod Fakhrai",
    publishedTime: "2026-10-12T00:00:00Z",
  },
  "/blog/your-ai-agents-are-a-security-blind-spot-heres-why-that-matters": {
    title: "Your AI Agents Are a Security Blind Spot. Here's Why That Matters.",
    description:
      "88% of organizations that have deployed AI agents have experienced agent-related security incidents. Here's what breaks when agents go wrong, and what to do about it.",
    image: `${BASE_URL}/images/blog-images/your-ai-agents-are-a-security-blind-spot-heres-why-that-matters.png`,
    url: `${BASE_URL}/blog/your-ai-agents-are-a-security-blind-spot-heres-why-that-matters`,
    author: "Farbod Fakhrai",
    publishedTime: "2026-10-14T00:00:00Z",
  },
  "/blog/healthcare-breaches-hit-281-in-the-first-half-of-2026": {
    title: "Healthcare Breaches Hit 281 in the First Half of 2026. Here's What That Means for Health Tech Startups.",
    description:
      "281 healthcare data breaches in six months. That's more than one per day. Here's why healthcare is the target, where startups get exposed, and what to do about it.",
    image: `${BASE_URL}/images/blog-images/healthcare-breaches-hit-281-in-the-first-half-of-2026.png`,
    url: `${BASE_URL}/blog/healthcare-breaches-hit-281-in-the-first-half-of-2026`,
    author: "Farbod Fakhrai",
    publishedTime: "2026-10-19T00:00:00Z",
  },
  "/blog/what-your-cyber-insurance-carrier-is-about-to-ask-you-and-why-you-should-care": {
    title: "What Your Cyber Insurance Carrier Is About to Ask You (And Why You Should Care)",
    description:
      "Cyber insurance used to be simple. That era is over. Here's what carriers are actually asking now, and what it means for your premium.",
    image: `${BASE_URL}/images/blog-images/what-your-cyber-insurance-carrier-is-about-to-ask-you-and-why-you-should-care.png`,
    url: `${BASE_URL}/blog/what-your-cyber-insurance-carrier-is-about-to-ask-you-and-why-you-should-care`,
    author: "Farbod Fakhrai",
    publishedTime: "2026-10-22T00:00:00Z",
  },
  "/blog/how-to-report-security-to-your-board-without-putting-them-to-sleep": {
    title: "How to Report Security to Your Board Without Putting Them to Sleep (or Scaring Them)",
    description:
      "Most security leaders struggle with board reporting. Here's the structure, metrics, and cadence that actually builds confidence and secures budget.",
    image: `${BASE_URL}/images/blog-images/how-to-report-security-to-your-board-without-putting-them-to-sleep.png`,
    url: `${BASE_URL}/blog/how-to-report-security-to-your-board-without-putting-them-to-sleep`,
    author: "Farbod Fakhrai",
    publishedTime: "2026-10-26T00:00:00Z",
  },
  "/blog/your-open-source-dependencies-are-someone-elses-weekend-project": {
    title: "Your Open-Source Dependencies Are Someone Else's Weekend Project. Act Accordingly.",
    description:
      "Every modern software company runs on open source. The risk profile has changed significantly, and most companies haven't adjusted.",
    image: `${BASE_URL}/images/blog-images/your-open-source-dependencies-are-someone-elses-weekend-project.png`,
    url: `${BASE_URL}/blog/your-open-source-dependencies-are-someone-elses-weekend-project`,
    author: "Farbod Fakhrai",
    publishedTime: "2026-10-23T00:00:00Z",
  },
  "/blog/the-white-house-ai-accord-what-it-means-for-startups": {
    title: "The White House AI Accord: What It Means for Startups and Why AI Assurance Just Got Real",
    description:
      "A voluntary agreement that outlines how companies should monitor, audit, and govern their AI systems. It's not a law, but it's going to affect you whether you signed it or not.",
    image: `${BASE_URL}/images/blog-images/the-white-house-ai-accord-what-it-means-for-startups.png`,
    url: `${BASE_URL}/blog/the-white-house-ai-accord-what-it-means-for-startups`,
    author: "Farbod Fakhrai",
    publishedTime: "2026-10-28T00:00:00Z",
  },
  "/blog/aicpa-soc-2-updates-whats-changing-and-what-it-means-for-you": {
    title: "AICPA SOC 2 Updates: What's Changing and What It Means for You",
    description:
      "The AICPA is making changes to SOC 2, and most companies aren't paying attention yet. Here's what's happening and what it means for you.",
    image: `${BASE_URL}/images/blog-images/aicpa-soc-2-updates-whats-changing-and-what-it-means-for-you.png`,
    url: `${BASE_URL}/blog/aicpa-soc-2-updates-whats-changing-and-what-it-means-for-you`,
    author: "Farbod Fakhrai",
    publishedTime: "2026-10-30T00:00:00Z",
  },
  "/blog/zero-trust-for-startups-what-it-actually-means-without-the-enterprise-bs": {
    title: "Zero Trust for Startups: What It Actually Means (Without the Enterprise BS)",
    description:
      "Zero trust doesn't require a seven-figure budget and a team of 20. Here's what it actually means and what it looks like at a 50-person startup.",
    image: `${BASE_URL}/images/blog-images/zero-trust-for-startups-what-it-actually-means-without-the-enterprise-bs.png`,
    url: `${BASE_URL}/blog/zero-trust-for-startups-what-it-actually-means-without-the-enterprise-bs`,
    author: "Farbod Fakhrai",
    publishedTime: "2026-11-02T00:00:00Z",
  },
  "/blog/business-email-compromise-the-3-billion-problem-no-one-talks-about-enough": {
    title: "Business Email Compromise: The $3 Billion Problem No One Talks About Enough",
    description:
      "The numbers keep getting worse, and most companies still aren't treating business email compromise like the threat it is. Here's how to defend against it.",
    image: `${BASE_URL}/images/blog-images/business-email-compromise-the-3-billion-problem-no-one-talks-about-enough.png`,
    url: `${BASE_URL}/blog/business-email-compromise-the-3-billion-problem-no-one-talks-about-enough`,
    author: "Farbod Fakhrai",
    publishedTime: "2026-11-09T00:00:00Z",
  },
  "/blog/the-binance-hack-what-businesses-can-learn-from-a-6-billion-theft": {
    title: "The Binance Hack: What Businesses Can Learn From a $6 Billion Theft",
    description:
      "A convincing recruiter, a software download, and one employee's computer. Here's what the Binance theft teaches every business about access, approvals, and AI tooling.",
    image: `${BASE_URL}/images/blog-images/the-binance-hack-what-businesses-can-learn-from-a-6-billion-theft.png`,
    url: `${BASE_URL}/blog/the-binance-hack-what-businesses-can-learn-from-a-6-billion-theft`,
    author: "Farbod Fakhrai",
    publishedTime: "2026-11-12T00:00:00Z",
  },
  "/blog/your-security-page-doesnt-close-deals-a-soc-2-report-does": {
    title: "Your Security Page Doesn't Close Deals. A SOC 2 Report Does.",
    description:
      "A security page tells prospects you take security seriously. It doesn't answer the first question their security team asks. Here's how that gap stretches sales cycles.",
    image: `${BASE_URL}/images/blog-images/your-security-page-doesnt-close-deals-a-soc-2-report-does.png`,
    url: `${BASE_URL}/blog/your-security-page-doesnt-close-deals-a-soc-2-report-does`,
    author: "Farbod Fakhrai",
    publishedTime: "2026-11-13T00:00:00Z",
  },
  "/blog/one-breach-three-victims-the-fireworks-ai-supply-chain-attack": {
    title: "Three Victims: The AI Supply Chain Attacks",
    description:
      "A breach at one AI inference provider hit Notion and Cursor downstream, while Railway fell to a separate attack in the same wave. Here's what startups building on AI should take from it.",
    image: `${BASE_URL}/images/blog-images/one-breach-three-victims-the-fireworks-ai-supply-chain-attack.png`,
    url: `${BASE_URL}/blog/one-breach-three-victims-the-fireworks-ai-supply-chain-attack`,
    author: "Farbod Fakhrai",
    publishedTime: "2026-11-23T00:00:00Z",
  },
  "/blog/the-code-you-didnt-write-how-a-third-party-script-hack-hit-178-companies": {
    title: "The Code You Didn't Write: How a Third-Party Script Hack Hit 178 Companies",
    description:
      "A flaw at a single script provider let attackers skim card details from at least 178 organizations. Here's how to find and lock down the third-party code on your own website.",
    image: `${BASE_URL}/images/blog-images/the-code-you-didnt-write-how-a-third-party-script-hack-hit-178-companies.png`,
    url: `${BASE_URL}/blog/the-code-you-didnt-write-how-a-third-party-script-hack-hit-178-companies`,
    author: "Farbod Fakhrai",
    publishedTime: "2026-11-25T00:00:00Z",
  },
  "/blog/black-october-what-a-month-of-infrastructure-failures-means-for-your-business": {
    title: "Black October: What a Month of Infrastructure Failures Means for Your Business",
    description:
      "Microsoft 365, the FAA, and Workday all failed within 48 hours, in the middle of a wave of cyberattacks. Here's what it means for how your business plans for outages.",
    image: `${BASE_URL}/images/blog-images/black-october-what-a-month-of-infrastructure-failures-means-for-your-business.png`,
    url: `${BASE_URL}/blog/black-october-what-a-month-of-infrastructure-failures-means-for-your-business`,
    author: "Farbod Fakhrai",
    publishedTime: "2026-11-30T00:00:00Z",
  },
  "/blog/935-and-90-hours-ai-just-changed-the-economics-of-hacking": {
    title: "$935 and 90 Hours: AI Just Changed the Economics of Hacking",
    description:
      "Researchers found 99 vulnerabilities in 90 hours for under a thousand dollars of AI compute. Here's what cheap discovery and faster exploitation mean for your security program.",
    image: `${BASE_URL}/images/blog-images/935-and-90-hours-ai-just-changed-the-economics-of-hacking.png`,
    url: `${BASE_URL}/blog/935-and-90-hours-ai-just-changed-the-economics-of-hacking`,
    author: "Farbod Fakhrai",
    publishedTime: "2026-12-02T00:00:00Z",
  },
};

// ─── HTML builders ────────────────────────────────────────────────────────────

function esc(str: string): string {
  return str.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}

function buildOgHtml(og: OgData): string {
  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <title>${esc(og.title)}</title>
  <meta name="description" content="${esc(og.description)}" />
  <meta property="og:title" content="${esc(og.title)}" />
  <meta property="og:description" content="${esc(og.description)}" />
  <meta property="og:image" content="${esc(og.image)}" />
  <meta property="og:url" content="${esc(og.url)}" />
  <meta property="og:type" content="article" />
  <meta property="og:site_name" content="Com-Sec" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="627" />
  ${og.author ? `<meta property="article:author" content="${esc(og.author)}" />` : ""}
  ${og.publishedTime ? `<meta property="article:published_time" content="${esc(og.publishedTime)}" />` : ""}
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(og.title)}" />
  <meta name="twitter:description" content="${esc(og.description)}" />
  <meta name="twitter:image" content="${esc(og.image)}" />
</head>
<body></body>
</html>`;
}

// ─── Per-route <title>/meta rewriting ─────────────────────────────────────────
// Pages are prerendered at build time (scripts/prerender.mjs), and unknown or
// redirecting routes fall back to the app shell. This rewrites <title>, the meta
// description and the canonical link to match SEO_ROUTES, so the very first HTML
// byte (what crawlers, curl, and social scrapers see) is correct.
//
// Prerendered HTML is serialized by Chrome: void tags have no "/>", and react-helmet
// puts data-react-helmet before name/rel. So tags are matched whole, in any
// attribute order, with or without "/>". Only <head> is touched, never the
// contents of its <script>/<style> blocks, and duplicates are removed.

const TITLE_TAG = /<title\b[^>]*>[\s\S]*?<\/title\s*>/gi;
const META_TAG = /<meta\b(?:[^>"']|"[^"]*"|'[^']*')*>/gi;
const LINK_TAG = /<link\b(?:[^>"']|"[^"]*"|'[^']*')*>/gi;
const RAW_TEXT_BLOCK = /<(script|style)\b[\s\S]*?<\/\1\s*>/gi;

function hasAttr(tag: string, name: string, value: string): boolean {
  return new RegExp(`\\s${name}\\s*=\\s*(["']?)${value}\\1(?=[\\s/>])`, "i").test(tag);
}

// Keeps react-helmet's marker so it replaces the tag in the browser instead of adding a second one.
function helmetAttr(tag: string): string {
  return /\sdata-react-helmet\b/i.test(tag) ? ' data-react-helmet="true"' : "";
}

// Replaces the first tag that matches and drops any others; reports whether one was found.
function replaceTag(
  head: string,
  pattern: RegExp,
  matches: (tag: string) => boolean,
  build: (tag: string) => string,
): { head: string; found: boolean } {
  let found = false;
  const result = head.replace(pattern, (tag) => {
    if (!matches(tag)) return tag;
    if (found) return "";
    found = true;
    return build(tag);
  });
  return { head: result, found };
}

function rewriteMetaTags(html: string, seo: PageSEO): string {
  const headEnd = html.search(/<\/head\s*>/i);
  if (headEnd === -1) return html;

  const blocks: string[] = [];
  let head = html
    .slice(0, headEnd)
    .replace(RAW_TEXT_BLOCK, (block) => `\u0000${blocks.push(block) - 1}\u0000`);

  const title = `<title>${esc(seo.title)}</title>`;
  let result = replaceTag(head, TITLE_TAG, () => true, () => title);
  head = result.found ? result.head : `${head}  ${title}\n`;

  // Missing description/canonical tags go right after the title.
  const afterTitle = (tag: string) => {
    const end = head.search(/<\/title\s*>/i) + "</title>".length;
    head = `${head.slice(0, end)}\n    ${tag}${head.slice(end)}`;
  };

  result = replaceTag(
    head,
    META_TAG,
    (tag) => hasAttr(tag, "name", "description"),
    (tag) => `<meta${helmetAttr(tag)} name="description" content="${esc(seo.description)}" />`,
  );
  head = result.head;
  if (!result.found) afterTitle(`<meta name="description" content="${esc(seo.description)}" />`);

  result = replaceTag(
    head,
    LINK_TAG,
    (tag) => hasAttr(tag, "rel", "canonical"),
    (tag) => `<link${helmetAttr(tag)} rel="canonical" href="${esc(seo.canonical)}" />`,
  );
  head = result.head;
  if (!result.found) afterTitle(`<link rel="canonical" href="${esc(seo.canonical)}" />`);

  head = head.replace(/\u0000(\d+)\u0000/g, (_, index) => blocks[Number(index)]);
  return head + html.slice(headEnd);
}

// ─── Handler ──────────────────────────────────────────────────────────────────

export default async function handler(request: Request, context: { next: () => Promise<Response> }) {
  const url = new URL(request.url);
  const ua = request.headers.get("user-agent") ?? "";

  if (SOCIAL_CRAWLER_UA.test(ua)) {
    const og = OG_ROUTES[url.pathname];
    if (og) {
      return new Response(buildOgHtml(og), {
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  }

  const seo = SEO_ROUTES[url.pathname];
  if (seo) {
    const response = await context.next();
    const contentType = response.headers.get("content-type") ?? "";
    if (contentType.includes("text/html")) {
      const html = await response.text();
      const headers = new Headers(response.headers);
      headers.delete("content-length");
      return new Response(rewriteMetaTags(html, seo), {
        status: response.status,
        headers,
      });
    }
    return response;
  }

  return context.next();
}

export const config = {
  path: "/*",
  excludedPath: [
    "/api/*",
    "/.netlify/*",
    "/assets/*",
    "/images/*",
    "/*.js",
    "/*.css",
    "/*.map",
    "/*.json",
    "/*.xml",
    "/*.txt",
    "/*.ico",
    "/*.png",
    "/*.jpg",
    "/*.jpeg",
    "/*.webp",
    "/*.svg",
    "/*.woff",
    "/*.woff2",
    "/*.ttf",
  ],
};
