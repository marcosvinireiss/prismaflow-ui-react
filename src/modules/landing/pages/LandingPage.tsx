import { Box } from "@mui/material";
import LandingLayout from "../layout/LandingLayout";
import LandingHeader from "../components/LandingHeader.tsx";
import HeroSection from "../components/hero-section/HeroSection.tsx";
import ManifestoSection from "../components/ManifestoSection.tsx";
import OfferSection from "../components/offer-section";
import FaqSection from "../components/FaqSection";
import FounderStorySection from "../components/FounderStorySection";
import FloatingWhatsAppButton from "../components/FloatingWhatsAppButton";
import LandingFooter from "../components/LandingFooter";
import { Analytics } from "@vercel/analytics/react";
import { useEffect } from "react";

export default function LandingPage() {
    useEffect(() => {
        document.title = "PrismaFlow | Sistema Simples para Gestão de Óticas";
    }, []);

    return (
        <LandingLayout>
            <LandingHeader />
            <Box component="main" sx={{ flexGrow: 1 }}>
                <HeroSection />
                <ManifestoSection />
                <OfferSection />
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