import React from "react";
import Support from "../components/support/Support";
import AppleSupportPage from "../components/support/AppleSupportPage";
import SupportPage from "../components/support/SupportPage";
import CardSection from "../components/support/CardSection";
import SafetySection from "../components/support/SafetySection";
import AdditionalInfo from "../components/support/AdditonalInfo";
import Footer from "../components/support/Footer";

export default function Supportpage() {
  return (
    <div>
      <Support />
      <AppleSupportPage />
      <SupportPage />
      <CardSection />
      <SafetySection />
      <AdditionalInfo />
      <Footer />
    </div>
  );
}
