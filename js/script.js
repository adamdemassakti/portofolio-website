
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
        description: 'HTML digunakan untuk membangun struktur dan konten halaman website.'
    },
    css: {
        title: 'CSS',
        description: 'CSS digunakan untuk mengatur tampilan, warna, layout, dan animasi website.'
    },
    javascript: {
        title: 'JavaScript',
        description: 'JavaScript digunakan untuk menambahkan interaksi dan fitur dinamis pada website.'
    },
    nodejs: {
        title: 'Node.js',
        description: 'Node.js digunakan untuk menjalankan JavaScript di sisi server.'
    },
    postgresql: {
        title: 'PostgreSQL',
        description: 'PostgreSQL digunakan untuk menyimpan dan mengelola data dalam database.'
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
