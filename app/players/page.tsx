"use client";

import { useMemo, useState } from "react";
import { Box, Text } from "@chakra-ui/react";
import { FaSortUp, FaSortDown, FaBullseye } from "react-icons/fa";
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable,
} from "@tanstack/react-table";
import type { Player } from "../models/player";
import styles from "../styles/sportsTable.module.css";

type PlayerWithPosition = Player & { position: number };

const initialPlayers: Player[] = [
  {
    nickname: "Sniper",
    firstName: "Alex",
    lastName: "Tremblay",
    points: 42,
    gamesPlayed: 18,
    wins: 12,
    losses: 6,
    bullseyes: 14,
    triples: 33,
  },
  {
    nickname: "Ghost",
    firstName: "Marc",
    lastName: "Lavoie",
    points: 55,
    gamesPlayed: 20,
    wins: 15,
    losses: 5,
    bullseyes: 22,
    triples: 41,
  },
  {
    nickname: "Viper",
    firstName: "Julie",
    lastName: "Roy",
    points: 37,
    gamesPlayed: 17,
    wins: 10,
    losses: 7,
    bullseyes: 9,
    triples: 28,
  },
];

export default function PlayersPage() {
  const [sorting, setSorting] = useState<SortingState>([
    { id: "points", desc: true },
  ]);

  const data: PlayerWithPosition[] = useMemo(() => {
    const sorted = [...initialPlayers].sort((a, b) => b.points - a.points);
    return sorted.map((p, index) => ({ ...p, position: index + 1 }));
  }, []);

  const columns = useMemo<ColumnDef<PlayerWithPosition>[]>(
    () => [
      {
        accessorKey: "position",
        header: "Position",
        cell: (info) => (
          <span className={styles.positionCell}>
            {info.getValue<number>()}
          </span>
        ),
      },
      {
        accessorKey: "nickname",
        header: "Joueur",
        cell: (info) => (
          <span className={styles.nicknameCell}>
            {info.getValue<string>()}
          </span>
        ),
      },
      {
        accessorKey: "points",
        header: "Points",
        cell: (info) => (
          <span className={styles.pointsCell}>
            {info.getValue<number>()}
          </span>
        ),
      },
      { accessorKey: "firstName", header: "Prénom" },
      { accessorKey: "lastName", header: "Nom" },
      { accessorKey: "gamesPlayed", header: "Parties" },
      {
        accessorKey: "wins",
        header: "Victoires",
        cell: (info) => (
          <span className={styles.winsCell}>
            {info.getValue<number>()}
          </span>
        ),
      },
      {
        accessorKey: "losses",
        header: "Défaites",
        cell: (info) => (
          <span className={styles.lossesCell}>
            {info.getValue<number>()}
          </span>
        ),
      },

      // 🎯 Bullseyes with icon
      {
        accessorKey: "bullseyes",
        header: () => (
          <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <FaBullseye /> Bullseyes
          </span>
        ),
      },

      // 🔄 Triples — plain text (badge removed)
      {
        accessorKey: "triples",
        header: "Triples",
      },
    ],
    []
  );

  const table = useReactTable<PlayerWithPosition>({
    data,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  return (
    <Box p={6}>
      <Text fontSize="3xl" fontWeight="bold" mb={6}>
        Classement
      </Text>

      <Box
        bg="gray.800"
        p={4}
        borderRadius="lg"
        overflowX="auto"
        maxW="100%"
        boxShadow="lg"
      >
        <table className={styles.table}>
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  const sorted = header.column.getIsSorted();
                  const colId = header.column.id;

                  const stickyClass =
                    colId === "position"
                      ? styles.stickyLeft1
                      : colId === "nickname"
                        ? styles.stickyLeft2
                        : "";

                  return (
                    <th
                      key={header.id}
                      className={`${styles.th} ${stickyClass}`}
                      onClick={header.column.getToggleSortingHandler()}
                    >
                      {flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                      <span className={styles.sortIcon}>
                        {sorted === "asc" && <FaSortUp />}
                        {sorted === "desc" && <FaSortDown />}
                      </span>
                    </th>
                  );
                })}
              </tr>
            ))}
          </thead>

          <tbody>
            {table.getRowModel().rows.map((row, i) => (
              <tr
                key={row.id}
                className={`${styles.row} ${i % 2 === 0 ? styles.rowEven : ""
                  }`}
              >
                {row.getVisibleCells().map((cell) => {
                  const colId = cell.column.id;

                  let className = styles.td;
                  if (colId === "position") {
                    className = `${styles.positionCell} ${styles.stickyLeft1}`;
                  } else if (colId === "nickname") {
                    className = `${styles.nicknameCell} ${styles.stickyLeft2}`;
                  } else if (colId === "points") {
                    className = styles.pointsCell;
                  } else if (colId === "wins") {
                    className = styles.winsCell;
                  } else if (colId === "losses") {
                    className = styles.lossesCell;
                  }

                  return (
                    <td key={cell.id} className={className}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </Box>
    </Box>
  );
}
