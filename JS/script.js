const api1 ="https://openapi.programming-hero.com/api/levels/all";
async function fetchLesson(){
    try{
    const response = await fetch(api1);
    const data = await response.json();

    if(data.status && data.data && Array.isArray(data.data)){
        showLesson(data.data);
    }
    else{
        console.error("No valid data");
    }
}catch(error){
    console.error("Error fetching data:", error);
    }
}

function showLesson(lessions){
    const container = document.getElementById("lesson-btn");
    container.innerHTML =` `;
    lessions.forEach(lesson => {
        const button = document.createElement('div');
        button.innerHTML = `
        <button class="btn text-[rgb(66,42,213)] border-[rgb(66,42,213)]  hover:text-white hover:bg-[rgb(66,42,213)]"><img
                    src="./Assets/fa-book-open.png" alt=""  class="bg-white p-1 rounded-full">${lesson.lessonName}</button>
        `;
        container.appendChild(button);
    });

}

fetchLesson();
