// Shared renderer for the homepage and project library.
async function initializeProjects() {
    const grid = document.querySelector('[data-project-grid]');
    const filters = document.querySelector('[data-project-filters]');
    const status = document.querySelector('[data-project-status]');
    if (!grid) return;

    const featuredOnly = grid.dataset.projectGrid === 'featured';
    const setStatus = message => { if (status) status.textContent = message; };
    const create = (tag, className, text = '') => {
        const element = document.createElement(tag);
        element.className = className;
        element.textContent = text;
        return element;
    };

    function createProjectCard(project) {
        const card = create('article', 'project-card');
        const media = create('div', 'project-image-container');
        const placeholder = create('div', 'project-placeholder', project.category);
        media.append(placeholder);

        if (project.image) {
            const image = create('img', 'project-image');
            image.alt = `${project.title} preview`;
            image.loading = 'lazy';
            image.addEventListener('load', () => { placeholder.hidden = true; });
            image.addEventListener('error', () => image.remove());
            image.src = project.image;
            media.append(image);
        }

        const content = create('div', 'project-content');
        const technologies = create('div', 'project-technologies');
        for (const technology of project.technologies) {
            technologies.append(create('span', 'project-tag', technology));
        }
        content.append(
            create('p', 'project-category', project.category),
            create('h3', 'project-title', project.title),
            create('p', 'project-description', project.description),
            technologies
        );

        const links = create('div', 'project-links');
        if (project.github) {
            const link = create('a', 'project-github');
            link.href = project.github;
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            link.setAttribute('aria-label', `View ${project.title} on GitHub`);
            const icon = create('img', '');
            icon.src = 'assets/icons/socials/git.svg';
            icon.alt = '';
            link.append(icon, document.createTextNode('View GitHub'));
            links.append(link);
        }

        // Case studies are intentionally disabled until content is ready.
        /*
        if (project.caseStudy) {
            const link = create('a', 'project-case-study', 'Case Study');
            link.href = project.caseStudy;
            links.append(link);
        }
        */
        if (links.children.length) content.append(links);
        card.append(media, content);
        return card;
    }

    function renderProjects(projects) {
        grid.replaceChildren(...projects.map(createProjectCard));
        setStatus(projects.length === 0
            ? (featuredOnly ? 'No featured projects yet.' : 'No projects available in this category.')
            : (featuredOnly ? '' : `${projects.length} ${projects.length === 1 ? 'project' : 'projects'}`));
    }

    try {
        setStatus('Loading projects...');
        const response = await fetch('data/projects.json');
        if (!response.ok) throw new Error(`Project data: HTTP ${response.status}`);
        const projects = await response.json();
        if (!Array.isArray(projects)) throw new Error('Project data must be an array.');

        if (featuredOnly) {
            renderProjects(projects.filter(project => project.featured).slice(0, 6));
            // Register reveal only after the grid has real dimensions.
            if (grid.children.length && typeof observeReveals === 'function') {
                grid.classList.add('revealup');
                observeReveals(grid);
            }
            return;
        }

        renderProjects(projects);
        if (!filters) return;
        const categories = ['All', ...new Set(projects.map(project => project.category))];
        const buttons = categories.map(category => {
            const button = create('button', 'project-filter', category);
            button.type = 'button';
            button.setAttribute('aria-pressed', String(category === 'All'));
            button.classList.toggle('selected', category === 'All');
            button.addEventListener('click', () => {
                for (const candidate of buttons) {
                    const selected = candidate === button;
                    candidate.classList.toggle('selected', selected);
                    candidate.setAttribute('aria-pressed', String(selected));
                }
                renderProjects(category === 'All' ? projects : projects.filter(project => project.category === category));
            });
            return button;
        });
        filters.replaceChildren(...buttons);
    } catch (error) {
        console.error('Unable to load portfolio projects:', error);
        setStatus(location.protocol === 'file:'
            ? 'Open the portfolio through a local server to load projects (see README).'
            : 'Projects could not be loaded. Please refresh or check the project data file.');
    }
}

initializeProjects();
