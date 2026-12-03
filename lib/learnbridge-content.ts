export type LearningLevel = "JSS1" | "JSS2" | "JSS3" | "SS1" | "SS2" | "SS3"
export type TopicId =
  | "fractions"
  | "algebra"
  | "percentages"
  | "ratio"
  | "geometry"
  | "quadratics"
  | "trigonometry"
  | "englishGrammar"
  | "englishComprehension"
  | "matter"
  | "ecology"
  | "community"
  | "citizenship"
  | "digitalSafety"
  | "programming"
  | "cells"
  | "atoms"
  | "motion"
  | "demandSupply"
  | "constitution"
  | "maps"
  | "poetry"

export type QuizQuestion = {
  prompt: string
  options: string[]
  answerIndex: number
  explanation: string
}

export type LearningTopic = {
  id: TopicId
  title: string
  subject: string
  levels: LearningLevel[]
  description: string
  focus: string
}

export const LEARNING_LEVELS: LearningLevel[] = ["JSS1", "JSS2", "JSS3", "SS1", "SS2", "SS3"]

export const LEARNING_TOPICS: LearningTopic[] = [
  { id: "fractions", title: "Fractions", subject: "Mathematics", levels: ["JSS1", "JSS2"], description: "Parts, equivalents and everyday sharing", focus: "A five-question check" },
  { id: "algebra", title: "Basic algebra", subject: "Mathematics", levels: ["JSS2", "JSS3"], description: "Patterns, expressions and finding unknowns", focus: "A five-question check" },
  { id: "percentages", title: "Percentages", subject: "Mathematics", levels: ["JSS2", "JSS3"], description: "Percent, discounts and simple comparisons", focus: "A five-question check" },
  { id: "ratio", title: "Ratio and proportion", subject: "Mathematics", levels: ["JSS1", "JSS2", "JSS3"], description: "Equivalent ratios, sharing and scale", focus: "A five-question check" },
  { id: "geometry", title: "Shapes and angles", subject: "Mathematics", levels: ["JSS1", "JSS2", "JSS3"], description: "Perimeter, area and angle facts", focus: "A five-question check" },
  { id: "quadratics", title: "Quadratic equations", subject: "Mathematics", levels: ["SS1", "SS2", "SS3"], description: "Factorising and solving simple quadratics", focus: "A five-question check" },
  { id: "trigonometry", title: "Trigonometry", subject: "Mathematics", levels: ["SS1", "SS2", "SS3"], description: "Sine, cosine and right-angled triangles", focus: "A five-question check" },
  { id: "englishGrammar", title: "Grammar and usage", subject: "English Language", levels: ["JSS1", "JSS2", "JSS3"], description: "Parts of speech, agreement and punctuation", focus: "A five-question check" },
  { id: "englishComprehension", title: "Reading comprehension", subject: "English Language", levels: ["SS1", "SS2", "SS3"], description: "Main ideas, inference and figurative meaning", focus: "A five-question check" },
  { id: "matter", title: "Matter and energy", subject: "Basic Science", levels: ["JSS1", "JSS2", "JSS3"], description: "States of matter and changes around us", focus: "A five-question check" },
  { id: "ecology", title: "Ecosystems and food chains", subject: "Basic Science", levels: ["JSS2", "JSS3"], description: "Living things and how they depend on one another", focus: "A five-question check" },
  { id: "community", title: "Community and culture", subject: "Social Studies", levels: ["JSS1", "JSS2", "JSS3"], description: "Shared responsibilities and cultural life", focus: "A five-question check" },
  { id: "citizenship", title: "Citizenship and rights", subject: "Civic Education", levels: ["JSS1", "JSS2", "JSS3"], description: "Rights, responsibilities and participation", focus: "A five-question check" },
  { id: "digitalSafety", title: "Digital safety", subject: "Computer Studies", levels: ["JSS1", "JSS2", "JSS3"], description: "Protecting information and using the internet wisely", focus: "A five-question check" },
  { id: "programming", title: "Algorithms and programming", subject: "Computer Studies", levels: ["SS1", "SS2", "SS3"], description: "Instructions, variables and debugging", focus: "A five-question check" },
  { id: "cells", title: "Cells and life processes", subject: "Biology", levels: ["SS1", "SS2", "SS3"], description: "Cell structures and their functions", focus: "A five-question check" },
  { id: "atoms", title: "Atoms and elements", subject: "Chemistry", levels: ["SS1", "SS2", "SS3"], description: "Subatomic particles and the periodic table", focus: "A five-question check" },
  { id: "motion", title: "Motion and forces", subject: "Physics", levels: ["SS1", "SS2", "SS3"], description: "Speed, acceleration and forces", focus: "A five-question check" },
  { id: "demandSupply", title: "Demand and supply", subject: "Economics", levels: ["SS1", "SS2", "SS3"], description: "Markets, prices and consumer choices", focus: "A five-question check" },
  { id: "constitution", title: "Constitution and government", subject: "Government", levels: ["SS1", "SS2", "SS3"], description: "The constitution and the arms of government", focus: "A five-question check" },
  { id: "maps", title: "Map reading", subject: "Geography", levels: ["SS1", "SS2", "SS3"], description: "Scale, direction and map symbols", focus: "A five-question check" },
  { id: "poetry", title: "Poetry and literary devices", subject: "Literature in English", levels: ["SS1", "SS2", "SS3"], description: "Imagery, sound and meaning in poems", focus: "A five-question check" },
]

type QuizDraft = readonly [string, readonly [string, string, string, string], number, string]

function makeQuiz(rows: QuizDraft[]): QuizQuestion[] {
  return rows.map(([prompt, options, answerIndex, explanation]) => ({
    prompt,
    options: [...options],
    answerIndex,
    explanation,
  }))
}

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
  ratio: makeQuiz([
    ["Simplify the ratio 12:18.", ["2:3", "3:2", "6:9", "4:6"], 0, "Divide both parts by their greatest common factor, 6: 12:18 becomes 2:3."],
    ["Share 50 in the ratio 2:3. How much is the smaller share?", ["10", "20", "25", "30"], 1, "There are 5 parts altogether. Each part is 50 ÷ 5 = 10, so the smaller share is 2 × 10 = 20."],
    ["Which ratio is equivalent to 3:5?", ["6:10", "9:12", "12:15", "15:20"], 0, "Multiply both parts of 3:5 by 2 to get 6:10."],
    ["A map uses 1 cm to represent 4 km. What distance does 3 cm represent?", ["8 km", "10 km", "12 km", "16 km"], 2, "Each centimetre represents 4 km, so 3 × 4 = 12 km."],
    ["Four notebooks cost ₦600. At the same price each, how much do six notebooks cost?", ["₦750", "₦800", "₦900", "₦1,000"], 2, "One notebook costs ₦600 ÷ 4 = ₦150. Six cost 6 × ₦150 = ₦900."],
  ]),
  geometry: makeQuiz([
    ["What is the sum of the interior angles in a triangle?", ["90°", "180°", "270°", "360°"], 1, "The interior angles of every triangle add up to 180°."],
    ["A rectangle is 8 cm long and 5 cm wide. What is its area?", ["13 cm²", "26 cm²", "40 cm²", "80 cm²"], 2, "Area of a rectangle is length × width: 8 × 5 = 40 cm²."],
    ["What is the perimeter of a square with side length 7 cm?", ["14 cm", "21 cm", "28 cm", "49 cm"], 2, "A square has four equal sides, so its perimeter is 4 × 7 = 28 cm."],
    ["One angle on a straight line is 115°. What is the other angle?", ["55°", "65°", "75°", "115°"], 1, "Angles on a straight line total 180°. So 180° − 115° = 65°."],
    ["A triangle has a base of 10 cm and a perpendicular height of 6 cm. What is its area?", ["16 cm²", "30 cm²", "60 cm²", "120 cm²"], 1, "Triangle area is ½ × base × height: ½ × 10 × 6 = 30 cm²."],
  ]),
  quadratics: makeQuiz([
    ["Which expression is the factorised form of x² + 5x + 6?", ["(x + 2)(x + 3)", "(x + 1)(x + 6)", "(x − 2)(x − 3)", "x(x + 5) + 6"], 0, "Two numbers that multiply to 6 and add to 5 are 2 and 3, so x² + 5x + 6 = (x + 2)(x + 3)."],
    ["Solve x² − 9 = 0.", ["x = 9 only", "x = −3 only", "x = 3 or x = −3", "x = 0 or x = 9"], 2, "x² = 9, so both 3 and −3 are solutions because each squares to 9."],
    ["What are the solutions of x² − 5x + 6 = 0?", ["x = 1 or 6", "x = 2 or 3", "x = −2 or −3", "x = 0 or 5"], 1, "Factorise as (x − 2)(x − 3) = 0. Therefore x = 2 or x = 3."],
    ["Factorise x² − 4x.", ["x(x − 4)", "(x − 2)²", "x(x + 4)", "(x − 4)²"], 0, "Both terms contain x, so taking it out gives x(x − 4)."],
    ["Solve x² = 16.", ["x = 4 only", "x = −4 only", "x = 4 or x = −4", "x = 8 or x = −8"], 2, "Both 4² and (−4)² equal 16, so both values solve the equation."],
  ]),
  trigonometry: makeQuiz([
    ["What is the exact value of sin 30°?", ["0", "1/2", "√2/2", "1"], 1, "In a 30°–60°–90° triangle, the side opposite 30° is half the hypotenuse, so sin 30° = 1/2."],
    ["What is the exact value of cos 60°?", ["0", "1/2", "√3/2", "1"], 1, "Cosine is adjacent ÷ hypotenuse. For 60°, this ratio is 1/2."],
    ["What is tan 45°?", ["0", "1/2", "1", "√3"], 2, "In a 45°–45°–90° triangle, the opposite and adjacent sides are equal, so tan 45° = 1."],
    ["In a right triangle, the opposite side is 3 and the hypotenuse is 5. What is sin θ?", ["3/5", "4/5", "5/3", "5/4"], 0, "Sine is opposite ÷ hypotenuse, so sin θ = 3/5."],
    ["A right triangle has shorter sides 6 cm and 8 cm. What is its hypotenuse?", ["9 cm", "10 cm", "12 cm", "14 cm"], 1, "By Pythagoras, c² = 6² + 8² = 100, so c = 10 cm."],
  ]),
  englishGrammar: makeQuiz([
    ["Choose the correct verb: The group of players ___ practising.", ["are", "is", "were", "have"], 1, "The subject is the singular collective noun 'group', so the verb is 'is'."],
    ["In 'She answered carefully', which word is the adverb?", ["She", "answered", "carefully", "none"], 2, "'Carefully' describes how she answered, so it is an adverb."],
    ["Choose the correct article: She bought ___ umbrella.", ["a", "an", "the a", "no article"], 1, "Use 'an' before a vowel sound. 'Umbrella' begins with a vowel sound."],
    ["Choose the correct verb: Neither Tola nor Ada ___ late.", ["are", "were", "is", "have"], 2, "When both subjects are singular, 'neither...nor' takes the singular verb 'is'."],
    ["Which punctuation mark completes this question: Where are you going___", [".", ",", "?", "!"], 2, "A direct question ends with a question mark."],
  ]),
  englishComprehension: makeQuiz([
    ["Read: 'When the rain stopped, Musa carried a small watering can to the school garden. He watered the young seedlings and placed dry leaves around them to keep moisture in the soil.' Who went to the garden?", ["Musa", "The gardener", "His teacher", "Amina"], 0, "The passage says Musa carried the watering can to the school garden."],
    ["In the passage, what did Musa use to water the seedlings?", ["A hose", "A bucket", "A watering can", "A bottle"], 2, "The passage directly says Musa carried a small watering can."],
    ["Why did Musa place dry leaves around the seedlings?", ["To keep moisture in the soil", "To block the sunlight", "To mark a path", "To feed the birds"], 0, "The passage explains that the leaves helped keep moisture in the soil."],
    ["What can you infer about Musa from his actions?", ["He cared for the garden", "He wanted to remove the plants", "He was avoiding the rain", "He was selling the leaves"], 0, "Watering young plants and protecting the soil suggest that Musa cared for the garden."],
    ["When did Musa water the seedlings?", ["Before the rain started", "While it was raining", "After the rain stopped", "At night"], 2, "The first sentence says he went to the garden when the rain stopped."],
  ]),
  matter: makeQuiz([
    ["What is the change from liquid water to water vapour called?", ["Freezing", "Condensation", "Evaporation", "Melting"], 2, "Evaporation happens when liquid particles gain enough energy to become a gas."],
    ["Which state of matter has a fixed shape and a fixed volume?", ["Solid", "Liquid", "Gas", "Vapour only"], 0, "A solid keeps its own shape and volume unless a force or change acts on it."],
    ["What happens to ice when it is warmed above its melting point?", ["It freezes", "It melts into liquid water", "It becomes a solid", "It disappears"], 1, "Melting changes a solid into a liquid when it gains heat."],
    ["Which material is usually a good electrical conductor?", ["Rubber", "Dry wood", "Copper", "Plastic"], 2, "Copper allows electric charge to flow and is commonly used in wires."],
    ["What is the change from water vapour to liquid water called?", ["Condensation", "Evaporation", "Sublimation", "Boiling"], 0, "Condensation occurs when a gas cools and changes into a liquid."],
  ]),
  ecology: makeQuiz([
    ["In a food chain, which organism is usually a producer?", ["Green plant", "Lion", "Mushroom", "Eagle"], 0, "Green plants make their own food using sunlight, so they are producers."],
    ["In a food chain, what does an arrow usually show?", ["Where an animal sleeps", "The direction energy moves", "The size of an organism", "The age of a plant"], 1, "The arrow points from the food to the organism that gets energy from eating it."],
    ["Which organisms help break down dead plants and animals?", ["Decomposers", "Producers", "Herbivores", "Pollinators only"], 0, "Decomposers such as fungi and many bacteria break down dead matter."],
    ["What is an organism's habitat?", ["Its natural place to live", "Its food chain only", "A type of weather", "Its scientific name"], 0, "A habitat is the natural environment where an organism lives."],
    ["What is pollination?", ["Movement of pollen to a flower's stigma", "A seed growing into a tree", "Water leaving a leaf", "Roots taking in minerals"], 0, "Pollination is the transfer of pollen to the female part of a flower."],
  ]),
  community: makeQuiz([
    ["What is a community?", ["People who live or work in the same area", "One person living alone", "Only people in one family", "A group of unrelated buildings"], 0, "A community is made up of people connected by the place where they live or shared activities."],
    ["Which action best shows cooperation in a community?", ["Neighbours organising a clean-up", "Ignoring a shared water leak", "Damaging a public bench", "Keeping useful information secret"], 0, "Working together to improve a shared space is an example of cooperation."],
    ["Which can be part of a community's culture?", ["Language and customs", "Only the weather", "A person's height", "The shape of a road"], 0, "Culture can include shared language, customs, beliefs, arts and ways of life."],
    ["Why do communities have shared rules?", ["To support safety and peaceful living", "To stop all discussion", "To make every person identical", "To prevent people helping each other"], 0, "Shared rules help people live and work together safely and fairly."],
    ["Which is a responsible way to care for a public space?", ["Put rubbish in a bin", "Write on a public wall", "Leave a tap running", "Break a park seat"], 0, "Using bins helps keep shared places clean and safe for everyone."],
  ]),
  citizenship: makeQuiz([
    ["Which is a responsible civic action?", ["Obeying fair community rules", "Damaging public property", "Spreading rumours", "Blocking others from speaking"], 0, "Respecting fair rules helps protect the wellbeing of the community."],
    ["Which is an example of a right?", ["Being treated fairly", "Taking another person's property", "Ignoring every rule", "Preventing others from learning"], 0, "Fair treatment is a basic right; rights come with respect for other people's rights too."],
    ["What does the rule of law mean?", ["Laws apply fairly to everyone", "Only students follow laws", "Leaders are above every law", "Rules change for each person"], 0, "The rule of law means people and institutions are accountable under the law."],
    ["Which action is a form of peaceful civic participation?", ["Taking part in a community meeting", "Destroying a ballot box", "Threatening someone who disagrees", "Hiding public information"], 0, "Community meetings give people a peaceful way to share views and concerns."],
    ["What is a good way to respond to a disagreement in a group?", ["Listen and discuss respectfully", "Shout until others stop", "Spread a rumour", "Refuse to hear anyone"], 0, "Respectful discussion helps people understand different views and find fair solutions."],
  ]),
  digitalSafety: makeQuiz([
    ["A message asks for your password through an unfamiliar link. What should you do?", ["Do not open it; tell a trusted adult", "Reply with your password", "Forward it to everyone", "Use the link on another device"], 0, "Unexpected requests for passwords can be phishing. Do not share the password and report the message."],
    ["Which password is strongest?", ["password123", "tomi2009", "A long, unique mix of words and characters", "12345678"], 2, "A long, unique password is much harder to guess. Do not reuse it across important accounts."],
    ["Someone online asks for your home address. What is the safest response?", ["Share it privately", "Do not share it and tell a trusted adult", "Post it in a group", "Send a photo of your ID"], 1, "Keep personal information private and ask a trusted adult for help with uncomfortable requests."],
    ["What should you do if someone is cyberbullying you?", ["Save evidence, block or report them, and tell a trusted adult", "Send a threat back", "Share your password", "Keep it secret forever"], 0, "Saving evidence, using reporting tools and telling a trusted adult can help you get support."],
    ["Before entering information on a website, what should you check?", ["That the site and request are trustworthy", "That the page has many bright colours", "That the link came from a stranger", "That the page asks for every personal detail"], 0, "Check that you are on the correct, trusted website and only provide information that is necessary."],
  ]),
  programming: makeQuiz([
    ["What is an algorithm?", ["A step-by-step method for solving a problem", "A computer screen", "A type of keyboard", "A random collection of symbols"], 0, "An algorithm is an ordered set of steps designed to solve a problem or complete a task."],
    ["What is a variable commonly used for in a program?", ["Storing a value that can be used or changed", "Displaying the computer brand", "Removing all instructions", "Replacing the keyboard"], 0, "A variable is a named place to store data that a program can use or update."],
    ["What does a loop do in a program?", ["Repeats a set of instructions", "Deletes every file", "Turns a monitor off", "Changes the programming language"], 0, "A loop repeats instructions while its condition or repeat count allows it."],
    ["What is debugging?", ["Finding and fixing errors in a program", "Decorating a computer", "Typing without a plan", "Copying every file"], 0, "Debugging is the process of locating and correcting mistakes in code."],
    ["What does a conditional statement do?", ["Chooses an action based on whether a condition is true", "Repeats forever in every case", "Stores a picture only", "Switches off the computer"], 0, "A conditional lets a program choose between actions depending on whether a test is true or false."],
  ]),
  cells: makeQuiz([
    ["Which cell structure contains most of the genetic material and helps control cell activities?", ["Nucleus", "Cell wall", "Vacuole", "Cytoplasm"], 0, "The nucleus contains genetic material and helps direct many cell activities."],
    ["What is one main function of the cell membrane?", ["Controls what enters and leaves the cell", "Makes sunlight", "Stores all the organism's bones", "Pumps blood around the body"], 0, "The cell membrane forms a boundary and controls the movement of substances into and out of a cell."],
    ["Which organelle is the main site of photosynthesis in plant cells?", ["Chloroplast", "Nucleus", "Mitochondrion", "Ribosome"], 0, "Chloroplasts contain chlorophyll and are where photosynthesis mainly takes place."],
    ["Which cell structure releases usable energy during respiration?", ["Mitochondrion", "Cell wall", "Vacuole", "Chloroplast only"], 0, "Mitochondria are a major site of aerobic respiration and energy release."],
    ["What substance in red blood cells helps carry oxygen?", ["Haemoglobin", "Chlorophyll", "Starch", "Bile"], 0, "Haemoglobin binds oxygen in red blood cells and helps transport it around the body."],
  ]),
  atoms: makeQuiz([
    ["Which subatomic particle has a positive charge?", ["Proton", "Electron", "Neutron", "Photon"], 0, "Protons have a positive charge; electrons are negative and neutrons have no charge."],
    ["What does the atomic number of an element tell you?", ["The number of protons", "The number of compounds", "The number of neutrons only", "The number of shells in every atom"], 0, "An element's atomic number is the number of protons in the nucleus."],
    ["Which subatomic particle has a negative charge?", ["Electron", "Proton", "Neutron", "Nucleus"], 0, "Electrons carry a negative electric charge."],
    ["What is an element?", ["A substance made of one type of atom", "A mixture of any two liquids", "A single cell", "A type of chemical bond only"], 0, "An element is a pure substance whose atoms have the same number of protons."],
    ["How are elements arranged in the modern periodic table?", ["By increasing atomic number", "By colour", "By discovery date only", "By the number of compounds they form"], 0, "The modern periodic table arranges elements in order of increasing atomic number."],
  ]),
  motion: makeQuiz([
    ["A cyclist travels 60 km in 2 hours. What is the average speed?", ["20 km/h", "30 km/h", "60 km/h", "120 km/h"], 1, "Average speed is distance ÷ time: 60 km ÷ 2 h = 30 km/h."],
    ["Which is the SI unit of speed?", ["Metre per second", "Kilogram", "Newton", "Joule"], 0, "Speed is measured in metres per second (m/s) in the SI system."],
    ["What can a force do to a moving object?", ["Change its speed or direction", "Change its mass", "Remove gravity everywhere", "Make it have no volume"], 0, "A force can change an object's motion, including its speed or direction."],
    ["What is acceleration?", ["The rate of change of velocity", "Distance multiplied by mass", "The amount of matter in an object", "The space an object occupies"], 0, "Acceleration describes how quickly velocity changes with time."],
    ["On a distance–time graph, what does the gradient represent?", ["Speed", "Mass", "Temperature", "Force"], 0, "The gradient is change in distance divided by change in time, which is speed."],
  ]),
  demandSupply: makeQuiz([
    ["If the price of a good rises, what does the law of demand generally predict, all else equal?", ["Quantity demanded falls", "Quantity demanded always doubles", "Demand becomes unlimited", "Supply disappears"], 0, "The law of demand says that, other things being equal, a higher price usually leads to a lower quantity demanded."],
    ["If the market price rises, what does the law of supply generally predict?", ["Quantity supplied rises", "Quantity supplied must fall to zero", "Demand becomes fixed", "Production has no cost"], 0, "A higher price can encourage producers to supply more, all else being equal."],
    ["What is opportunity cost?", ["The next best alternative given up when making a choice", "The total number of buyers", "A tax on every product", "The money printed by a bank"], 0, "Opportunity cost is the value of the next best option that is given up."],
    ["What does scarcity mean in economics?", ["Resources are limited compared with people's wants", "Every resource is unlimited", "No one makes choices", "All goods have the same price"], 0, "Scarcity exists because available resources cannot satisfy every want, so choices must be made."],
    ["At market equilibrium, what is true?", ["Quantity demanded equals quantity supplied", "There are no buyers", "Price is always zero", "Supply is always greater than demand"], 0, "Equilibrium occurs where quantity demanded and quantity supplied are equal."],
  ]),
  constitution: makeQuiz([
    ["Which arm of government is primarily responsible for making laws?", ["Legislature", "Executive", "Judiciary", "Civil service only"], 0, "The legislature debates and makes laws, subject to the constitution and other legal processes."],
    ["Which arm of government mainly carries out laws and public policy?", ["Executive", "Judiciary", "Legislature", "Electoral observers"], 0, "The executive implements laws and manages government administration."],
    ["Which arm of government interprets laws in court cases?", ["Judiciary", "Executive", "Legislature", "Local media"], 0, "The judiciary interprets and applies the law through the courts."],
    ["What is one purpose of a constitution?", ["Set out how government is organised and limited", "Replace every other law each day", "Give one person unlimited power", "Prevent citizens from learning about government"], 0, "A constitution sets out the framework, powers and limits of government."],
    ["What is the separation of powers intended to support?", ["Checks and balance between government arms", "One arm controlling every decision", "The removal of all courts", "The end of public services"], 0, "Separating powers helps prevent too much authority being concentrated in one arm."],
  ]),
  maps: makeQuiz([
    ["What does a map scale show?", ["The relationship between map distance and real distance", "The age of the map", "The height of every building", "The number of people who drew it"], 0, "A map scale tells you how distances on the map relate to distances on the ground."],
    ["On most maps, which direction is at the top?", ["North", "South", "East", "West"], 0, "Unless a direction marker says otherwise, maps are usually drawn with north at the top."],
    ["Lines of latitude run in which general direction?", ["East to west", "North to south", "From the centre to the edge", "In random directions"], 0, "Lines of latitude run east–west and measure distance north or south of the Equator."],
    ["What do contour lines join on a topographic map?", ["Places of equal height", "Places with the same population", "Roads of equal length", "Countries with the same climate"], 0, "Each contour line connects points at the same elevation."],
    ["A map scale is 1:50,000. What ground distance does 1 cm represent?", ["500 m", "5 km", "50 km", "50 m"], 0, "At 1:50,000, 1 cm represents 50,000 cm, which equals 500 m."],
  ]),
  poetry: makeQuiz([
    ["What is a stanza in a poem?", ["A group of lines", "The title only", "A type of punctuation", "The poet's biography"], 0, "A stanza is a grouped set of lines in a poem, similar to a paragraph in prose."],
    ["Which sentence uses a simile?", ["Her smile was like sunshine", "The sun smiled", "The bright sun", "She smiled today"], 0, "A simile compares two things using words such as 'like' or 'as'."],
    ["Which sentence uses a metaphor?", ["Time is a thief", "Time moves like a river", "Time passed quickly", "The clock is on the wall"], 0, "A metaphor describes one thing as another to suggest a comparison without using 'like' or 'as'."],
    ["What is alliteration?", ["Repetition of nearby initial consonant sounds", "A comparison using 'as'", "A group of lines", "The ending of a story"], 0, "Alliteration repeats the same or similar consonant sound at the beginnings of nearby words."],
    ["Which sentence uses personification?", ["The wind whispered through the trees", "The wind was strong", "The trees were tall", "The leaves fell down"], 0, "Personification gives a human action or quality to something non-human; wind cannot literally whisper."],
  ]),
}

export const CAREER_SUBJECTS = [
  "Mathematics",
  "English Language",
  "Basic Science",
  "Basic Technology",
  "Digital Literacy / ICT",
  "Creative Arts",
  "Social Studies",
  "Civic Education",
  "Agricultural Science",
  "Business Studies",
  "Biology",
  "Chemistry",
  "Physics",
  "Further Mathematics",
  "Computer Studies / ICT",
  "Economics",
  "Commerce",
  "Accounting",
  "Geography",
  "Government",
  "Literature in English",
  "Technical Drawing",
  "Food and Nutrition",
  "Visual Arts",
] as const

export const CAREER_SUBJECTS_BY_LEVEL: Record<LearningLevel, readonly string[]> = {
  JSS1: ["Mathematics", "English Language", "Basic Science", "Basic Technology", "Digital Literacy / ICT", "Creative Arts", "Social Studies", "Civic Education", "Agricultural Science", "Business Studies"],
  JSS2: ["Mathematics", "English Language", "Basic Science", "Basic Technology", "Digital Literacy / ICT", "Creative Arts", "Social Studies", "Civic Education", "Agricultural Science", "Business Studies"],
  JSS3: ["Mathematics", "English Language", "Basic Science", "Basic Technology", "Digital Literacy / ICT", "Creative Arts", "Social Studies", "Civic Education", "Agricultural Science", "Business Studies"],
  SS1: ["Mathematics", "English Language", "Biology", "Chemistry", "Physics", "Further Mathematics", "Agricultural Science", "Computer Studies / ICT", "Economics", "Commerce", "Accounting", "Geography", "Government", "Literature in English", "Technical Drawing", "Food and Nutrition", "Visual Arts"],
  SS2: ["Mathematics", "English Language", "Biology", "Chemistry", "Physics", "Further Mathematics", "Agricultural Science", "Computer Studies / ICT", "Economics", "Commerce", "Accounting", "Geography", "Government", "Literature in English", "Technical Drawing", "Food and Nutrition", "Visual Arts"],
  SS3: ["Mathematics", "English Language", "Biology", "Chemistry", "Physics", "Further Mathematics", "Agricultural Science", "Computer Studies / ICT", "Economics", "Commerce", "Accounting", "Geography", "Government", "Literature in English", "Technical Drawing", "Food and Nutrition", "Visual Arts"],
}

export type CareerAction = {
  id: string
  title: string
  description: string
}

export type CareerGuidancePlan = {
  heading: string
  introduction: string
  actions: CareerAction[]
  subjectNote: string
}

const CAREER_GUIDANCE_PLANS: Record<LearningLevel, CareerGuidancePlan> = {
  JSS1: {
    heading: "Start noticing what you enjoy",
    introduction: "You do not need to choose one career yet. Use small, free activities to learn what interests you.",
    actions: [
      { id: "notice", title: "Notice your favourite moments", description: "For one school week, write down two lessons or activities you enjoyed and what you liked about them." },
      { id: "try", title: "Try one small project", description: "Make a drawing, simple model, story or observation journal connected to one interest. Use materials you already have." },
      { id: "share", title: "Talk it through with an adult", description: "Tell a teacher or trusted adult what you enjoyed. Ask them to help you find one more safe activity to try." },
    ],
    subjectNote: "At this stage, explore broadly. Subject names and choices vary between schools, so ask a teacher what is available to you.",
  },
  JSS2: {
    heading: "Explore a few directions",
    introduction: "Compare possibilities through real activities, not just job titles. Your interests can change as you learn.",
    actions: [
      { id: "compare", title: "Pick two careers to investigate", description: "Use the career cards as starting points. For each one, find out what people actually do in a normal working day." },
      { id: "try", title: "Test one related activity", description: "Try a short, free activity: explain a topic, sketch a design, solve a practical problem or observe something in nature." },
      { id: "ask", title: "Ask what skills matter", description: "Ask a subject teacher which school skills are useful in each direction. Note what sounds enjoyable and what you want to learn." },
    ],
    subjectNote: "Keep building a broad foundation. Confirm subject names and school options with a teacher rather than ruling out a path early.",
  },
  JSS3: {
    heading: "Prepare for senior secondary choices",
    introduction: "You are approaching subject choices. Use your curiosity to ask good questions, not to lock yourself into one job.",
    actions: [
      { id: "compare", title: "Shortlist two possible paths", description: "Write what attracts you to each path, the subjects or skills it may use, and one thing you still need to find out." },
      { id: "subjects", title: "Discuss senior subjects before choosing", description: "Take your shortlist to a guidance counsellor or subject teacher. Ask which combinations keep each option open at your school." },
      { id: "review", title: "Make a flexible first plan", description: "Choose subjects based on your strengths, interests and advice from school. Review your ideas after trying new senior-secondary topics." },
    ],
    subjectNote: "Subject combinations and availability differ by school and career route. Confirm current choices with your school counsellor before selecting them.",
  },
  SS1: {
    heading: "Build evidence from what you try",
    introduction: "Use the first senior-secondary year to test interests and learn which subjects and activities keep you engaged.",
    actions: [
      { id: "compare", title: "Compare two career directions", description: "For each, note the everyday work, the problems it solves and the subjects or skills it appears to use." },
      { id: "try", title: "Complete a small practical project", description: "Try a school club, class project or safe community activity related to one direction. Ask a teacher before arranging anything outside school." },
      { id: "review", title: "Reflect on the experience", description: "Write what felt interesting, difficult or surprising. Use that evidence to decide what you want to explore next." },
    ],
    subjectNote: "Keep checking that your subjects fit more than one option you may be considering. Ask teachers about current school requirements.",
  },
  SS2: {
    heading: "Check pathways before making plans",
    introduction: "Start comparing real training routes and current entry information with a trusted adult. Do not rely on old requirements.",
    actions: [
      { id: "compare", title: "Compare two education routes", description: "Explore relevant university, polytechnic, college or vocational training options. Note what each route teaches and where to verify details." },
      { id: "requirements", title: "Verify current subject requirements", description: "Ask your counsellor and check official institution and examination sources for the exact subjects and entry rules that apply now." },
      { id: "ask", title: "Get feedback on your shortlist", description: "Discuss your subjects, interests and options with a school counsellor or teacher. Ask what to strengthen before your final year." },
    ],
    subjectNote: "Admission and examination requirements change. Check the official institution and examination sources with a counsellor; this guide does not set eligibility.",
  },
  SS3: {
    heading: "Turn your shortlist into next steps",
    introduction: "You can prepare for the next stage while keeping a backup route. Check every important detail with official sources and people who know your situation.",
    actions: [
      { id: "shortlist", title: "Choose a first and an alternative route", description: "List the programmes or training options you are considering, plus one alternative that still fits your interests." },
      { id: "verify", title: "Confirm requirements and dates", description: "With a parent, guardian or counsellor, check current subject requirements, application steps and deadlines on official sources." },
      { id: "plan", title: "Write a practical preparation plan", description: "Break your next action into manageable tasks, such as asking a question, gathering information or preparing for an approved assessment." },
    ],
    subjectNote: "This guide cannot confirm eligibility or guarantee admission. Verify current rules, dates and fees directly with official institutions and examination bodies.",
  },
}

export function getCareerGuidancePlan(level: LearningLevel): CareerGuidancePlan {
  return CAREER_GUIDANCE_PLANS[level]
}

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
    subjects: ["Mathematics", "Digital Literacy / ICT", "Computer Studies / ICT"],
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
    subjects: ["Basic Science", "Biology", "Chemistry", "Mathematics", "English Language"],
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
    subjects: ["Mathematics", "Basic Science", "Physics", "Chemistry", "Basic Technology", "Technical Drawing"],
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
    subjects: ["English Language", "Mathematics", "Social Studies", "Literature in English", "Creative Arts"],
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
    subjects: ["Creative Arts", "Visual Arts", "Digital Literacy / ICT", "Computer Studies / ICT", "Mathematics"],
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
    subjects: ["Basic Science", "Mathematics", "Social Studies", "Agricultural Science", "Biology", "Chemistry", "Geography"],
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
    subjects: ["Mathematics", "English Language", "Social Studies", "Business Studies", "Economics", "Commerce", "Accounting"],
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
    subjects: ["Basic Science", "Social Studies", "English Language", "Biology", "Chemistry", "Geography", "Civic Education"],
    skills: ["Observation", "Communication", "Community care"],
    nextStep: "Explore how local communities protect health and the environment, with a teacher or family member.",
    interestTags: ["nature", "helping", "organising"],
    aspirationTags: ["health", "food", "community"],
  },
  {
    id: "architect",
    title: "Architect or building designer",
    field: "Design & construction",
    description: "Plans spaces where people live, learn and work, balancing how a place looks with how it functions.",
    subjects: ["Mathematics", "Physics", "Technical Drawing", "Creative Arts", "Visual Arts"],
    skills: ["Spatial thinking", "Drawing", "Listening to people"],
    nextStep: "Sketch a room or community space that could work better and explain the choices you made.",
    interestTags: ["building", "creating", "puzzles"],
    aspirationTags: ["tools", "community", "stories"],
  },
  {
    id: "accountant",
    title: "Accountant or finance worker",
    field: "Business & finance",
    description: "Helps people and organisations understand money, keep clear records and make careful plans.",
    subjects: ["Mathematics", "Accounting", "Economics", "Commerce", "Business Studies"],
    skills: ["Accuracy", "Problem solving", "Clear communication"],
    nextStep: "Plan a pretend school event budget on paper and check how each cost changes the total.",
    interestTags: ["puzzles", "organising"],
    aspirationTags: ["community", "tools"],
  },
  {
    id: "lawyer",
    title: "Lawyer or community advocate",
    field: "Law & public service",
    description: "Studies rules, explains people’s rights and helps resolve disagreements fairly.",
    subjects: ["English Language", "Government", "Literature in English", "Civic Education", "Social Studies"],
    skills: ["Listening", "Reasoning", "Speaking and writing clearly"],
    nextStep: "Choose a classroom or community rule and practise explaining both why it exists and how it should be applied fairly.",
    interestTags: ["helping", "creating", "organising"],
    aspirationTags: ["stories", "learning", "community"],
  },
  {
    id: "journalist",
    title: "Journalist or writer",
    field: "Media & communication",
    description: "Finds useful information and shares clear, accurate stories with different audiences.",
    subjects: ["English Language", "Literature in English", "Creative Arts", "Government", "Social Studies"],
    skills: ["Curiosity", "Research", "Writing"],
    nextStep: "Write a short report about a school activity and ask a reader which details were clearest.",
    interestTags: ["creating", "helping", "organising"],
    aspirationTags: ["stories", "learning", "community"],
  },
  {
    id: "renewable-energy-technician",
    title: "Renewable energy technician",
    field: "Engineering & energy",
    description: "Helps install, maintain or improve equipment that uses sources such as sunlight to provide energy.",
    subjects: ["Mathematics", "Physics", "Basic Technology", "Technical Drawing", "Computer Studies / ICT"],
    skills: ["Practical problem solving", "Careful observation", "Teamwork"],
    nextStep: "Draw how sunlight reaches a building during the day and discuss safe ways people use solar energy.",
    interestTags: ["building", "puzzles", "nature"],
    aspirationTags: ["tools", "community", "food"],
  },
  {
    id: "nutritionist",
    title: "Nutrition or food scientist",
    field: "Health & food science",
    description: "Explores how food is grown, prepared and used to support health and wellbeing.",
    subjects: ["Biology", "Chemistry", "Agricultural Science", "Food and Nutrition", "Basic Science"],
    skills: ["Observation", "Research", "Communication"],
    nextStep: "Compare how a familiar food is grown or made, and ask a teacher how science helps keep food safe.",
    interestTags: ["helping", "nature", "puzzles"],
    aspirationTags: ["health", "food", "learning"],
  },
  {
    id: "counsellor",
    title: "Counsellor or youth-support worker",
    field: "Education & wellbeing",
    description: "Listens carefully and helps people find information, support and practical ways forward.",
    subjects: ["English Language", "Biology", "Government", "Civic Education", "Social Studies"],
    skills: ["Empathy", "Listening", "Respecting privacy"],
    nextStep: "Notice what makes a helpful listener and discuss with a teacher how trained adults support young people safely.",
    interestTags: ["helping", "organising"],
    aspirationTags: ["health", "learning", "community"],
  },
  {
    id: "data-analyst",
    title: "Data analyst",
    field: "Technology & research",
    description: "Looks for patterns in information and explains what those patterns might mean for a decision.",
    subjects: ["Mathematics", "Further Mathematics", "Computer Studies / ICT", "Economics", "Geography"],
    skills: ["Finding patterns", "Careful checking", "Explaining evidence"],
    nextStep: "Collect a few non-personal observations, such as weather over a week, and make a simple table or chart on paper.",
    interestTags: ["puzzles", "organising", "building"],
    aspirationTags: ["tools", "learning", "community"],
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
