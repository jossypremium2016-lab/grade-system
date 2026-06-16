const check = () => {
    const scoreValue = document.getElementById('score').value.trim()
    const displayGrade = document.getElementById('display')

    // Validation
    if (scoreValue === '') {
        showGrade('', '', 'Please enter your score', 'empty-state')
        return
    }

    const score = parseFloat(scoreValue)

    if (isNaN(score)) {
        showGrade('', '', 'Please enter a valid number', 'empty-state')
        return
    }

    if (score < 0 || score > 100) {
        showGrade('', '', 'Score must be between 0 and 100', 'empty-state')
        return
    }

    // Grade Logic
    if (score < 40) {
        showGrade(score, 'F', 'Below 40: Keep pushing, you have the potential!', 'failed')
    } else if (score >= 40 && score < 50) {
        showGrade(score, 'D', 'Needs Improvement: Great effort, but review key concepts', 'needs-improvement')
    } else if (score >= 50 && score < 60) {
        showGrade(score, 'C', 'Satisfactory: Good progress, aim for the next level', 'satisfactory')
    } else if (score >= 60 && score < 80) {
        showGrade(score, 'B', 'Good: Excellent work, you understand the material well', 'good')
    } else {
        showGrade(score, 'A', 'Outstanding: You truly mastered this subject!', 'excellent')
    }

    document.getElementById('score').value = ''
}

const showGrade = (score, grade, feedback, gradeClass) => {
    const displayGrade = document.getElementById('display')

    if (gradeClass === 'empty-state') {
        displayGrade.innerHTML = `<div class="grade-message empty-state">${feedback}</div>`
        displayGrade.classList.remove('active')
    } else {
        displayGrade.innerHTML = `
            <div class="grade-message">
                <div class="grade-score">${score}</div>
                <div class="grade-label">Grade: ${grade}</div>
                <div class="grade-feedback">${feedback}</div>
            </div>
        `
        displayGrade.classList.add('active')
    }

    displayGrade.className = `result-display ${gradeClass}`
}

// Allow Enter key to submit
document.addEventListener('DOMContentLoaded', () => {
    const scoreInput = document.getElementById('score')
    scoreInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            check()
        }
    })
})
