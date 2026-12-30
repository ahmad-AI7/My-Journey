// Everything you are likely to edit lives in this file.
// Sections with an empty list or empty value stay hidden on the page.

export type Milestone = { place: string; title: string; detail: string; years?: string; scene: number };
export type Project = { title: string; summary: string; url?: string; tools?: string[] };

export const site = {
  name: "Syeda",
  description:
    "An animated 3D journey from a village in Haripur, through school and college in Islamabad, to a computer science degree at Air University.",

  // "scene" is the moment in the film that the entry opens.
  milestones: [
    { place: "Haripur", title: "Hometown", detail: "My village, and my first year or two of school.", scene: 0 },
    { place: "Islamabad", title: "Jinnah Public School", detail: "Junior nursery to Class 2, in Sector I-10/1.", scene: 2.38 },
    { place: "Islamabad", title: "IMCB F-7/3", detail: "Class 3 to Class 10. Matric.", years: "2016 to 2018", scene: 3.91 },
    { place: "Islamabad", title: "Punjab College", detail: "Pre-engineering, at the Blue Area campus.", years: "2018 to 2020", scene: 5.14 },
    { place: "Kamra", title: "Air University", detail: "BS Computer Science, Aerospace and Aviation Campus.", years: "2020 to 2024", scene: 6.69 },
  ] as Milestone[],

  // Example: { title: "Project name", summary: "What it does.", url: "https://…", tools: ["Next.js"] }
  projects: [] as Project[],

  // Example: ["TypeScript", "Python"]
  skills: [] as string[],

  // Add only what you want strangers to see.
  contact: { email: "", github: "", linkedin: "" },
};
