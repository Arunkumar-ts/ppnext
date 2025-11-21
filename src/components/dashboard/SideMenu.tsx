"use client";

import { ExpandLess, ExpandMore } from "@/style/icons";
import { Box, Collapse, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Typography } from "@mui/material";
import { useRouter } from "next/navigation";
import { useState } from "react";

interface MenuItems {
    text: string;
    icon?: React.ReactNode;
    path?: string;
    hasSubmenu?: boolean;
    submenu?: MenuItems[];
}

interface MenuItemComponentProps {
    item: MenuItems;
    location: any;
    inventoryMenuOpen: boolean;
    setInventoryMenuOpen: (open: boolean) => void;
    financialMenuOpen: boolean;
    setFinancialMenuOpen: (open: boolean) => void;
    level?: number;
}

export const MenuItemComponent: React.FC<MenuItemComponentProps> = ({
    item,
    location,
    inventoryMenuOpen,
    setInventoryMenuOpen,
    financialMenuOpen,
    setFinancialMenuOpen,
    level = 0,
}) => {
    const router = useRouter();
    const [open, setOpen] = useState(false);
    const isActive = item.path ? location === item.path : false;
    const isInventoryMenu = item.text === "Inventory Management";
    const isFinancialMenu = item.text === "Financial Management";

    let isMenuOpen = open;
    if (isInventoryMenu) {
        isMenuOpen = inventoryMenuOpen;
    } else if (isFinancialMenu) {
        isMenuOpen = financialMenuOpen;
    }

    const handleClick = () => {
        if (item.path && item.hasSubmenu) {
            router.push(item.path)
            if (isInventoryMenu) {
                setInventoryMenuOpen(!inventoryMenuOpen);
            } else if (isFinancialMenu) {
                setFinancialMenuOpen(!financialMenuOpen);
            } else {
                setOpen(!open);
            }
        } else if (item.hasSubmenu) {
            if (isInventoryMenu) {
                setInventoryMenuOpen(!inventoryMenuOpen);
            } else if (isFinancialMenu) {
                setFinancialMenuOpen(!financialMenuOpen);
            } else {
                setOpen(!open);
            }
        } else if (item.path) {
            router.push(item.path)
        }
    };

    const paddingLeft = 1 + level * 2;

    return (
        <>
            <ListItem disablePadding sx={{ mb: 0.5 }}>
                <ListItemButton
                    onClick={handleClick}
                    sx={{
                        borderRadius: 2,
                        mx: 1,
                        pl: paddingLeft,
                        py: 1.2,
                        backgroundColor: isActive
                            ? "rgba(102, 126, 234, 0.1)"
                            : "transparent",
                        color: isActive ? "#667eea" : level === 0 ? "#2d3748" : "#64748b",
                        "&:hover": {
                            backgroundColor: isActive
                                ? "rgba(102, 126, 234, 0.15)"
                                : "rgba(100, 116, 139, 0.08)",
                        },
                        transition: "all 0.2s ease-in-out",
                        minHeight: level === 0 ? 48 : 40,
                        boxShadow: level === 0 ? "0 1px 3px rgba(0,0,0,0.05)" : "none",
                        border: level === 0 ? "1px solid rgba(226, 232, 240, 0.8)" : "none",
                    }}
                >
                    {item.icon && (
                        <ListItemIcon
                            sx={{
                                color: "inherit",
                                minWidth: 36,
                                opacity: level === 0 ? 1 : 0.8,
                            }}
                        >
                            {item.icon}
                        </ListItemIcon>
                    )}
                    <ListItemText
                        primary={
                            <Typography
                                variant={level === 0 ? "body1" : "body2"}
                                sx={{
                                    fontWeight: isActive ? 600 : level === 0 ? 600 : 500,
                                    fontSize: level === 0 ? "0.95rem" : "0.875rem",
                                }}
                            >
                                {item.text}
                            </Typography>
                        }
                    />
                    {item.hasSubmenu && (
                        <Box sx={{ color: level === 0 ? "#667eea" : "inherit" }}>
                            {isMenuOpen ? <ExpandLess /> : <ExpandMore />}
                        </Box>
                    )}
                    {isActive && (
                        <Box
                            sx={{
                                width: 3,
                                height: 20,
                                backgroundColor: "#667eea",
                                borderRadius: 2,
                                ml: 1,
                            }}
                        />
                    )}
                </ListItemButton>
            </ListItem>

            {item.hasSubmenu && item.submenu && (
                <Collapse in={isMenuOpen} timeout="auto" unmountOnExit>
                    <List component="div" disablePadding>
                        {item.submenu.map((subItem) => (
                            <MenuItemComponent
                                key={subItem.text}
                                item={subItem}
                                location={location}
                                inventoryMenuOpen={inventoryMenuOpen}
                                setInventoryMenuOpen={setInventoryMenuOpen}
                                financialMenuOpen={financialMenuOpen}
                                setFinancialMenuOpen={setFinancialMenuOpen}
                                level={level + 1}
                            />
                        ))}
                    </List>
                </Collapse>
            )}
        </>
    );
};