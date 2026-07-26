const express = require('express');
const router = express.Router();
const https = require('https');

const GITHUB_USERNAME = 'MohdSafwan-ai';

// Helper to fetch from GitHub API
function fetchGitHub(path) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'api.github.com',
      path,
      headers: {
        'User-Agent': 'Portfolio-App',
        Accept: 'application/vnd.github.v3+json',
      },
    };

    if (process.env.GITHUB_TOKEN) {
      options.headers.Authorization = `token ${process.env.GITHUB_TOKEN}`;
    }

    https.get(options, (res) => {
      let data = '';
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => {
        try {
          resolve(JSON.parse(data));
        } catch {
          reject(new Error('Failed to parse GitHub response'));
        }
      });
    }).on('error', reject);
  });
}

// GET /api/github/repos — Get user repos
router.get('/repos', async (req, res) => {
  try {
    const repos = await fetchGitHub(
      `/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`
    );
    res.json({ success: true, data: repos });
  } catch (error) {
    console.error('GitHub repos error:', error.message);
    res.status(500).json({ error: 'Failed to fetch repos' });
  }
});

// GET /api/github/profile — Get user profile
router.get('/profile', async (req, res) => {
  try {
    const profile = await fetchGitHub(`/users/${GITHUB_USERNAME}`);
    res.json({ success: true, data: profile });
  } catch (error) {
    console.error('GitHub profile error:', error.message);
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
});

// GET /api/github/stats — Get aggregated stats
router.get('/stats', async (req, res) => {
  try {
    const repos = await fetchGitHub(
      `/users/${GITHUB_USERNAME}/repos?per_page=100`
    );

    const totalStars = repos.reduce((acc, repo) => acc + (repo.stargazers_count || 0), 0);
    const totalForks = repos.reduce((acc, repo) => acc + (repo.forks_count || 0), 0);
    const languages = [...new Set(repos.map((r) => r.language).filter(Boolean))];

    res.json({
      success: true,
      data: {
        publicRepos: repos.length,
        totalStars,
        totalForks,
        languages,
      },
    });
  } catch (error) {
    console.error('GitHub stats error:', error.message);
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

module.exports = router;
