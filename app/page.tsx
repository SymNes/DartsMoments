"use client";

import { Box, Text, Image, SimpleGrid, Flex, Button, Link } from "@chakra-ui/react";
import { FaArrowRight, FaCalendarAlt, FaListOl, FaUsers } from "react-icons/fa";
import { useMemo } from "react";

// Temporary sample data — replace with real data later
const players = [
  { nickname: "Ghost", points: 55 },
  { nickname: "Sniper", points: 42 },
  { nickname: "Viper", points: 37 },
];

export default function HomePage() {
  const top3 = useMemo(() => {
    return [...players].sort((a, b) => b.points - a.points).slice(0, 3);
  }, []);

  return (
    <Box p={6}>

      {/* HERO SECTION */}
      <Flex
        direction="column"
        align="center"
        textAlign="center"
        mb={12}
        gap={4}
      >
        <Image
          src="/logo_500.png"
          alt="League Logo"
          boxSize="160px"
          mb={4}
        />

        <Text fontSize="4xl" fontWeight="bold">
          Bienvenue à toutes les légendes
        </Text>

        <Text fontSize="lg" color="gray.300" maxW="600px">
          Suivez les classements, résultats et statistiques de la ligue.
        </Text>

        <Link href="/players">
          <Button bg="legend.red" color="legend.beige" px={7} py={4} _hover={{ bg: "#a6222d" }}>
            <Flex align="center" gap={2}>
              Voir le Classement
              <FaArrowRight />
            </Flex>
          </Button>


        </Link>
      </Flex>

      {/* MINI LEADERBOARD */}
      <Box
        bg="gray.800"
        p={6}
        borderRadius="lg"
        mb={10}
        boxShadow="lg"
      >
        <Text fontSize="2xl" fontWeight="bold" mb={4}>
          Top 3 — Classement Actuel
        </Text>

        {top3.map((player, index) => (
          <Flex
            key={player.nickname}
            justify="space-between"
            p={3}
            borderBottom={index < 2 ? "1px solid rgba(255,255,255,0.1)" : "none"}
          >
            <Text fontWeight="bold">{index + 1}. {player.nickname}</Text>
            <Text fontWeight="bold" color="blue.300">{player.points} pts</Text>
          </Flex>
        ))}
      </Box>

      {/* NEXT & LAST SOIRÉE */}
      <SimpleGrid columns={{ base: 1, md: 2 }} gap={6} mb={12}>

        {/* NEXT SOIRÉE */}
        <Box
          bg="gray.800"
          p={6}
          borderRadius="lg"
          boxShadow="lg"
        >
          <Flex align="center" gap={3} mb={3}>
            <FaCalendarAlt size={22} />
            <Text fontSize="xl" fontWeight="bold">Prochaine soirée</Text>
          </Flex>

          <Text fontSize="lg" mb={3}>
            Vendredi 23 janvier — 19h00
          </Text>

          <Link href="/calendrier">
            <Button bg="legend.red" color="legend.beige" px={7} py={4} _hover={{ bg: "#a6222d" }}>
              <Flex align="center" gap={2}>
                Voir le calendrier
                <FaArrowRight />
              </Flex>
            </Button>

          </Link>
        </Box>

        {/* LAST SOIRÉE RESULTS */}
        <Box
          bg="gray.800"
          p={6}
          borderRadius="lg"
          boxShadow="lg"
        >
          <Flex align="center" gap={3} mb={3}>
            <FaListOl size={22} />
            <Text fontSize="xl" fontWeight="bold">Résultats de la dernière soirée</Text>
          </Flex>

          <Text fontSize="lg" mb={3}>
            Consultez les performances et statistiques du dernier événement.
          </Text>

          <Link href="/resultats">
            <Button bg="legend.red" color="legend.beige" px={7} py={4} _hover={{ bg: "#a6222d" }}>
              <Flex align="center" gap={2}>
                Voir les résultats
                <FaArrowRight />
              </Flex>
            </Button>

          </Link>
        </Box>

      </SimpleGrid>

      {/* NAVIGATION CARDS */}
      <SimpleGrid columns={{ base: 1, md: 3 }} gap={6}>

        <Link href="/players">
          <Box
            bg="gray.800"
            p={6}
            borderRadius="lg"
            textAlign="center"
            cursor="pointer"
            transition="0.2s"
            _hover={{ bg: "gray.700" }}
          >
            <FaListOl size={32} style={{ margin: "0 auto 12px" }} />
            <Text fontSize="xl" fontWeight="bold">Classement</Text>
          </Box>
        </Link>

        <Link href="/calendrier">
          <Box
            bg="gray.800"
            p={6}
            borderRadius="lg"
            textAlign="center"
            cursor="pointer"
            transition="0.2s"
            _hover={{ bg: "gray.700" }}
          >
            <FaCalendarAlt size={32} style={{ margin: "0 auto 12px" }} />
            <Text fontSize="xl" fontWeight="bold">Calendrier</Text>
          </Box>
        </Link>

        <Link href="/joueurs">
          <Box
            bg="gray.800"
            p={6}
            borderRadius="lg"
            textAlign="center"
            cursor="pointer"
            transition="0.2s"
            _hover={{ bg: "gray.700" }}
          >
            <FaUsers size={32} style={{ margin: "0 auto 12px" }} />
            <Text fontSize="xl" fontWeight="bold">Joueurs</Text>
          </Box>
        </Link>

      </SimpleGrid>
    </Box>
  );
}
