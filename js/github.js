/* ==========================================================
   GITHUB
   Preparado para integração futura
========================================================== */

const githubUser =
    "helltsuki";


async function loadGitHubProjects() {

    try {

        const response =
            await fetch(
                `https://api.github.com/users/${githubUser}/repos?sort=updated&per_page=6`
            );


        if (!response.ok) {

            throw new Error(
                "GitHub API unavailable"
            );

        }


        const repositories =
            await response.json();


        console.log(
            "GitHub repositories:",
            repositories
        );


    } catch (error) {

        console.log(
            "GitHub não disponível neste ambiente."
        );

    }

}