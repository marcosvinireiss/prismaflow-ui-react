import * as React from "react";
import { Box, Drawer, List, Stack, Toolbar, Typography } from "@mui/material";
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
    const pathname = usePathname();
    const router = useRouter();
    const [active, setActive] = React.useState<string | null>(null);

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
            {/* Marca incorporada diretamente */}
            <Toolbar
                sx={{
                    minHeight: { xs: 64, sm: 64 },
                    px: 2.5,
                    borderBottom: "1px solid",
                    borderColor: "divider",
                }}
            >
                <Stack
                    direction="row"
                    alignItems="center"
                    spacing={1.25}
                    onClick={() => handleNavigate("/")}
                    sx={{ cursor: "pointer", userSelect: "none" }}
                >
                    <Box
                        sx={(theme) => ({
                            width: 30,
                            height: 30,
                            borderRadius: 1.5,
                            background: theme.palette.gradient?.prism ?? theme.palette.primary.main,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                        })}
                    >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                            <path
                                d="M12 3L21 19H3L12 3Z"
                                fill="#ffffff"
                                fillOpacity="0.92"
                            />
                        </svg>
                    </Box>

                    <Typography
                        variant="subtitle1"
                        fontWeight={700}
                        letterSpacing="-0.02em"
                        color="text.primary"
                    >
                        PrismaFlow
                    </Typography>
                </Stack>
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