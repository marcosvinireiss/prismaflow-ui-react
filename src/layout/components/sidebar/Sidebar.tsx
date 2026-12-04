import * as React from "react";
import { Box, Drawer, List, Toolbar, Typography } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { usePathname } from "@/routes/hooks/use-pathname";
import { useRouter } from "@/routes/hooks";
import SidebarItem from "./components/SidebarItem";
import * as LucideIcons from "lucide-react";

export type LucideIconName = keyof typeof LucideIcons;

export type NavChild = {
    title: string;
    path: string;
    icon: LucideIconName;
};

export type NavItem = {
    title: string;
    path?: string;
    icon: LucideIconName;
    children?: NavChild[];
};

export type PFSidebarProps = {
    navData: NavItem[];
    openMobile?: boolean;
    onCloseMobile?: () => void;
};

export const SIDEBAR_WIDTH = 256;

export default function Sidebar({
    navData,
    openMobile,
    onCloseMobile,
}: PFSidebarProps) {
    const theme = useTheme();
    const pathname = usePathname();
    const router = useRouter();
    const [active, setActive] = React.useState<string | null>(null);
    const [imgError, setImgError] = React.useState(false);

    const logoSrc =
        theme.palette.mode === "dark"
            ? "/images/logo_prismaflow_dark.webp"
            : "/images/logo_prismaflow.webp";

    React.useEffect(() => {
        setImgError(false);
    }, [theme.palette.mode]);

    React.useEffect(() => {
        const current = findActiveByPath(navData, pathname);
        if (current) setActive(current);
    }, [pathname, navData]);

    const handleNavigate = (path: string) => {
        router.push(path);
        onCloseMobile?.();
    };

    const content = (
        <Box
            sx={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                bgcolor: "background.paper",
            }}
        >
            {/* Logo incorporada */}
            <Toolbar
                sx={{
                    minHeight: { xs: 64, sm: 64 },
                    px: 2.5,
                    justifyContent: "center",
                    borderBottom: "1px solid",
                    borderColor: "divider",
                }}
            >
                <Box
                    onClick={() => handleNavigate("/admin")}
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer",
                        userSelect: "none",
                    }}
                >
                    {!imgError ? (
                        <img
                            src={logoSrc}
                            alt="PrismaFlow"
                            style={{
                                width: 160,
                                height: 40,
                                objectFit: "contain",
                            }}
                            onError={() => setImgError(true)}
                        />
                    ) : (
                        <Typography
                            variant="h6"
                            fontWeight={700}
                            color="text.primary"
                        >
                            PrismaFlow
                        </Typography>
                    )}
                </Box>
            </Toolbar>

            {/* Navegação */}
            <Box
                sx={{
                    flexGrow: 1,
                    overflowY: "auto",
                    px: 1.5,
                    py: 2,
                }}
            >
                <List disablePadding sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
                    {navData.map((item) => (
                        <SidebarItem
                            key={item.title}
                            item={item}
                            active={active}
                            setActive={setActive}
                            onNavigate={handleNavigate}
                            isMobile={!!openMobile}
                            onCloseMobile={onCloseMobile}
                        />
                    ))}
                </List>
            </Box>
        </Box>
    );

    const drawerPaperSx = {
        width: SIDEBAR_WIDTH,
        boxSizing: "border-box",
        borderRight: "1px solid",
        borderColor: "divider",
        bgcolor: "background.paper",
        boxShadow: "none",
    };

    return (
        <>
            {/* Mobile */}
            <Drawer
                open={openMobile}
                onClose={onCloseMobile}
                variant="temporary"
                ModalProps={{ keepMounted: true }}
                sx={{
                    display: { xs: "block", md: "none" },
                    "& .MuiDrawer-paper": drawerPaperSx,
                }}
            >
                {content}
            </Drawer>

            {/* Desktop */}
            <Drawer
                variant="permanent"
                open
                sx={{
                    display: { xs: "none", md: "block" },
                    "& .MuiDrawer-paper": drawerPaperSx,
                }}
            >
                {content}
            </Drawer>
        </>
    );
}

function findActiveByPath(navData: NavItem[], path: string): string | null {
    for (const item of navData) {
        if (item.path === path) return item.title;
        if (item.children) {
            for (const child of item.children) {
                if (child.path === path) return child.title;
            }
        }
    }
    return null;
}