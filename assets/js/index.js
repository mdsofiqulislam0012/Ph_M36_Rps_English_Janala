// 🔴 MARK-3: Load all lessons
fetch("https://openapi.programming-hero.com/api/levels/all")
    .then(res => res.json())
    .then(data => showLessons(data.data));

function showLessons(levels) {
    const btnContainer = document.getElementById("lessonBtns");

    levels.forEach(level => {
        const btn = document.createElement("button");
        btn.className = "hover:bg-[#422AD5] mt-5 btn btn-sm rounded hover:text-white border-1 border-[#422AD5]";
        btn.innerText = `Lesson-${level.level_no}`;
        btn.onclick = () => loadLessonWords(level.level_no, btn);
        btnContainer.appendChild(btn);
    });
}

// 🔴 MARK-4: Load words by lesson
function loadLessonWords(levelNo, clickedBtn) {

    // active class handle
    document.querySelectorAll(".lesson-btns button")
        .forEach(b => b.classList.remove("active"));
    clickedBtn.classList.add("active");

    fetch(`https://openapi.programming-hero.com/api/level/${levelNo}`)
        .then(res => res.json())
        .then(data => showCards(data.data));
}

// 🔴 MARK-5: Show cards dynamically
function showCards(words) {
    const cardContainer = document.getElementById("cards");
    cardContainer.innerHTML = "";
    const errorContainer = document.getElementById("errorContainer");
    errorContainer.innerHTML = "";

    if(words.length == 0){
        errorContainer.innerHTML = `
        <div class="flex flex-col justify-center items-center mt-10 mb-10">
                            <img src="/assets/alert-error.png" alt="">
                            <p class="text-[#777777] text-center">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
                            <h2 class="text-black text-center text-2xl font-bold">নেক্সট Lesson এ যান</h2>
                        </div>
        `
    }

    words.forEach(word => {
        const div = document.createElement("div");
        div.className = "card ";
        div.innerHTML = `
      <div class="card shadow-sm">
  <div class="card-body items-center text-center">
    <h2 class="card-title"> ${word.word} </h2>
    <h2 class="card-title"> ${word.meaning} </h2>
    <p>${word.pronunciation} </p>
    <div class="flex gap-60">
      <button onclick="loadToShowDetails(${word.id})" class="btn"><i class="fas fa-info-circle"></i></button>
      <button class="btn"><i class="fas fa-microphone-slash"></i></button>
    </div>
  </div>
</div>
    `;
        cardContainer.appendChild(div);
    });
}
// end of


function loadToShowDetails(id) {
    fetch(`https://openapi.programming-hero.com/api/word/${id}`)
        .then(res => res.json())
        .then(data => detailsCard(data.data))
}

function detailsCard(word) {
    const modalShow = document.getElementById("my_modal_5").showModal();
    const modalContainer = document.getElementById("modalContainer");
    modalContainer.innerHTML = `
    <div class="card image-full shadow-sm">
  <div class="card-body">
    <h2 class="card-title text-black">${word.word}</h2>
    <p class="overflow-hidden text-black">${word.meaning}</p>
    <p class="overflow-hidden text-black">${word.pronunciation}</p>
  </div>
</div>
    `;
}