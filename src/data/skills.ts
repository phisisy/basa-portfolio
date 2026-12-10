import type { IconType } from "react-icons"
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiPhp,
  SiMysql,
  SiFirebase,
  SiFlutter,
  SiDart,
  SiPython,
  SiCplusplus,
  SiSharp,
  SiGit,
  SiGithub,
  SiFigma,
  SiOllama,
  SiClaude,
} from "react-icons/si"
import { VscVscode } from "react-icons/vsc"
import { FaJava } from "react-icons/fa6"
import { TbBrain, TbSparkles, TbTerminal2 } from "react-icons/tb"

export type SkillItem = {
  name: string
  Icon: IconType
  color: string
}

export type SkillCategory = {
  label: string
  items: SkillItem[]
}

// Technology, grouped by category rather than one long undifferentiated list.
export const TECH_CATEGORIES: SkillCategory[] = [
  {
    label: "AI TOOLS & MODELS",
    items: [
      { name: "Ollama", Icon: SiOllama, color: "#efe8f1" },
      { name: "Qwen3", Icon: TbBrain, color: "#b095ff" },
      { name: "Codex", Icon: TbTerminal2, color: "#a6baff" },
      { name: "Claude", Icon: SiClaude, color: "#efac8f" },
      { name: "Antigravity", Icon: TbSparkles, color: "#8adcbb" },
    ],
  },
  {
    label: "FRONTEND",
    items: [
      { name: "HTML", Icon: SiHtml5, color: "#E34F26" },
      { name: "CSS", Icon: SiCss, color: "#1572B6" },
      { name: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
      { name: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
      { name: "React", Icon: SiReact, color: "#61DAFB" },
    ],
  },
  {
    label: "BACKEND",
    items: [
      { name: "PHP", Icon: SiPhp, color: "#777BB4" },
      { name: "MySQL", Icon: SiMysql, color: "#4479A1" },
      { name: "Firebase", Icon: SiFirebase, color: "#FFCA28" },
    ],
  },
  {
    label: "MOBILE",
    items: [
      { name: "Flutter", Icon: SiFlutter, color: "#02569B" },
      { name: "Dart", Icon: SiDart, color: "#0175C2" },
    ],
  },
  {
    label: "PROGRAMMING",
    items: [
      { name: "Java", Icon: FaJava, color: "#ED8B00" },
      { name: "Python", Icon: SiPython, color: "#3776AB" },
      { name: "C++", Icon: SiCplusplus, color: "#00599C" },
      { name: "C#", Icon: SiSharp, color: "#512BD4" },
    ],
  },
  {
    label: "TOOLS",
    items: [
      { name: "Git", Icon: SiGit, color: "#F05032" },
      { name: "GitHub", Icon: SiGithub, color: "#181717" },
      { name: "Figma", Icon: SiFigma, color: "#F24E1E" },
      { name: "VS Code", Icon: VscVscode, color: "#007ACC" },
    ],
  },
]
