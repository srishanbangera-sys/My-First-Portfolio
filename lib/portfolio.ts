export const asset = (path: string) => (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/" + path
export const resume = asset("SRISHAN%20BANGERA%20RESUME.pdf")
export const linkedin = "https://www.linkedin.com/in/srishan-bangera-6b48b6330/"
export const email = "srishanbangera@gmail.com"

export const projects = [
  {
    title: "Prop Pilot",
    field: "Generative AI",
    image: "prop-pilot",
    description: "A conversational property search that turns a buyer’s preferences into personalized recommendations.",
    detail: "LangGraph and LangChain carry context across a multi-step conversation, keeping location, budget, and property type in view as the search evolves.",
    tools: ["LangChain", "LangGraph", "Python", "React"],
  },
  {
    title: "Smart Attendance System",
    field: "Computer vision",
    image: "attendance",
    description: "A facial recognition system that identifies students and records attendance digitally.",
    detail: "OpenCV and TensorFlow handle recognition. A React interface backed by MongoDB lets users manage attendance records and check attendance percentages.",
    tools: ["React", "TensorFlow", "OpenCV", "MongoDB"],
  },
  {
    title: "Kinematic Robotic Arm",
    field: "Robotics",
    image: "robotic-arm",
    status: "In progress",
    description: "A robotic arm that uses kinematics to translate coordinates into controlled movement.",
    detail: "I’m working on motion control and coordinate-based positioning so the arm can move accurately through a sequence of positions.",
    tools: ["Python", "ROS", "Computer Vision", "Kinematics"],
  },
]

export const skills = [
  ["Languages", ["Java", "Python", "JavaScript", "C"]],
  ["Web development", ["React", "Next.js", "Node.js", "Express.js", "REST APIs", "HTML"]],
  ["Databases", ["MongoDB", "SQL"]],
  ["AI & machine learning", ["TensorFlow", "Scikit-learn", "OpenCV", "YOLO", "Computer Vision", "CNNs"]],
  ["Generative AI", ["LangChain", "LangGraph", "RAG", "FAISS", "Vector Databases", "MCP"]],
  ["DevOps & tools", ["Docker", "Git", "GitHub Actions", "Ubuntu"]],
] as const
