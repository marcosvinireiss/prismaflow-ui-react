import * as React from "react";
import { ListItemButton, ListItemIcon, ListItemText } from "@mui/material";
import { alpha } from "@mui/material/styles";
import * as LucideIcons from "lucide-react";
import type { NavChild } from "../Sidebar";

export type PFSidebarSubItemProps = {
    child: NavChild;
    active: string | null;
    setActive: (val: string) => void;
    onNavigate: (path: string) => void;
};

export default function SidebarSubItem({
    child,
    active,
    setActive,
    onNavigate,
}: PFSidebarSubItemProps) {
    const ChildIcon = LucideIcons[child.icon] as React.ElementType;
    const isChildActive = active === child.title;

    return (
        <ListItemButton
            onClick={() => {
                setActive(child.title);
                onNavigate(child.path);
            }}
            sx={(theme) => ({
                borderRadius: 1.5,
                px: 1.5,
                py: 0.75,
                color: isChildActive ? "primary.main" : "text.secondary",
                bgcolor: isChildActive
                    ? alpha(theme.palette.primary.main, 0.12)
                    : "transparent",
                transition: "background-color 0.15s ease, color 0.15s ease",
                "&:hover": {
                    bgcolor: isChildActive
                        ? alpha(theme.palette.primary.main, 0.16)
                        : theme.palette.action.hover,
                    color: isChildActive ? "primary.main" : "text.primary",
                },
            })}
        >
            <ListItemIcon sx={{ minWidth: 30, color: "inherit" }}>
                <ChildIcon size={16} strokeWidth={isChildActive ? 2.1 : 1.8} />
            </ListItemIcon>
            <ListItemText
                primary={child.title}
                primaryTypographyProps={{
                    variant: "body2",
                    fontWeight: isChildActive ? 600 : 400,
                    noWrap: true,
                }}
            />
        </ListItemButton>
    );
}