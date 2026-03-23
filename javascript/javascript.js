// SWILL INSTRUCTOR HUB - DYNAMIC & BEAUTIFUL
// Полный функционал с анимациями и динамическим обновлением

const STORAGE_KEY = 'swill_instructor_applications_v2';

let applications = [];

// Загрузка данных
function loadApplications() {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
        applications = JSON.parse(stored);
    } else {
        // Демо-данные для примера
        applications = [
            {
                id: Date.now() - 86400000,
                characterName: 'Shadow_Blade',
                age: 24,
                position: 'Офицер гильдии',
                occ: 'Ассасин / ДД',
                discordRank: 'Старший модератор',
                discordName: 'shadow_blade#4521',
                teachingExperience: 'Обучил более 30 новичков механике PvP и PvE. Провожу еженедельные тренировки. Разработал гайд по ротации способностей.',
                createdAt: new Date(Date.now() - 86400000).toLocaleString('ru-RU')
            },
            {
                id: Date.now() - 172800000,
                characterName: 'Iron_Will',
                age: 31,
                position: 'Лидер гильдии',
                occ: 'Воин / Танк',
                discordRank: 'Администратор',
                discordName: 'ironwill#8890',
                teachingExperience: '10+ лет опыта в рейдах. Обучил 50+ танков. Составил полный гайд по тактике для эндгейм контента.',
                createdAt: new Date(Date.now() - 172800000).toLocaleString('ru-RU')
            }
        ];
        saveApplications();
    }
    renderApplications();
    updateStats();
}

// Сохранение
function saveApplications() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(applications));
}

// Добавление заявки
function addApplication(data) {
    const newApp = {
        id: Date.now(),
        ...data,
        createdAt: new Date().toLocaleString('ru-RU')
    };
    applications.unshift(newApp);
    saveApplications();
    renderApplications();
    updateStats();
    return newApp;
}

// Удаление заявки
function deleteApplication(id) {
    applications = applications.filter(app => app.id !== id);
    saveApplications();
    renderApplications();
    updateStats();
    showNotification('Заявка удалена', 'error');
}

// Очистка всех
function clearAllApplications() {
    if (applications.length > 0) {
        if (confirm('⚠️ Удалить все заявки? Это действие невозможно отменить.')) {
            applications = [];
            saveApplications();
            renderApplications();
            updateStats();
            showNotification('Все заявки удалены', 'error');
        }
    } else {
        showNotification('Нет заявок для удаления', 'error');
    }
}

// Рендер карточек заявок
function renderApplications() {
    const grid = document.getElementById('applicationsGrid');
    if (!grid) return;

    if (applications.length === 0) {
        grid.innerHTML = `
            <div class="empty-state-cyber">
                <i class="fas fa-inbox"></i>
                <h3>Нет активных заявок</h3>
                <p>Заполните форму слева, чтобы добавить кандидата</p>
            </div>
        `;
        return;
    }

    grid.innerHTML = applications.map(app => `
        <div class="app-card" data-id="${app.id}">
            <div class="app-header">
                <div class="app-name">
                    <i class="fas fa-user-ninja"></i>
                    ${escapeHtml(app.characterName)}
                </div>
                <button class="delete-app-btn" data-id="${app.id}">
                    <i class="fas fa-trash-alt"></i>
                </button>
            </div>
            <div class="app-badges">
                <span class="badge-cyber-sm"><i class="fas fa-calendar"></i> ${app.age} лет</span>
                ${app.position ? `<span class="badge-cyber-sm"><i class="fas fa-briefcase"></i> ${escapeHtml(app.position)}</span>` : ''}
                ${app.occ ? `<span class="badge-cyber-sm"><i class="fas fa-dice-d6"></i> ${escapeHtml(app.occ)}</span>` : ''}
                ${app.discordRank ? `<span class="badge-cyber-sm"><i class="fab fa-discord"></i> ${escapeHtml(app.discordRank)}</span>` : ''}
            </div>
            <div class="app-experience">
                <i class="fas fa-graduation-cap"></i> <strong>Опыт обучения:</strong><br>
                ${escapeHtml(app.teachingExperience) || 'Не указано'}
            </div>
            <div class="app-discord">
                <i class="fab fa-discord"></i> ${escapeHtml(app.discordName)}
            </div>
            <div class="app-date">
                <i class="far fa-clock"></i> ${app.createdAt}
            </div>
        </div>
    `).join('');

    // Обработчики удаления
    document.querySelectorAll('.delete-app-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = parseInt(btn.dataset.id);
            deleteApplication(id);
        });
    });
}

// Обновление статистики
function updateStats() {
    const totalSpan = document.getElementById('totalApplicants');
    if (totalSpan) {
        totalSpan.textContent = applications.length;
    }
}

// Экранирование HTML
function escapeHtml(str) {
    if (!str) return '';
    return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

// Уведомления
function showNotification(message, type = 'success') {
    const container = document.getElementById('formNotification');
    if (!container) return;

    const icon = type === 'success' ? '✅' : '❌';
    container.innerHTML = `
        <div class="toast-${type}">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-triangle'}"></i>
            <span>${message}</span>
        </div>
    `;
    container.style.display = 'block';

    setTimeout(() => {
        container.innerHTML = '';
        container.style.display = 'none';
    }, 3000);
}

// Обработка формы
function setupForm() {
    const form = document.getElementById('instructorForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const characterName = document.getElementById('characterName')?.value.trim();
        const age = document.getElementById('age')?.value;
        const position = document.getElementById('position')?.value.trim() || '';
        const occ = document.getElementById('occ')?.value.trim() || '';
        const discordRank = document.getElementById('discordRank')?.value.trim() || '';
        const discordName = document.getElementById('discordName')?.value.trim();
        const teachingExperience = document.getElementById('teachingExperience')?.value.trim();

        // Валидация
        if (!characterName) {
            showNotification('Введите имя персонажа', 'error');
            return;
        }
        if (!age || age < 14 || age > 99) {
            showNotification('Введите корректный возраст (14-99 лет)', 'error');
            return;
        }
        if (!discordName) {
            showNotification('Введите имя в Discord', 'error');
            return;
        }
        if (!teachingExperience) {
            showNotification('Опишите опыт обучения новичков', 'error');
            return;
        }

        // Добавление
        addApplication({
            characterName,
            age: parseInt(age),
            position,
            occ,
            discordRank,
            discordName,
            teachingExperience
        });

        // Очистка формы
        form.reset();

        showNotification('Заявка успешно отправлена!', 'success');

        // Анимация прокрутки к списку
        const grid = document.getElementById('applicationsGrid');
        if (grid) {
            grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
}

// Инициализация
function init() {
    loadApplications();
    setupForm();

    const clearBtn = document.getElementById('clearAllBtn');
    if (clearBtn) {
        clearBtn.addEventListener('click', clearAllApplications);
    }
}

// Запуск
document.addEventListener('DOMContentLoaded', init);