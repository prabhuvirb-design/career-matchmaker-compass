export const INTERESTS = ["Technology", "Art & Design", "Helping People", "Business", "Science", "Writing", "Building Things", "Numbers & Data", "Nature", "Teaching"] as const;
export const SKILLS = ["Programming", "Math", "Communication", "Drawing", "Problem Solving", "Leadership", "Writing", "Research", "Empathy", "Statistics", "Public Speaking", "Organization", "Creativity", "Biology", "Physics"] as const;

export type Career = { name: string; blurb: string; interests: string[]; skills: string[] };

export const CAREERS: Career[] = [
  { name: "Software Engineer", blurb: "Design and build apps and systems.", interests: ["Technology", "Building Things"], skills: ["Programming", "Problem Solving", "Math"] },
  { name: "Data Scientist", blurb: "Turn data into insight and predictions.", interests: ["Numbers & Data", "Technology", "Science"], skills: ["Statistics", "Programming", "Research"] },
  { name: "UX Designer", blurb: "Shape how people experience products.", interests: ["Art & Design", "Technology", "Helping People"], skills: ["Creativity", "Empathy", "Drawing", "Communication"] },
  { name: "Graphic Designer", blurb: "Communicate ideas visually.", interests: ["Art & Design"], skills: ["Drawing", "Creativity", "Communication"] },
  { name: "Doctor", blurb: "Diagnose and treat patients.", interests: ["Helping People", "Science"], skills: ["Biology", "Empathy", "Problem Solving", "Research"] },
  { name: "Psychologist", blurb: "Support mental health and wellbeing.", interests: ["Helping People", "Science"], skills: ["Empathy", "Communication", "Research"] },
  { name: "Entrepreneur", blurb: "Start and grow your own venture.", interests: ["Business", "Building Things"], skills: ["Leadership", "Public Speaking", "Problem Solving", "Organization"] },
  { name: "Financial Analyst", blurb: "Guide investment and budget decisions.", interests: ["Business", "Numbers & Data"], skills: ["Math", "Statistics", "Organization"] },
  { name: "Journalist", blurb: "Investigate and tell true stories.", interests: ["Writing", "Helping People"], skills: ["Writing", "Research", "Communication"] },
  { name: "Mechanical Engineer", blurb: "Design machines and physical systems.", interests: ["Building Things", "Science"], skills: ["Physics", "Math", "Problem Solving"] },
  { name: "Environmental Scientist", blurb: "Protect ecosystems with research.", interests: ["Nature", "Science"], skills: ["Biology", "Research", "Statistics"] },
  { name: "Teacher", blurb: "Inspire and educate the next generation.", interests: ["Teaching", "Helping People"], skills: ["Communication", "Public Speaking", "Empathy", "Organization"] },
  { name: "Marketing Manager", blurb: "Bring products to the right people.", interests: ["Business", "Writing", "Art & Design"], skills: ["Communication", "Creativity", "Leadership"] },
  { name: "Architect", blurb: "Design buildings and spaces.", interests: ["Art & Design", "Building Things"], skills: ["Drawing", "Math", "Creativity", "Physics"] },
];

export function matchCareers(interests: string[], skills: string[]) {
  return CAREERS.map((c) => {
    const iHit = c.interests.filter((i) => interests.includes(i)).length / c.interests.length;
    const have = c.skills.filter((s) => skills.includes(s));
    const gap = c.skills.filter((s) => !skills.includes(s));
    const score = Math.round((iHit * 0.6 + (have.length / c.skills.length) * 0.4) * 100);
    return { ...c, score, have, gap };
  }).filter((c) => c.score > 0).sort((a, b) => b.score - a.score);
}
