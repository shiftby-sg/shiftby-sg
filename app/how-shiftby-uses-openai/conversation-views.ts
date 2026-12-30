import path from "./screens/qualified-path.webp";
import answer from "./screens/chatgpt-answer.webp";

export const views = [
  {
    label: "Knowledge",
    image: path,
    alt: "Inspiral Knowledge card in ChatGPT showing a Bounded AI capability linked to a condition.",
    caption: "Our read-only connection uses MCP to retrieve knowledge from Inspiral. This view shows when it applies and links to seven supporting passages.",
  },
  {
    label: "Answer",
    image: answer,
    alt: "ChatGPT’s explanation of Bounded AI with a table of five boundaries.",
    caption: "ChatGPT explains what an AI agent can access, decide, do and produce, and which resources it can use.",
  },
];
