import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import { ClerkProvider, RedirectToSignIn, RedirectToSignUp } from '@clerk/clerk-react';

import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import RequireAuth from './components/shared/RequireAuth';
import RequireAdmin from './components/shared/RequireAdmin';
import SuperAdmin from './pages/protected/SuperAdmin';
import Home from './pages/public/Home';
import Features from './pages/public/Features';
import TeamSlider from './pages/public/TeamSlider';
import Workflow from './pages/public/Workflow';
import SimplifySection from './pages/public/SimplifySection';
import Pricing from './pages/public/Pricing';
import InspirationStories from './pages/public/InspirationStories';
import FaqSection from './pages/public/FaqSection';
import CandidateApply from './pages/public/CandidateApply';
import Contact from './pages/public/Contact';
import CaseStudy from './pages/public/CaseStudy';
import AboutUs from './pages/public/AboutUs';
import PrivacyPolicy from './pages/public/PrivacyPolicy';
import TermsOfService from './pages/public/TermsOfService';

import AICandidates from './pages/protected/AICandidates';
import Onboarding from './pages/protected/Onboarding';
import Dashboard from './pages/protected/Dashboard';
import CreateJob from './pages/protected/CreateJob';
import ManageJobs from './pages/protected/ManageJobs';
import JobDetails from './pages/protected/JobDetails';
import Billing from './pages/protected/Billing';
import Settings from './pages/protected/Settings';

const clerkPubKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

if (!clerkPubKey) {
  throw new Error("Missing Publishable Key. Check your .env file.");
}

function PublicLayout() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] text-zinc-900 flex flex-col">
      <Navbar />
      <main className="grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

function PublicLandingPage() {
  return (
    <>
      <Home />
      <Features />
      <TeamSlider />
      <Workflow />
      <SimplifySection />
      <Pricing />
      <InspirationStories />
      <FaqSection />
    </>
  );
}

export default function App() {
  return (
    <ClerkProvider
      publishableKey={clerkPubKey}
      // Jab Clerk portal par login success ho jaye, toh user kahan wapas aaye:
      signInFallbackRedirectUrl="/onboarding"
      signUpFallbackRedirectUrl="/onboarding"
    >
      <Router>
        <Routes>

          {/* PUBLIC ROUTES */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<PublicLandingPage />} />
            <Route path="/apply/:jobId" element={<CandidateApply />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/case-study" element={<CaseStudy />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<TermsOfService />} />
          </Route>

          {/* CLERK HOSTED PORTAL REDIRECTS */}
          {/* Ye lines aapke purane buttons ko safely Clerk portal par bhej dengi */}
          <Route path="/sign-in" element={<RedirectToSignIn />} />
          <Route path="/sign-up" element={<RedirectToSignUp />} />

          {/* PROTECTED ROUTES */}
          <Route path="/onboarding" element={<RequireAuth><Onboarding /></RequireAuth>} />
          <Route path="/dashboard" element={<RequireAuth><Dashboard /></RequireAuth>} />
          <Route path="/dashboard/jobs" element={<RequireAuth><ManageJobs /></RequireAuth>} />
          <Route path="/dashboard/create-job" element={<RequireAuth><CreateJob /></RequireAuth>} />
          <Route path="/dashboard/job/:id" element={<RequireAuth><JobDetails /></RequireAuth>} />
          <Route path="/dashboard/candidates" element={<RequireAuth><AICandidates /></RequireAuth>} />
          <Route path="/dashboard/billing" element={<RequireAuth><Billing /></RequireAuth>} />
          {/* SUPER ADMIN ROUTE */}
          <Route path="/super-admin" element={<RequireAdmin><SuperAdmin /></RequireAdmin>} />
          <Route path="/dashboard/settings" element={<RequireAuth><Settings /></RequireAuth>} />

        </Routes>
      </Router>
    </ClerkProvider>
  );
}