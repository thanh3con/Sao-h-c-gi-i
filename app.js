const STORAGE_KEY = "sao-hoc-gioi-progress-v3";
const LEGACY_STORAGE_KEYS = ["sao-hoc-gioi-progress-v2", "sao-hoc-gioi-progress-v1"];
const courses = window.GRADE3_COURSES;
const characters = {
  cherry: { name: "Cherry", image: "./assets/cherry-chibi.svg", greeting: "Cùng mở những kho báu kiến thức nhé!" },
  berry: { name: "Berry", image: "./assets/berry-chibi.svg", greeting: "Mình cùng vượt thử thách và gom sao nào!" }
};
const exams = [
  { id: "mid-hk1", title: "Giữa học kì I", icon: "🍂", modules: [0, 1], count: 20 },
  { id: "end-hk1", title: "Cuối học kì I", icon: "🎄", modules: [0, 1, 2, 3], count: 20 },
  { id: "mid-hk2", title: "Giữa học kì II", icon: "🌷", modules: [4, 5], count: 20 },
  { id: "end-year", title: "Cuối năm", icon: "🏆", modules: [0, 1, 2, 3, 4, 5, 6, 7], count: 20 },
  { id: "convenient", title: "Tính thuận tiện", icon: "⚡", count: 12 }
];
const progress = readProgress();
const appView = document.getElementById("appView");
const starCount = document.getElementById("starCount");
const installButton = document.getElementById("installButton");
const installDialog = document.getElementById("installDialog");
const soundToggle = document.getElementById("soundToggle");
const soundToggleIcon = document.getElementById("soundToggleIcon");
const soundToggleLabel = document.getElementById("soundToggleLabel");
let screen = "home";
let selectedCourse = "math";
let quiz = freshQuiz();
let examRun = freshExamRun();
let dailyRun = freshDailyRun();
let deferredInstallPrompt = null;
let audioContext = null;

function freshQuiz() { return { moduleId: "", index: 0, selected: -1, checked: false, score: 0, hint: false }; }
function freshExamRun() { return { examId: "", questions: [], index: 0, selected: -1, checked: false, score: 0, finished: false, stars: 0 }; }
function freshDailyRun() { return { questions: [], index: 0, selected: -1, checked: false, score: 0, hint: false, finished: false, stars: 0 }; }

function readProgress() {
  const empty = { character: "cherry", stars: 0, completedModules: [], moduleRewards: [], examRewards: [], bestScores: {}, dailySeen: [], dailyCompletedDate: "", dailyStreak: 0, dailySession: null, soundEnabled: true };
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || LEGACY_STORAGE_KEYS.map((key) => localStorage.getItem(key)).find(Boolean);
    const saved = JSON.parse(raw || "null");
    if (!saved || typeof saved !== "object") return empty;
    return {
      character: characters[saved.character] ? saved.character : "cherry",
      stars: Number.isFinite(saved.stars) ? Math.max(0, saved.stars) : 0,
      completedModules: Array.isArray(saved.completedModules) ? saved.completedModules : [],
      moduleRewards: Array.isArray(saved.moduleRewards) ? saved.moduleRewards : [],
      examRewards: Array.isArray(saved.examRewards) ? saved.examRewards : [],
      bestScores: saved.bestScores && typeof saved.bestScores === "object" ? saved.bestScores : {},
      dailySeen: Array.isArray(saved.dailySeen) ? saved.dailySeen : [],
      dailyCompletedDate: typeof saved.dailyCompletedDate === "string" ? saved.dailyCompletedDate : "",
      dailyStreak: Number.isFinite(saved.dailyStreak) ? Math.max(0, saved.dailyStreak) : 0,
      dailySession: saved.dailySession && typeof saved.dailySession === "object" ? saved.dailySession : null,
      soundEnabled: saved.soundEnabled !== false
    };
  } catch (_error) { return empty; }
}

function saveProgress() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); } catch (_error) { /* Chế độ riêng tư có thể tắt lưu trữ. */ }
  updateStarCount();
}

function updateStarCount() { starCount.textContent = String(progress.stars); }
function updateSoundToggle() {
  soundToggle.setAttribute("aria-pressed", String(progress.soundEnabled));
  soundToggle.setAttribute("aria-label", progress.soundEnabled ? "Tắt âm thanh" : "Bật âm thanh");
  soundToggleIcon.textContent = progress.soundEnabled ? "🔊" : "🔇";
  soundToggleLabel.textContent = progress.soundEnabled ? "Âm thanh bật" : "Âm thanh tắt";
}
function playSound(kind) {
  if (!progress.soundEnabled) return;
  const AudioContextType = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextType) return;
  try {
    if (!audioContext) audioContext = new AudioContextType();
    const playNotes = () => {
      if (!audioContext || audioContext.state !== "running") return;
      const tunes = {
        correct: [659.25, 880],
        encouragement: [392, 493.88],
        reward: [523.25, 659.25, 783.99, 1046.5]
      };
      const notes = tunes[kind] || tunes.correct;
      const start = audioContext.currentTime;
      notes.forEach((frequency, index) => {
        const oscillator = audioContext.createOscillator();
        const volume = audioContext.createGain();
        const noteStart = start + index * 0.105;
        const duration = kind === "reward" ? 0.24 : 0.19;
        oscillator.type = "sine";
        oscillator.frequency.setValueAtTime(frequency, noteStart);
        volume.gain.setValueAtTime(0.0001, noteStart);
        volume.gain.exponentialRampToValueAtTime(kind === "encouragement" ? 0.035 : 0.055, noteStart + 0.025);
        volume.gain.exponentialRampToValueAtTime(0.0001, noteStart + duration);
        oscillator.connect(volume);
        volume.connect(audioContext.destination);
        oscillator.start(noteStart);
        oscillator.stop(noteStart + duration + 0.01);
      });
    };
    if (audioContext.state === "suspended") audioContext.resume().then(playNotes).catch(() => {});
    else playNotes();
  } catch (_error) { /* Một số thiết bị hoặc trình duyệt có thể không hỗ trợ âm thanh web. */ }
}
function localDateKey(date = new Date()) { return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-"); }
function shuffled(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
function isModuleDone(id) { return progress.completedModules.includes(id); }
function selectedCharacter() { return characters[progress.character] || characters.cherry; }
function currentModule() {
  for (const course of Object.values(courses)) {
    const found = course.modules.find((module) => module.id === quiz.moduleId);
    if (found) return found;
  }
  return null;
}
function esc(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}

function homeTemplate() {
  const characterCards = Object.entries(characters).map(([id, character]) => {
    const pressed = progress.character === id;
    return '<button class="character-choice" type="button" data-character="' + id + '" aria-pressed="' + pressed + '"><img src="' + character.image + '" alt=""><span>' + character.name + '<small>' + (pressed ? "Nhân vật của em" : "Chọn nhân vật") + '</small></span></button>';
  }).join("");
  const active = courses[selectedCourse];
  const done = active.modules.filter((module) => isModuleDone(module.id)).length;
  const modules = active.modules.map((module, index) => moduleCard(module, index, active.id)).join("");
  const testCards = exams.map((exam) => {
    const doneExam = progress.examRewards.includes(exam.id);
    const description = exam.id === "convenient" ? "12 câu tính nhanh • mẹo nhóm số" : exam.count + " câu tổng hợp • có lời giải";
    return '<article class="exam-card"><span class="exam-icon" aria-hidden="true">' + exam.icon + '</span><div class="exam-copy"><strong>' + exam.title + '</strong><small>' + description + '</small></div><button class="exam-button" type="button" data-exam="' + exam.id + '">' + (doneExam ? "Làm lại" : "Thử sức") + '</button></article>';
  }).join("");
  const today = localDateKey();
  const dailyDone = progress.dailyCompletedDate === today;
  const dailyPending = progress.dailySession && progress.dailySession.date === today;
  return [
    '<section class="home-hero"><div class="hero-copy"><p class="eyebrow">BẢN ĐỒ NHIỆM VỤ CỦA EM</p><h2>Hôm nay em vào vai ' + selectedCharacter().name + ' nhé!</h2><p>Mỗi chặng có 36 câu qua 3 bậc. Đọc gợi ý, xem lời giải và gom sao để mở thêm huy hiệu.</p><div class="sample-disclaimer"><span aria-hidden="true">✦</span> Nội dung minh họa • cần giáo viên rà soát</div></div>',
    '<div class="hero-right"><div class="hero-companion"><img src="' + selectedCharacter().image + '" alt="Nhân vật chibi ' + selectedCharacter().name + '"><div class="speech-bubble">' + selectedCharacter().greeting + '</div></div><div class="character-picker" aria-label="Chọn nhân vật">' + characterCards + '</div></div></section>',
    '<section class="daily-card"><div class="daily-mark" aria-hidden="true">☀️</div><div class="daily-copy"><p class="eyebrow">LUYỆN MỖI NGÀY</p><h2>' + (dailyPending ? "Em còn lượt luyện đang dở" : dailyDone ? "Hôm nay em đã hoàn thành!" : "Thử thách 10 câu hôm nay") + '</h2><p>5 câu Toán + 5 câu Tiếng Việt, chọn từ kho chưa luyện gần đây.' + (progress.dailyStreak ? ' • Chuỗi ngày: ' + progress.dailyStreak : "") + '</p></div><button class="daily-button" type="button" data-action="start-daily">' + (dailyPending ? "Tiếp tục luyện" : dailyDone ? "Luyện thêm 10 câu" : "Bắt đầu luyện") + '</button></section>',
    '<section class="section-heading"><div><p class="eyebrow">16 CHẶNG • 36 CÂU MỖI CHẶNG • 3 BẬC</p><h2>Chọn môn học</h2></div><div class="lesson-count">' + done + ' / 8 chặng hoàn thành</div></section>',
    '<div class="course-switch" role="tablist" aria-label="Chọn môn học">' + Object.values(courses).map((course) => '<button type="button" role="tab" aria-selected="' + (course.id === selectedCourse) + '" class="course-tab ' + (course.id === selectedCourse ? "active" : "") + '" data-course="' + course.id + '"><span>' + course.icon + '</span>' + course.title + '<small>' + course.modules.filter((module) => isModuleDone(module.id)).length + ' / 8 chặng</small></button>').join("") + '</div>',
    '<div class="course-intro"><span class="course-large-icon">' + active.icon + '</span><div><h3>' + active.title + '</h3><p>' + active.description + '</p></div><div class="course-progress"><strong>' + done + '/8</strong><span>chặng đã xong</span><div class="mini-progress"><i style="width:' + (done * 12.5) + '%"></i></div></div></div>',
    '<div class="module-grid">' + modules + '</div>',
    '<section class="exam-section"><div class="section-heading"><div><p class="eyebrow">ÔN TẬP THEO GIAI ĐOẠN</p><h2>Bài kiểm tra tổng hợp</h2></div><span class="lesson-count">20 câu mỗi đợt • kèm thử thách tính nhanh</span></div><div class="exam-grid">' + testCards + '</div></section>',
    '<p class="source-note">Chủ đề tham khảo mục lục các sách trong thư mục và <a href="https://moet.gov.vn/content/vanban/Lists/VBPQ/Attachments/1483/vbhn-ttu-322018-202021-132022-ttbgddt.pdf" target="_blank" rel="noopener">Chương trình GDPT công khai của Bộ GDĐT</a>. Cách nhóm bài ôn tham khảo <a href="https://loigiaihay.com/lop-3.html" target="_blank" rel="noopener">Loigiaihay</a>, <a href="https://thuvienhoclieu.com/tai-lieu-lop-3/" target="_blank" rel="noopener">Thư Viện Học Liệu</a> và <a href="https://tailieugiaoduc.edu.vn/tai-lieu/tai-lieu-lop-3-41.html" target="_blank" rel="noopener">Tài Liệu Giáo Dục</a>; câu chữ được tự soạn. <a href="https://xdcs.cdnchinhphu.vn/446259493575335936/2026/12/7/101-2026-tt-bgddt-signed-c8cf-975fb-1796623416386298361797.pdf" target="_blank" rel="noopener">Thông tư 101/2026</a> điều chỉnh kế hoạch tổng thể và Ngoại ngữ 1, không được dùng để suy diễn thành chuẩn mới cho hai môn này. Chưa xác nhận bao phủ chuẩn cần đạt; giáo viên cần rà soát.</p>'
  ].join("");
}

function moduleCard(module, index, courseId) {
  const done = isModuleDone(module.id);
  const best = progress.bestScores[module.id];
  const specialCount = module.questions.filter((question) => question.kind === (courseId === "math" ? "word" : "reading")).length;
  const specialTag = courseId === "math" ? specialCount + ' bài toán lời văn' : specialCount + ' câu đọc hiểu';
  return '<button type="button" class="module-card ' + (courseId === "math" ? "math-theme" : "viet-theme") + '" data-module="' + module.id + '"><span class="module-number">' + (done ? "✓" : String(index + 1).padStart(2, "0")) + '</span><span class="module-icon" aria-hidden="true">' + module.icon + '</span><span class="module-text"><strong>' + module.title + '</strong><small>' + module.goal + '</small><span class="module-tags"><i>' + module.region + '</i><i>36 câu • 3 bậc</i><i>' + specialTag + '</i>' + (module.writing ? '<i>+ thử thách viết</i>' : "") + '</span></span><span class="module-score">' + (done ? '★ ' + (best ? best.score : 0) + '/36' : "Bắt đầu ›") + '</span></button>';
}

function lessonTemplate() {
  const module = currentModule();
  if (!module) { screen = "home"; return homeTemplate(); }
  const question = module.questions[quiz.index];
  const choices = question.options.map((choice, index) => {
    let cls = "answer-button";
    if (quiz.selected === index) cls += " selected";
    if (quiz.checked && index === question.answer) cls += " correct-answer";
    if (quiz.checked && quiz.selected === index && index !== question.answer) cls += " wrong-answer";
    return '<button class="answer-button ' + cls + '" type="button" data-action="select-quiz" data-answer="' + index + '" aria-pressed="' + (quiz.selected === index) + '" ' + (quiz.checked ? "disabled" : "") + '>' + esc(choice) + '</button>';
  }).join("");
  const feedback = quiz.checked ? '<div class="feedback ' + (quiz.selected === question.answer ? "good" : "try") + '" role="status"><h3>' + (quiz.selected === question.answer ? "Chính xác!" : "Mình cùng xem lại nhé") + '</h3><p>' + esc(question.explanation) + '</p></div>' : "";
  const hint = quiz.hint ? '<div class="hint-panel" role="status"><strong>Gợi ý:</strong> ' + esc(question.hint) + '</div>' : "";
  const levelIndex = Math.floor(quiz.index / 12);
  const levelNumber = levelIndex + 1;
  const levelQuestion = (quiz.index % 12) + 1;
  const action = quiz.checked
    ? '<button class="primary-button" type="button" data-action="next-quiz">' + (quiz.index === module.questions.length - 1 ? "Xem kết quả chặng" : "Câu tiếp theo →") + '</button>'
    : '<button class="primary-button" type="button" data-action="check-quiz" ' + (quiz.selected < 0 ? "disabled" : "") + '>Kiểm tra đáp án</button>';
  return [
    '<div class="lesson-nav"><button class="back-button" type="button" data-action="home">← Về bản đồ</button></div>',
    '<div class="lesson-topline"><span class="lesson-subject-chip">' + courses[findCourseId(module.id)].icon + ' ' + courses[findCourseId(module.id)].title.toUpperCase() + ' • ' + esc(module.region.toUpperCase()) + '</span><span class="sample-disclaimer">Bậc ' + levelNumber + ' • ' + esc(question.level || "Luyện tập") + ' • ' + levelQuestion + ' / 12</span></div>',
    '<div class="lesson-progress"><span style="width:' + (((quiz.index + (quiz.checked ? 1 : 0)) / module.questions.length) * 100) + '%"></span></div>',
    '<div class="lesson-layout"><section class="lesson-story"><img class="story-character" src="' + selectedCharacter().image + '" alt="Nhân vật chibi ' + selectedCharacter().name + '"><h2>' + esc(module.title) + '</h2><p>' + esc(module.goal) + '</p><div class="remember-card"><strong>📌 Nhắc nhanh</strong><p>' + esc(module.remember) + '</p></div><div class="source-card">' + esc(module.source) + '<br><strong>Bài tập tự soạn • giáo viên cần xác minh.</strong></div></section>',
    '<section class="question-card"><p class="question-kicker">CÂU ' + String(quiz.index + 1).padStart(2, "0") + ' / 36' + (question.kind === "word" ? ' • BÀI TOÁN LỜI VĂN' : question.kind === "convenient" ? ' • TÍNH THUẬN TIỆN' : '') + '</p><h2 id="questionTitle">' + esc(question.prompt) + '</h2>' + ((question.context || module.reading) ? '<div class="reading-passage">' + esc(question.context || module.reading) + '</div>' : '<p class="question-description">Đọc kĩ rồi chọn đáp án em cho là đúng nhé.</p>') + '<div class="answers-grid" role="group" aria-label="Các phương án trả lời">' + choices + '</div><button class="hint-button" type="button" data-action="toggle-hint" aria-expanded="' + quiz.hint + '">' + (quiz.hint ? "Ẩn gợi ý" : "💡 Xem gợi ý") + '</button>' + hint + feedback + '<div class="answer-actions">' + action + '</div></section></div>'
  ].join("");
}

function findCourseId(moduleId) {
  return Object.values(courses).find((course) => course.modules.some((module) => module.id === moduleId)).id;
}

function moduleResultTemplate() {
  const module = currentModule();
  const best = progress.bestScores[module.id];
  const perfect = quiz.score === module.questions.length;
  const writing = module.writing ? '<section class="writing-card"><div class="writing-heading"><span aria-hidden="true">✍️</span><div><p class="eyebrow">THỬ THÁCH THÊM</p><h3>' + esc(module.writing.prompt) + '</h3></div></div><p class="writing-note">Em có thể viết vào vở hoặc gõ thử bên dưới. Bài viết chỉ hiển thị trên thiết bị này và không được lưu.</p><textarea class="writing-input" rows="3" placeholder="Bắt đầu viết ý của em ở đây…" aria-label="Bài viết của em"></textarea><details class="writing-model"><summary>Xem bài mẫu và tự rà soát</summary><p>' + esc(module.writing.model) + '</p><ul>' + module.writing.checklist.map((item) => '<li>' + esc(item) + '</li>').join("") + '</ul></details></section>' : "";
  return '<section class="result-card"><div class="result-star">' + (perfect ? "★" : "✦") + '</div><p class="eyebrow">ĐÃ XONG MỘT CHẶNG</p><h2>' + (perfect ? "Tuyệt vời, em trả lời đúng hết!" : "Em đã cố gắng hết mình!") + '</h2><p>Em trả lời đúng ' + quiz.score + ' / ' + module.questions.length + ' câu. ' + (best && best.score > quiz.score ? 'Kết quả tốt nhất của em là ' + best.score + '/36.' : 'Xem lại phần nhắc nhanh nếu muốn luyện thêm.') + '</p><div class="reward-line">' + (quiz.rewardStars ? '★ Em nhận ' + quiz.rewardStars + ' sao!' : '★ Chặng này đã được thưởng sao trước đó.') + '</div><div class="result-actions"><button class="primary-button" type="button" data-action="retry-module">Luyện lại chặng</button><button class="secondary-button" type="button" data-action="home">Về bản đồ</button></div></section>' + writing;
}

function examQuestions(exam) {
  if (exam.id === "convenient") {
    return shuffled(window.CONVENIENT_MATH).slice(0, exam.count).map((question) => ({ ...question, subject: "Toán", moduleTitle: "Tính thuận tiện" }));
  }
  const questions = [];
  const tiers = ["Cơ bản", "Luyện tập", "Thử thách"];
  for (const courseId of ["math", "vietnamese"]) {
    const moduleOrder = shuffled(exam.modules);
    const pickedIds = new Set();
    const courseQuestions = [];
    for (let i = 0; i < 10; i += 1) {
      const module = courses[courseId].modules[moduleOrder[i % moduleOrder.length]];
      const tier = tiers[i % tiers.length];
      const pool = module.questions.filter((question) => question.level === tier && !pickedIds.has(question.id));
      const question = shuffled(pool)[0];
      if (!question) continue;
      pickedIds.add(question.id);
      courseQuestions.push({ ...question, context: question.context || module.reading || "", subject: courses[courseId].title, subjectId: courseId, moduleTitle: module.title });
    }
    const requiredKind = courseId === "math" ? "word" : "reading";
    questions.push(...ensureQuestionKind(courseQuestions, courseId, exam.modules, requiredKind, 4, false));
  }
  return shuffled(questions);
}

function examTemplate() {
  const exam = exams.find((item) => item.id === examRun.examId);
  if (!exam || examRun.finished) return examResultTemplate(exam);
  const question = examRun.questions[examRun.index];
  const choices = question.options.map((choice, index) => {
    let cls = "answer-button";
    if (examRun.selected === index) cls += " selected";
    if (examRun.checked && index === question.answer) cls += " correct-answer";
    if (examRun.checked && examRun.selected === index && index !== question.answer) cls += " wrong-answer";
    return '<button class="answer-button ' + cls + '" type="button" data-action="select-exam" data-answer="' + index + '" ' + (examRun.checked ? "disabled" : "") + '>' + esc(choice) + '</button>';
  }).join("");
  const feedback = examRun.checked ? '<div class="feedback ' + (examRun.selected === question.answer ? "good" : "try") + '"><h3>' + (examRun.selected === question.answer ? "Chính xác! Tuyệt lắm!" : "Chưa sao, mình cùng xem lời giải nhé!") + '</h3><p>' + esc(question.explanation) + '</p></div>' : "";
  const action = examRun.checked ? '<button class="primary-button" type="button" data-action="next-exam">' + (examRun.index === examRun.questions.length - 1 ? "Xem kết quả" : "Câu tiếp theo →") + '</button>' : '<button class="primary-button" type="button" data-action="check-exam" ' + (examRun.selected < 0 ? "disabled" : "") + '>Chốt đáp án</button>';
  return '<div class="lesson-nav"><button class="back-button" type="button" data-action="home">← Về bản đồ</button></div><div class="lesson-topline"><span class="lesson-subject-chip">' + exam.icon + ' ' + exam.title.toUpperCase() + '</span><span class="sample-disclaimer">Câu ' + (examRun.index + 1) + ' / ' + examRun.questions.length + '</span></div><div class="lesson-progress"><span style="width:' + (((examRun.index + (examRun.checked ? 1 : 0)) / examRun.questions.length) * 100) + '%"></span></div><div class="lesson-layout"><section class="lesson-story"><img class="story-character" src="' + selectedCharacter().image + '" alt=""><h2>Thử sức tổng hợp</h2><p>Câu hỏi được rút từ các chặng đã học. Em sẽ xem lời giải sau mỗi câu.</p><div class="source-card">' + question.subject + ' • ' + esc(question.moduleTitle) + '<br>' + examRun.questions.length + ' câu • không tính giờ</div></section><section class="question-card"><p class="question-kicker">' + question.subject.toUpperCase() + ' • CÂU ' + String(examRun.index + 1).padStart(2, "0") + (question.kind === "word" ? ' • BÀI TOÁN LỜI VĂN' : question.kind === "convenient" ? ' • TÍNH THUẬN TIỆN' : '') + '</p><h2>' + esc(question.prompt) + '</h2>' + (question.context ? '<div class="reading-passage">' + esc(question.context) + '</div>' : '<p class="question-description">Chọn đáp án phù hợp nhất.</p>') + '<div class="checkpoint-progress"><span style="width:' + (((examRun.index + (examRun.checked ? 1 : 0)) / examRun.questions.length) * 100) + '%"></span></div><div class="answers-grid">' + choices + '</div>' + feedback + '<div class="answer-actions">' + action + '</div></section></div>';
}

function examResultTemplate(exam) {
  if (!exam) return '<section class="result-card"><h2>Không tìm thấy bài kiểm tra.</h2><button class="primary-button" data-action="home">Về bản đồ</button></section>';
  const perfect = examRun.score === examRun.questions.length;
  return '<section class="result-card"><div class="result-star">' + (perfect ? "★" : "✦") + '</div><p class="eyebrow">' + exam.title.toUpperCase() + '</p><h2>' + (perfect ? "Đội mình chinh phục xuất sắc!" : "Em đã hoàn thành bài kiểm tra!") + '</h2><p>Em trả lời đúng ' + examRun.score + ' / ' + examRun.questions.length + ' câu. Hãy xem lại các chặng để luyện thêm những câu còn khó.</p><div class="result-score">' + examRun.score + ' / ' + examRun.questions.length + ' câu đúng</div><br><div class="reward-line">' + (examRun.stars ? '★ Em nhận ' + examRun.stars + ' sao!' : '★ Bài kiểm tra này đã được thưởng sao.') + '</div><div class="result-actions"><button class="primary-button" type="button" data-action="retry-exam">Làm lại bài</button><button class="secondary-button" type="button" data-action="home">Về bản đồ</button></div></section>';
}

function chooseDailyQuestions(courseId, count) {
  const all = courses[courseId].modules.flatMap((module) => module.questions.map((question) => ({
    ...question,
    moduleTitle: module.title,
    context: question.context || module.reading || "",
    subject: courses[courseId].title
  })));
  const allIds = new Set(all.map((question) => question.id));
  let seen = new Set(progress.dailySeen);
  let available = all.filter((question) => !seen.has(question.id));
  if (available.length < count) {
    progress.dailySeen = progress.dailySeen.filter((id) => !allIds.has(id));
    seen = new Set(progress.dailySeen);
    available = all.filter((question) => !seen.has(question.id));
  }
  const selected = [];
  const tierPlan = ["Cơ bản", "Cơ bản", "Luyện tập", "Luyện tập", "Thử thách"];
  for (const tier of tierPlan) {
    const pool = shuffled(available.filter((question) => question.level === tier && !selected.some((item) => item.id === question.id)));
    const picked = pool[0] || shuffled(available.filter((question) => !selected.some((item) => item.id === question.id)))[0];
    if (picked) selected.push(picked);
  }
  return selected;
}

function ensureQuestionKind(selectedQuestions, courseId, moduleIndexes, kind, minimum, excludeSeen) {
  const chosen = [...selectedQuestions];
  const seenIds = new Set(chosen.map((question) => question.id));
  const modulePool = moduleIndexes.flatMap((index) => courses[courseId].modules[index].questions.map((question) => ({
    ...question,
    subject: courses[courseId].title,
    subjectId: courseId,
    moduleTitle: courses[courseId].modules[index].title,
    context: question.context || courses[courseId].modules[index].reading || ""
  })));
  const candidates = shuffled(modulePool.filter((question) => question.kind === kind && !seenIds.has(question.id) && (!excludeSeen || !progress.dailySeen.includes(question.id))));
  let needed = minimum - chosen.filter((question) => question.kind === kind).length;
  while (needed > 0 && candidates.length > 0) {
    const replaceIndex = chosen.map((question, index) => ({ question, index })).reverse().find((item) => item.question.kind !== kind)?.index;
    if (replaceIndex === undefined) break;
    const replacement = candidates.shift();
    chosen[replaceIndex] = replacement;
    seenIds.add(replacement.id);
    needed -= 1;
  }
  return chosen;
}

function findQuestionById(id) {
  for (const course of Object.values(courses)) {
    for (const module of course.modules) {
      const question = module.questions.find((item) => item.id === id);
      if (question) return { ...question, subject: course.title, subjectId: course.id, moduleTitle: module.title, context: question.context || module.reading || "" };
    }
  }
  return null;
}

function saveDailySession() {
  progress.dailySession = {
    date: localDateKey(),
    ids: dailyRun.questions.map((question) => question.id),
    index: dailyRun.index,
    score: dailyRun.score,
    selected: dailyRun.selected,
    checked: dailyRun.checked
  };
  saveProgress();
}

function beginDaily() {
  const today = localDateKey();
  if (progress.dailySession && progress.dailySession.date === today && Array.isArray(progress.dailySession.ids)) {
    const questions = progress.dailySession.ids.map(findQuestionById).filter(Boolean);
    if (questions.length === 10) {
      dailyRun = {
        ...freshDailyRun(),
        questions,
        index: Math.min(9, Math.max(0, progress.dailySession.index || 0)),
        score: Math.max(0, progress.dailySession.score || 0),
        selected: Number.isInteger(progress.dailySession.selected) && progress.dailySession.selected >= -1 && progress.dailySession.selected < 4 ? progress.dailySession.selected : -1,
        checked: Boolean(progress.dailySession.checked)
      };
      screen = "daily";
      render();
      return;
    }
  }
  const allModules = courses.math.modules.map((_module, index) => index);
  const math = ensureQuestionKind(chooseDailyQuestions("math", 5), "math", allModules, "word", 2, true);
  const vietnamese = ensureQuestionKind(chooseDailyQuestions("vietnamese", 5), "vietnamese", allModules, "reading", 2, true);
  if (math.length < 5 || vietnamese.length < 5) return;
  const ordered = [math[0], vietnamese[0], math[1], vietnamese[1], math[2], vietnamese[2], math[3], vietnamese[3], math[4], vietnamese[4]];
  progress.dailySeen = [...new Set([...progress.dailySeen, ...ordered.map((question) => question.id)])];
  dailyRun = { ...freshDailyRun(), questions: ordered };
  saveDailySession();
  screen = "daily";
  render();
}

function dailyTemplate() {
  if (dailyRun.finished) return dailyResultTemplate();
  const question = dailyRun.questions[dailyRun.index];
  const choices = question.options.map((choice, index) => {
    let cls = "answer-button";
    if (dailyRun.selected === index) cls += " selected";
    if (dailyRun.checked && index === question.answer) cls += " correct-answer";
    if (dailyRun.checked && dailyRun.selected === index && index !== question.answer) cls += " wrong-answer";
    return '<button class="answer-button ' + cls + '" type="button" data-action="select-daily" data-answer="' + index + '" aria-pressed="' + (dailyRun.selected === index) + '" ' + (dailyRun.checked ? "disabled" : "") + '>' + esc(choice) + '</button>';
  }).join("");
  const feedback = dailyRun.checked ? '<div class="feedback ' + (dailyRun.selected === question.answer ? "good" : "try") + '" role="status"><h3>' + (dailyRun.selected === question.answer ? "Đúng rồi!" : "Mình cùng xem lời giải nhé") + '</h3><p>' + esc(question.explanation) + '</p></div>' : "";
  const hint = dailyRun.hint ? '<div class="hint-panel" role="status"><strong>Gợi ý:</strong> ' + esc(question.hint) + '</div>' : "";
  const action = dailyRun.checked ? '<button class="primary-button" type="button" data-action="next-daily">' + (dailyRun.index === dailyRun.questions.length - 1 ? "Xem kết quả hôm nay" : "Câu tiếp theo →") + '</button>' : '<button class="primary-button" type="button" data-action="check-daily" ' + (dailyRun.selected < 0 ? "disabled" : "") + '>Kiểm tra đáp án</button>';
  return '<div class="lesson-nav"><button class="back-button" type="button" data-action="home">← Về bản đồ</button></div><div class="lesson-topline"><span class="lesson-subject-chip">☀️ LUYỆN HẰNG NGÀY • ' + question.subject.toUpperCase() + '</span><span class="sample-disclaimer">Câu ' + (dailyRun.index + 1) + ' / 10 • ' + esc(question.level) + '</span></div><div class="lesson-progress"><span style="width:' + (((dailyRun.index + (dailyRun.checked ? 1 : 0)) / 10) * 100) + '%"></span></div><div class="lesson-layout"><section class="lesson-story"><img class="story-character" src="' + selectedCharacter().image + '" alt=""><h2>' + esc(question.moduleTitle) + '</h2><p>5 câu Toán và 5 câu Tiếng Việt, từ nhiều chặng và tăng dần độ khó.</p><div class="source-card">' + question.subject + ' • ' + esc(question.level) + '<br>' + (question.kind === "word" ? "Bài toán lời văn" : question.kind === "convenient" ? "Tính thuận tiện" : "Luyện tập") + '</div></section><section class="question-card"><p class="question-kicker">THỬ THÁCH HÔM NAY' + (question.kind === "word" ? ' • BÀI TOÁN LỜI VĂN' : question.kind === "convenient" ? ' • TÍNH THUẬN TIỆN' : '') + '</p><h2>' + esc(question.prompt) + '</h2>' + (question.context ? '<div class="reading-passage">' + esc(question.context) + '</div>' : '<p class="question-description">Chọn đáp án em nghĩ là đúng nhé.</p>') + '<div class="answers-grid">' + choices + '</div><button class="hint-button" type="button" data-action="toggle-daily-hint" aria-expanded="' + dailyRun.hint + '">' + (dailyRun.hint ? "Ẩn gợi ý" : "💡 Xem gợi ý") + '</button>' + hint + feedback + '<div class="answer-actions">' + action + '</div></section></div>';
}

function dailyResultTemplate() {
  const perfect = dailyRun.score === dailyRun.questions.length;
  const reward = dailyRun.stars ? '★ Em nhận ' + dailyRun.stars + ' sao!' : '★ Em đã nhận sao cho lượt luyện hôm nay rồi.';
  return '<section class="result-card"><div class="result-star">' + (perfect ? "★" : "☀️") + '</div><p class="eyebrow">LƯỢT LUYỆN HÔM NAY ĐÃ XONG</p><h2>' + (perfect ? "Mười câu đều chính xác!" : "Em đã hoàn thành mục tiêu!") + '</h2><p>Em trả lời đúng ' + dailyRun.score + ' / 10 câu. Ngày luyện liên tiếp: ' + progress.dailyStreak + '.</p><div class="result-score">' + dailyRun.score + ' / 10 câu đúng</div><br><div class="reward-line">' + reward + '</div><div class="result-actions"><button class="primary-button" type="button" data-action="start-daily">Luyện thêm 10 câu</button><button class="secondary-button" type="button" data-action="home">Về bản đồ</button></div></section>';
}

function render() {
  updateStarCount();
  if (screen === "lesson") appView.innerHTML = quiz.index >= currentModule().questions.length ? moduleResultTemplate() : lessonTemplate();
  else if (screen === "exam") appView.innerHTML = examTemplate();
  else if (screen === "daily") appView.innerHTML = dailyTemplate();
  else appView.innerHTML = homeTemplate();
  appView.focus({ preventScroll: true });
}

function openModule(id) {
  quiz = freshQuiz();
  quiz.moduleId = id;
  selectedCourse = findCourseId(id);
  screen = "lesson";
  render();
}
function openExam(id) {
  const exam = exams.find((item) => item.id === id);
  if (!exam) return;
  examRun = freshExamRun();
  examRun.examId = id;
  examRun.questions = examQuestions(exam);
  screen = "exam";
  render();
}
function finishModule() {
  const module = currentModule();
  const prior = progress.bestScores[module.id];
  if (!prior || quiz.score > prior.score) progress.bestScores[module.id] = { score: quiz.score, total: module.questions.length };
  if (!progress.completedModules.includes(module.id)) progress.completedModules.push(module.id);
  if (!progress.moduleRewards.includes(module.id)) {
    quiz.rewardStars = 2 + (quiz.score === module.questions.length ? 1 : 0);
    progress.stars += quiz.rewardStars;
    progress.moduleRewards.push(module.id);
    saveProgress();
    playSound("reward");
    showToast("Em nhận " + quiz.rewardStars + " sao! ★");
  } else {
    quiz.rewardStars = 0;
    saveProgress();
  }
  quiz.index = module.questions.length;
  render();
}
function finishExam() {
  if (!progress.examRewards.includes(examRun.examId)) {
    examRun.stars = 3 + (examRun.score === examRun.questions.length ? 2 : 0);
    progress.stars += examRun.stars;
    progress.examRewards.push(examRun.examId);
    saveProgress();
    playSound("reward");
  }
  examRun.finished = true;
  render();
}
function finishDaily() {
  const today = localDateKey();
  if (progress.dailyCompletedDate !== today) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    progress.dailyStreak = progress.dailyCompletedDate === localDateKey(yesterday) ? progress.dailyStreak + 1 : 1;
    progress.dailyCompletedDate = today;
    dailyRun.stars = 3 + (dailyRun.score === dailyRun.questions.length ? 1 : 0);
    progress.stars += dailyRun.stars;
    playSound("reward");
    showToast("Mục tiêu hôm nay hoàn thành! ★");
  }
  progress.dailySession = null;
  saveProgress();
  dailyRun.finished = true;
  render();
}

function showToast(message) {
  let toast = document.getElementById("toast");
  if (!toast) { toast = document.createElement("div"); toast.id = "toast"; toast.className = "toast"; toast.setAttribute("role", "status"); document.body.appendChild(toast); }
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("visible"), 2300);
}

appView.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.dataset.character) { progress.character = button.dataset.character; saveProgress(); render(); return; }
  if (button.dataset.course) { selectedCourse = button.dataset.course; render(); return; }
  if (button.dataset.module) { openModule(button.dataset.module); return; }
  if (button.dataset.exam) { openExam(button.dataset.exam); return; }
  const action = button.dataset.action;
  if (action === "home") { screen = "home"; render(); }
  else if (action === "start-daily") beginDaily();
  else if (action === "select-quiz" && !quiz.checked) { quiz.selected = Number(button.dataset.answer); render(); }
  else if (action === "toggle-hint") { quiz.hint = !quiz.hint; render(); }
  else if (action === "check-quiz" && quiz.selected >= 0) {
    const question = currentModule().questions[quiz.index];
    quiz.checked = true;
    if (quiz.selected === question.answer) { quiz.score += 1; playSound("correct"); }
    else playSound("encouragement");
    render();
  } else if (action === "next-quiz" && quiz.checked) {
    if (quiz.index === currentModule().questions.length - 1) finishModule();
    else {
      quiz.index += 1;
      quiz.selected = -1;
      quiz.checked = false;
      quiz.hint = false;
      if (quiz.index === 12) showToast("Mở bậc 2 • Luyện tập! ✦");
      else if (quiz.index === 24) showToast("Mở bậc 3 • Thử thách! ★");
      render();
    }
  } else if (action === "retry-module") { const moduleId = quiz.moduleId; quiz = freshQuiz(); quiz.moduleId = moduleId; screen = "lesson"; render(); }
  else if (action === "select-daily" && !dailyRun.checked) { dailyRun.selected = Number(button.dataset.answer); saveDailySession(); render(); }
  else if (action === "toggle-daily-hint") { dailyRun.hint = !dailyRun.hint; render(); }
  else if (action === "check-daily" && dailyRun.selected >= 0) {
    dailyRun.checked = true;
    if (dailyRun.selected === dailyRun.questions[dailyRun.index].answer) { dailyRun.score += 1; playSound("correct"); }
    else playSound("encouragement");
    saveDailySession();
    render();
  } else if (action === "next-daily" && dailyRun.checked) {
    if (dailyRun.index === dailyRun.questions.length - 1) finishDaily();
    else { dailyRun.index += 1; dailyRun.selected = -1; dailyRun.checked = false; dailyRun.hint = false; saveDailySession(); render(); }
  }
  else if (action === "select-exam" && !examRun.checked) { examRun.selected = Number(button.dataset.answer); render(); }
  else if (action === "check-exam" && examRun.selected >= 0) {
    examRun.checked = true;
    if (examRun.selected === examRun.questions[examRun.index].answer) { examRun.score += 1; playSound("correct"); }
    else playSound("encouragement");
    render();
  } else if (action === "next-exam" && examRun.checked) {
    if (examRun.index === examRun.questions.length - 1) finishExam();
    else { examRun.index += 1; examRun.selected = -1; examRun.checked = false; render(); }
  } else if (action === "retry-exam") openExam(examRun.examId);
});

soundToggle.addEventListener("click", () => {
  progress.soundEnabled = !progress.soundEnabled;
  saveProgress();
  updateSoundToggle();
});

installButton.addEventListener("click", async () => {
  if (deferredInstallPrompt) { deferredInstallPrompt.prompt(); await deferredInstallPrompt.userChoice; deferredInstallPrompt = null; return; }
  if (typeof installDialog.showModal === "function") installDialog.showModal();
});
window.addEventListener("beforeinstallprompt", (event) => { event.preventDefault(); deferredInstallPrompt = event; });
window.addEventListener("appinstalled", () => { installButton.hidden = true; });
if (window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true) installButton.hidden = true;
if ("serviceWorker" in navigator && location.protocol !== "file:") window.addEventListener("load", () => navigator.serviceWorker.register("./service-worker.js").catch(() => {}));
updateSoundToggle();
render();
