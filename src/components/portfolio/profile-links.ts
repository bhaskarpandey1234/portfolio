import { Code, EnvelopeSimple, GithubLogo, Hexagon, LinkedinLogo } from "@phosphor-icons/react/ssr";
import type { PortfolioProfile } from "./portfolio-types";

export function profileLinks(contact?: PortfolioProfile["contact"]) {
  return [
    { label: "GitHub", href: contact?.github ?? "https://github.com/bhaskarpandey1234", icon: GithubLogo },
    { label: "LinkedIn", href: contact?.linkedin ?? "https://linkedin.com/in/bhaskar-pandey", icon: LinkedinLogo },
    ...(contact?.leetcode ? [{ label: "LeetCode", href: contact.leetcode, icon: Code }] : []),
    ...(contact?.hackerrank ? [{ label: "HackerRank", href: contact.hackerrank, icon: Hexagon }] : []),
    { label: "Email", href: "mailto:" + (contact?.email ?? "bhaskarpandey1234@gmail.com"), icon: EnvelopeSimple },
  ];
}
