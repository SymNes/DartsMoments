"use client";

import {
  Box,
  Flex,
  Link,
  Heading,
  IconButton,
  useDisclosure,
} from "@chakra-ui/react";
import NextLink from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { HiMenu, HiX } from "react-icons/hi";

export default function NavBar() {
  const { open, onToggle } = useDisclosure();
  const pathname = usePathname();

  // Navigation items 
  const navItems = [
    { label: "Accueil", href: "/" },
    { label: "Classement", href: "/players" },
    { label: "Calendrier", href: "/schedule" },
    { label: "Résultats", href: "/results" },
    { label: "Actualités", href: "/news" },
    { label: "Règlements", href: "/rules" },
  ];

  // Shared link styles
  const linkStyles = {
    _hover: { color: "gray.300", textDecoration: "underline" },
    transition: "0.2s ease",
  };

  // Active link styles
  const activeStyles = {
    fontWeight: "bold",
    color: "gray.200",
    textDecoration: "underline",
  };

  return (
    <Box
      bg="gray.800"
      color="white"
      px={6}
      py={4}
      position="sticky"
      top={0}
      zIndex={1000}
    >
      {/* Top bar */}
      <Flex align="center" justify="space-between">
        {/* Logo + Title */}
        <Flex align="center" gap="0.75rem">
          <Box
            height="112px"
            width="112px"
            position="relative"
            mt="-72px"
            mb="-72px"
            ml="-32px"
          >
            <Image
              src="/logo_alt.png"
              alt="LDL Logo"
              fill
              style={{ objectFit: "contain" }}
            />
          </Box>

          <Heading size="md">Ligue des Légendes</Heading>
        </Flex>

        {/* Desktop menu */}
        <Flex
          gap="1.5rem"
          fontSize="lg"
          display={{ base: "none", sm: "flex" }}
        >
          {navItems.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                as={NextLink}
                href={item.href}
                {...linkStyles}
                {...(isActive ? activeStyles : {})}
              >
                {item.label}
              </Link>
            );
          })}
        </Flex>

        {/* Mobile hamburger button */}
        <IconButton
          aria-label="Toggle menu"
          display={{ base: "flex", sm: "none" }}
          onClick={onToggle}
          bg="gray.700"
          _hover={{ bg: "gray.600" }}
        >
          {open ? <HiX size={24} /> : <HiMenu size={24} />}
        </IconButton>
      </Flex>

      {/* Mobile dropdown menu */}
      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.2 }}
        >
          <Flex
            direction="column"
            align="flex-start"
            gap="1.25rem"
            mt={4}
            display={{ sm: "none" }}
          >
            {navItems.map((item) => {
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  as={NextLink}
                  href={item.href}
                  onClick={onToggle}
                  display="block"
                  {...linkStyles}
                  {...(isActive ? activeStyles : {})}
                >
                  {item.label}
                </Link>
              );
            })}
          </Flex>
        </motion.div>
      )}
    </Box>
  );
}
