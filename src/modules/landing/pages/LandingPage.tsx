import { Box } from "@mui/material";
import LandingLayout from "../layout/LandingLayout";
import LandingNavbar from "../components/LandingNavbar";
import HeroInteractiveSection from "../components/hero-interactive-section/HeroInteractiveSection.tsx";
import EditorialManifestoSection from "../components/EditorialManifestoSection";
import FoundersOfferFormSection from "../components/FoundersOfferFormSection";
import FaqSection from "../components/FaqSection";
import FounderStorySection from "../components/FounderStorySection";
import LandingFooter from "../components/LandingFooter";
import FloatingWhatsAppButton from "../components/FloatingWhatsAppButton";

export default function LandingPage() {
    return (
        <LandingLayout>
            <LandingNavbar />

            <Box component="main" sx={{ flexGrow: 1 }}>
                <HeroInteractiveSection />
                <EditorialManifestoSection />
                <FoundersOfferFormSection />
                <FaqSection />
                <FounderStorySection />
            </Box>

            <LandingFooter />
            <FloatingWhatsAppButton />
        </LandingLayout>
    );
}