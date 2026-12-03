import type { ResearchProject } from "@/types/content";

export const researchProjects: ResearchProject[] = [
  {
    title: "State Representation in LLM-RL Hybrid Multi-Agent Trading Architectures",
    description:
      "Co-authored with Vijay K. Madisetti (Georgia Tech). Examines a core design question in hybrid multi-agent trading architectures: how LLM agents' understanding of the market should be represented as input to a downstream reinforcement learning policy. Applies a standard quantitative finance protocol (walk-forward evaluation and rank information coefficient) to compare technical indicators, LLM-generated scores, semantic embeddings and their combinations across several return horizons.\n\nCurrently going through the publication process; the paper will be linked once published.",
    tags: ["LLM", "Reinforcement Learning", "Multi-Agent Systems", "Algorithmic Trading", "State Representation"],
    year: 2026,
    status: "in-progress",
  },
  {
    title: "Effects of LLM Use on Critical Thinking and High-Level Cognitive Functions",
    description:
      "An IEEE-formatted systematic literature review examining the long-term effects of LLM usage on critical thinking and its underlying cognitive components — executive functions and metacognition — and how these effects vary across different LLM usage types.",
    tags: ["IEEE", "Literature Review", "LLM", "Critical Thinking", "Cognitive Science", "AI & Society"],
    paperUrl: "/assets/llm-critical-thinking-review.pdf",
    year: 2026,
    status: "unpublished",
  },
  {
    title: "Carrot or Stick: Reinforcement Learning in Investing",
    description:
      "Designed and backtested a Reinforcement Learning agent for automated investment decision-making. Explored reward-shaping strategies across equity and forex time-series data, benchmarking the RL agent against regression, KNN, and ensemble boosting models.\n\nUnable to publish paper and source code publicly, this was a graded course project (CS 7646).",
    tags: ["Reinforcement Learning", "Algorithmic Trading", "Machine Learning", "Finance"],
    year: 2025,
    status: "unpublished",
  },
];
