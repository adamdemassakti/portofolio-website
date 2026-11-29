
// Tombol Explore My Projects
const heroButton = document.querySelector('.hero-button');

if (heroButton) {
    heroButton.addEventListener("click", function () {
        console.log("Button Explore My Projects clicked");
    });
}

// Interactive Skills
const skillButtons = document.querySelectorAll('.skill-item');
const skillDetail = document.querySelector('#skill-detail');

// Informasi setiap skill
const skillsDescriptions = {
    html: {
        title: 'HTML',
        description: 'HTML is used to build the structure and content of a website page.'
    },
    css: {
        title: 'CSS',
        description: 'CSS is used to control the appearance, color, layout, and animations of a website.'
    },
    javascript: {
        title: 'JavaScript',
        description: 'JavaScript is used to add interactivity and dynamic features to websites.'
    },
    nodejs: {
        title: 'Node.js',
        description: 'Node.js is used to run JavaScript on the server side.'
    },
    postgresql: {
        title: 'PostgreSQL',
        description: 'PostgreSQL is used to store and manage data in a database.'
    }
};

// Event ketika tombol skill diklik
skillButtons.forEach(button => {
    button.addEventListener('click', function () {
        const skill = this.dataset.skill;
        const detail = skillsDescriptions[skill];

        if (!detail || !skillDetail) return;

        skillDetail.innerHTML = `
            <h3>${detail.title}</h3>
            <p>${detail.description}</p>
        `;

        skillButtons.forEach(btn => {
            btn.classList.remove('active');
        });

        this.classList.add('active');
    });
});
