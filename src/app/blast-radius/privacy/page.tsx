import type { Metadata } from "next";
import Link from "next/link";

/*
 * Privacy policy for Blast Radius (Atlassian Forge apps, Codegeist 2026).
 * Linked from the apps' install screen (Atlassian developer console → Distribution).
 * Static page: no client JavaScript needed. Colors use the same Tailwind names as the
 * rest of the site, so the light theme (theme-light.css) re-colors it automatically.
 * Source text: blast-radius repo, docs/privacy-policy.md. Keep both in step.
 */

export const metadata: Metadata = {
  title: "Blast Radius: Privacy Policy",
  description:
    "What data the Blast Radius apps for Jira and Bitbucket store, where it is kept, and who can see it.",
  alternates: { canonical: "/blast-radius/privacy" },
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="text-xl font-semibold text-white">{title}</h2>
      {children}
    </section>
  );
}

export default function BlastRadiusPrivacy() {
  return (
    <main className="relative z-10 mx-auto max-w-3xl px-5 py-16 sm:py-24">
      <article
        className="space-y-10 rounded-2xl border p-6 sm:p-10 leading-relaxed text-zinc-300"
        style={{
          background: "var(--glass-bg-strong)",
          borderColor: "var(--glass-border)",
          backdropFilter: "blur(var(--glass-blur))",
        }}
      >
        <header className="space-y-3">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">Blast Radius: Privacy Policy</h1>
          <p className="text-sm text-zinc-500">Last updated: 10 December 2026</p>
          <p>
            Blast Radius is made of two Atlassian Forge apps, <strong className="text-white">Blast Radius for Jira</strong>{" "}
            and <strong className="text-white">Blast Radius for Bitbucket</strong>. They help software teams see which
            teams are affected by a breaking API change and track each team&apos;s sign-off. This policy explains what
            data the apps use, where it is kept, and who can see it.
          </p>
        </header>

        <Section title="The short version">
          <ul className="list-disc space-y-1 pl-6">
            <li>
              All data stays inside Atlassian&apos;s cloud, in the Forge storage of <strong className="text-white">your own</strong>{" "}
              Jira site and Bitbucket workspace.
            </li>
            <li>The apps don&apos;t use any outside servers, analytics, advertising or tracking.</li>
            <li>The developer doesn&apos;t receive, sell or share your data.</li>
          </ul>
        </Section>

        <Section title="What the apps store">
          <p>
            <strong className="text-white">Blast Radius for Jira</strong> stores the following in your site&apos;s Forge
            storage:
          </p>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              <strong className="text-white">The consumer registry</strong> your admins enter: API names, repository
              names, contract file paths, team names, Jira space keys, the operations each team uses, and each team
              owner&apos;s <strong className="text-white">Atlassian account ID</strong>.
            </li>
            <li>
              <strong className="text-white">Pull request records</strong>, for each pull request that changes a
              registered API contract:
              <ul className="mt-1 list-[circle] space-y-1 pl-6">
                <li>repository, pull request number, title, source branch and commit;</li>
                <li>the breaking changes found;</li>
                <li>the affected teams and their Jira work item keys;</li>
                <li>
                  who acknowledged, as an <strong className="text-white">account ID</strong>, and when;
                </li>
                <li>whether it is open, merged or declined;</li>
                <li>a short history of events.</li>
              </ul>
            </li>
            <li>
              <strong className="text-white">Reminder counts</strong>, which record when a team was last reminded.
            </li>
            <li>
              <strong className="text-white">Connection data</strong>: a randomly generated signing secret in
              Forge&apos;s encrypted secret storage, together with when it was created and the{" "}
              <strong className="text-white">account ID</strong> of the admin who created it, and the time Bitbucket
              last contacted the site.
            </li>
          </ul>
          <p>
            <strong className="text-white">Blast Radius for Bitbucket</strong> stores its connection to your Jira site:
            the site&apos;s Blast Radius address, the signing secret, when it was saved, and the account ID of the admin
            who saved it. It keeps this in encrypted secret storage.
          </p>
          <p>
            <strong className="text-white">Atlassian account IDs</strong> are the only personal data the apps store.
            They don&apos;t store names, email addresses or passwords.
          </p>
        </Section>

        <Section title="What the apps read and create">
          <ul className="list-disc space-y-2 pl-6">
            <li>
              <strong className="text-white">Bitbucket:</strong> when a pull request is checked, the app reads the API
              contract files (OpenAPI) it changes. It compares the versions to find breaking changes.{" "}
              <strong className="text-white">File contents are not stored.</strong>
            </li>
            <li>
              <strong className="text-white">Jira:</strong> the app creates and links migration work items, adds
              comments (for example acknowledgements and reminders that mention team owners), and adds a label and a
              small property to its work items. On the pull request, Bitbucket shows a Blast Radius check and report.
            </li>
            <li>
              <strong className="text-white">Between the apps:</strong> the Bitbucket app sends the pull request details
              and breaking changes to <strong className="text-white">your</strong> paired Jira site only. It signs every
              message, and it can only send to Atlassian web trigger addresses.
            </li>
          </ul>
        </Section>

        <Section title="Rovo and AI tools">
          <p>
            Blast Radius offers a Rovo agent and tools. Rovo is Atlassian&apos;s own AI. If a site admin chooses to
            enable external MCP access, AI tools that your users connect (for example coding assistants) receive the
            answers those tools return. These answers include team names, operations, work item keys and pull request
            details. Blast Radius doesn&apos;t send data to any AI service itself.
          </p>
        </Section>

        <Section title="Who can see the data">
          <ul className="list-disc space-y-2 pl-6">
            <li>People in your Jira site and Bitbucket workspace, according to your Atlassian permissions.</li>
            <li>
              The developer <strong className="text-white">can&apos;t</strong> read your app storage. Atlassian&apos;s
              Forge platform keeps diagnostic logs: event names, ids (including account IDs), repository names, work
              item keys, counts and error messages, but never secrets or file contents. The
              developer can see them only where your admin allows Atlassian to share app logs.
            </li>
          </ul>
        </Section>

        <Section title="How long data is kept">
          <p>
            Data stays in your site&apos;s Forge storage while the app is installed. You can change or remove the
            registry at any time on the admin page. When the app is uninstalled, Atlassian deletes its stored data
            according to Forge&apos;s data retention rules.
          </p>
        </Section>

        <Section title="Security">
          <ul className="list-disc space-y-1 pl-6">
            <li>Messages between the apps are signed (HMAC-SHA256) and expire after 5 minutes.</li>
            <li>Each Jira site has its own secret, which admins can replace or remove at any time.</li>
            <li>Secrets are kept only in Forge&apos;s encrypted secret storage, and never in logs.</li>
          </ul>
        </Section>

        <Section title="Contact">
          <p>
            Questions about privacy: Venkata Rohith Pesala. Contact details are at{" "}
            <Link href="/" className="text-blue-400 underline underline-offset-2 hover:text-blue-300">
              vrpesala.com
            </Link>
            .
          </p>
        </Section>
      </article>
    </main>
  );
}
