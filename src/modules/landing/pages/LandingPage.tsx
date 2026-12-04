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
import { Analytics } from "@vercel/analytics/react";
import { useEffect } from "react";

export default function LandingPage() {
    useEffect(() => {
        document.title = "PrismaFlow | Sistema Simples para Gestão de Óticas";
    }, []);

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
            <Analytics
                beforeSend={(event) => {
                    const path = new URL(event.url).pathname;
                    return path === "/" ? event : null;
                }}
            />
        </LandingLayout>
    );
}