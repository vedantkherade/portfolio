import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, BookOpen, Users } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';
import { SITE_CONFIG } from '../data/socialLinks';

const GITHUB_USERNAME = SITE_CONFIG.githubUsername;

export default function GitHubSection() {
  const [profile, setProfile] = useState(null);
  const [contributions, setContributions] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchGitHubData() {
      setLoading(true);
      setError(false);

      try {
        const userRes = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
          signal: controller.signal,
        });

        if (!userRes.ok) throw new Error('GitHub user API unavailable');
        const userData = await userRes.json();
        setProfile(userData);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(true);
        }
      } finally {
        setLoading(false);
      }

      // Separately fetch public contribution heatmap data (only display if real data returns)
      try {
        const contribRes = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`,
          { signal: controller.signal }
        );
        if (contribRes.ok) {
          const contribData = await contribRes.json();
          if (Array.isArray(contribData?.contributions) && contribData.contributions.length > 0) {
            setContributions({
              total: contribData?.total?.lastYear ?? null,
              days: contribData.contributions,
            });
          }
        }
      } catch {
        // Silently omit contribution heatmap if external endpoint is unreachable
      }
    }

    fetchGitHubData();
    return () => controller.abort();
  }, []);

  const profileUrl = `https://github.com/${GITHUB_USERNAME}`;
  const reposUrl = `https://github.com/${GITHUB_USERNAME}?tab=repositories`;

  return (
    <section id="github" className="pt-24 sm:pt-32">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionHeading
            eyebrow="Open Source & Code"
            title="GitHub Activity"
            subtitle="Live profile details and contribution activity fetched directly from GitHub."
            className="mb-0"
          />

          <div className="flex flex-col sm:flex-row flex-wrap gap-2.5 sm:gap-3 w-full md:w-auto">
            <div className="float-pill w-full sm:w-auto">
              <Button href={profileUrl} target="_blank" variant="primary" size="md" className="w-full sm:w-auto justify-center">
                <Github className="h-4 w-4" />
                GitHub Profile
              </Button>
            </div>
            <div className="float-pill w-full sm:w-auto" style={{ animationDelay: '-1.8s' }}>
              <Button href={reposUrl} target="_blank" variant="ghost" size="md" className="w-full sm:w-auto justify-center">
                View Repositories
                <ExternalLink className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Loading skeleton */}
        {loading && (
          <div className="rounded-3xl border border-[var(--line)] bg-[var(--card)] p-8 animate-pulse">
            <div className="h-5 w-48 rounded bg-[var(--line)] mb-4" />
            <div className="h-24 w-full rounded-2xl bg-[var(--line)]/60" />
          </div>
        )}

        {/* Real GitHub Profile & Stats */}
        {!loading && profile && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="space-y-6"
          >
            {/* Profile Summary Bar */}
            <div className="spotlight-card rounded-3xl p-5 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 sm:gap-6">
              <div className="relative z-10 flex items-center gap-3.5 sm:gap-4 min-w-0">
                {profile.avatar_url && (
                  <img
                    src={profile.avatar_url}
                    alt={`${profile.login} on GitHub`}
                    loading="lazy"
                    className="h-12 w-12 sm:h-14 sm:w-14 shrink-0 rounded-2xl border border-[var(--line)] object-cover"
                  />
                )}
                <div className="min-w-0">
                  <a
                    href={profile.html_url || profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-display text-lg sm:text-xl font-extrabold text-[var(--ink)] hover:text-[var(--ac)] transition-colors no-underline inline-flex items-center gap-1.5 break-all"
                  >
                    @{profile.login}
                    <ExternalLink className="h-4 w-4 shrink-0" />
                  </a>
                  {profile.bio && (
                    <p className="mt-1 text-sm text-[var(--mut)] m-0 max-w-xl">{profile.bio}</p>
                  )}
                </div>
              </div>

              <div className="relative z-10 flex flex-wrap gap-6 sm:gap-8">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--mut)]">
                    <BookOpen className="h-3.5 w-3.5 text-[var(--ac)]" />
                    Public Repos
                  </div>
                  <div className="font-display text-2xl font-extrabold text-[var(--ink)]">
                    {profile.public_repos}
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--mut)]">
                    <Users className="h-3.5 w-3.5 text-[var(--ac2)]" />
                    Followers
                  </div>
                  <div className="font-display text-2xl font-extrabold text-[var(--ink)]">
                    {profile.followers}
                  </div>
                </div>
              </div>
            </div>

            {/* Real Contribution Heatmap (only shown when real API data is retrieved) */}
            {contributions && (
              <div className="rounded-3xl border border-[var(--line)] bg-[var(--card)] p-4 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <h3 className="font-display text-base sm:text-lg font-extrabold text-[var(--ink)] m-0">
                    Contribution Heatmap
                  </h3>
                  {typeof contributions.total === 'number' && (
                    <span className="text-xs font-semibold text-[var(--mut)]">
                      {contributions.total} contributions in the last year
                    </span>
                  )}
                </div>
                <p className="sm:hidden text-[11px] font-medium text-[var(--mut)] mb-2 m-0">
                  Swipe horizontally to view full year →
                </p>

                <div className="overflow-x-auto pb-2">
                  <div
                    className="grid grid-rows-7 grid-flow-col gap-1 w-max"
                    aria-label="GitHub contribution heatmap"
                  >
                    {contributions.days.map((day) => {
                      const level = Math.min(4, Math.max(0, Number(day.level) || 0));
                      const bgMap = {
                        0: 'var(--line)',
                        1: 'color-mix(in srgb, var(--ac) 30%, var(--line))',
                        2: 'color-mix(in srgb, var(--ac) 55%, var(--line))',
                        3: 'color-mix(in srgb, var(--ac) 80%, var(--line))',
                        4: 'var(--ac)',
                      };
                      return (
                        <span
                          key={day.date}
                          title={`${day.count} contributions on ${day.date}`}
                          className="h-3 w-3 rounded-[3px] transition-transform hover:scale-125"
                          style={{ backgroundColor: bgMap[level] }}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        )}

        {/* Honest fallback when offline or GitHub API rate-limited */}
        {!loading && error && (
          <div className="rounded-3xl border border-[var(--line)] bg-[var(--card)] p-7 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-xl font-extrabold text-[var(--ink)] m-0">
                Explore Vedant&apos;s Code on GitHub
              </h3>
              <p className="mt-2 text-sm text-[var(--mut)] max-w-xl m-0">
                Live GitHub statistics could not be loaded right now. Visit the GitHub profile
                directly to inspect public repositories and recent commits.
              </p>
            </div>
            <Button href={profileUrl} target="_blank" variant="primary" size="md">
              <Github className="h-4 w-4" />
              github.com/{GITHUB_USERNAME}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
