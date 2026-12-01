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

export default function BlackOctober() {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const shareData = {
      title: "Black October: What a Month of Infrastructure Failures Means for Your Business",
      text: "Microsoft 365, the FAA, and Workday all failed within 48 hours, in the middle of a wave of cyberattacks. Here's what it means for how your business plans for outages.",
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
    {
      title: "Zero Trust for Startups: What It Actually Means (Without the Enterprise BS)",
      excerpt:
        "Zero trust has become one of those terms that means everything and nothing. It doesn't require a seven-figure budget and a team of 20.",
      link: "/blog/zero-trust-for-startups-what-it-actually-means-without-the-enterprise-bs",
      category: "Security Architecture",
      emoji: "🔐",
    },
  ];

  return (
    <>
      <Helmet>
        <title>Black October: What a Month of Infrastructure Failures Means for Your Business</title>

        <meta
          name="description"
          content="Microsoft 365, the FAA, and Workday failed within days of each other. Here's how to build a one-page business continuity plan before the next outage."
        />

        <link
          rel="canonical"
          href="https://com-sec.io/blog/black-october-what-a-month-of-infrastructure-failures-means-for-your-business"
        />

        <meta
          property="og:title"
          content="Black October: What a Month of Infrastructure Failures Means for Your Business"
        />

        <meta
          property="og:description"
          content="Microsoft 365, the FAA, and Workday all failed within 48 hours, in the middle of a wave of cyberattacks. Here's what it means for how your business plans for outages."
        />

        <meta
          property="og:image"
          content="https://com-sec.io/images/blog-images/black-october-what-a-month-of-infrastructure-failures-means-for-your-business.png"
        />

        <meta
          property="og:url"
          content="https://com-sec.io/blog/black-october-what-a-month-of-infrastructure-failures-means-for-your-business"
        />

        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="Com-Sec" />
        <meta property="og:locale" content="en_US" />
        <meta property="article:author" content="Farbod Fakhrai" />
        <meta property="article:published_time" content="2026-12-01T00:00:00Z" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@comsec" />

        <meta
          name="twitter:title"
          content="Black October: What a Month of Infrastructure Failures Means for Your Business"
        />

        <meta
          name="twitter:description"
          content="Microsoft 365, the FAA, and Workday all failed within 48 hours, in the middle of a wave of cyberattacks. Here's what it means for how your business plans for outages."
        />

        <meta
          name="twitter:image"
          content="https://com-sec.io/images/blog-images/black-october-what-a-month-of-infrastructure-failures-means-for-your-business.png"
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
              Black October: What a Month of Infrastructure Failures Means for Your Business
            </h1>

            <p className="text-xl text-sky-100 mb-8 leading-relaxed">
              Microsoft 365, the FAA, and Workday all failed within 48 hours, in the middle of a wave of cyberattacks. Here's what it means for how your business plans for outages.
            </p>

            <div className="flex flex-wrap items-center gap-6 text-sky-200">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>December 1, 2026</span>
              </div>

              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>5 min read</span>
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
                src="/images/blog-images/black-october-what-a-month-of-infrastructure-failures-means-for-your-business.png"
                alt="Black October: What a Month of Infrastructure Failures Means for Your Business"
                className="rounded-xl shadow-md max-w-xl w-full h-auto"
              />
            </div>

            <div className="prose prose-lg max-w-none">

              {/* INTRO */}
              <section className="mb-10">
                <div className="space-y-5">
                  <p className="text-gray-700 leading-relaxed text-lg">
                    October and November 2026 broke things.
                  </p>

                  <p className="text-gray-700 leading-relaxed text-lg">
                    Microsoft 365 went down for 12 hours across 74 countries. The FAA grounded every flight in America for the second time since 9/11. Workday, the platform millions of companies use for payroll, went offline. Hundreds of organizations were hit by coordinated cyberattacks. North Korean hackers pulled off the largest cryptocurrency theft in history at $6.3 billion. And the Pentagon announced FORTRESS, a plan for every major US military base to operate for 90 days without outside power or supplies.
                  </p>

                  <p className="text-gray-700 leading-relaxed text-lg">
                    Some of these were cyberattacks. Some were technical failures. Some are still under investigation. The press is calling it "Black October."
                  </p>

                  <p className="text-gray-700 leading-relaxed text-lg">
                    But here's what matters for your business: <strong>the cause doesn't change the impact.</strong>
                  </p>
                </div>
              </section>

              {/* WHAT ACTUALLY HAPPENED */}
              <section className="mb-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  WHAT ACTUALLY HAPPENED
                </h2>

                <div className="space-y-5">
                  <p className="text-gray-700 leading-relaxed text-lg">
                    <strong>Microsoft 365 (November 12-13):</strong> Outlook, Teams, OneDrive, and Copilot went down for more than 12 hours. Microsoft attributed it to a defect in a July 2026 update for network gateway servers. Over 130,000 reports hit Downdetector. This was the third major M365 outage of 2026, following incidents in January and August.
                  </p>

                  <p className="text-gray-700 leading-relaxed text-lg">
                    <strong>FAA Ground Stop (November 13):</strong> The FAA halted all departing flights nationwide after a communications failure at Air Route Traffic Control Centers. The cause was traced to a copper-to-fiber upgrade at a communications node in Arkansas. Routers were flooded with over 1,000 connection attempts every four to five seconds, disrupting some radar feeds. The stop lasted about four hours. The FBI, NSA, CISA, and Defense Department all convened. No cyberattack was confirmed.
                  </p>

                  <p className="text-gray-700 leading-relaxed text-lg">
                    <strong>Workday (November 13-14):</strong> The HR and payroll platform went down after a problem surfaced during backup system testing.
                  </p>

                  <p className="text-gray-700 leading-relaxed text-lg">
                    <strong>Black October Cyberattacks:</strong> A wave of attacks hit the Federal Election Commission, Sony, John Deere, Oracle Health, the State Bank of India, and hundreds of other organizations. Hackers raised freezer temperatures at European facilities and US military bases, spoiling food. France blamed Iran.
                  </p>

                  <p className="text-gray-700 leading-relaxed text-lg">
                    <strong>Binance (October):</strong> North Korean hackers stole $6.3 billion in cryptocurrency in what the FBI called the largest crypto heist in history.
                  </p>
                </div>
              </section>

              {/* COINCIDENCE PROBLEM */}
              <section className="mb-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  THE COINCIDENCE PROBLEM
                </h2>

                <div className="space-y-5">
                  <p className="text-gray-700 leading-relaxed text-lg">
                    Were these events connected? Officially, no. The Microsoft outage was a software defect. The FAA failure was a router installation. The Workday outage was a backup test gone wrong.
                  </p>

                  <p className="text-gray-700 leading-relaxed text-lg">
                    But they happened within 48 hours of each other, during a month of active cyberattacks on critical infrastructure worldwide. The public reaction was predictable. Stranded travelers at airports told reporters they wondered whether it was all a coordinated attack.
                  </p>

                  <p className="text-gray-700 leading-relaxed text-lg">
                    The honest answer is that we don't know. What we do know is that it exposed how dependent every business is on a small number of infrastructure providers, and how few businesses have a plan for when those providers fail.
                  </p>
                </div>
              </section>

              {/* WHAT THIS MEANS FOR STARTUPS */}
              <section className="mb-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  WHAT THIS MEANS FOR STARTUPS
                </h2>

                <div className="space-y-5">
                  <p className="text-gray-700 leading-relaxed text-lg">
                    Most startups run entirely on cloud services. Email is Microsoft 365 or Google Workspace. Chat is Slack or Teams. Payroll is Workday, Gusto, or Rippling. Code lives on GitHub. Deployments run through AWS, GCP, or Azure.
                  </p>

                  <p className="text-gray-700 leading-relaxed text-lg">
                    When Microsoft went down, companies that ran exclusively on the M365 stack lost email, chat, file storage, and their AI assistant simultaneously. No backup communication channel. No offline access to critical documents. No way to coordinate a response.
                  </p>

                  <p className="text-gray-700 leading-relaxed text-lg">
                    That's not a hypothetical. That happened.
                  </p>
                </div>
              </section>

              {/* BUSINESS CONTINUITY CONVERSATION */}
              <section className="mb-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  THE BUSINESS CONTINUITY CONVERSATION
                </h2>

                <div className="space-y-5">
                  <p className="text-gray-700 leading-relaxed text-lg">
                    If you're pursuing{" "}
                    <Link
                      to="/soc2"
                      className="text-sky-700 font-semibold hover:underline"
                    >
                      SOC 2
                    </Link>{" "}
                    or{" "}
                    <Link
                      to="/iso27001"
                      className="text-sky-700 font-semibold hover:underline"
                    >
                      ISO 27001
                    </Link>
                    , you'll encounter business continuity planning requirements. Most companies treat this as a checkbox exercise. Write a document, file it somewhere, never look at it again.
                  </p>

                  <p className="text-gray-700 leading-relaxed text-lg">
                    Black October is the reason that approach fails.
                  </p>

                  <p className="text-gray-700 leading-relaxed text-lg">
                    Business continuity isn't about surviving a hurricane or an earthquake. It's about answering three questions:
                  </p>

                  <h3 className="text-xl font-semibold text-gray-900 pt-2">
                    1. How does our team communicate when our primary tools are down?
                  </h3>

                  <p className="text-gray-700 leading-relaxed text-lg">
                    If Slack and email go down at the same time, can your team still talk to each other? Do you have a backup channel that isn't dependent on the same provider? A simple group text thread or a Signal group is better than nothing.
                  </p>

                  <h3 className="text-xl font-semibold text-gray-900 pt-2">
                    2. Can we still serve our customers during a provider outage?
                  </h3>

                  <p className="text-gray-700 leading-relaxed text-lg">
                    If your cloud provider has a multi-hour outage, can your customers still use your product? Can they reach your support team? Do they know how to contact you through an alternate channel?
                  </p>

                  <h3 className="text-xl font-semibold text-gray-900 pt-2">
                    3. What critical processes break first?
                  </h3>

                  <p className="text-gray-700 leading-relaxed text-lg">
                    Payroll. Customer billing. Security monitoring. Incident response. Identify the processes that can't wait 12 hours and make sure they have a manual fallback.
                  </p>
                </div>
              </section>

              {/* ONE-PAGE PLAN */}
              <section className="mb-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  A ONE-PAGE PLAN IS BETTER THAN NO PLAN
                </h2>

                <div className="space-y-5">
                  <p className="text-gray-700 leading-relaxed text-lg">
                    You don't need a 50-page business continuity document. You need a one-page sheet that every employee can find that answers:
                  </p>

                  <ul className="list-disc pl-6 space-y-3 text-gray-700 text-lg">
                    <li>Who do we call first? (Phone numbers, not Slack handles)</li>
                    <li>How do we communicate if our tools are down? (Backup channel)</li>
                    <li>What do we tell our customers? (Pre-drafted status page message)</li>
                    <li>What processes need manual fallback? (Payroll, billing, monitoring)</li>
                    <li>Who makes decisions during an outage? (Incident commander)</li>
                  </ul>

                  <p className="text-gray-700 leading-relaxed text-lg">
                    Print it out. Put it in a shared Google Doc. Make sure new hires know where it is.
                  </p>
                </div>
              </section>

              {/* COMPETITIVE ADVANTAGE */}
              <section className="mb-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  THE COMPETITIVE ADVANTAGE
                </h2>

                <div className="space-y-5">
                  <p className="text-gray-700 leading-relaxed text-lg">
                    Here's the part most people miss. Business continuity planning isn't just about surviving outages. It's about winning deals.
                  </p>

                  <p className="text-gray-700 leading-relaxed text-lg">
                    Enterprise buyers ask about business continuity during security reviews. It's on the security questionnaire. It's in the SOC 2 report. If you can demonstrate a tested, documented plan, you close faster than the competitor who can't.
                  </p>

                  <p className="text-gray-700 leading-relaxed text-lg">
                    Companies that handled the Microsoft outage well, that had backup communication, that proactively notified customers, that kept operating, are now telling that story in sales conversations. That's the kind of proof point that closes deals.
                  </p>
                </div>
              </section>

              {/* STOP TREATING AS THEORETICAL */}
              <section className="mb-10">
                <div className="bg-gradient-to-r from-sky-50 to-blue-50 border border-sky-200 rounded-xl p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">
                    STOP TREATING THIS AS THEORETICAL
                  </h2>

                  <div className="space-y-4">
                    <p className="text-gray-800 leading-relaxed text-lg">
                      Black October proved that multiple critical services can fail in the same week. That's not a scenario to plan for someday. It already happened.
                    </p>

                    <p className="text-gray-800 leading-relaxed text-lg">
                      Take an hour this week. Write the one-page plan. Test it by turning off Slack for 30 minutes and seeing if your team can still coordinate. You'll learn more from that exercise than from any document you'll never read.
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
                Could your team keep working if your tools went down?
              </h3>

              <p className="text-sky-200 text-lg mb-6 max-w-xl mx-auto leading-relaxed">
                Com-Sec helps startups build practical business continuity plans that satisfy auditors and win enterprise deals.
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
