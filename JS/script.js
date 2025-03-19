const api1 = "https://openapi.programming-hero.com/api/levels/all";



// Fetching the data from the API
async function fetchLesson() {
  try {
    const response = await fetch(api1);
    const data = await response.json();

    if (data.status && data.data && Array.isArray(data.data)) {
      showLesson(data.data);
    }
  } catch (error) {
    console.error("Error fetching data:", error);
  }
}

function showLesson(lessons) {
  const container = document.getElementById("lesson-btn");
  container.innerHTML = ` `;

  lessons.forEach(lesson => {
    const button = document.createElement('div');
    button.innerHTML = `
        <button class="btn text-[rgb(66,42,213)] border-[rgb(66,42,213)]  hover:text-white hover:bg-[rgb(66,42,213)]"><img
                    src="./Assets/fa-book-open.png" alt=""  class="bg-white p-1 rounded-full">${lesson.lessonName}</button>
        `;
    button.addEventListener('click', () => {

      const allButtons = container.getElementsByClassName("active");
      for (let btn of allButtons) {
        btn.classList.remove('active');
      }
      button.querySelector('button').classList.add('active');

      fetchWord(lesson.level_no);
    });
    container.appendChild(button);
  });

}


async function fetchWord(level) {
  try {
    const loadingSpinner = document.getElementById("loading");
    loadingSpinner.classList.remove("hidden");
    const response = await fetch(`https://openapi.programming-hero.com/api/level/${level}`);
    const data = await response.json();
    loadingSpinner.classList.add("hidden");
    
    if (!data || !data.data || data.data.length === 0) {

      const noContent = document.getElementById('no-content');
      noContent.innerHTML = '';

      const container = document.getElementById('lesson-content');
      container.innerHTML = '';

      const card = document.createElement('div');
      card.innerHTML = `
      <div id="no-content" class="text-center py-16">
      
                    <div class="flex justify-center items-center">
                        <img src="./Assets/alert-error.png" alt="">
                    </div>
                    <p class="text-gray-500 my-5 text-2xl">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
                    <h2 class="font-bold text-5xl">নেক্সট Lesson এ যান</h2>
                </div>
      `;

      noContent.appendChild(card);

    } else {
      createWordCard(data.data);
    }

  } catch (error) {
    console.error("Error fetching word", error);
  }
}

function createWordCard(words) {

  const noContent = document.getElementById('no-content');
  noContent.innerHTML = '';
  const container = document.getElementById('lesson-content');
  container.innerHTML = '';

  words.forEach(word => {
    const card = document.createElement('div');
    card.className = 'card';

    card.innerHTML = `
        <div class="bg-base-100 shadow-lg rounded-lg ">
<div class="border-2 border-slate-200 rounded-lg m-5">
                        <div class="h-96 text-center flex flex-col items-center justify-center gap-5">
                          <h2 class="font-bold text-4xl">${word.word}</h2>
                          <p class="text-xl text-black">Meaning /Pronounciation</p>
                          <h2 class="text-2xl font-bold text-gray-600">"${word.meaning || "কোনো অর্থ নেই !"} / ${word.pronunciation || "কোনো উচ্চারণ নেই !"}"</h2>
                          
                          <div class="flex justify-between p-10 w-full">
                            <button  onclick="Modalinfo(${word.id})" class="btn border-none p-4 bg-slate-200"><i class="fa-solid fa-info"></i></button>
                            <button class="btn  border-none p-4 bg-slate-200"><i class="fa-solid fa-volume-high"></i></button>
                            
                          </div>
                        </div>
                        </div>
                      </div>
        `;

    container.appendChild(card);
  });
}

const Modalinfo = async (id) => {

  const response = await fetch(`https://openapi.programming-hero.com/api/word/${id}`);
  const resData = await response.json();

  const keyWord = resData.data.word || "No Word available";
  const meaning = resData.data.meaning || "কোনো অর্থ নেই !";
  const pronunciation = resData.data.pronunciation || "কোনো উচ্চারণ নেই !";
  const sentence = resData.data.sentence || "No Sentence available";

  document.getElementById("modalWord").innerHTML = `${keyWord} ( <i class="fa-solid fa-microphone-lines"></i> :  ${pronunciation} )`;
  document.getElementById('modal-meaning').textContent = meaning;
  document.getElementById('modal-content').textContent = sentence;

  const newdata = resData.data.synonyms;
  fetchSynonyms(newdata);
  document.getElementById('my_modal').showModal();

};

const fetchSynonyms = (synonyms) => {
  const synContainer = document.getElementById('synonims');
  synContainer.innerHTML = "";

  if (synonyms.length === 0) {
    synContainer.innerHTML = "<p class='btn text-gray-600'>No synonyms available</p>";
    return;
  }
  synonyms.forEach((synonim) => {
    const button = document.createElement("button");
    button.innerText = synonim;
    button.classList.add("btn", "m-2", "bg-slate-200");
    synContainer.appendChild(button);
  });
};

function Login() {
  const user = document.getElementById("name").value;
  const pass = document.getElementById("pass").value;

  if (!user) {
    alert("Please enter your username!");

  } else {
    if (pass === "123456") {
      document.getElementById("banner").classList.add("hidden");
      let elements = document.querySelectorAll(".loginPage");
      elements.forEach((element) => {
        element.classList.remove("hidden");
      });

      alert("Welcome To English জানালা, " + user + "! 🎉");

    } else {
      alert("Incorrect Password! Please try again.");
    }
  }
}

function Logout() {
  let elements = document.querySelectorAll(".loginPage");
  elements.forEach((element) => {
    element.classList.add("hidden");
  });
  document.getElementById("banner").classList.remove("hidden");
  alert("You have been logged out successfully! 👋");
}


//   Called All the functions

fetchLesson();
