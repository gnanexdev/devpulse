const axios = require("axios");

const getRepositories = async (req, res) => {
  try {
    const { username } = req.params;

    if (!username) {
      return res.status(400).json({
        message: "GitHub username is required",
      });
    }

    const headers = {};

    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `token ${process.env.GITHUB_TOKEN}`;
    }

    const response = await axios.get(
      `https://api.github.com/users/${username}/repos`,
      {
        headers,
        params: {
          sort: "updated",
          order: "desc",
          per_page: 3,
        },
      }
    );

    const repositories = response.data.map((repo) => ({
      name: repo.name,
      description: repo.description || "No description",
      html_url: repo.html_url,
      language: repo.language || "Not specified",
      stars: repo.stargazers_count,
      updated_at: repo.updated_at,
    }));

    res.json({
      message: "Repositories retrieved successfully",
      repositories,
    });
  } catch (error) {
    if (error.response && error.response.status === 404) {
      return res.status(404).json({
        message: "GitHub user not found",
      });
    }

    res.status(500).json({
      message: "Failed to fetch repositories",
      error: error.message,
    });
  }
};

module.exports = {
  getRepositories,
};
