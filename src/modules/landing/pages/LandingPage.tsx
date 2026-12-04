import { Box } from "@mui/material";
import LandingLayout from "../layout/LandingLayout";
import LandingNavbar from "../components/LandingNavbar";
import HeroSection from "../components/HeroSection";
import PainSolutionSection from "../components/PainSolutionSection";
import FeaturesSection from "../components/FeaturesSection";
import FoundersOfferFormSection from "../components/FoundersOfferFormSection";
import FaqSection from "../components/FaqSection";
import LandingFooter from "../components/LandingFooter";

export default function LandingPage() {
    return (
        <LandingLayout>
            <LandingNavbar />

            <Box component="main" sx={{ flexGrow: 1 }}>
                <HeroSection />
                <PainSolutionSection />
                <FeaturesSection />
                <FoundersOfferFormSection />
                <FaqSection />
            </Box>

            <LandingFooter />
        </LandingLayout>
    );
}