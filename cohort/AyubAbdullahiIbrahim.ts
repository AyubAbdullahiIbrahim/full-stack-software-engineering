
interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Ayub Abdullahi Ibrahim",
  location: "Kenya",
  goals: [
    "Become a professional full-stack developer",
    "Master TypeScript and JavaScript",
    "Build professional web applications",
    "Improve my problem-solving skills"
  ],
  githubUrl: "https://github.com/YOUR-USERNAME"
};

function introduce(member: CohortMember): string {
  return `Hello! My name is ${member.name}, I am from ${member.location}, and my goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(member));
