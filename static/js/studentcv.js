// Reveal animation code
const observer = new IntersectionObserver((entries) => { //IntersectionObserver checks when objects enter or leave the view of a browser
  entries.forEach((entry) => {
    if (entry.isIntersecting) { // checks if it's in view and adds the is-visible class if it is
      entry.target.classList.add("is-visible");
    }
  });
}, { // tells it to only trigger when at least 20% of the element is in view, I added this so it doesn't trigger early from being slightly in view and the user misses it
  rootMargin: "0px 0px -25% 0px",
  threshold: 0.2,
});

document.querySelectorAll(".reveal").forEach((heading) => {
  observer.observe(heading);
});

document.querySelectorAll('nav a[href^="#"]').forEach((link) => { // checks if the links in the nav bar are clicked and resets the reveal animation for the section headers
  link.addEventListener("click", () => {
    const section = document.getElementById(link.hash.slice(1));
    const heading = section?.querySelector(".reveal");

    if (heading) { 
      heading.classList.remove("is-visible");
      observer.unobserve(heading);
      observer.observe(heading);
    }
  });
});



// Education section code
const yearTabs = document.querySelectorAll(".year-tab");
const subjectYearTitle = document.getElementById("subject-year-title");
const subjectList = document.getElementById("subject-list");
const gpaValue = 3; // hard coded average GPA value for all subjects, would make a different value for each subject in an actual publication of this site

const subjectsByYear = { //just fills up the lists with Subject 1 to Subject 12, a manual list would be used instead if filling in specific subject details
  1: Array.from({ length: 12 }, (_, index) => `Subject ${index + 1}`),
  2: Array.from({ length: 12 }, (_, index) => `Subject ${index + 1}`),
  3: Array.from({ length: 12 }, (_, index) => `Subject ${index + 1}`),
  4: Array.from({ length: 12 }, (_, index) => `Subject ${index + 1}`)
};


function showSubjects(year) { // function for swapping the year displayed and changing the subject text to match the proper year's list, also appends the default GPA value to all subjects
  subjectYearTitle.textContent = `Year ${year} Subjects`;
  subjectList.replaceChildren();

  subjectsByYear[year].forEach((subject) => {
    const item = document.createElement("li");
    item.className = "list-group-item col border-0 bg-transparent px-0 py-1";
    item.textContent = `${subject} - GPA: ${gpaValue}`;
    subjectList.appendChild(item);
  });

  yearTabs.forEach((tab) => {
    const isActive = tab.dataset.year === String(year);
    tab.classList.toggle("active", isActive);
    tab.setAttribute("aria-selected", String(isActive));
  });
}

yearTabs.forEach((tab) => { //grabs the year number from the tab clicked on and passes it to showSubjects
  tab.addEventListener("click", () => showSubjects(Number(tab.dataset.year)));
});

showSubjects(1); //needed so the default year 1 open actually shows the information rather than a blank square


// Skills section code
const skillBoxes = document.querySelectorAll(".skill-box");

skillBoxes.forEach((skillBox) => { // toggle to display extra info in the Skills section that shrinks other boxes when a new one is clicked on for better size usage
  skillBox.addEventListener("toggle", () => {
    if (!skillBox.open) {
      return;
    }

    skillBoxes.forEach((otherSkillBox) => {
      if (otherSkillBox !== skillBox) {
        otherSkillBox.open = false;
      }
    });
  });
});