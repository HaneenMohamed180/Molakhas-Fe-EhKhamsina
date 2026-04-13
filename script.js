// تشغيل عرض المكتبة عند فتح الصفحة
document.addEventListener('DOMContentLoaded', displayNotes);

function uploadStudyNote() {
    const subject = document.getElementById('subjectName').value;
    const title = document.getElementById('noteTitle').value;
    const fileInput = document.getElementById('fileInput');

    // التحقق من المدخلات
    if (!subject || !title || fileInput.files.length === 0) {
        alert("برجاء إدخال اسم المادة، العنوان، واختيار ملف!");
        return;
    }

    const newNote = {
        id: Date.now(),
        subject: subject,
        title: title,
        fileName: fileInput.files[0].name,
        date: new Date().toLocaleDateString()
    };

    // حفظ في LocalStorage
    let notes = localStorage.getItem('studyHub_notes') ? JSON.parse(localStorage.getItem('studyHub_notes')) : [];
    notes.unshift(newNote); // إضافة الملخص الجديد في البداية
    localStorage.setItem('studyHub_notes', JSON.stringify(notes));

    // تحديث الواجهة
    displayNotes();

    // مسح الحقول
    document.getElementById('subjectName').value = '';
    document.getElementById('noteTitle').value = '';
    fileInput.value = '';
}

function displayNotes() {
    const library = document.getElementById('notesLibrary');
    library.innerHTML = ''; // مسح المكتبة الحالية قبل إعادة الرسم

    let notes = localStorage.getItem('studyHub_notes') ? JSON.parse(localStorage.getItem('studyHub_notes')) : [];

    notes.forEach(note => {
        const card = document.createElement('div');
        card.className = 'note-card';
        card.innerHTML = `
            <span class="subject-badge">${note.subject}</span>
            <h3>${note.title}</h3>
            <p style="font-size: 0.9rem; color: #666;">📄 ملف: ${note.fileName}</p>
            <p style="font-size: 0.8rem; color: #999;">📅 نُشر في: ${note.date}</p>
            <a href="#" class="download-btn" onclick="alert('سيبدأ تحميل الملف قريباً...')">تحميل الملخص 📥</a>
        `;
        library.appendChild(card);
    });
}

// ميزة البحث
function searchNotes() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    const cards = document.querySelectorAll('.note-card');

    cards.forEach(card => {
        const text = card.innerText.toLowerCase();
        card.style.display = text.includes(query) ? 'block' : 'none';
    });
}