import { Link } from "react-router-dom";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Helmet } from "react-helmet";
import { useState } from "react";
import {
  Calendar,
  Clock,
  User,
  ArrowLeft,
  Share2,
  ArrowRight,
  Check,
} from "lucide-react";

export default function AiSupplyChainRisk() {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const shareData = {
      title: "Your AI Vendor's Vendor: A Practical Guide to AI Supply Chain Risk",
      text: "Behind every AI tool is a chain of companies you've never evaluated. Here's a five-step guide to mapping, verifying, and planning for AI supply chain risk.",
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch {
        // user cancelled
      }
    } else {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const relatedArticles = [
    {
      title: "One Breach, Three Victims: The Fireworks AI Supply Chain Attack",
      excerpt:
        "An attacker broke into an AI inference platform, and within weeks three companies were hit in three different ways. Here's what startups building on AI should take from it.",
      link: "/blog/one-breach-three-victims-the-fireworks-ai-supply-chain-attack",
      category: "Threat Landscape",
      emoji: "🔗",
    },
    {
      title: "Why Security Awareness Training Matters for Every Employee",
      excerpt:
        "Security awareness training is not going to stop breaches. But it still matters. Here's why, and how to do it in a way that actually provides value.",
      link: "/blog/why-security-awareness-training-matters-for-every-employee",
      category: "Security Awareness",
      emoji: "🎯",
    },
    {
      title: "What Your Cyber Insurance Carrier Is About to Ask You (And Why You Should Care)",
      excerpt:
        "Cyber insurance used to be simple. That era is over. Here's what carriers are actually asking now, and what it means for your premium.",
      link: "/blog/what-your-cyber-insurance-carrier-is-about-to-ask-you-and-why-you-should-care",
      category: "Risk Management",
      emoji: "🛡️",
    },
  ];

  return (
    <>
      <Helmet>
        <title>Your AI Vendor's Vendor: A Practical Guide to AI Supply Chain Risk</title>

        <meta
          name="description"
          content="Behind every AI tool is a chain of companies you've never evaluated. A practical five-step guide to mapping, verifying, and planning for AI supply chain risk."
        />

        <link
          rel="canonical"
          href="https://com-sec.io/blog/your-ai-vendors-vendor-a-practical-guide-to-ai-supply-chain-risk"
        />

        <meta
          property="og:title"
          content="Your AI Vendor's Vendor: A Practical Guide to AI Supply Chain Risk"
        />

        <meta
          property="og:description"
          content="Behind every AI tool is a chain of companies you've never evaluated. Here's a five-step guide to mapping, verifying, and planning for AI supply chain risk."
        />

        <meta
          property="og:image"
          content="https://com-sec.io/images/blog-images/your-ai-vendors-vendor-a-practical-guide-to-ai-supply-chain-risk.png"
        />

        <meta
          property="og:url"
          content="https://com-sec.io/blog/your-ai-vendors-vendor-a-practical-guide-to-ai-supply-chain-risk"
        />

        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="Com-Sec" />
        <meta property="og:locale" content="en_US" />
        <meta property="article:author" content="Farbod Fakhrai" />
        <meta property="article:published_time" content="2026-12-05T00:00:00Z" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@comsec" />

        <meta
          name="twitter:title"
          content="Your AI Vendor's Vendor: A Practical Guide to AI Supply Chain Risk"
        />

        <meta
          name="twitter:description"
          content="Behind every AI tool is a chain of companies you've never evaluated. Here's a five-step guide to mapping, verifying, and planning for AI supply chain risk."
        />

        <meta
          name="twitter:image"
          content="https://com-sec.io/images/blog-images/your-ai-vendors-vendor-a-practical-guide-to-ai-supply-chain-risk.png"
        />
      </Helmet>

      <div className="min-h-screen bg-white">
        <Navigation />

        {/* HERO */}
        <section className="pt-24 pb-16 bg-gradient-to-br from-sky-900 via-blue-800 to-slate-900 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

            <Link
              to="/blogs"
              className="inline-flex items-center text-sky-200 hover:text-white transition-colors mb-8 group"
            >
              <ArrowLeft className="h-4 w-4 mr-2 group-hover:-translate-x-1 transition-transform" />
              Back to Blog
            </Link>

            <div className="flex items-center gap-4 mb-6 flex-wrap">
              <span className="bg-sky-500/20 text-sky-100 px-4 py-2 rounded-full text-sm font-medium">
                Risk Management
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight text-balance">
              Your AI Vendor's Vendor: A Practical Guide to AI Supply Chain Risk
            </h1>

            <p className="text-xl text-sky-100 mb-8 leading-relaxed">
              Behind every AI tool is a chain of companies you've never evaluated. Here's a five-step guide to mapping, verifying, and planning for AI supply chain risk.
            </p>

            <div className="flex flex-wrap items-center gap-6 text-sky-200">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>December 5, 2026</span>
              </div>

              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>6 min read</span>
              </div>
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                <span>Farbod Fakhrai</span>
              </div>
              <button
                onClick={handleShare}
                className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg transition-colors"
              >
                {copied ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <Share2 className="h-4 w-4" />
                )}
                <span>{copied ? "Copied!" : "Share"}</span>
              </button>
            </div>
          </div>
        </section>

        {/* ARTICLE */}
        <article className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

            {/* COVER IMAGE */}
            <div className="mb-12 flex justify-center">
              <img
                src="/images/blog-images/your-ai-vendors-vendor-a-practical-guide-to-ai-supply-chain-risk.png"
                alt="Your AI Vendor's Vendor: A Practical Guide to AI Supply Chain Risk"
                className="rounded-xl shadow-md max-w-xl w-full h-auto"
              />
            </div>

            <div className="prose prose-lg max-w-none">

              {/* INTRO */}
              <section className="mb-10">
                <div className="space-y-5">
                  <p className="text-gray-700 leading-relaxed text-lg">
                    When your company uses an AI product, you probably think about one vendor. The company whose logo is on the tool, whose contract you signed, whose SOC 2 report you reviewed.
                  </p>

                  <p className="text-gray-700 leading-relaxed text-lg">
                    But behind that vendor is a chain of other companies you've never evaluated. The inference provider running the models. The cloud host running the inference provider. The data pipeline tools move information between them. Any one of those companies can be the entry point for a breach that reaches your data.
                  </p>

                  <p className="text-gray-700 leading-relaxed text-lg">
                    In October 2026, Fireworks AI was breached through a third-party cloud provider. The damage cascaded to Notion, Cursor, and others. The companies using these products didn't have a direct relationship with Fireworks. Many didn't even know Fireworks existed. But their data was exposed all the same.
                  </p>

                  <p className="text-gray-700 leading-relaxed text-lg">
                    This post is a practical guide to understanding and managing AI supply chain risk. No theory. Just what to do.
                  </p>
                </div>
              </section>

              {/* STEP 1 */}
              <section className="mb-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  STEP 1: MAP YOUR AI SUPPLY CHAIN
                </h2>

                <div className="space-y-5">
                  <p className="text-gray-700 leading-relaxed text-lg">
                    You can't manage risk you can't see. Start by answering these questions for every AI tool your company uses:
                  </p>

                  <p className="text-gray-700 leading-relaxed text-lg">
                    <strong>What AI products does our team use?</strong> Include everything. The AI features built into your existing tools count too. Notion AI, GitHub Copilot, Slack AI, Zoom AI. These aren't separate products in most people's minds, but they all have AI infrastructure behind them.
                  </p>

                  <p className="text-gray-700 leading-relaxed text-lg">
                    <strong>Who provides the models?</strong> Most AI products don't run their own models. They use inference providers like Fireworks AI, Replicate, Together AI, or Anyscale, or they call APIs from OpenAI, Anthropic, or Google. Your vendor's documentation or privacy policy usually names these.
                  </p>

                  <p className="text-gray-700 leading-relaxed text-lg">
                    <strong>Where does our data go?</strong> When your team asks an AI tool a question, that question goes somewhere. Sometimes to the vendor's own servers, sometimes to a third-party inference provider, sometimes to multiple places. Understand the data flow.
                  </p>

                  <p className="text-gray-700 leading-relaxed text-lg">
                    <strong>What data retention policies are in place?</strong> Ask each vendor: do you retain our data? For how long? For what purpose? Do your subprocessors retain it? The Notion/Fireworks incident happened in part because data existed on Fireworks' servers despite a contractual commitment to zero retention.
                  </p>

                  <p className="text-gray-700 leading-relaxed text-lg">
                    <strong>What happens during a vendor incident?</strong> Does your vendor have a process for notifying you if their AI subprocessor is breached? How fast? What data would be at risk?
                  </p>

                  <p className="text-gray-700 leading-relaxed text-lg">
                    Document this in a simple spreadsheet. AI tool, vendor, inference provider, data types sent, retention policy, notification process. Update it quarterly.
                  </p>
                </div>
              </section>

              {/* STEP 2 */}
              <section className="mb-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  STEP 2: EVALUATE THE RISK AT EACH LAYER
                </h2>

                <div className="space-y-5">
                  <p className="text-gray-700 leading-relaxed text-lg">
                    Not all AI tools carry the same risk. A grammar checker that processes text locally is different from an AI assistant that sends your proprietary data to a third-party model.
                  </p>

                  <p className="text-gray-700 leading-relaxed text-lg">
                    <strong>High risk:</strong> AI tools that process sensitive data (customer information, proprietary code, financial data, health records). These need the most scrutiny.
                  </p>

                  <p className="text-gray-700 leading-relaxed text-lg">
                    <strong>Medium risk:</strong> AI tools that process general business data (meeting transcripts, email drafts, document summaries). These need standard vendor risk management.
                  </p>

                  <p className="text-gray-700 leading-relaxed text-lg">
                    <strong>Low risk:</strong> AI tools that process only public data or run entirely locally. These need basic awareness but limited oversight.
                  </p>

                  <p className="text-gray-700 leading-relaxed text-lg">
                    For each high-risk tool, ask for:
                  </p>

                  <ul className="list-disc pl-6 space-y-3 text-gray-700 text-lg">
                    <li>
                      <Link
                        to="/soc2"
                        className="text-sky-700 font-semibold hover:underline"
                      >
                        SOC 2 Type II
                      </Link>{" "}
                      report (from both the vendor and their inference provider)
                    </li>
                    <li>Data processing agreement with clear data flow documentation</li>
                    <li>Architecture documentation showing where data is processed and stored</li>
                    <li>Incident response plan that covers subprocessor breaches</li>
                    <li>Evidence of data retention compliance (not just a contractual commitment)</li>
                  </ul>
                </div>
              </section>

              {/* STEP 3 */}
              <section className="mb-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  STEP 3: VERIFY, DON'T TRUST
                </h2>

                <div className="space-y-5">
                  <p className="text-gray-700 leading-relaxed text-lg">
                    The lesson from the Fireworks breach is that contracts don't prevent data retention. Fireworks had committed to zero retention for Notion's data. The data was there anyway.
                  </p>

                  <p className="text-gray-700 leading-relaxed text-lg">
                    Verification means asking for evidence, not just agreements.
                  </p>

                  <p className="text-gray-700 leading-relaxed text-lg">
                    <strong>Ask for architecture diagrams.</strong> A vendor that understands their own data flow can show you a diagram of where your data goes, what happens to it, and when it's deleted.
                  </p>

                  <p className="text-gray-700 leading-relaxed text-lg">
                    <strong>Ask about logging.</strong> Does the vendor log data deletion events? Can they prove that data was deleted within the timeframe they committed to?
                  </p>

                  <p className="text-gray-700 leading-relaxed text-lg">
                    <strong>Ask about subprocessor audits.</strong> Does the vendor audit their inference providers? How often? What do they check?
                  </p>

                  <p className="text-gray-700 leading-relaxed text-lg">
                    <strong>Review the SOC 2 report's subservice organization section.</strong> If the vendor has a SOC 2 report, look at how they handle subservice organizations. Are their AI infrastructure providers listed? Are there complementary user entity controls (CUECs) you need to implement?
                  </p>
                </div>
              </section>

              {/* STEP 4 */}
              <section className="mb-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  STEP 4: SET BOUNDARIES ON WHAT DATA ENTERS AI TOOLS
                </h2>

                <div className="space-y-5">
                  <p className="text-gray-700 leading-relaxed text-lg">
                    The simplest way to reduce AI supply chain risk is to control what data enters the tools in the first place.
                  </p>

                  <p className="text-gray-700 leading-relaxed text-lg">
                    <strong>Create an AI acceptable use policy.</strong> Define what types of data your team is allowed to put into AI tools. Customer PII, credentials, source code, financial data, and health records should all have clear rules.
                  </p>

                  <p className="text-gray-700 leading-relaxed text-lg">
                    <strong>Disable AI features you don't use.</strong> If your Notion workspace doesn't use Notion AI, turn it off. If nobody uses Copilot in your IDE, disable it at the organization level. Every active AI feature is an additional data flow to manage.
                  </p>

                  <p className="text-gray-700 leading-relaxed text-lg">
                    <strong>Use enterprise plans with data controls.</strong> Most AI tools have enterprise tiers that offer better data handling, including opt-out of training data usage, shorter retention periods, and dedicated processing environments. The cost difference is usually worth it.
                  </p>
                </div>
              </section>

              {/* STEP 5 */}
              <section className="mb-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  STEP 5: PLAN FOR THE BREACH
                </h2>

                <div className="space-y-5">
                  <p className="text-gray-700 leading-relaxed text-lg">
                    Assume one of your AI vendors or their subprocessors will be breached. Have a playbook ready.
                  </p>

                  <p className="text-gray-700 leading-relaxed text-lg">
                    <strong>Who reviews vendor breach disclosures?</strong> Assign an owner. When a Fireworks-style disclosure lands, someone needs to assess the impact within hours, not days.
                  </p>

                  <p className="text-gray-700 leading-relaxed text-lg">
                    <strong>How do you determine if your data was affected?</strong> Know what data you send to each vendor so you can quickly assess exposure.
                  </p>

                  <p className="text-gray-700 leading-relaxed text-lg">
                    <strong>What's your cutover plan?</strong> Can you switch AI providers if one is compromised? Notion cut traffic to Fireworks within a day. Could your company do the same?
                  </p>

                  <p className="text-gray-700 leading-relaxed text-lg">
                    <strong>How do you notify your own customers?</strong> If a vendor breach exposes your customers' data, you have your own disclosure obligations. Know the timeline and process before you need it.
                  </p>
                </div>
              </section>

              {/* CLOSING */}
              <section className="mb-10">
                <div className="bg-gradient-to-r from-sky-50 to-blue-50 border border-sky-200 rounded-xl p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">
                    THIS IS VENDOR RISK MANAGEMENT, NOT NEW
                  </h2>

                  <div className="space-y-4">
                    <p className="text-gray-800 leading-relaxed text-lg">
                      Everything in this guide is vendor risk management applied to a new category of vendor. The principles aren't different. The tools aren't different. What's different is that most companies haven't applied these principles to their AI tools yet.
                    </p>

                    <p className="text-gray-800 leading-relaxed text-lg">
                      Start with the inventory. Map the chain. Verify the claims. Set boundaries. Plan for failure.
                    </p>

                    <p className="text-gray-800 leading-relaxed text-lg">
                      <strong>Your AI supply chain is only as strong as the weakest link you've never evaluated.</strong>
                    </p>
                  </div>
                </div>
              </section>

              {/* AUTHOR BIO */}
              <section className="mb-4 border-t border-gray-200 pt-6">
                <p className="text-gray-600 leading-relaxed">
                  Farbod Fakhrai is the founder of Com-Sec, a cybersecurity and{" "}
                  <a
                    href="https://com-sec.io/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sky-700 font-semibold hover:underline"
                  >
                    compliance consulting firm
                  </a>{" "}
                  for startups and growth-stage companies.{" "}
                  <a
                    href="https://com-sec.io/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sky-700 hover:underline"
                  >
                    com-sec.io
                  </a>
                </p>
              </section>

            </div>
          </div>
        </article>

        {/* CTA */}
        <section className="pb-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-br from-sky-900 via-blue-800 to-slate-900 rounded-xl px-8 py-10 text-white text-center shadow-lg">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                Do you know who sits behind your AI tools?
              </h3>

              <p className="text-sky-200 text-lg mb-6 max-w-xl mx-auto leading-relaxed">
                Com-Sec helps startups map their AI supply chain, evaluate vendor risk, and build the breach playbook before it's needed.
              </p>

              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link
                  to="/contact"
                  className="bg-white text-sky-900 font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 transition"
                >
                  Schedule a Consultation →
                </Link>
                <Link
                  to="/services"
                  className="border border-white/40 text-white px-6 py-3 rounded-lg font-medium hover:bg-white hover:text-sky-900 transition"
                >
                  Explore Our Services
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* RELATED ARTICLES */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
              Related Articles
            </h2>

            <div className="grid md:grid-cols-3 gap-8">
              {relatedArticles.map((article, index) => (
                <Link key={index} to={article.link} className="group">
                  <div className="bg-white rounded-lg p-6 shadow-md hover:shadow-xl transition-shadow transform hover:scale-105 h-full flex flex-col">
                    <div className="text-4xl mb-4">{article.emoji}</div>

                    <span className="text-xs font-medium text-sky-700 bg-sky-50 px-2 py-1 rounded-full w-fit">
                      {article.category}
                    </span>

                    <h3 className="text-lg font-semibold text-gray-900 mt-4 mb-2 group-hover:text-sky-700 transition-colors">
                      {article.title}
                    </h3>

                    <p className="text-gray-600 text-sm flex-grow">
                      {article.excerpt}
                    </p>

                    <div className="mt-4 flex items-center text-sky-700 text-sm font-medium">
                      Read More
                      <ArrowRight className="ml-1 h-3 w-3 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}
