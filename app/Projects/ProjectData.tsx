import { ProjectId } from "../page";

export type Project = {
    id: number;
    displayName: string;
    name: ProjectId;
    description: string;
    author?: string;
    added: Date;
};

export const projects = [
  {
    id: 1,
    displayName: "Kalkulator ΔT",
    name: "CalculateTemperatureDelta" as ProjectId,
    description: "Kalkulator, obliczający deltę z T",
    author: "Michał Kierepa",
    added: new Date("2026-09-23")
  },
  {
    id: 2,
    displayName: "Kosmiczny unik",
    name: "ScratchCosmicDodger" as ProjectId,
    description: "Projekt w TurboWarp",
    author: "Michał Kierepa",
    added: new Date("2026-11-25")
  },
  {
    id: 3,
    displayName: "Generator geometrii",
    name: "ScratchGeometryGenerator" as ProjectId,
    description: "Projekt w TurboWarp",
    author: "Wojciech Łupina",
    added: new Date("2026-11-30")
  }
];