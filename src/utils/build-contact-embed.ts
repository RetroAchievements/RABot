import { COLORS } from "../config/constants";
import {
  ButtonStyle,
  CollapsibleItemBuilder,
  ContainerBuilder,
  TextDisplayBuilder,
} from "discord.js";

type Team = {
  name: string;
  // username to message on RA
  username: string;
  shortDescription: string;
  reasons: string[];
};

const buildTeamCollapsible = (team: Team): CollapsibleItemBuilder => {
  const reasons = team.reasons.map((reason: string) => "- " + reason).join("\n");

  return new CollapsibleItemBuilder()
    .setLabel(team.name)
    .setDescription(team.shortDescription)
    .addSectionComponents((section) =>
      section
        .setButtonAccessory((button) =>
          button
            .setStyle(ButtonStyle.Link)
            .setLabel("Message " + team.username)
            .setURL("https://retroachievements.org/messages/create?to=" + team.username),
        )
        .addTextDisplayComponents((builder) =>
          builder.setContent("## :e_mail: " + team.name + "\n" + reasons),
        ),
    );
};

const teams: Team[] = [
  {
    name: "Admins and Moderators",
    username: "RAdmin",
    shortDescription:
      "Reports of offensive behavior or copyrighted material, and requests to be untracked.",
    reasons: [
      "Reporting offensive behavior.",
      "Reporting copyrighted material.",
      "Requesting to be untracked.",
    ],
  },
  {
    name: "Developer Compliance",
    username: "DevCompliance",
    shortDescription:
      "Set approvals, early set releases, and concerns about achievement or set quality.",
    reasons: [
      "Requesting set approval or early set release.",
      "Reporting achievements or sets with unwelcome concepts.",
      "Reporting sets failing to cover basic progression.",
    ],
  },
  {
    name: "Quality Assurance",
    username: "QATeam",
    shortDescription:
      "Broken sets, leaderboards, or rich presence, playtesting, hash compatibility, and hubs.",
    reasons: [
      "Reporting a broken set, leaderboard, or rich presence.",
      "Reporting achievements with grammatical mistakes.",
      "Requesting a set be playtested.",
      "Hash compatibility questions.",
      "Hub organizational questions.",
      "Getting involved in a QA sub-team.",
    ],
  },
  {
    name: "Art Team",
    username: "RAArtTeam",
    shortDescription:
      "Badge art updates, art-related rule questions, and help creating badges or badge sets.",
    reasons: [
      "Icon Gauntlets and how to start one.",
      "Proposing art updates.",
      "Questions about art-related rule changes.",
      "Requests for help with creating a new badge or badge set.",
    ],
  },
  {
    name: "Writing Team",
    username: "WritingTeam",
    shortDescription: "Grammar and clarity issues in achievements, proofreading, and title help.",
    reasons: [
      "Reporting achievements with grammatical mistakes.",
      "Reporting achievements with unclear or confusing descriptions.",
      "Requesting help from the team with proofreading achievement sets.",
      "Requesting help for coming up with original titles for achievements.",
    ],
  },
  {
    name: "RANews",
    username: "RANews",
    shortDescription: "Article submissions, article ideas, and getting involved with RANews.",
    reasons: [
      "Submitting a Play This Set, Wish This Set, or RAdvantage entry.",
      "Submitting a retrogaming article.",
      "Proposing a new article idea.",
      "Getting involved with RANews.",
    ],
  },
  {
    name: "RAEvents",
    username: "RAEvents",
    shortDescription: "Event submissions, questions, ideas, and issues.",
    reasons: ["Submissions, questions, ideas, or reporting issues related to events."],
  },
  {
    name: "DevQuest",
    username: "DevQuest",
    shortDescription: "DevQuest submissions, questions, ideas, and issues.",
    reasons: ["Submissions, questions, ideas, or reporting issues related to DevQuest."],
  },
  {
    name: "RACheats",
    username: "RACheats",
    shortDescription:
      "Reports of violations of the global leaderboard and achievement hunting rules.",
    reasons: [
      "If you believe someone is in violation of our [Global Leaderboard and Achievement Hunting Rules](https://docs.retroachievements.org/guidelines/users/global-leaderboard-and-achievement-hunting-rules.html#not-allowed).",
    ],
  },
];

export const buildContactEmbed = (): ContainerBuilder => {
  const collapsibles = teams.map((team) => buildTeamCollapsible(team));

  return new ContainerBuilder()
    .setAccentColor(COLORS.PRIMARY)
    .addTextDisplayComponents(
      new TextDisplayBuilder().setContent(
        "# Contact Us\n" +
          "If you would like to contact us, please send a site message to the appropriate team below.",
      ),
    )
    .addCollapsibleComponents((sec) => sec.addItems(collapsibles));
};
