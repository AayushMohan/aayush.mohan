// Icons are self-hosted under /public/icons rather than hot-linked from
// icons8/jsdelivr: third-party image hosts added ~24 cross-origin requests and
// 17 high-priority <link rel="preload"> entries that competed with the hero
// image for bandwidth.
export type Skill = {
 name: string;
 icon: string;
};

export type SkillCategory = {
 title: string;
 description: string;
 skills: Skill[];
};

export const skillCategories: SkillCategory[] = [
 {
  title: "Frontend",
  description: "Crafting pixel-perfect interfaces",
  skills: [
   {
    name: "HTML",
    icon: "/icons/html.png",
   },
   { name: "CSS", icon: "/icons/css.png" },
   { name: "Sass", icon: "/icons/sass.png" },
   {
    name: "Tailwind",
    icon: "/icons/tailwind.png",
   },
   {
    name: "JavaScript",
    icon: "/icons/javascript.png",
   },
   {
    name: "TypeScript",
    icon: "/icons/typescript.png",
   },
   {
    name: "React",
    icon: "/icons/react.png",
   },
   { name: "Next.js", icon: "/icons/next-js.png" },
  ],
 },
 {
  title: "Backend & Tools",
  description: "Building robust systems",
  skills: [
   {
    name: "Node.js",
    icon: "/icons/node-js.png",
   },
   {
    name: "Express",
    icon: "/icons/express.svg",
   },
   {
    name: "MongoDB",
    icon: "/icons/mongodb.svg",
   },
   {
    name: "PostgreSQL",
    icon: "/icons/postgresql.svg",
   },
   {
    name: "Prisma",
    icon: "/icons/prisma.svg",
   },
   {
    name: "Docker",
    icon: "/icons/docker.svg",
   },
   {
    name: "Git",
    icon: "/icons/git.svg",
   },
   {
    name: "Firebase",
    icon: "/icons/firebase.png",
   },
  ],
 },
 {
  title: "AI / ML",
  description: "Intelligent solutions",
  skills: [
   {
    name: "Python",
    icon: "/icons/python.png",
   },
   {
    name: "Jupyter",
    icon: "/icons/jupyter.svg",
   },
   {
    name: "PyTorch",
    icon: "/icons/pytorch.svg",
   },
   {
    name: "TensorFlow",
    icon: "/icons/tensorflow.png",
   },
   { name: "NumPy", icon: "/icons/numpy.png" },
   { name: "Pandas", icon: "/icons/pandas.png" },
   {
    name: "scikit-learn",
    icon: "/icons/scikit-learn.svg",
   },
   {
    name: "OpenCV",
    icon: "/icons/opencv.svg",
   },
  ],
 },
];
