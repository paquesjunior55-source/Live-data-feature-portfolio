// =========================
// WAIT FOR THE PAGE TO LOAD
// =========================

document.addEventListener("DOMContentLoaded", function () {

    // =================================
    // READ MORE / READ LESS BUTTON
    // =================================

    const aboutButton = document.getElementById("about-btn");
    const moreAbout = document.getElementById("more-about");

    // Make sure both elements exist
    if (aboutButton && moreAbout) {

        // Start with the extra content hidden
        moreAbout.hidden = true;

        aboutButton.textContent = "Read More";

        // Button click
        aboutButton.addEventListener("click", function () {

            // Toggle hidden state
            moreAbout.hidden = !moreAbout.hidden;

            // Change button text
            if (moreAbout.hidden) {

                aboutButton.textContent = "Read More";

            } else {

                aboutButton.textContent = "Read Less";

            }

        });
    }


    // =================================
    // GITHUB LIVE DATA
    // =================================

    const githubRepos =
        document.getElementById("github-repos");

    const githubLoading =
        document.getElementById("github-loading");

    const githubError =
        document.getElementById("github-error");


    // Make sure the GitHub elements exist
    if (
        !githubRepos ||
        !githubLoading ||
        !githubError
    ) {
        return;
    }


    // =================================
    // DISPLAY GITHUB REPOSITORIES
    // =================================

    function displayRepositories(repositories) {

        // Clear the container
        githubRepos.innerHTML = "";


        repositories.forEach(function (repo) {

            // Create repository card
            const card =
                document.createElement("article");

            card.classList.add("github-card");


            // Create card content
            card.innerHTML = `
                <h3>${repo.name}</h3>

                <p>
                    ${
                        repo.description ||
                        "No description available."
                    }
                </p>

                <span class="github-language">
                    ${
                        repo.language ||
                        "Language not specified"
                    }
                </span>

                <a
                    href="${repo.html_url}"
                    target="_blank"
                    rel="noopener noreferrer">

                    View Repository →

                </a>
            `;


            // Add card to the page
            githubRepos.appendChild(card);

        });
    }


    // =================================
    // FETCH GITHUB REPOSITORIES
    // =================================

    async function getGitHubRepositories() {

        try {

            // Show loading state
            githubLoading.style.display = "block";

            // Clear previous error
            githubError.textContent = "";

            // Clear old repositories
            githubRepos.innerHTML = "";


            // Request GitHub data
            const response = await fetch(
                "https://api.github.com/users/paquesjunior55-source/repos"
            );


            // Check whether request succeeded
            if (!response.ok) {

                throw new Error(
                    `GitHub API returned ${response.status}`
                );

            }


            // Convert response to JSON
            const repositories =
                await response.json();


            // Hide loading state
            githubLoading.style.display = "none";


            // Check whether repositories exist
            if (
                !Array.isArray(repositories) ||
                repositories.length === 0
            ) {

                githubError.textContent =
                    "No public GitHub repositories were found.";

                return;
            }


            // Sort by most recently updated
            repositories.sort(function (a, b) {

                return new Date(b.updated_at) -
                       new Date(a.updated_at);

            });


            // Get the latest six
            const latestRepositories =
                repositories.slice(0, 6);


            // Display them
            displayRepositories(
                latestRepositories
            );


            // Show useful information in console
            console.log(
                "GitHub repositories loaded:",
                latestRepositories
            );

        }

        catch (error) {

            // Hide loading state
            githubLoading.style.display = "none";


            // Show visible error message
            githubError.textContent =
                "Unable to load my GitHub projects. Please try again later.";


            // Show technical error in console
            console.error(
                "GitHub API Error:",
                error
            );

        }
    }


    // =================================
    // START GITHUB REQUEST
    // =================================

    getGitHubRepositories();

});