// Show the section the user clicked
function showSection(sectionId) {
  const sections = document.querySelectorAll('.section');
  sections.forEach(section => section.classList.remove('active'));

  const activeSection = document.getElementById(sectionId);
  if (activeSection) {
    activeSection.classList.add('active');

    // Run animations for skills or grades
    if (sectionId === 'skills') animateSkills();
    if (sectionId === 'grades') animateGrades();
  }
}

// Animate skill progress bars
function animateSkills() {
  const skills = document.querySelectorAll('#skills .progress');
  skills.forEach(skill => {
    const width = skill.getAttribute('data-width'); // example: "55%"

    // Reset for animation
    skill.style.width = '0';
    skill.style.opacity = '0';

    // Add color level
    const percent = parseInt(width);
    if (percent <= 40) skill.dataset.level = 'low';
    else if (percent <= 70) skill.dataset.level = 'medium';
    else skill.dataset.level = 'high';

    // Restart animation
    void skill.offsetWidth;

    // Animate to final width
    skill.style.width = width;
    skill.style.opacity = '1';
  });
}

// Animate grade bars
function animateGrades() {
  const grades = document.querySelectorAll('#grades .grade-fill');
  grades.forEach(grade => {
    const width = grade.getAttribute('data-width'); // example: "62%"

    // Reset for animation
    grade.style.width = '0';
    grade.style.opacity = '0';

    // Restart animation
    void grade.offsetWidth;

    // Animate to final width
    grade.style.width = width;
    grade.style.opacity = '1';
  });
}

// Run animations on page load
window.addEventListener('DOMContentLoaded', () => {
  animateSkills();
  animateGrades();
});
