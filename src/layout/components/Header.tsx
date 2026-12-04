import {
    AppBar,
    Toolbar,
    IconButton,
    Menu,
    MenuItem,
    Box,
    Tooltip,
    Avatar,
    Typography,
    Divider,
    Stack,
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { User, LogOut, Menu as MenuIcon, Sun, Moon, Building2, Building } from "lucide-react";
import useThemeMode from "@/context/theme/useThemeMode";
import { UserRoleLabels } from "@/modules/auth/types/auth";

type PFHeaderProps = {
    onToggleSidebar?: () => void;
};

export default function Header({ onToggleSidebar }: PFHeaderProps) {
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);

    const { user, useLogout } = useAuth();
    const { mode, toggleMode } = useThemeMode();

    const initial = user?.name ? user.name.charAt(0).toUpperCase() : "?";

    return (
        <AppBar
            position="sticky"
            elevation={0}
            sx={(theme) => ({
                bgcolor: alpha(theme.palette.background.default, 0.85),
                backdropFilter: "blur(8px)",
                borderBottom: "1px solid",
                borderColor: "divider",
                borderRadius: 0,
                color: "text.primary",
            })}
        >
            <Toolbar
                sx={{
                    minHeight: { xs: 64, sm: 64 },
                    px: { xs: 2, sm: 3 },
                    justifyContent: "space-between",
                    gap: 1.5,
                }}
            >
                {/* Botão hamburguer (mobile) */}
                <Box sx={{ display: { xs: "flex", md: "none" }, alignItems: "center" }}>
                    <IconButton
                        size="small"
                        onClick={onToggleSidebar}
                        aria-label="Abrir menu"
                        sx={{
                            border: "1px solid",
                            borderColor: "divider",
                            bgcolor: "background.paper",
                        }}
                    >
                        <MenuIcon size={18} />
                    </IconButton>
                </Box>

                {/* Espaço central (pode receber filial ativa futuramente) */}
                <Box sx={{ flexGrow: 1, display: "flex", alignItems: "center" }}>
                    {user?.branchName && (
                        <Stack
                            direction="row"
                            alignItems="center"
                            spacing={0.75}
                            sx={{
                                display: { xs: "none", sm: "flex" },
                                px: 1.25,
                                py: 0.5,
                                borderRadius: 1.5,
                                bgcolor: "action.hover",
                            }}
                        >
                            <Building size={14} style={{ opacity: 0.7 }} />
                            <Typography variant="caption" fontWeight={600} color="text.secondary">
                                {user.branchName}
                            </Typography>
                        </Stack>
                    )}
                </Box>

                {/* Ações à direita */}
                <Stack direction="row" alignItems="center" spacing={1.25}>
                    <Tooltip title={mode === "light" ? "Modo escuro" : "Modo claro"}>
                        <IconButton
                            size="small"
                            onClick={toggleMode}
                            aria-label="Alternar tema"
                            sx={{
                                width: 34,
                                height: 34,
                                border: "1px solid",
                                borderColor: "divider",
                                bgcolor: "background.paper",
                            }}
                        >
                            {mode === "dark" ? (
                                <Sun size={17} strokeWidth={1.9} />
                            ) : (
                                <Moon size={17} strokeWidth={1.9} />
                            )}
                        </IconButton>
                    </Tooltip>

                    <Tooltip title="Perfil do usuário">
                        <IconButton onClick={(e) => setAnchorEl(e.currentTarget)} sx={{ p: 0.25 }}>
                            <Avatar
                                sx={{
                                    width: 34,
                                    height: 34,
                                    bgcolor: "primary.dark",
                                    color: "#ffffff",
                                    fontSize: "0.85rem",
                                    fontWeight: 700,
                                }}
                            >
                                {initial}
                            </Avatar>
                        </IconButton>
                    </Tooltip>
                </Stack>

                {/* Menu de Perfil */}
                <Menu
                    anchorEl={anchorEl}
                    open={open}
                    onClose={() => setAnchorEl(null)}
                    anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                    transformOrigin={{ vertical: "top", horizontal: "right" }}
                    PaperProps={{
                        sx: {
                            mt: 1,
                            borderRadius: 2,
                            minWidth: 240,
                            border: "1px solid",
                            borderColor: "divider",
                        },
                    }}
                >
                    <Box sx={{ px: 2, py: 1.5 }}>
                        {user?.name && (
                            <Typography variant="subtitle2" fontWeight={700} noWrap>
                                {user.name}
                            </Typography>
                        )}

                        {user?.email && (
                            <Typography variant="caption" color="text.secondary" display="block" noWrap>
                                {user.email}
                            </Typography>
                        )}

                        {(user?.role || user?.tenantName || user?.branchName) && (
                            <>
                                <Divider sx={{ my: 1.25 }} />

                                <Stack spacing={0.5}>
                                    {user?.role && (
                                        <Typography variant="caption" color="text.secondary">
                                            <strong>Cargo:</strong> {UserRoleLabels[user.role]}
                                        </Typography>
                                    )}

                                    {user?.tenantName && (
                                        <Typography
                                            variant="caption"
                                            color="text.secondary"
                                            display="flex"
                                            alignItems="center"
                                            gap={0.75}
                                        >
                                            <Building2 size={13} /> {user.tenantName}
                                        </Typography>
                                    )}

                                    {user?.branchName && (
                                        <Typography
                                            variant="caption"
                                            color="text.secondary"
                                            display="flex"
                                            alignItems="center"
                                            gap={0.75}
                                        >
                                            <Building size={13} /> {user.branchName}
                                        </Typography>
                                    )}
                                </Stack>
                            </>
                        )}
                    </Box>

                    <Divider />

                    <Box sx={{ p: 0.75 }}>
                        <MenuItem
                            onClick={() => setAnchorEl(null)}
                            sx={{ borderRadius: 1.25, fontSize: "0.875rem", py: 1 }}
                        >
                            <User size={16} style={{ marginRight: 10 }} /> Ver perfil
                        </MenuItem>
                        <MenuItem
                            onClick={useLogout}
                            sx={{
                                borderRadius: 1.25,
                                fontSize: "0.875rem",
                                py: 1,
                                color: "error.main",
                            }}
                        >
                            <LogOut size={16} style={{ marginRight: 10 }} /> Sair
                        </MenuItem>
                    </Box>
                </Menu>
            </Toolbar>
        </AppBar>
    );
}