import "./global.css";
import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation, Navigate } from "react-router-dom";
import { useEffect, Component, ErrorInfo, ReactNode } from "react";
import Index from "./pages/Index";
import CaseStudies from "./pages/CaseStudies";
import Services from "./pages/Services";
import Pricing from "./pages/Pricing";
import PricingOneTime from "./pages/PricingOneTime";
import PricingOngoing from "./pages/PricingOngoing";
import PricingCalculator from "./pages/PricingCalculator";
import About from "./pages/About";
import Testimonials from "./pages/Testimonials";
import Contact from "./pages/Contact";
import Partnerships from "./pages/Partnerships";
import Refer from "./pages/Refer";
import Products from "./pages/products/Products";
import ProductPage from "./pages/products/ProductPage";
import ShieldGrc from "./pages/products/ShieldGrc";

// Service Pages
// NEW 5-BUCKET SERVICES
import FractionalSecurityLeadership from "./pages/services/FractionalSecurityLeadership";
import ManagedSecurityServices from "./pages/services/ManagedSecurityServices";
import CompliancePrivacyGRC from "./pages/services/CompliancePrivacyGRC";
import AssessmentsAuditsOffensiveSecurity from "./pages/services/AssessmentsAuditsOffensiveSecurity";
import IncidentResponseResilience from "./pages/services/IncidentResponseResilience";

// OLD SERVICES
import Soc2Readiness from "./pages/services/Soc2Readiness";
import PenetrationTesting from "./pages/services/PenetrationTesting";
import ComplianceAuditReadiness from "./pages/services/ComplianceAuditReadiness";
import SocSupport from "./pages/services/SocSupport";


// Framework Pages
import Soc2Framework from "./pages/frameworks/Soc2";
import Iso27001 from "./pages/frameworks/Iso27001";
import Iso42001 from "./pages/services/Iso42001";
import { ServicePage } from "./components/service-page/ServicePage";
import { securityQuestionnairesPage, riskManagementPage, policiesProceduresPage, vendorRiskPage, securityAwarenessPage } from "./data/servicePages/vciso";
import { managedSecurityItPage, endpointDevicePage, identityAccessPage, vulnerabilityPatchPage, onboardingOffboardingPage, saasAssetPage, itSupportPage } from "./data/servicePages/managedSecurity";
import { webAppTestingPage, apiTestingPage, cloudReviewPage, desktopMobilePage, networkTestingPage, retestingPage, pentestReportsPage } from "./data/servicePages/penTesting";
import { aiGovernancePage, aiToolInventoryPage, aiAcceptableUsePage, aiVendorReviewsPage, aiRiskAssessmentsPage } from "./data/servicePages/aiGovernance";
import { ctoDevopsPage, auditReadyInfraPage, cloudHardeningPage, devsecopsPage, appInfraHardeningPage, technicalIrPage } from "./data/servicePages/ctoDevops";
import { internalAuditsPage } from "./data/servicePages/internalAudits";
import Hipaa from "./pages/frameworks/Hipaa";
import Hitrust from "./pages/frameworks/Hitrust";
import PciDss from "./pages/frameworks/PciDss";
import Nist from "./pages/frameworks/Nist";
import Gdpr from "./pages/frameworks/Gdpr";
import Cmmc from "./pages/frameworks/Cmmc";

// Resource Pages
import Blogs from "./pages/resources/Blogs";
import Approach from "./pages/resources/Approach";
import PhishingTest from "./pages/resources/PhishingTest";

// About Pages
import Company from "./pages/about/Company";
import Careers from "./pages/about/Careers";
import Team from "./pages/about/Team";

// Blog Pages
import Iso27001Guide from "./pages/resources/blog/Iso27001Guide";
import Soc2SmallCompanies from "./pages/resources/blog/Soc2SmallCompanies";
import MeetTeamJayush from "./pages/resources/blog/MeetTeamJayush";
import MeetTeamRojin from "./pages/resources/blog/MeetTeamRojin";
import PentestingComparison from "./pages/resources/blog/PentestingComparison";
import PrepareComplianceAudit from "./pages/resources/blog/PrepareComplianceAudit";
import WhatIsVciso from "./pages/resources/blog/WhatIsVciso";
import AiEthicsHealthcare from "./pages/resources/blog/AiEthicsHealthcare";
import HumanSideAiPatientSafety from "./pages/resources/blog/HumanSideAiPatientSafety";
import Soc2VsIso27001 from "./pages/resources/blog/Soc2VsIso27001";
import CybersecurityRoundupStartupsMay from "./pages/resources/blog/CybersecurityRoundupStartupsMay";
import SafeguardingDataSharingTechCompanies from "./pages/resources/blog/SafeguardingDataSharingTechCompanies";
import ContinuousMonitoringSecurityCompliance from "./pages/resources/blog/ContinuousMonitoringForSecurityAndCompliance";
import WebAppPenTestChecklist2026 from "./pages/resources/blog/WebAppPenTestChecklist2026";
import CaryHealthFirstClientStory from "./pages/resources/blog/CaryHealthFirstClientStory.tsx";

import NotFound from "./pages/NotFound";
import AiPenTestingHypeVsReality2026 from "./pages/resources/blog/AiPenTestingHypeVsReality2026";
import GlobalCyberReg2026 from "./pages/resources/blog/GlobalCyberReg2026";
import WhatIsCyberThreatIntelligence from "./pages/resources/blog/WhatIsCyberThreatIntelligence";
import WhatAreManagedSecurityComplianceServicesAndWhyAreTheyEssential from "./pages/resources/blog/WhatAreManagedSecurityComplianceServicesAndWhyAreTheyEssential";
import TransparencyAccuracyAccountabilityAiHealthcare from "./pages/resources/blog/TransparencyAccuracyAccountabilityAiHealthcare";
import Iso27001CertificationGuideRedirect from "./pages/resources/blog/Iso27001CertificationGuideRedirect";
import HowAiIsChangingItSecurityOperations2026 from "./pages/resources/blog/HowAiIsChangingItSecurityOperations2026";
import TwentyYearsOfCybersecurity2026 from "./pages/resources/blog/TwentyYearsOfCybersecurity2026";
import AiHealthPatientPrivacyConfidentiality2026 from "./pages/resources/blog/AiHealthPatientPrivacyConfidentiality2026";
import ComSecTrustedPartnerSoc2 from "./pages/resources/blog/ComSecTrustedPartnerSoc2";
import DifferentTypesOfComplianceAudits2026 from "./pages/resources/blog/DifferentTypesOfComplianceAudits2026";
import HitrustVsHipaaComparison from "./pages/resources/blog/HitrustVsHipaaComparison";
import HowAiAndAnalyticsImproveSecurityOperations from "./pages/resources/blog/HowAiAndAnalyticsImproveSecurityOperations";
import ComplianceVsSecurity2026 from "./pages/resources/blog/ComplianceVsSecurity2026";
import CybersecurityRoundupStartups2026 from "./pages/resources/blog/CybersecurityRoundupStartups2026";
import Soc2HitrustSimultaneousAudits2026 from "./pages/resources/blog/Soc2HitrustSimultaneousAudits2026";
import VitalImportanceHealthSecurity2026 from "./pages/resources/blog/VitalImportanceHealthSecurity2026";
import UnderstandingDifferencesVccoVciso from "./pages/resources/blog/UnderstandingDifferencesVccoVciso";
import CloudPenetrationTestingAwsAzureGcp2026 from "./pages/resources/blog/CloudPenetrationTestingAwsAzureGcp2026";
import LatestFtcGuidelinesSmbs2026 from "./pages/resources/blog/LatestFtcGuidelinesSmbs2026";
import HowToEngageAVciso2026 from "./pages/resources/blog/HowToEngageAVciso2026";
import Top10OnlineSafetyTips from "./pages/resources/blog/Top10OnlineSafetyTips";
import AutomatedVsManualPenetrationTesting2026 from "./pages/resources/blog/AutomatedVsManualPenetrationTesting2026";
import AgenticAiGovernanceHealthcare2026 from "./pages/resources/blog/AgenticAiGovernanceHealthcare2026";
import Soc2AuditChecklistGuide2026 from "./pages/resources/blog/Soc2auditchecklistguide2026";
import Soc2PreparationGuide2026 from "./pages/resources/blog/Soc2preparationguide2026";
import MythosHealthcareCybersecurityPart1 from "./pages/resources/blog/MythosHealthcareCybersecurityPart1";
import MythosHealthcareCybersecurityPart2 from "./pages/resources/blog/MythosHealthcareCybersecurityPart2.tsx";
import MythosComplianceAloneWontSaveYouPart3 from "./pages/resources/blog/MythosComplianceAloneWontSaveYouPart3.tsx";
import MythosChangedTheGamePart4 from "./pages/resources/blog/MythosChangedTheGamePart4.tsx";
import MythosChangedTheGamePart5 from "./pages/resources/blog/MythosChangedTheGamePart_5.tsx";
import DelvePartnershipBlog from "./pages/resources/blog/DelvePartnershipBlog";
import RipplingComplianceMarket from "./pages/resources/blog/RipplingComplianceMarketBlog.tsx";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfUse from "./pages/TermsOfUse";
import Soc2ComplianceServicesCalifornia from "./pages/resources/blog/Soc2ComplianceServicesCalifornia";
import AiGovernanceModelPart1 from "./pages/resources/blog/AiGovernanceModelPart1";
import OpenAiLaunchedDaybreak from "./pages/resources/blog/OpenAiLaunchedDaybreak";
import RollingOutAiRightWayPart1 from "./pages/resources/blog/RollingOutAiRightWayPart1";
import CoworkProblemPart2 from "./pages/resources/blog/CoworkProblemPart2";
import RollingOutAiRightWayPart3 from "./pages/resources/blog/RollingOutAiRightWayPart3";
import RollingOutAiRightWayPart4 from "./pages/resources/blog/RollingOutAiRightWayPart4";
import YourSoc2AuditorMattersMoreThanYourGrcPlatform from "./pages/resources/blog/YourSoc2AuditorMattersMoreThanYourGrcPlatform";
import Soc2IsSimplerThanYouThink from "./pages/resources/blog/Soc2IsSimplerThanYouThink";
import RollingOutAiRightWayPart5 from "./pages/resources/blog/RollingOutAiRightWayPart5";
import TheSecurityQuestionnaireIsASalesTool from "./pages/resources/blog/TheSecurityQuestionnaireIsASalesTool";
import HowToChooseASoc2Auditor from "./pages/resources/blog/HowToChooseASoc2Auditor";
import PentagonSuspendedCmmcPhase2 from "./pages/resources/blog/PentagonSuspendedCmmcPhase2";
import ImplementingAnAiGovernanceModelPart2 from "./pages/resources/blog/ImplementingAnAiGovernanceModelPart2";
import WhatFoundersGetWrongAboutHiringTheirFirstSecurityPerson from "./pages/resources/blog/WhatFoundersGetWrongAboutHiringTheirFirstSecurityPerson";
import ImplementingAnAiGovernanceModelPart3 from "./pages/resources/blog/ImplementingAnAiGovernanceModelPart3";
import Aiuc1TheComplianceFrameworkNobodysHeardOf from "./pages/resources/blog/Aiuc1TheComplianceFrameworkNobodysHeardOf";
import ImplementingAiGovernanceModelPart4 from "./pages/resources/blog/ImplementingAiGovernanceModelPart4";
import ImplementingAiGovernanceModelPart5 from "./pages/resources/blog/ImplementingAiGovernanceModelPart5";
import WhenTheCeoSaysNo from "./pages/resources/blog/WhenTheCeoSaysNo";
import ExpandingToTheEu from "./pages/resources/blog/ExpandingToTheEu";
import ThinkYoureTooSmallForSecurity from "./pages/resources/blog/ThinkYoureTooSmallForSecurity";
import InternalAuditsWhenYouNeedOne from "./pages/resources/blog/InternalAuditsWhenYouNeedOne";
import FirstThingWeLookAtInANewClient from "./pages/resources/blog/FirstThingWeLookAtInANewClient";
import WeUseAwsSoWereSecure from "./pages/resources/blog/WeUseAwsSoWereSecure";
import StopCallingEmployeesTheWeakestLink from "./pages/resources/blog/StopCallingEmployeesTheWeakestLink";
import YourMspIsNotYourSecurityTeam from "./pages/resources/blog/YourMspIsNotYourSecurityTeam";
import BeforeYouBuyAnotherSecurityTool from "./pages/resources/blog/BeforeYouBuyAnotherSecurityTool";
import YourFirstCallAfterASecurityIncident from "./pages/resources/blog/YourFirstCallAfterASecurityIncident";
import WhatAVcisoActuallyDoesDayToDay from "./pages/resources/blog/WhatAVcisoActuallyDoesDayToDay";
import ItSecurityAndComplianceUnderOneRoof from "./pages/resources/blog/ItSecurityAndComplianceUnderOneRoof";
import YouGotYourSoc2ThenYouStopped from "./pages/resources/blog/YouGotYourSoc2ThenYouStopped";
import YourSecurityPoliciesShouldntSoundLikeEveryoneElses from "./pages/resources/blog/YourSecurityPoliciesShouldntSoundLikeEveryoneElses";
import HowToRollOutMfaAndSso from "./pages/resources/blog/HowToRollOutMfaAndSso";
import What247SecurityMonitoringActuallyLooksLike from "./pages/resources/blog/What247SecurityMonitoringActuallyLooksLike";
import HitrustCertificationE1I1R2Explained from "./pages/resources/blog/HitrustCertificationE1I1R2Explained";
import IntroducingOurSecurityVulnerabilityResearchProgram from "./pages/resources/blog/IntroducingOurSecurityVulnerabilityResearchProgram";
import HowFractionalCisoBuildsStrategy from "./pages/resources/blog/HowFractionalCisoBuildsStrategy";
import TenStepsToBuildingAnEffectiveSecurityProgram from "./pages/resources/blog/TenStepsToBuildingAnEffectiveSecurityProgram";
import CybersecurityStrategyVsRoadmap from "./pages/resources/blog/CybersecurityStrategyVsRoadmap";
import WhySecurityAwarenessTrainingMatters from "./pages/resources/blog/WhySecurityAwarenessTrainingMatters";
import WhatDoesAFractionalCisoDo from "./pages/resources/blog/WhatDoesAFractionalCisoDo";
import SevenSignsYourBusinessNeedsFractionalSecurityLeadership from "./pages/resources/blog/SevenSignsYourBusinessNeedsFractionalSecurityLeadership";
import HipaaSecurityRuleOverhaul from "./pages/resources/blog/HipaaSecurityRuleOverhaul";
import ChangeHealthcareBreachLessons from "./pages/resources/blog/ChangeHealthcareBreachLessons";
import Q4ComplianceChecklist from "./pages/resources/blog/Q4ComplianceChecklist";
import AiAgentsSecurityBlindSpot from "./pages/resources/blog/AiAgentsSecurityBlindSpot";
import HealthcareBreaches2026 from "./pages/resources/blog/HealthcareBreaches2026";
import CyberInsuranceCarrierQuestions from "./pages/resources/blog/CyberInsuranceCarrierQuestions";
import HowToReportSecurityToYourBoard from "./pages/resources/blog/HowToReportSecurityToYourBoard";
import OpenSourceDependenciesSupplyChainRisk from "./pages/resources/blog/OpenSourceDependenciesSupplyChainRisk";
import WhiteHouseAiAccord from "./pages/resources/blog/WhiteHouseAiAccord";
import AicpaSoc2Updates from "./pages/resources/blog/AicpaSoc2Updates";
import ZeroTrustForStartups from "./pages/resources/blog/ZeroTrustForStartups";
import BusinessEmailCompromise from "./pages/resources/blog/BusinessEmailCompromise";
import SecurityPageSoc2 from "./pages/resources/blog/SecurityPageSoc2";
import BinanceHack from "./pages/resources/blog/BinanceHack";
import FireworksAiBreach from "./pages/resources/blog/FireworksAiBreach";
import ThirdPartyScriptHack from "./pages/resources/blog/ThirdPartyScriptHack";
import BlackOctober from "./pages/resources/blog/BlackOctober";
import AiEconomicsOfHacking from "./pages/resources/blog/AiEconomicsOfHacking";
import AiSupplyChainRisk from "./pages/resources/blog/AiSupplyChainRisk";
const queryClient = new QueryClient();

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
}

class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
  };

  public static getDerivedStateFromError(_: Error): State {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("React Error Boundary caught an error:", error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Something went wrong
            </h2>
            <p className="text-gray-600 mb-4">
              Please refresh the page to try again.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Refresh Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    // Menu items can point at a section (e.g. /ai-governance#approval-workflows): scroll to it once rendered.
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      const timer = window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 50);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

function CanonicalLink() {
  const location = useLocation();

  useEffect(() => {
    const SITE_URL = "https://com-sec.io";
    const canonicalUrl = `${SITE_URL}${location.pathname}`;

    let link = document.querySelector("link[rel='canonical']");
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.setAttribute("href", canonicalUrl);
  }, [location.pathname]);

  return null;
}

const App = () => (
  <ErrorBoundary>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <CanonicalLink />
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/case-studies" element={<CaseStudies />} />
              <Route path="/case-studies/:studyId" element={<CaseStudies />} />

              {/* Service & Pricing Routes */}
              <Route path="/services" element={<Services />} />
              <Route path="/pricing" element={<Pricing />} />
              <Route path="/pricing/one-time" element={<PricingOneTime />} />
              <Route path="/pricing/ongoing" element={<PricingOngoing />} />
              <Route path="/pricing/calculator" element={<PricingCalculator />} />

              {/* NEW 5-BUCKET SERVICES */}
              <Route path="/fractional-security-leadership" element={<FractionalSecurityLeadership />} />
              <Route path="/managed-security-services" element={<ManagedSecurityServices />} />
              <Route path="/compliance-privacy-grc" element={<CompliancePrivacyGRC />} />
              <Route path="/assessments-audits-offensive-security" element={<AssessmentsAuditsOffensiveSecurity />} />
              <Route path="/incident-response-resilience" element={<IncidentResponseResilience />} />

              {/* RESTORED LEGACY SERVICE ROUTES */}
              <Route path="/services/compliance-audit-service" element={<Navigate to="/compliance-audit-service" replace />} />
              <Route path="/services/compliance-audit-readiness" element={<Navigate to="/compliance-audit-service" replace />} />
              <Route path="/compliance-audit-readiness" element={<Navigate to="/compliance-audit-service" replace />} />
              <Route path="/compliance-audit-service" element={<ComplianceAuditReadiness />} />
              <Route path="/services/penetration-testing-services" element={<Navigate to="/penetration-testing-services" replace />} />
              <Route path="/services/soc-support" element={<Navigate to="/soc-support" replace />} />
              <Route path="/soc-support-monitoring-services" element={<Navigate to="/soc-support" replace />} />
              <Route path="/services/soc2-readiness" element={<Navigate to="/soc2-readiness" replace />} />
              <Route path="/penetration-testing-services" element={<PenetrationTesting />} />
              <Route path="/soc-support" element={<SocSupport />} />
              <Route path="/soc2-readiness" element={<Soc2Readiness />} />

              {/* Framework Routes — redirect /frameworks/* to canonical top-level URLs */}
              <Route path="/frameworks/soc2" element={<Navigate to="/soc2" replace />} />
              <Route path="/frameworks/iso27001" element={<Navigate to="/iso27001" replace />} />
              <Route path="/frameworks/hipaa" element={<Navigate to="/hipaa" replace />} />
              <Route path="/frameworks/hitrust" element={<Navigate to="/hitrust" replace />} />
              <Route path="/frameworks/pci-dss" element={<Navigate to="/pci-dss" replace />} />
              <Route path="/frameworks/nist" element={<Navigate to="/nist" replace />} />
              <Route path="/frameworks/gdpr" element={<Navigate to="/gdpr" replace />} />
              <Route path="/frameworks/cmmc" element={<Navigate to="/cmmc" replace />} />
              {/* Top-level Framework Routes (duplicates for new paths) */}
              <Route path="/soc2" element={<Soc2Framework />} />
              <Route path="/iso27001" element={<Iso27001 />} />
              <Route path="/hipaa" element={<Hipaa />} />
              <Route path="/hitrust" element={<Hitrust />} />
              <Route path="/pci-dss" element={<PciDss />} />
              <Route path="/nist" element={<Nist />} />
              <Route path="/gdpr" element={<Gdpr />} />
              <Route path="/cmmc" element={<Cmmc />} />
              <Route path="/iso42001" element={<Iso42001 />} />
              {/* Services menu pages (shared ServicePage template, content in client/data/servicePages) */}
              <Route path="/security-questionnaires" element={<ServicePage content={securityQuestionnairesPage} />} />
              <Route path="/risk-management" element={<ServicePage content={riskManagementPage} />} />
              <Route path="/policies-procedures" element={<ServicePage content={policiesProceduresPage} />} />
              <Route path="/vendor-risk-management" element={<ServicePage content={vendorRiskPage} />} />
              <Route path="/security-awareness-training" element={<ServicePage content={securityAwarenessPage} />} />
              <Route path="/managed-security-it" element={<ServicePage content={managedSecurityItPage} />} />
              <Route path="/endpoint-device-management" element={<ServicePage content={endpointDevicePage} />} />
              <Route path="/identity-access-management" element={<ServicePage content={identityAccessPage} />} />
              <Route path="/vulnerability-patch-management" element={<ServicePage content={vulnerabilityPatchPage} />} />
              <Route path="/employee-onboarding-offboarding" element={<ServicePage content={onboardingOffboardingPage} />} />
              <Route path="/saas-asset-management" element={<ServicePage content={saasAssetPage} />} />
              <Route path="/it-support" element={<ServicePage content={itSupportPage} />} />
              <Route path="/web-application-penetration-testing" element={<ServicePage content={webAppTestingPage} />} />
              <Route path="/api-security-testing" element={<ServicePage content={apiTestingPage} />} />
              <Route path="/cloud-security-review" element={<ServicePage content={cloudReviewPage} />} />
              <Route path="/mobile-desktop-app-testing" element={<ServicePage content={desktopMobilePage} />} />
              <Route path="/network-penetration-testing" element={<ServicePage content={networkTestingPage} />} />
              <Route path="/penetration-retesting" element={<ServicePage content={retestingPage} />} />
              <Route path="/penetration-test-reports" element={<ServicePage content={pentestReportsPage} />} />
              <Route path="/ai-governance" element={<ServicePage content={aiGovernancePage} />} />
              <Route path="/ai-tool-inventory" element={<ServicePage content={aiToolInventoryPage} />} />
              <Route path="/ai-acceptable-use-policy" element={<ServicePage content={aiAcceptableUsePage} />} />
              <Route path="/ai-vendor-reviews" element={<ServicePage content={aiVendorReviewsPage} />} />
              <Route path="/ai-risk-assessments" element={<ServicePage content={aiRiskAssessmentsPage} />} />
              <Route path="/cto-engineering-devops" element={<ServicePage content={ctoDevopsPage} />} />
              <Route path="/audit-ready-infrastructure" element={<ServicePage content={auditReadyInfraPage} />} />
              <Route path="/cloud-security-hardening" element={<ServicePage content={cloudHardeningPage} />} />
              <Route path="/devsecops" element={<ServicePage content={devsecopsPage} />} />
              <Route path="/application-infrastructure-hardening" element={<ServicePage content={appInfraHardeningPage} />} />
              <Route path="/technical-incident-response" element={<ServicePage content={technicalIrPage} />} />
              <Route path="/internal-audits" element={<ServicePage content={internalAuditsPage} />} />

              {/* Resource Routes */}
              <Route path="/resources/approach" element={<Approach />} />
              <Route path="/resources/phishing" element={<PhishingTest />} />
              <Route path="/blog" element={<Blogs />} />
              <Route path="/approach" element={<Approach />} />
              <Route path="/phishing" element={<PhishingTest />} />

              {/* About Routes */}
              <Route path="/about/company" element={<Navigate to="/company" replace />} />
              <Route path="/about/careers" element={<Careers />} />
              <Route path="/about/team" element={<Team />} />
              {/* Top-level About Routes (duplicates for new paths) */}
              <Route path="/company" element={<Company />} />
              <Route path="/careers" element={<Careers />} />
              <Route path="/team" element={<Team />} />

              {/* Top-level Blog Post Routes (duplicates for new paths) */}
              <Route
                path="/blog/iso-27001-certification-guide"
                element={
                  <Navigate
                    to="/blog/iso-27001-certification-guide-what-it-is-why-it-matters-and-how-to-get-compliant"
                    replace
                  />
                }
              />
              <Route path="/blog/why-soc-2-matterseven-if-youre-not-a-big-company" element={<Soc2SmallCompanies />} />
              <Route path="/blog/meet-team-jayush-chawla" element={<MeetTeamJayush />} />
              <Route path="/blog/meet-team-rojin-rezaei" element={<MeetTeamRojin />} />
              <Route path="/blog/difference-between-internal-vs-external-penetration-testing" element={<PentestingComparison />} />
              <Route path="/blog/how-to-prepare-for-a-compliance-audit-best-practices-and-strategies" element={<PrepareComplianceAudit />} />
              <Route path="/blog/internal-vs-external-penetration-testing" element={<Navigate to="/blog/difference-between-internal-vs-external-penetration-testing" replace />} />
              <Route path="/blog/prepare-compliance-audit-best-practices" element={<Navigate to="/blog/how-to-prepare-for-a-compliance-audit-best-practices-and-strategies" replace />} />
              <Route path="/blog/what-is-vciso-role-cybersecurity" element={<WhatIsVciso />} />
              <Route path="/blog/managed-security-compliance-services" element={<Navigate to="/blog/what-are-managed-security-compliance-services-and-why-are-they-essential" replace />} />
              <Route path="/blog/ai-ethics-healthcare-innovation" element={<AiEthicsHealthcare />} />
              <Route path="/blog/patient-confidentiality-ai-healthcare" element={<Navigate to="/" replace />} />
              <Route path="/blog/human-side-ai-patient-safety" element={<HumanSideAiPatientSafety />} />
              <Route path="/blog/how-to-prepare-for-soc2-2026" element={<Soc2PreparationGuide2026 />} />
              <Route
                path="/blog/soc2-vs-iso27001-comparison"
                element={
                  <Navigate
                    to="/blog/soc-2-vs-iso-27001-which-is-right-for-you"
                    replace
                  />
                }
              />
              <Route path="/blog/soc-2-vs-iso-27001-which-is-right-for-you" element={<Soc2VsIso27001 />} />
              <Route path="/blog/transparency-accuracy-ai-healthcare" element={<Navigate to="/blog/importance-of-transparency-accuracy-and-accountability" replace />} />
              <Route path="/blog/cybersecurity-roundup-startups-may" element={<CybersecurityRoundupStartupsMay />} />
              <Route path="/blog/caryhealth-first-client-story" element={<CaryHealthFirstClientStory />} />
              <Route path="/blog/security-compliance-health-companies" element={<Navigate to="/blog/the-vital-importance-of-security-and-compliance-for-health-companies-safeguarding-patient-data" replace />} />
              <Route path="/blog/safeguarding-data-sharing-tech-companies" element={<SafeguardingDataSharingTechCompanies />} />
              <Route path="/blog/safeguarding-data-sharing-mitigating-cybersecurity-risks-for-tech-companies-with-com-sec" element={<Navigate to="/blog/safeguarding-data-sharing-tech-companies" replace />} />
              <Route path="/blog/continuous-monitoring-security-compliance" element={<ContinuousMonitoringSecurityCompliance />}/>
              <Route path="/blog/web-application-penetration-testing-checklist-2025-edition" element={<WebAppPenTestChecklist2026 />}/>
              <Route path="/blog/the-role-of-ai-in-penetration-testing-hype-vs-reality" element={<AiPenTestingHypeVsReality2026 />} />
              <Route path="/blog/global-cybersecurity-regulations-in-2025-how-to-prepare-your-business" element={<GlobalCyberReg2026 />} />
              <Route path="/blog/what-is-cyber-threat-intelligence-amp-why-it-matters" element={<WhatIsCyberThreatIntelligence />} />
              <Route path="/blog/what-are-managed-security-compliance-services-and-why-are-they-essential" element={<WhatAreManagedSecurityComplianceServicesAndWhyAreTheyEssential />}/>
              <Route path="/blog/importance-of-transparency-accuracy-and-accountability" element={<TransparencyAccuracyAccountabilityAiHealthcare />}/>
              <Route path="/blog/iso-27001-certification-guide-what-it-is-why-it-matters-and-how-to-get-compliant" element={<Iso27001CertificationGuideRedirect />}/>
              <Route path="/blog/how-ai-is-changing-it-security-operations-in-2025" element={<HowAiIsChangingItSecurityOperations2026 />}/>
              <Route path="/blog/20-years-of-cybersecurity-a-journey-through-the-digital-age" element={<TwentyYearsOfCybersecurity2026 />} />
              <Route path="/blog/ai-health-companies-protect-patient-privacy-confidentiality-2026" element={<AiHealthPatientPrivacyConfidentiality2026 />}/>
              <Route path="/blog/ske1x11svuoro4joua1zfh7xvsupjr" element={ <Navigate to="/blog/ai-health-companies-protect-patient-privacy-confidentiality-2026" replace/>}/>
              <Route path="/blog/com-sec-your-trusted-partner-in-achieving-soc2-compliance" element={<ComSecTrustedPartnerSoc2 />} />
              <Route path="/blog/different-types-of-compliance-audits-complete-guide-for-2025" element={<DifferentTypesOfComplianceAudits2026 />} />
              <Route path="/blog/hitrust-vs-hipaa-which-is-right-for-my-organization" element={<HitrustVsHipaaComparison />} />
              <Route path="/blog/how-ai-and-analytics-improve-ongoing-security-operations" element={<HowAiAndAnalyticsImproveSecurityOperations />} />
              <Route path="/blog/compliance-vs-security-key-differences-why-both-matter-2026" element={<ComplianceVsSecurity2026 />} />
              <Route path="/blog/the-beginners-guide-to-meditation-ynfs2" element={<Navigate to="/blog/compliance-vs-security-key-differences-why-both-matter-2026" replace />} />
              <Route path="/blog/cybersecurity-roundup-key-trends-and-threats-for-startups-in-may" element={<CybersecurityRoundupStartups2026 />} />
              <Route path="/blog/the-pros-and-cons-of-undergoing-soc-2-type-ii-and-hitrust-audits-simultaneously" element={<Soc2HitrustSimultaneousAudits2026 />} />
              <Route path="/blog/the-vital-importance-of-security-and-compliance-for-health-companies-safeguarding-patient-data" element={<VitalImportanceHealthSecurity2026 />} />
              <Route path="/blog/understanding-the-differences-between-a-vcco-vs-vciso" element={<UnderstandingDifferencesVccoVciso />}/>
              <Route path="/blog/cloud-penetration-testing-how-to-secure-aws-azure-and-gcp-workloads-in-2025" element={<CloudPenetrationTestingAwsAzureGcp2026 />}/>
              <Route path="/blog/what-the-latest-ftc-guidelines-mean-for-smbs-in-2026" element={<LatestFtcGuidelinesSmbs2026 />}/>
              <Route path="/blog/the-order-of-operations-for-engaging-a-vciso-a-step-by-step-guide" element={<HowToEngageAVciso2026 />}/>
              <Route path="/blog/top-10-online-safety-tips" element={<Top10OnlineSafetyTips />} />
              <Route path="/blog/soc2-audit-checklist-2026" element={<Soc2AuditChecklistGuide2026 />} />
              <Route path="/blog/automated-vs-manual-penetration-testing-2026" element={<AutomatedVsManualPenetrationTesting2026 />} />
              <Route path="/blog/agentic-ai-governance-lifecycle-management-healthcare-2026" element={<AgenticAiGovernanceHealthcare2026 />} />
              <Route path="/blog/how-to-take-an-effective-mental-health-day-d73ep" element={<Navigate to="/blog/automated-vs-manual-penetration-testing-2026" replace />} />
              <Route path="/blog/mythos-changed-the-game-part-1" element={<MythosHealthcareCybersecurityPart1 />} />
              <Route path="/blog/mythos-changed-the-game-part-2" element={<MythosHealthcareCybersecurityPart2 />} />
              <Route path="/blog/mythos-compliance-alone-wont-save-you-part-3" element={<MythosComplianceAloneWontSaveYouPart3 />} />
              <Route path="/blog/mythos-changed-the-game-part-4" element={<MythosChangedTheGamePart4 />} />
              <Route path="/blog/mythos-changed-the-game-part-5" element={<MythosChangedTheGamePart5 />} />
              <Route path="/blog/rippling-entered-compliance-market" element={<RipplingComplianceMarket />} />
              <Route path="/blog/we-almost-partnered-with-delve" element={<DelvePartnershipBlog />} />
              <Route path="/blog/soc-2-compliance-services-california" element={<Soc2ComplianceServicesCalifornia />} />
              
              <Route path="/blog/implementing-an-ai-governance-model-part-1" element={<AiGovernanceModelPart1 />} />
              <Route path="/blog/openai-launched-daybreak" element={<OpenAiLaunchedDaybreak />} />
              <Route path="/blog/rolling-out-ai-the-right-way-part-1" element={<RollingOutAiRightWayPart1 />} />
              <Route path="/blog/the-cowork-problem-when-ai-gets-admin-access" element={<CoworkProblemPart2 />} />
              <Route path="/blog/rolling-out-ai-the-right-way-part-3" element={<RollingOutAiRightWayPart3 />} />
              <Route path="/blog/rolling-out-ai-the-right-way-part-4" element={<RollingOutAiRightWayPart4 />} />
              <Route path="/blog/your-soc-2-auditor-matters-more-than-your-grc-platform" element={<YourSoc2AuditorMattersMoreThanYourGrcPlatform />} />
              <Route path="/blog/soc-2-is-simpler-than-you-think" element={<Soc2IsSimplerThanYouThink />} />
              <Route path="/blog/rolling-out-ai-the-right-way-part-5" element={<RollingOutAiRightWayPart5 />} />
              <Route path="/blog/the-security-questionnaire-is-a-sales-tool-not-a-compliance-exercise" element={<TheSecurityQuestionnaireIsASalesTool />} />
              <Route path="/blog/how-to-choose-a-soc-2-auditor" element={<HowToChooseASoc2Auditor />} />
              <Route path="/blog/pentagon-suspended-cmmc-phase-2" element={<PentagonSuspendedCmmcPhase2 />} />
              <Route path="/blog/implementing-an-ai-governance-model-part-2" element={<ImplementingAnAiGovernanceModelPart2 />} />
              <Route path="/blog/what-founders-get-wrong-about-hiring-their-first-security-person" element={<WhatFoundersGetWrongAboutHiringTheirFirstSecurityPerson />} />
              <Route path="/blog/implementing-an-ai-governance-model-part-3" element={<ImplementingAnAiGovernanceModelPart3 />} />
              <Route path="/blog/aiuc-1-the-compliance-framework-nobodys-heard-of" element={<Aiuc1TheComplianceFrameworkNobodysHeardOf />} />
              <Route path="/blog/implementing-an-ai-governance-model-part-4" element={<ImplementingAiGovernanceModelPart4 />} />
              <Route path="/blog/implementing-an-ai-governance-model-part-5" element={<ImplementingAiGovernanceModelPart5 />} />
              <Route path="/blog/when-the-ceo-says-no-to-your-security-recommendation" element={<WhenTheCeoSaysNo />} />
              <Route path="/blog/expanding-to-the-eu-what-you-need-to-get-right" element={<ExpandingToTheEu />} />
              <Route path="/blog/think-youre-too-small-for-security-think-again" element={<ThinkYoureTooSmallForSecurity />} />
              <Route path="/blog/internal-audits-when-you-need-one-what-to-expect" element={<InternalAuditsWhenYouNeedOne />} />
              <Route path="/blog/first-thing-we-check-in-a-new-clients-environment" element={<FirstThingWeLookAtInANewClient />} />
              <Route path="/blog/we-use-aws-so-were-secure-no-youre-not" element={<WeUseAwsSoWereSecure />} />
              <Route path="/blog/stop-calling-employees-the-weakest-link" element={<StopCallingEmployeesTheWeakestLink />} />
              <Route path="/blog/your-msp-is-not-your-security-team" element={<YourMspIsNotYourSecurityTeam />} />
              <Route path="/blog/before-you-buy-another-security-tool-ask-this-one-question" element={<BeforeYouBuyAnotherSecurityTool />} />
              <Route path="/blog/your-first-call-after-a-security-incident-shouldnt-be-to-it" element={<YourFirstCallAfterASecurityIncident />} />
              <Route path="/blog/what-a-vciso-actually-does-day-to-day" element={<WhatAVcisoActuallyDoesDayToDay />} />
              <Route path="/blog/it-security-and-compliance-under-one-roof-why-it-matters" element={<ItSecurityAndComplianceUnderOneRoof />} />
              <Route path="/blog/you-got-your-soc-2-then-you-stopped" element={<YouGotYourSoc2ThenYouStopped />} />
              <Route path="/blog/your-security-policies-shouldnt-sound-like-everyone-elses" element={<YourSecurityPoliciesShouldntSoundLikeEveryoneElses />} />
              <Route path="/blog/how-to-roll-out-mfa-and-sso-without-losing-your-mind" element={<HowToRollOutMfaAndSso />} />
              <Route path="/blog/what-247-security-monitoring-actually-looks-like-for-a-small-company" element={<What247SecurityMonitoringActuallyLooksLike />} />
              <Route path="/blog/hitrust-certification-e1-i1-r2-explained" element={<HitrustCertificationE1I1R2Explained />} />
              <Route path="/blog/introducing-our-security-vulnerability-research-program" element={<IntroducingOurSecurityVulnerabilityResearchProgram />} />
              <Route path="/blog/how-a-fractional-ciso-builds-a-strong-cybersecurity-strategy" element={<HowFractionalCisoBuildsStrategy />} />
              <Route path="/blog/10-steps-to-building-an-effective-security-program" element={<TenStepsToBuildingAnEffectiveSecurityProgram />} />
              <Route path="/blog/cybersecurity-strategy-vs-cybersecurity-roadmap-whats-the-difference" element={<CybersecurityStrategyVsRoadmap />} />
              <Route path="/blog/why-security-awareness-training-matters-for-every-employee" element={<WhySecurityAwarenessTrainingMatters />} />
              <Route path="/blog/what-does-a-fractional-ciso-do-roles-and-responsibilities" element={<WhatDoesAFractionalCisoDo />} />
              <Route path="/blog/7-signs-your-business-needs-fractional-security-leadership" element={<SevenSignsYourBusinessNeedsFractionalSecurityLeadership />} />
              <Route path="/blog/the-hipaa-security-rule-is-getting-its-biggest-overhaul-in-20-years" element={<HipaaSecurityRuleOverhaul />} />
              <Route path="/blog/what-the-change-healthcare-breach-should-have-taught-every-health-tech-company" element={<ChangeHealthcareBreachLessons />} />
              <Route path="/blog/your-q4-compliance-planning-checklist-so-q1-isnt-a-scramble" element={<Q4ComplianceChecklist />} />
              <Route path="/blog/your-ai-agents-are-a-security-blind-spot-heres-why-that-matters" element={<AiAgentsSecurityBlindSpot />} />
              <Route path="/blog/healthcare-breaches-hit-281-in-the-first-half-of-2026" element={<HealthcareBreaches2026 />} />
              <Route path="/blog/what-your-cyber-insurance-carrier-is-about-to-ask-you-and-why-you-should-care" element={<CyberInsuranceCarrierQuestions />} />
              <Route path="/blog/how-to-report-security-to-your-board-without-putting-them-to-sleep" element={<HowToReportSecurityToYourBoard />} />
              <Route path="/blog/your-open-source-dependencies-are-someone-elses-weekend-project" element={<OpenSourceDependenciesSupplyChainRisk />} />
              <Route path="/blog/the-white-house-ai-accord-what-it-means-for-startups" element={<WhiteHouseAiAccord />} />
              <Route path="/blog/aicpa-soc-2-updates-whats-changing-and-what-it-means-for-you" element={<AicpaSoc2Updates />} />
              <Route path="/blog/zero-trust-for-startups" element={<ZeroTrustForStartups />} />
              <Route path="/blog/zero-trust-for-startups-what-it-actually-means-without-the-enterprise-bs" element={<ZeroTrustForStartups />} />
              <Route path="/blog/business-email-compromise-the-3-billion-problem-no-one-talks-about-enough" element={<BusinessEmailCompromise />} />
              <Route path="/blog/your-security-page-doesnt-close-deals-a-soc-2-report-does" element={<SecurityPageSoc2 />} />
              <Route path="/blog/the-binance-hack-what-businesses-can-learn-from-a-6-billion-theft" element={<BinanceHack />} />
              <Route path="/blog/one-breach-three-victims-the-fireworks-ai-supply-chain-attack" element={<FireworksAiBreach />} />
              <Route path="/blog/the-code-you-didnt-write-how-a-third-party-script-hack-hit-178-companies" element={<ThirdPartyScriptHack />} />
              <Route path="/blog/black-october-what-a-month-of-infrastructure-failures-means-for-your-business" element={<BlackOctober />} />
              <Route path="/blog/935-and-90-hours-ai-just-changed-the-economics-of-hacking" element={<AiEconomicsOfHacking />} />
              <Route path="/blog/your-ai-vendors-vendor-a-practical-guide-to-ai-supply-chain-risk" element={<AiSupplyChainRisk />} />

              <Route path="/testimonials" element={<Testimonials />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/partnerships" element={<Partnerships />} />
              <Route path="/refer" element={<Refer />} />
              <Route path="/products" element={<Products />} />
              <Route path="/products/shield-grc" element={<ShieldGrc />} />
              <Route path="/products/shield-learn" element={<ProductPage slug="shield-learn" />} />
              <Route path="/products/shield-pentest" element={<ProductPage slug="shield-pentest" />} />
              <Route path="/products/shield-endpoint" element={<ProductPage slug="shield-endpoint" />} />
              <Route path="/products/shield-ai" element={<ProductPage slug="shield-ai" />} />

              {/* ── 404 Fixes: high-traffic URLs → correct pages ── */}
              <Route path="/blog/what-is-a-vciso-understanding-the-role-and-how-it-supports-your-cybersecurity-goals" element={<Navigate to="/blog/what-is-vciso-role-cybersecurity" replace />} />
              <Route path="/blog/top-10-easy-online-safety-tips" element={<Navigate to="/blog/top-10-online-safety-tips" replace />} />
              <Route path="/blog/exercises-to-calm-your-anxious-thoughts-sfwzf" element={<Navigate to="/blog/soc-2-vs-iso-27001-which-is-right-for-you" replace />} />
              <Route path="/blog/meet-the-team-om-jadhav" element={<Navigate to="/blog/what-is-cyber-threat-intelligence-amp-why-it-matters" replace />} />
              <Route path="/subprocessor" element={<Navigate to="/" replace />} />
              <Route path="/team-2" element={<Navigate to="/team" replace />} />
              <Route path="/blog/meet-the-team-christian-manalaysay" element={<Navigate to="/blog/difference-between-internal-vs-external-penetration-testing" replace />} />
              <Route path="/blog/meet-the-team-rojin-razaei" element={<Navigate to="/blog/web-application-penetration-testing-checklist-2025-edition" replace />} />
              <Route path="/blog/how-changing-your-morning-routine-3ebxy" element={<Navigate to="/blog/safeguarding-data-sharing-tech-companies" replace />} />
              <Route path="/blog/2mqs32s8vm5h4kgpi5b5i42vbpvi7x" element={<Navigate to="/blog/global-cybersecurity-regulations-in-2025-how-to-prepare-your-business" replace />} />
              <Route path="/blog/n1wzdwe2eyn1sndkk8g2i7cb4ddska" element={<Navigate to="/blog/different-types-of-compliance-audits-complete-guide-for-2025" replace />} />
              <Route path="/blog/meet-the-team-jayush-chawla" element={<Navigate to="/blog/what-is-vciso-role-cybersecurity" replace />} />
              <Route path="/blog/meet-the-team-morgan-kovacs" element={<Navigate to="/blog/the-role-of-ai-in-penetration-testing-hype-vs-reality" replace />} />
              <Route path="/blog/meet-the-team-farbod-fakhrai" element={<Navigate to="/blog/how-to-prepare-for-a-compliance-audit-best-practices-and-strategies" replace />} />
              <Route path="/blog/ai-ethics-healthcare" element={<Navigate to="/blog/ai-health-companies-protect-patient-privacy-confidentiality-2026" replace />} />
              <Route path="/blog/compliance-vs-security-whats-the-deal" element={<Navigate to="/blog/compliance-vs-security-key-differences-why-both-matter-2026" replace />} />
              <Route path="/blogs" element={<Navigate to="/blog" replace />} />
              <Route path="/resources/blogs" element={<Navigate to="/blog" replace />} />
              {/* ── 404 Fixes: dead pages → home ── */}
              <Route path="/blog/ai-and-ethics-in-healthcare-innovation" element={<Navigate to="/" replace />} />
              <Route path="/blog/developing-policies-and-procedures-that-are-actually-followed-how-a-vciso-can-help" element={<Navigate to="/" replace />} />
              <Route path="/blog/what-can-a-fractional-chief-compliance-officer-help-with" element={<Navigate to="/" replace />} />
              <Route path="/blog/best-practices-for-maintaining-patient-confidentiality-in-ai-driven-healthcare" element={<Navigate to="/" replace />} />
              <Route path="/blog/the-human-side-of-ai-prioritizing-patient-safety-in-healthcare-innovation" element={<Navigate to="/" replace />} />
              <Route path="/blog/understanding-the-distinction-between-automated-and-manual-penetration-testing" element={<Navigate to="/" replace />} />
              <Route path="/blog/comsec-trusted-partner-soc2" element={<Navigate to="/" replace />} />
              <Route path="/blog/20-years-cybersecurity-journey" element={<Navigate to="/" replace />} />
              <Route path="/blog/why-soc2-matters-small-companies" element={<Navigate to="/" replace />} />

              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms-of-use" element={<TermsOfUse />} />

              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </ErrorBoundary>
);

// Ensure single root creation
const container = document.getElementById("root")!;
let root: any;

// Check if root already exists (for HMR)
if (!container._reactRootContainer) {
  root = createRoot(container);
  container._reactRootContainer = root;
} else {
  root = container._reactRootContainer;
}

root.render(<App />);
