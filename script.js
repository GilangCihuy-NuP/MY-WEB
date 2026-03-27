const CV_DATA = {
    education: `
        <h2>Riwayat Pendidikan</h2>
        <div class="semester-card" style="margin-top:20px;">

            <h3>Sekolah Dasar</h3>
            <p>SD Negeri 23 Merangin | 2013 - 2019</p>
        </div>
        
        <div class="semester-card" style="margin-top:20px;">

            <h3>Sekolah Menengah Pertama</h3>
            <p>SMP Negeri 2 Merangin | 2019 - 2022</p>
        </div>
        
        <div class="semester-card" style="margin-top:20px;">

            <h3>Sekolah Menengah Atas</h3>
            <p>SMA Negeri 2 Merangin-IPA | 2022 - 2025</p>
        </div>

        <div class="semester-card" style="margin-top:20px;">

            <h3>S1 Informatika</h3>
            <p>Universitas Ahmad Dahlan | 2025 - Sekarang</p>
        </div>
    `,
    // DATA SEMESTER BARU
    semester: `
        <h2>Academic Semester Logs</h2>
        <div class="semester-container">
            <div class="semester-card">
                <h3>Semester 1 (Lulus)</h3>
                <div class="course-list">
                    <span class="course-item">Dasar-Dasar Pemrograman</span>
                    <span class="course-item">Logika Informatika</span>
                    <span class="course-item">kalkulus informatika</span>
                    <span class="course-item">Manajemen data dan informasi </span>
                    <span class="course-item">Dasar sistem komputer</span>
                    <span class="course-item">Pancasila</span>
                    <span class="course-item">Al'Quran dan Hadis</span>
                </div>
            </div>
            <div class="semester-card">
                <h3>Semester 2 (Ongoing)</h3>
                <div class="course-list">
                    <span class="course-item">Kemuhamadyahaan</span>
                    <span class="course-item">Arsitektur Komputer</span>
                    <span class="course-item">Pemrograman Web</span>
                    <span class="course-item">Aljabar Linear</span>
                    <span class="course-item">Algorima pemrograman</span>
                    <span class="course-item">Matematika diskrit</span>
                    <span class="course-item">Bahasa indonesia</span>
                    <span class="course-item">khutbah</span>
                    <span class="course-item">Kewarganegaraan</span>
                </div>
            </div>
        </div>
    `,
    projects: `
        <h2>Proyek Pilihan</h2>
        <div class="stats-grid">
            <div class="stat-card"><h4>Security Audit</h4><p>Analisis port menggunakan Nmap.</p></div>
            <div class="stat-card"><h4>Modern Portfolio</h4><p>UI dengan Glassmorphism CSS.</p></div>
        </div>
    `,
    skills: `
        <h2>Keahlian Teknis</h2>
        <div class="stats-grid">
            <div class="stat-card"><h3>Core</h3><p>C++, JS, HTML, CSS</p></div>
            <div class="stat-card"><h3>Tools</h3><p>VS Code, Git, Dev-C++</p></div>
        </div>
    `
};

;

// Logika Navigasi Interaktif
const navItems = document.querySelectorAll('.nav-links li');
const mainSection = document.getElementById('about');
const dynamicContent = document.getElementById('dynamic-content');

navItems.forEach(item => {
    item.addEventListener('click', () => {
        navItems.forEach(i => i.classList.remove('active'));
        item.classList.add('active');

        const section = item.getAttribute('data-section');

        if (section === 'about') {
            mainSection.style.display = 'block';
            dynamicContent.innerHTML = '';
        } else {
            mainSection.style.display = 'none';
            // Render konten dari data objek
            dynamicContent.innerHTML = `
                <div class="fade-in">
                    ${CV_DATA[section]}
                </div>
            `;
        }
    });
});

const style = document.createElement('style');
style.textContent = `
    .fade-in {
        animation: fadeIn 0.5s ease-out;
    }
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
    }
`;
document.head.appendChild(style);