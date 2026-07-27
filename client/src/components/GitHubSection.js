import { useState, useEffect, useCallback } from 'react';
import { SectionLabel } from './UI';
import axios from 'axios';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

export default function GitHubSection() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [contributionData, setContributionData] = useState([]);
  const [isVisible, setIsVisible] = useState(false);

  const generateContributionGrid = useCallback(() => {
    // Create 24 weeks of contribution data
    const weeks = 24;
    const days = 7;
    const data = [];
    for (let w = 0; w < weeks; w++) {
      for (let d = 0; d < days; d++) {
        const r = Math.random();
        let level = 0;
        if (r > 0.75) level = 3;
        else if (r > 0.55) level = 2;
        else if (r > 0.35) level = 1;
        data.push(level);
      }
    }
    setContributionData(data);
  }, []);

  const generateContributionMapFromData = useCallback((events, repos) => {
    // Create a map of dates to contribution counts
    const dateContributions = {};

    // Count events (PushEvent, PullRequestEvent, IssueCommentEvent, etc.)
    events.forEach((event) => {
      const date = event.created_at.split('T')[0];
      let contribution = 1;

      // Weight different event types
      if (event.type === 'PushEvent') contribution = event.payload?.commits?.length || 1;
      if (event.type === 'PullRequestEvent') contribution = 3;
      if (event.type === 'IssueCommentEvent') contribution = 1;
      if (event.type === 'CreateEvent') contribution = 2;

      dateContributions[date] = (dateContributions[date] || 0) + contribution;
    });

    // Create 24 weeks of data
    const weeks = 24;
    const days = 7;
    const data = [];
    const today = new Date();

    // Start from 24 weeks ago
    const startDate = new Date(today);
    startDate.setDate(startDate.getDate() - (weeks * 7));

    for (let w = 0; w < weeks; w++) {
      for (let d = 0; d < days; d++) {
        const currentDate = new Date(startDate);
        currentDate.setDate(currentDate.getDate() + w * 7 + d);
        const dateStr = currentDate.toISOString().split('T')[0];

        const count = dateContributions[dateStr] || 0;
        let level = 0;
        if (count > 20) level = 3;
        else if (count > 10) level = 2;
        else if (count > 0) level = 1;

        data.push({ level, count, date: dateStr });
      }
    }

    return data;
  }, []);

  const fetchRealContributionData = useCallback(async () => {
    try {
      // Fetch user's public events for contribution activity
      const eventsResponse = await axios.get(
        'https://api.github.com/users/MohdSafwan-ai/events/public?per_page=300'
      );

      // Fetch all user repos to get commit data
      const reposResponse = await axios.get(
        'https://api.github.com/users/MohdSafwan-ai/repos?per_page=100&sort=updated'
      );

      // Process events and repo data to generate contribution graph
      const contributionMap = generateContributionMapFromData(
        eventsResponse.data,
        reposResponse.data
      );
      setContributionData(contributionMap);
    } catch (error) {
      console.log('Using fallback contribution data');
      generateContributionGrid();
    }
  }, [generateContributionMapFromData, generateContributionGrid]);

  useEffect(() => {
    // Fetch repos from GitHub API
    axios
      .get('https://api.github.com/users/MohdSafwan-ai/repos?sort=updated&per_page=6')
      .then((res) => {
        setRepos(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));

    // Fetch real contribution data from GitHub GraphQL API
    fetchRealContributionData();
  }, [fetchRealContributionData]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.15 }
    );

    const githubSection = document.getElementById('github');
    if (githubSection) observer.observe(githubSection);

    return () => observer.disconnect();
  }, []);

  const levelColor = ['#1a1a1a', '#1a2d1a', '#1e4a1e', '#26702a'];

  const totalStars = repos.reduce((acc, repo) => acc + (repo.stargazers_count || 0), 0);
  const totalForks = repos.reduce((acc, repo) => acc + (repo.forks_count || 0), 0);

  return (
    <section id="github" className="py-28 border-t border-[#111]">
      <div className="max-w-6xl mx-auto px-6">
        <SectionLabel>05 — GitHub</SectionLabel>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Open source activity
          </h2>
          <a
            href="https://github.com/MohdSafwan-ai"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-mono text-[#555] hover:text-white transition-colors link-underline self-start"
          >
            @MohdSafwan-ai →
          </a>
        </div>

        {/* Contribution graph */}
        <motion.div
          className="p-6 rounded-2xl border border-[#1a1a1a] bg-[#0b0b0b] mb-10 overflow-x-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-[10px] font-mono text-[#555] tracking-wider mb-4">
            Contribution activity — last 6 months
          </div>
          <div className="flex gap-1" style={{ minWidth: '384px' }}>
            {Array.from({ length: 24 }, (_, w) => (
              <div key={w} className="flex flex-col gap-1">
                {Array.from({ length: 7 }, (_, d) => {
                  const index = w * 7 + d;
                  const dayData = contributionData[index];
                  const level = dayData?.level || 0;
                  const count = dayData?.count || 0;
                  const date = dayData?.date || '';

                  return (
                    <motion.div
                      key={d}
                      className="w-3 h-3 rounded-sm cursor-pointer group relative"
                      style={{ backgroundColor: levelColor[level] }}
                      title={`${count} contributions on ${date}`}
                      whileHover={{ scale: 1.2 }}
                      transition={{ duration: 0.2 }}
                    >
                      {/* Tooltip on hover */}
                      <div className="opacity-0 group-hover:opacity-100 absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-[#1a1a1a] text-[#b5b5b5] text-xs rounded whitespace-nowrap z-10 transition-opacity pointer-events-none">
                        {count} contributions<br/>{date}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2 mt-4 justify-end">
            <span className="text-[10px] font-mono text-[#444]">Less</span>
            {levelColor.map((c, i) => (
              <div
                key={i}
                className="w-2.5 h-2.5 rounded-sm"
                style={{ backgroundColor: c }}
              />
            ))}
            <span className="text-[10px] font-mono text-[#444]">More</span>
          </div>
        </motion.div>

        {/* Stat pills */}
        <motion.div
          className="flex flex-wrap gap-3 mb-10"
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {[
            { label: 'Public Repos', value: repos.length || '—' },
            { label: 'Total Stars', value: totalStars || '—' },
            { label: 'Total Forks', value: totalForks || '—' },
          ].map((s, idx) => (
            <motion.div
              key={s.label}
              className="flex items-baseline gap-2 px-5 py-3 rounded-full border border-[#1a1a1a] bg-[#0b0b0b]"
              initial={{ opacity: 0, x: -10 }}
              animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
              transition={{ duration: 0.5, delay: 0.15 + idx * 0.05 }}
              whileHover={{ borderColor: '#2a2a2a', backgroundColor: '#111' }}
            >
              <span className="text-lg font-bold text-white">{s.value}</span>
              <span className="text-xs font-mono text-[#555]">{s.label}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Repos grid */}
        {loading ? (
          <div className="text-center text-[#555] font-mono text-sm py-10">
            <motion.div
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              Loading repos...
            </motion.div>
          </div>
        ) : (
          <motion.div
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
            variants={containerVariants}
            initial="hidden"
            animate={isVisible ? 'visible' : 'hidden'}
          >
            {repos.map((repo) => (
              <motion.a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="card-lift group p-5 rounded-xl border border-[#1a1a1a] bg-[#0b0b0b] block"
                variants={itemVariants}
                whileHover={{ y: -4, borderColor: '#2a2a2a' }}
              >
                <div className="flex items-start justify-between mb-3">
                  <span className="text-sm font-mono font-medium text-white">
                    {repo.name}
                  </span>
                  <motion.svg
                    width="12"
                    height="12"
                    viewBox="0 0 10 10"
                    fill="none"
                    className="text-[#444] group-hover:text-white transition-colors mt-0.5"
                    whileHover={{ x: 2, y: -2 }}
                  >
                    <path
                      d="M1 9L9 1M9 1H3M9 1v6"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </motion.svg>
                </div>
                <p className="text-xs text-[#555] leading-relaxed mb-4">
                  {repo.description || 'No description'}
                </p>
                <div className="flex items-center gap-4 text-[11px] font-mono text-[#444]">
                  <span className="flex items-center gap-1">
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                    {repo.stargazers_count}
                  </span>
                  <span className="flex items-center gap-1">
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <circle cx="12" cy="18" r="3" />
                      <circle cx="6" cy="6" r="3" />
                      <circle cx="18" cy="6" r="3" />
                      <path d="M6 9v2a6 6 0 0 0 6 6M18 9v2a6 6 0 0 1-6 6" />
                    </svg>
                    {repo.forks_count}
                  </span>
                  <span className="ml-auto">{repo.language || '—'}</span>
                </div>
              </motion.a>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
