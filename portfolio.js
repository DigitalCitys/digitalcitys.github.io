// Functions to build core fundamentals on each page (head, nav, etc.)

function buildHead() {
    document.head.insertAdjacentHTML('beforeend', 
        `
        <title>Giulia Spier | Software Engineer</title>
        <meta name="viewport" content="width=device-width, initial-scale=1">
        `
    );
}

function buildStartOfSite()
{
    let section = document.createElement('section');
    section.innerHTML =
    `
        <h1>👩‍💻 Giulia Spier | Software Engineer 👩‍💻</h1>
        <button id="hamburger" onclick=toggleNavMobile()><img src="images/hamburgerblack.png" alt="hamburger" style="width: 24px; height: auto;"> </button>
        <br>
        <div id=navBars>
            <nav>
                <ul>
                    <li><a href="index.html"><button>🪪 About</button></a></li>
                    <li><a href="skills.html"><button>🌟 Skills</button></a></li>
                    <li><a href="portfolio.html"><button>📂 Portfolio</button></a></li>
                    <li><a href="blender.html"><button><img src="images/blender.webp" alt="blender" style="width: 24px; height: auto;"> Blender</button></a></li>
                </ul>
            </nav>
            <nav>
                <ul>
                    <li class="socialLi"><a href="https://www.linkedin.com/in/giuliaspier2003/"><button style="font-size: 1.25em; margin-top: 0.5em;"><img src="images/linkedin.webp" alt="linkedin" style="width: 18px; height: auto;">LinkedIn</button></a></li>
                    <li class="socialLi"><a href="https://github.com/DigitalCitys"><button style="font-size: 1.25em; margin-top: 0.5em;"><img src="images/github.svg" alt="github" style="width: 18px; height: auto;">GitHub</button></a></li>
                </ul>
            </nav>
        </div>
    `
    document.body.appendChild(section);
    // hideNavOnMobile();
}

// For Portfolio page

function addToPersonalProjects(title, description) {
    let project = document.createElement('div');
    project.className = 'project';
    project.id = title;
    project.innerHTML = `<h4>${title}</h4><p>${description}</p>`;
    document.getElementById('personalProjects').appendChild(project);
}

function addProjectImage(projectTitle, imgPath)
{
    document.getElementById(projectTitle).insertAdjacentHTML('beforeend', 
        `
        <img src="${imgPath}" alt="${projectTitle}" style="width: 800px; height: auto;">
        `
    );
}

function addGithubLink(projectTitle, link)
{
    document.getElementById(projectTitle).insertAdjacentHTML
    ('beforeend',
        `
        <br><a href='${link}'><button class='bodyContentsButton'><img src="images/github-white-icon.svg" alt="github" style="width: 1em; height: auto; margin-right: 0.25em;">View the code in GitHub!</button></a><br><br>`
    );
}

function addProjectVideo(projectTitle, videoPath, width)
{
    document.getElementById(projectTitle).insertAdjacentHTML('beforeend', 
        `
        <video controls width=${width}>
        <source src=${videoPath} type="video/mp4" />
        
        Download the
        <a href=${videoPath}>MP4</a>
        video.
        </video>
        `
    );
}

function addToSchoolProjects(title, description) {
    let project = document.createElement('div');
    project.className = 'project';
    project.innerHTML = `<h4>${title}</h4><p>${description}</p>`;
    document.getElementById('schoolProjects').appendChild(project);
}

// For Skills page

function addSkill(name, imgPath)
{
    let skill = document.createElement('li');
    skill.innerHTML =
    `
        <img src="${imgPath}" alt="${name}" style="width: 4em; height: 4em;">
        ${name}
    `
    document.getElementById('programmingLanguages').appendChild(skill);
}

function hideNavOnMobile()
{
    let navBars = document.getElementById('navBars');

    if(window.innerWidth <= 600)
    {
        navBars.style.display = 'none';
    }
}

function toggleNavMobile()
{
    document.getElementById('navBars').classList.toggle('is-open'); // Toggles a class that defines when the nav bar is supposed to be open.
}