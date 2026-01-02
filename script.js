const correctAnswers = {
    'input1': ['إعطاء أوامر للحاسوب', 'إعطاء تعليمات للحاسوب', 'برمجة الحاسوب', 'كتابة تعليمات'],
    'input2': ['سهلة', 'بسيطة', 'مناسبة للمبتدئين', 'تشبه اللغة العادية'],
    'input3': ['print("أحب البرمجة")', 'print(\'أحب البرمجة\')'],
    'input4': ['your_age = 20', 'your_age=20'],
    'input5': ['print("مرحباً بك")', 'print(\'مرحباً بك\')'],
    'input6': ['age = 25', 'age=25', 'my_age = 20', 'my_age=20'],
    'input7': ['name = "أحمد"', 'name=\'أحمد\'', 'name = "أحمد"', 'name=\'أحمد\'']
};

const explanations = {
    'input1': {
        missing: ['يجب أن تتضمن كلمة "أوامر" أو "تعليمات"', 'فكر في كيفية إعطاء الأوامر للحاسوب'],
        wrong: ['البرمجة هي إعطاء أوامر للحاسوب', 'حاول استخدام كلمات مثل: أوامر، تعليمات، برمجة']
    },
    'input2': {
        missing: ['اذكر سبب واحد لكون بايثون مناسبة للمبتدئين', 'فكر في السهولة أو البساطة'],
        wrong: ['بايثون سهلة وبسيطة للمبتدئين', 'اذكر ميزة واحدة مثل: سهلة، بسيطة، واضحة']
    },
    'input3': {
        missing: ['يجب أن تبدأ بـ print()', 'لا تنسى علامات التنصيص'],
        wrong: ['الصيغة الصحيحة: print("النص")', 'تأكد من استخدام print مع الأقواس وعلامات التنصيص']
    },
    'input4': {
        missing: ['يجب أن تستخدم علامة =', 'اسم المتغير يجب أن يكون your_age'],
        wrong: ['الصيغة: اسم_المتغير = القيمة', 'تأكد من استخدام your_age = 20']
    },
    'input5': {
        missing: ['يجب أن تبدأ بـ print()', 'لا تنسى علامات التنصيص'],
        wrong: ['استخدم print() مع النص بين علامتي تنصيص', 'مثال: print("النص")']
    },
    'input6': {
        missing: ['يجب أن تستخدم علامة =', 'اسم المتغير مثل age أو my_age'],
        wrong: ['الصيغة: اسم_المتغير = رقم', 'مثال: age = 25']
    },
    'input7': {
        missing: ['يجب أن تستخدم علامة =', 'لا تنسى علامات التنصيص حول النص'],
        wrong: ['الصيغة: name = "الاسم"', 'تأكد من وضع الاسم بين علامتي تنصيص']
    }
};

const answeredCorrectly = new Set();

function showLesson(lessonNumber) {
    const lessons = document.querySelectorAll('.lesson');
    const buttons = document.querySelectorAll('nav button');
    
    lessons.forEach(lesson => {
        lesson.classList.remove('active');
    });
    
    buttons.forEach(button => {
        button.classList.remove('active');
    });
    
    const targetLesson = document.getElementById('lesson' + lessonNumber);
    const targetButton = buttons[lessonNumber - 1];
    
    if (targetLesson) {
        targetLesson.classList.add('active');
    }
    
    if (targetButton) {
        targetButton.classList.add('active');
    }
}

function toggleAnswer(answerId) {
    const answer = document.getElementById(answerId);
    if (answer) {
        answer.classList.toggle('hidden');
    }
}

function checkAnswer(inputId, feedbackId) {
    const input = document.getElementById(inputId);
    const feedback = document.getElementById(feedbackId);
    const userAnswer = input.value.trim().toLowerCase();
    const correctAnswersList = correctAnswers[inputId] || [];
    
    feedback.classList.remove('correct', 'incorrect');
    
    const isCorrect = correctAnswersList.some(correct => 
        userAnswer === correct.toLowerCase() || 
        userAnswer.includes(correct.toLowerCase()) ||
        correct.toLowerCase().includes(userAnswer)
    );
    
    if (isCorrect) {
        feedback.textContent = '✅ إجابة صحيحة! أحسنت!';
        feedback.classList.add('correct');
        input.style.borderColor = '#66bb6a';
        input.style.backgroundColor = '#e8f5e9';
        
        if (!answeredCorrectly.has(inputId)) {
            answeredCorrectly.add(inputId);
            markQuestionAsCorrect(inputId);
        }
        
        disableInput(inputId);
    } else {
        const explanation = getExplanation(inputId, userAnswer);
        feedback.textContent = `❌ ${explanation}`;
        feedback.classList.add('incorrect');
        input.style.borderColor = '#ef5350';
        input.style.backgroundColor = '#ffebee';
        
        setTimeout(() => {
            input.style.borderColor = '#81c784';
            input.style.backgroundColor = 'white';
        }, 3000);
    }
}

function getExplanation(inputId, userAnswer) {
    const explanation = explanations[inputId];
    if (!explanation) return 'إجابة غير صحيحة. حاول مرة أخرى!';
    
    if (userAnswer.length < 3) {
        return 'إجابة قصيرة جداً. ' + explanation.missing[0];
    }
    
    if (!userAnswer.includes('=') && (inputId === 'input4' || inputId === 'input6' || inputId === 'input7')) {
        return explanation.missing[0];
    }
    
    if (!userAnswer.includes('print') && (inputId === 'input3' || inputId === 'input5')) {
        return explanation.missing[0];
    }
    
    if ((inputId === 'input3' || inputId === 'input5' || inputId === 'input7') && 
        !userAnswer.includes('"') && !userAnswer.includes("'")) {
        return explanation.missing[1];
    }
    
    return explanation.wrong[Math.floor(Math.random() * explanation.wrong.length)];
}

function showCorrectAnswer(inputId, feedbackId) {
    const correctAnswersList = correctAnswers[inputId];
    if (correctAnswersList && correctAnswersList.length > 0) {
        const feedback = document.getElementById(feedbackId);
        const input = document.getElementById(inputId);
        
        input.value = correctAnswersList[0];
        input.style.borderColor = '#ffc107';
        input.style.backgroundColor = '#fff3cd';
        
        feedback.textContent = `📝 الإجابة الصحيحة: ${correctAnswersList[0]}`;
        feedback.classList.remove('correct', 'incorrect');
        feedback.style.background = '#fff3cd';
        feedback.style.color = '#856404';
        feedback.style.border = '2px solid #ffc107';
        
        setTimeout(() => {
            input.style.borderColor = '#81c784';
            input.style.backgroundColor = 'white';
            feedback.style.background = '';
            feedback.style.color = '';
            feedback.style.border = '';
        }, 4000);
    }
}

function markQuestionAsCorrect(inputId) {
    const exerciseDiv = document.getElementById(inputId).closest('.exercise');
    const h3 = exerciseDiv.querySelector('h3');
    if (h3 && !h3.textContent.includes('✔')) {
        h3.textContent = h3.textContent + ' ✔';
        h3.style.color = '#4caf50';
    }
}

function disableInput(inputId) {
    const input = document.getElementById(inputId);
    const checkButton = input.parentElement.querySelector('button[onclick*="checkAnswer"]');
    
    if (checkButton) {
        checkButton.textContent = '✅ تم الإجابة';
        checkButton.disabled = true;
        checkButton.style.opacity = '0.6';
        checkButton.style.cursor = 'not-allowed';
    }
}

document.addEventListener('DOMContentLoaded', function() {
    showLesson(1);
    
    const buttons = document.querySelectorAll('nav button');
    buttons.forEach((button, index) => {
        button.addEventListener('click', () => showLesson(index + 1));
    });
    
    const exerciseButtons = document.querySelectorAll('.exercise button');
    exerciseButtons.forEach(button => {
        if (button.getAttribute('onclick') && button.getAttribute('onclick').includes('toggleAnswer')) {
            button.addEventListener('click', function() {
                const answerId = this.getAttribute('onclick').match(/toggleAnswer\('(.+?)'\)/)[1];
                toggleAnswer(answerId);
                
                if (this.textContent.includes('إظهار')) {
                    this.textContent = 'إخفاء الإجابة';
                } else {
                    this.textContent = 'إظهار إجابة مقترحة';
                }
            });
        }
    });
    
    const inputs = document.querySelectorAll('.answer-input');
    inputs.forEach(input => {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                const button = this.parentElement.querySelector('button[onclick*="checkAnswer"]');
                if (button && !button.disabled) {
                    button.click();
                }
            }
        });
    });
});
