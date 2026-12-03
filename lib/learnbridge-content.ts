export type TopicId = "fractions" | "algebra" | "percentages"

export type QuizQuestion = {
  prompt: string
  options: string[]
  answerIndex: number
  explanation: string
}

export const LEARNING_TOPICS: {
  id: TopicId
  title: string
  description: string
  focus: string
}[] = [
  {
    id: "fractions",
    title: "Fractions",
    description: "Parts, equivalents and everyday sharing",
    focus: "A five-question check",
  },
  {
    id: "algebra",
    title: "Basic algebra",
    description: "Patterns, expressions and finding unknowns",
    focus: "A five-question check",
  },
  {
    id: "percentages",
    title: "Percentages",
    description: "Percent, discounts and simple comparisons",
    focus: "A five-question check",
  },
]

export const QUIZ_BANK: Record<TopicId, QuizQuestion[]> = {
  fractions: [
    {
      prompt: "What is 3/4 + 1/8?",
      options: ["4/12", "7/8", "1", "5/8"],
      answerIndex: 1,
      explanation:
        "Change 3/4 into eighths: 3/4 = 6/8. Then add 6/8 + 1/8 = 7/8.",
    },
    {
      prompt: "What is 2/3 of 18?",
      options: ["6", "9", "12", "15"],
      answerIndex: 2,
      explanation:
        "First find one third: 18 ÷ 3 = 6. Two thirds is 2 × 6 = 12.",
    },
    {
      prompt: "Which fraction is equivalent to 4/6?",
      options: ["2/3", "1/3", "3/4", "4/12"],
      answerIndex: 0,
      explanation:
        "Divide the numerator and denominator by 2: 4/6 = 2/3. Both fractions name the same amount.",
    },
    {
      prompt: "What is 15/20 in its simplest form?",
      options: ["5/10", "3/4", "4/5", "2/3"],
      answerIndex: 1,
      explanation:
        "Divide the top and bottom by their greatest common factor, 5: 15/20 = 3/4.",
    },
    {
      prompt: "Which is greater: 5/8 or 1/2?",
      options: ["1/2", "They are equal", "5/8", "There is not enough information"],
      answerIndex: 2,
      explanation:
        "Write 1/2 as 4/8. Since 5/8 is greater than 4/8, 5/8 is the larger fraction.",
    },
  ],
  algebra: [
    {
      prompt: "Solve: 3x + 4 = 19",
      options: ["x = 3", "x = 5", "x = 7", "x = 15"],
      answerIndex: 1,
      explanation:
        "Subtract 4 from both sides to get 3x = 15. Then divide by 3, so x = 5.",
    },
    {
      prompt: "If a = 4, what is 2a + 3?",
      options: ["8", "9", "11", "14"],
      answerIndex: 2,
      explanation:
        "Replace a with 4: 2 × 4 + 3 = 8 + 3 = 11.",
    },
    {
      prompt: "Which expression is equal to 3(x + 2)?",
      options: ["3x + 2", "3x + 6", "x + 6", "5x"],
      answerIndex: 1,
      explanation:
        "Multiply 3 by each term inside the bracket: 3 × x + 3 × 2 = 3x + 6.",
    },
    {
      prompt: "Simplify: 12y ÷ 4",
      options: ["3y", "8y", "12y", "3 + y"],
      answerIndex: 0,
      explanation:
        "Divide the number part by 4 and keep the variable: 12y ÷ 4 = 3y.",
    },
    {
      prompt: "Solve: 2x + 5 = 13",
      options: ["x = 3", "x = 4", "x = 8", "x = 9"],
      answerIndex: 1,
      explanation:
        "Subtract 5 from both sides: 2x = 8. Divide by 2, so x = 4.",
    },
  ],
  percentages: [
    {
      prompt: "What is 25% of 80?",
      options: ["10", "20", "25", "40"],
      answerIndex: 1,
      explanation:
        "25% is one quarter. One quarter of 80 is 80 ÷ 4 = 20.",
    },
    {
      prompt: "What is 10% of ₦2,500?",
      options: ["₦25", "₦125", "₦250", "₦2,250"],
      answerIndex: 2,
      explanation:
        "10% means one tenth. Divide ₦2,500 by 10 to get ₦250.",
    },
    {
      prompt: "60 out of 100 is what percentage?",
      options: ["6%", "40%", "60%", "100%"],
      answerIndex: 2,
      explanation:
        "A percentage is a number out of 100. 60 out of 100 is 60%.",
    },
    {
      prompt: "A ₦4,000 item has a 10% discount. What is the new price?",
      options: ["₦3,400", "₦3,600", "₦3,900", "₦4,100"],
      answerIndex: 1,
      explanation:
        "10% of ₦4,000 is ₦400. Subtract the discount: ₦4,000 − ₦400 = ₦3,600.",
    },
    {
      prompt: "Which fraction is equal to 75%?",
      options: ["1/4", "1/2", "2/3", "3/4"],
      answerIndex: 3,
      explanation:
        "75% = 75/100. Divide the top and bottom by 25 to get 3/4.",
    },
  ],
}

export const CAREER_SUBJECTS = [
  "Mathematics",
  "Basic Science",
  "ICT",
  "English & Creative Arts",
  "Social Studies",
] as const

export const CAREER_INTERESTS = [
  { id: "puzzles", label: "Solving puzzles", detail: "I like finding patterns or answers." },
  { id: "helping", label: "Helping people", detail: "I enjoy listening, teaching or caring." },
  { id: "building", label: "Building or fixing things", detail: "I like making ideas work in real life." },
  { id: "creating", label: "Creating art or stories", detail: "I enjoy drawing, designing or writing." },
  { id: "nature", label: "Working with nature", detail: "I am curious about plants, animals or the environment." },
  { id: "organising", label: "Organising a team", detail: "I like planning, sharing ideas or starting projects." },
] as const

export const CAREER_ASPIRATIONS = [
  { id: "health", label: "Support health and wellbeing" },
  { id: "tools", label: "Build useful things" },
  { id: "stories", label: "Share creative ideas" },
  { id: "food", label: "Help food and nature thrive" },
  { id: "learning", label: "Make learning easier" },
  { id: "community", label: "Grow a project or community" },
] as const

export type CareerInterestId = (typeof CAREER_INTERESTS)[number]["id"]
export type CareerAspirationId = (typeof CAREER_ASPIRATIONS)[number]["id"]

export type CareerProfile = {
  id: string
  title: string
  field: string
  description: string
  subjects: string[]
  skills: string[]
  nextStep: string
  interestTags: CareerInterestId[]
  aspirationTags: CareerAspirationId[]
}

export const CAREER_PROFILES: CareerProfile[] = [
  {
    id: "software-developer",
    title: "Software developer",
    field: "Technology",
    description: "Plans and builds digital tools, websites or apps that help people solve everyday problems.",
    subjects: ["Mathematics", "ICT"],
    skills: ["Logical thinking", "Problem solving", "Teamwork"],
    nextStep: "Try designing a simple app on paper, then ask a teacher about beginner coding activities.",
    interestTags: ["puzzles", "building", "organising"],
    aspirationTags: ["tools", "learning", "community"],
  },
  {
    id: "nurse",
    title: "Nurse or health worker",
    field: "Health",
    description: "Supports people to stay healthy, understand care and feel looked after.",
    subjects: ["Basic Science", "Mathematics", "English & Creative Arts"],
    skills: ["Care", "Clear communication", "Careful observation"],
    nextStep: "Learn how different health workers help a community and talk through the subjects with a trusted adult.",
    interestTags: ["helping", "organising"],
    aspirationTags: ["health", "community"],
  },
  {
    id: "civil-engineer",
    title: "Civil engineer",
    field: "Engineering",
    description: "Helps plan and improve structures such as roads, bridges, buildings and water systems.",
    subjects: ["Mathematics", "Basic Science"],
    skills: ["Design", "Careful planning", "Teamwork"],
    nextStep: "Build a small model bridge and notice how its shape affects how much it can hold.",
    interestTags: ["puzzles", "building", "organising"],
    aspirationTags: ["tools", "community"],
  },
  {
    id: "teacher",
    title: "Teacher or learning designer",
    field: "Education",
    description: "Helps learners understand new ideas and creates clear ways to practise them.",
    subjects: ["English & Creative Arts", "Mathematics", "Social Studies"],
    skills: ["Patience", "Communication", "Creativity"],
    nextStep: "Choose one topic you enjoy and make a short, friendly explanation for a classmate.",
    interestTags: ["helping", "creating", "organising"],
    aspirationTags: ["learning", "stories", "community"],
  },
  {
    id: "designer",
    title: "Graphic or product designer",
    field: "Creative industries",
    description: "Uses images, layouts or objects to make ideas easier to understand and use.",
    subjects: ["English & Creative Arts", "ICT", "Mathematics"],
    skills: ["Visual thinking", "Curiosity", "Explaining ideas"],
    nextStep: "Redesign a poster or everyday object and ask someone what feels clearer or easier to use.",
    interestTags: ["creating", "puzzles", "building"],
    aspirationTags: ["stories", "tools", "learning"],
  },
  {
    id: "agriculture",
    title: "Agriculture or environmental scientist",
    field: "Science & nature",
    description: "Studies how food, plants, animals and the environment can be cared for and improved.",
    subjects: ["Basic Science", "Mathematics", "Social Studies"],
    skills: ["Observation", "Research", "Practical problem solving"],
    nextStep: "Keep a simple observation journal about a plant, garden or local food-growing project.",
    interestTags: ["nature", "puzzles", "organising"],
    aspirationTags: ["food", "community", "tools"],
  },
  {
    id: "entrepreneur",
    title: "Small-business founder",
    field: "Business",
    description: "Finds a need, tests an idea and organises people or resources to offer something useful.",
    subjects: ["Mathematics", "English & Creative Arts", "Social Studies"],
    skills: ["Planning", "Communication", "Learning from feedback"],
    nextStep: "Notice a small problem people around you have and sketch one helpful idea to discuss with an adult.",
    interestTags: ["organising", "creating", "helping"],
    aspirationTags: ["community", "stories", "tools"],
  },
  {
    id: "environmental-health",
    title: "Environmental health officer",
    field: "Public service",
    description: "Works with communities to understand healthy surroundings, clean water and safe public spaces.",
    subjects: ["Basic Science", "Social Studies", "English & Creative Arts"],
    skills: ["Observation", "Communication", "Community care"],
    nextStep: "Explore how local communities protect health and the environment, with a teacher or family member.",
    interestTags: ["nature", "helping", "organising"],
    aspirationTags: ["health", "food", "community"],
  },
]

export function getCareerSuggestions(
  subjects: string[],
  interests: CareerInterestId[],
  aspirations: CareerAspirationId[],
): CareerProfile[] {
  return CAREER_PROFILES.map((profile, index) => ({
    profile,
    index,
    score:
      profile.interestTags.filter((tag) => interests.includes(tag)).length * 2 +
      profile.aspirationTags.filter((tag) => aspirations.includes(tag)).length * 2 +
      profile.subjects.filter((subject) => subjects.includes(subject)).length,
  }))
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .slice(0, 3)
    .map(({ profile }) => profile)
}
