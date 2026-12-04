import * as React from "react";
import {
    Box,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Collapse,
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import * as LucideIcons from "lucide-react";
import { ChevronDown, ChevronRight } from "lucide-react";
import SidebarSubItem from "./SidebarSubItem";
import type { NavItem } from "../Sidebar";

export type PFSidebarItemProps = {
    item: NavItem;
    active: string | null;
    setActive: (val: string) => void;
    onNavigate: (path: string) => void;
    isMobile?: boolean;
    onCloseMobile?: () => void;
};

export default function SidebarItem({
    item,
    active,
    setActive,
    onNavigate,
    isMobile,
    onCloseMobile,
}: PFSidebarItemProps) {
    const Icon = LucideIcons[item.icon] as React.ElementType;
    const isDirectActive = active === item.title;
    const hasActiveChild = Boolean(
        item.children?.some((child) => child.title === active)
    );
    const isHighlighted = isDirectActive || hasActiveChild;

    const [open, setOpen] = React.useState(hasActiveChild);

    React.useEffect(() => {
        if (hasActiveChild) {
            setOpen(true);
        }
    }, [hasActiveChild]);

    const handleClick = () => {
        if (item.children) {
            setOpen((prev) => !prev);
        } else if (item.path) {
            setActive(item.title);
            onNavigate(item.path);
            if (isMobile && onCloseMobile) onCloseMobile();
        }
    };

    return (
        <>
            <ListItemButton
                onClick={handleClick}
                sx={(theme) => ({
                    borderRadius: 1.5,
                    px: 1.5,
                    py: 1,
                    color: isHighlighted ? "primary.main" : "text.secondary",
                    bgcolor: isDirectActive
                        ? alpha(theme.palette.primary.main, 0.12)
                        : hasActiveChild
                            ? alpha(theme.palette.primary.main, 0.05)
                            : "transparent",
                    transition: "background-color 0.15s ease, color 0.15s ease",
                    "&:hover": {
                        bgcolor: isDirectActive
                            ? alpha(theme.palette.primary.main, 0.16)
                            : theme.palette.action.hover,
                        color: isHighlighted ? "primary.main" : "text.primary",
                    },
                })}
            >
                <ListItemIcon sx={{ minWidth: 32, color: "inherit" }}>
                    <Icon size={18} strokeWidth={isHighlighted ? 2.1 : 1.8} />
                </ListItemIcon>

                <ListItemText
                    primary={item.title}
                    primaryTypographyProps={{
                        variant: "body2",
                        fontWeight: isHighlighted ? 600 : 500,
                        noWrap: true,
                    }}
                />

                {item.children && (
                    <Box
                        sx={{
                            ml: 1,
                            display: "flex",
                            alignItems: "center",
                            color: "text.secondary",
                        }}
                    >
                        {open ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                    </Box>
                )}
            </ListItemButton>

            {item.children && (
                <Collapse in={open} timeout="auto" unmountOnExit>
                    <Box
                        sx={{
                            pl: 2,
                            mt: 0.5,
                            display: "flex",
                            flexDirection: "column",
                            gap: 0.25,
                        }}
                    >
                        {item.children.map((child) => (
                            <SidebarSubItem
                                key={child.title}
                                child={child}
                                active={active}
                                setActive={setActive}
                                onNavigate={(path) => {
                                    onNavigate(path);
                                    if (isMobile && onCloseMobile) onCloseMobile();
                                }}
                            />
                        ))}
                    </Box>
                </Collapse>
            )}
        </>
    );
}