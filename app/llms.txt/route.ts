import { DOCS, SECTION_ORDER } from "../(en)/docs/_lib/nav";
import {
  NAME,
  SITE_URL,
  SUMMARY,
  REPO_URL,
  LICENSE,
  DISCORD_URL,
  CLOUD_URL,
} from "../_lib/site";

/** Generated from the same manifest as the documentation navigation. */
export const dynamic = "force-static";

export function GET() {
  const body = `# ${NAME}

> Firetower runs teams of AI agents in Firetower Cloud sandboxes or on infrastructure you control. Built for enterprise, with an unopinionated harness and a choice of agents and models.

${SUMMARY}

Firetower connects three parts: a client, a control plane, and worker machines that run agents. The control plane is either Firetower Cloud at ${CLOUD_URL} or an installation you host yourself; the interface is the same web application in both cases. Closing the client does not stop work running on a worker. On a self-hosted installation, workers should run separately from the control-plane server.

Supported agents include Claude Code, Codex, Kimi, Cursor Agent and Mistral Vibe. Bring your own supported subscriptions or API credentials. Account fallback is optional: a same-agent switch resumes its conversation; switching agents starts a new conversation with a handoff. Provider limits and terms still apply.

An agent profile saves instructions, skills and execution settings. A workspace holds the work and can use one or more repositories, or none. Agent teams delegate to subagents in sub-workspaces. People and teams can share resources through directories and individual permissions. Use cases include coding, QA, security analysis, documentation and operations.

The Markdown guides below are generated from the published documentation on each build. Follow the relevant guide for exact steps and supported behavior. Product screenshots use sample data; they are not evidence that an installation, backup or upgrade has completed. The source is licensed under ${LICENSE}.

${SECTION_ORDER.map(
  (section) =>
    `## ${section}\n\n${DOCS.filter((d) => d.section === section)
      .map(
        (d) =>
          `- [${d.title}](${SITE_URL}/docs/${d.slug || "index"}.md): ${d.description}`,
      )
      .join("\n")}`,
).join("\n\n")}

## Enterprise services

Firetower remains free to self-host. Optional services cover deployment and onboarding, scoped agent workflow implementation, and ongoing technical support. Support coverage and responsibilities are agreed per engagement; infrastructure and AI provider costs remain separate.

- [Enterprise offer](${SITE_URL}/enterprise.md): Scope, pilot deliverables and support options in Markdown.
- [Enterprise page](${SITE_URL}/enterprise): Discuss a deployment with the Firetower team.

## Languages

English is the default. The homepage, Enterprise offer and all documentation guides are also available in French.

- [French website](${SITE_URL}/fr): Présentation du produit.
- [French Enterprise page](${SITE_URL}/fr/enterprise): Déploiement, workflows et assistance.

- [French documentation](${SITE_URL}/fr/docs): Guides en français.
- [French documentation index](${SITE_URL}/fr/llms.txt): Liens vers tous les guides en Markdown.
- [Complete French documentation](${SITE_URL}/fr/llms-full.txt): Documentation complète en français.

## Optional

- [Complete documentation](${SITE_URL}/llms-full.txt): All documentation in one Markdown file. Prefer individual guides for focused questions.
- [Website](${SITE_URL}): Product overview.
- [Firetower Cloud](${CLOUD_URL}): The hosted control plane. Sign in to start.
- [Source repository](${REPO_URL}): Application source, issues and releases.
- [Terms of Service](${SITE_URL}/terms): The contract for Firetower Cloud.
- [Privacy Policy](${SITE_URL}/privacy): What Firetower Cloud collects and for how long. Conversations are deleted within a minute of a workspace ending.
- [Community support](${DISCORD_URL}): Firetower Discord.
`;
  return new Response(body, {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
