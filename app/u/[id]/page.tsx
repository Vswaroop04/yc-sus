import { notFound } from "next/navigation";
import profiles from "@/data/profiles.json";
import styles from "./profile.module.css";

type LinkKey = "linkedin" | "github" | "x" | "website" | "email";

const linkMeta: Record<LinkKey, { label: string; icon: string; prefix?: string }> = {
  linkedin: { label: "LinkedIn", icon: "in" },
  github: { label: "GitHub", icon: "gh" },
  x: { label: "X (Twitter)", icon: "𝕏" },
  website: { label: "Website", icon: "🌐" },
  email: { label: "Email", icon: "✉", prefix: "mailto:" },
};

export default async function ProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const profile = (profiles as Record<string, { name: string; role: string; avatar: string; links: Record<LinkKey, string> }>)[id];

  if (!profile) notFound();

  const activeLinks = (Object.entries(profile.links) as [LinkKey, string][]).filter(([, v]) => v);

  const initials = profile.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <main className={styles.main}>
      <div className={styles.card}>
        <div className={styles.avatar}>
          {profile.avatar ? (
            <img src={profile.avatar} alt={profile.name} className={styles.avatarImg} />
          ) : (
            <span className={styles.initials}>{initials}</span>
          )}
        </div>
        <h1 className={styles.name}>{profile.name}</h1>
        {profile.role && <p className={styles.role}>{profile.role}</p>}

        <div className={styles.links}>
          {activeLinks.map(([key, url]) => {
            const meta = linkMeta[key];
            const href = meta.prefix ? `${meta.prefix}${url}` : url;
            return (
              <a key={key} href={href} target="_blank" rel="noopener noreferrer" className={`${styles.link} ${styles[key]}`}>
                <span className={styles.linkIcon}>{meta.icon}</span>
                <span className={styles.linkLabel}>{meta.label}</span>
                <span className={styles.arrow}>→</span>
              </a>
            );
          })}
        </div>
      </div>
    </main>
  );
}
