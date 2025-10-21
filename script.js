// German Learning App - Main Script

// ============================================
// LESSON DATA - 30+ Days of Progressive Learning
// ============================================

const lessons = [
    {
        day: 1,
        title: "Basic Greetings",
        type: "Vocabulary",
        description: "Learn essential German greetings to start conversations.",
        words: [
            { german: "Hallo", english: "Hello", category: "greeting" },
            { german: "Guten Morgen", english: "Good morning", category: "greeting" },
            { german: "Guten Tag", english: "Good day", category: "greeting" },
            { german: "Guten Abend", english: "Good evening", category: "greeting" },
            { german: "Auf Wiedersehen", english: "Goodbye", category: "greeting" },
            { german: "Tschüss", english: "Bye", category: "greeting" }
        ],
        tip: "Germans shake hands when greeting. Use 'Sie' for formal situations and 'du' for informal."
    },
    {
        day: 2,
        title: "Introducing Yourself",
        type: "Phrases",
        description: "Learn how to introduce yourself in German.",
        words: [
            { german: "Ich heiße...", english: "My name is...", category: "introduction" },
            { german: "Wie heißt du?", english: "What's your name? (informal)", category: "introduction" },
            { german: "Wie heißen Sie?", english: "What's your name? (formal)", category: "introduction" },
            { german: "Freut mich", english: "Nice to meet you", category: "introduction" },
            { german: "Woher kommst du?", english: "Where are you from?", category: "introduction" },
            { german: "Ich komme aus...", english: "I come from...", category: "introduction" }
        ],
        tip: "Always use the formal 'Sie' when meeting someone for the first time in professional settings."
    },
    {
        day: 3,
        title: "Numbers 1-10",
        type: "Vocabulary",
        description: "Master the first ten numbers in German.",
        words: [
            { german: "eins", english: "one", category: "number" },
            { german: "zwei", english: "two", category: "number" },
            { german: "drei", english: "three", category: "number" },
            { german: "vier", english: "four", category: "number" },
            { german: "fünf", english: "five", category: "number" },
            { german: "sechs", english: "six", category: "number" },
            { german: "sieben", english: "seven", category: "number" },
            { german: "acht", english: "eight", category: "number" },
            { german: "neun", english: "nine", category: "number" },
            { german: "zehn", english: "ten", category: "number" }
        ],
        tip: "Practice counting objects around you in German to reinforce these numbers."
    },
    {
        day: 4,
        title: "Common Verbs",
        type: "Vocabulary",
        description: "Learn essential German verbs for daily communication.",
        words: [
            { german: "sein", english: "to be", category: "verb" },
            { german: "haben", english: "to have", category: "verb" },
            { german: "gehen", english: "to go", category: "verb" },
            { german: "kommen", english: "to come", category: "verb" },
            { german: "machen", english: "to do/make", category: "verb" },
            { german: "sagen", english: "to say", category: "verb" }
        ],
        tip: "These are the most frequently used verbs. Practice conjugating them in present tense."
    },
    {
        day: 5,
        title: "Family Members",
        type: "Vocabulary",
        description: "Learn how to talk about your family in German.",
        words: [
            { german: "die Familie", english: "the family", category: "family" },
            { german: "der Vater", english: "the father", category: "family" },
            { german: "die Mutter", english: "the mother", category: "family" },
            { german: "der Bruder", english: "the brother", category: "family" },
            { german: "die Schwester", english: "the sister", category: "family" },
            { german: "das Kind", english: "the child", category: "family" }
        ],
        tip: "Notice the articles: 'der' (masculine), 'die' (feminine), 'das' (neuter). These are crucial in German!"
    },
    {
        day: 6,
        title: "Colors",
        type: "Vocabulary",
        description: "Describe the world around you with German colors.",
        words: [
            { german: "rot", english: "red", category: "color" },
            { german: "blau", english: "blue", category: "color" },
            { german: "grün", english: "green", category: "color" },
            { german: "gelb", english: "yellow", category: "color" },
            { german: "schwarz", english: "black", category: "color" },
            { german: "weiß", english: "white", category: "color" }
        ],
        tip: "Colors in German don't change form when used after the verb 'sein' (to be)."
    },
    {
        day: 7,
        title: "Days of the Week",
        type: "Vocabulary",
        description: "Learn to name the days of the week in German.",
        words: [
            { german: "Montag", english: "Monday", category: "time" },
            { german: "Dienstag", english: "Tuesday", category: "time" },
            { german: "Mittwoch", english: "Wednesday", category: "time" },
            { german: "Donnerstag", english: "Thursday", category: "time" },
            { german: "Freitag", english: "Friday", category: "time" },
            { german: "Samstag", english: "Saturday", category: "time" },
            { german: "Sonntag", english: "Sunday", category: "time" }
        ],
        tip: "All days of the week are masculine in German and use the article 'der'."
    },
    {
        day: 8,
        title: "Food & Drinks",
        type: "Vocabulary",
        description: "Essential vocabulary for ordering food and drinks.",
        words: [
            { german: "das Wasser", english: "the water", category: "food" },
            { german: "der Kaffee", english: "the coffee", category: "food" },
            { german: "das Brot", english: "the bread", category: "food" },
            { german: "der Apfel", english: "the apple", category: "food" },
            { german: "das Bier", english: "the beer", category: "food" },
            { german: "der Wein", english: "the wine", category: "food" }
        ],
        tip: "When ordering in a restaurant, say 'Ich möchte...' (I would like...)"
    },
    {
        day: 9,
        title: "At the Restaurant",
        type: "Phrases",
        description: "Useful phrases for dining out in Germany.",
        words: [
            { german: "Ich möchte bestellen", english: "I would like to order", category: "restaurant" },
            { german: "Die Rechnung, bitte", english: "The bill, please", category: "restaurant" },
            { german: "Zahlen, bitte", english: "Pay, please", category: "restaurant" },
            { german: "Das Menü", english: "The menu", category: "restaurant" },
            { german: "Guten Appetit", english: "Enjoy your meal", category: "restaurant" },
            { german: "Es schmeckt gut", english: "It tastes good", category: "restaurant" }
        ],
        tip: "Tipping in Germany is customary but not obligatory. Usually round up or add 5-10%."
    },
    {
        day: 10,
        title: "Basic Questions",
        type: "Grammar",
        description: "Learn to ask basic questions in German.",
        words: [
            { german: "Was?", english: "What?", category: "question" },
            { german: "Wer?", english: "Who?", category: "question" },
            { german: "Wo?", english: "Where?", category: "question" },
            { german: "Wann?", english: "When?", category: "question" },
            { german: "Wie?", english: "How?", category: "question" },
            { german: "Warum?", english: "Why?", category: "question" }
        ],
        tip: "Question words in German often start with 'W'. Remember these as the '5 W's'."
    },
    {
        day: 11,
        title: "Common Adjectives",
        type: "Vocabulary",
        description: "Describe people and things with these adjectives.",
        words: [
            { german: "groß", english: "big/tall", category: "adjective" },
            { german: "klein", english: "small", category: "adjective" },
            { german: "gut", english: "good", category: "adjective" },
            { german: "schlecht", english: "bad", category: "adjective" },
            { german: "schön", english: "beautiful", category: "adjective" },
            { german: "neu", english: "new", category: "adjective" }
        ],
        tip: "Adjectives in German change their endings based on gender, case, and whether there's an article."
    },
    {
        day: 12,
        title: "Weather",
        type: "Vocabulary",
        description: "Talk about the weather in German.",
        words: [
            { german: "das Wetter", english: "the weather", category: "weather" },
            { german: "die Sonne", english: "the sun", category: "weather" },
            { german: "der Regen", english: "the rain", category: "weather" },
            { german: "der Schnee", english: "the snow", category: "weather" },
            { german: "Es ist warm", english: "It is warm", category: "weather" },
            { german: "Es ist kalt", english: "It is cold", category: "weather" }
        ],
        tip: "Use 'Wie ist das Wetter?' to ask 'How is the weather?'"
    },
    {
        day: 13,
        title: "Shopping",
        type: "Phrases",
        description: "Essential phrases for shopping in Germany.",
        words: [
            { german: "Wie viel kostet das?", english: "How much does this cost?", category: "shopping" },
            { german: "Ich suche...", english: "I'm looking for...", category: "shopping" },
            { german: "Zu teuer", english: "Too expensive", category: "shopping" },
            { german: "Ich nehme es", english: "I'll take it", category: "shopping" },
            { german: "Haben Sie...?", english: "Do you have...?", category: "shopping" },
            { german: "Die Größe", english: "The size", category: "shopping" }
        ],
        tip: "Most shops in Germany close on Sundays, so plan your shopping accordingly!"
    },
    {
        day: 14,
        title: "Time Expressions",
        type: "Grammar",
        description: "Learn to tell and ask about time in German.",
        words: [
            { german: "Wie spät ist es?", english: "What time is it?", category: "time" },
            { german: "Es ist ein Uhr", english: "It is one o'clock", category: "time" },
            { german: "halb zwei", english: "half past one (1:30)", category: "time" },
            { german: "Viertel nach", english: "quarter past", category: "time" },
            { german: "Viertel vor", english: "quarter to", category: "time" },
            { german: "heute", english: "today", category: "time" }
        ],
        tip: "Germans use the 24-hour clock in formal settings. 'halb zwei' means 1:30, not 2:30!"
    },
    {
        day: 15,
        title: "Transportation",
        type: "Vocabulary",
        description: "Navigate German transportation systems.",
        words: [
            { german: "der Zug", english: "the train", category: "transport" },
            { german: "der Bus", english: "the bus", category: "transport" },
            { german: "das Auto", english: "the car", category: "transport" },
            { german: "das Fahrrad", english: "the bicycle", category: "transport" },
            { german: "die U-Bahn", english: "the subway", category: "transport" },
            { german: "der Bahnhof", english: "the train station", category: "transport" }
        ],
        tip: "Public transportation in Germany is excellent and punctual. Always validate your ticket!"
    },
    {
        day: 16,
        title: "Directions",
        type: "Phrases",
        description: "Ask for and understand directions in German.",
        words: [
            { german: "Wo ist...?", english: "Where is...?", category: "direction" },
            { german: "links", english: "left", category: "direction" },
            { german: "rechts", english: "right", category: "direction" },
            { german: "geradeaus", english: "straight ahead", category: "direction" },
            { german: "in der Nähe", english: "nearby", category: "direction" },
            { german: "weit weg", english: "far away", category: "direction" }
        ],
        tip: "Use 'Entschuldigung' (Excuse me) before asking for directions to be polite."
    },
    {
        day: 17,
        title: "Body Parts",
        type: "Vocabulary",
        description: "Learn the names of body parts in German.",
        words: [
            { german: "der Kopf", english: "the head", category: "body" },
            { german: "das Auge", english: "the eye", category: "body" },
            { german: "die Hand", english: "the hand", category: "body" },
            { german: "der Fuß", english: "the foot", category: "body" },
            { german: "das Herz", english: "the heart", category: "body" },
            { german: "der Mund", english: "the mouth", category: "body" }
        ],
        tip: "Useful for medical situations. 'Mir tut der Kopf weh' means 'My head hurts'."
    },
    {
        day: 18,
        title: "Emotions & Feelings",
        type: "Vocabulary",
        description: "Express your emotions in German.",
        words: [
            { german: "glücklich", english: "happy", category: "emotion" },
            { german: "traurig", english: "sad", category: "emotion" },
            { german: "müde", english: "tired", category: "emotion" },
            { german: "hungrig", english: "hungry", category: "emotion" },
            { german: "durstig", english: "thirsty", category: "emotion" },
            { german: "aufgeregt", english: "excited", category: "emotion" }
        ],
        tip: "Say 'Ich bin...' (I am...) followed by the emotion to express how you feel."
    },
    {
        day: 19,
        title: "Occupations",
        type: "Vocabulary",
        description: "Talk about different professions in German.",
        words: [
            { german: "der Lehrer", english: "the teacher (m)", category: "occupation" },
            { german: "der Arzt", english: "the doctor (m)", category: "occupation" },
            { german: "der Student", english: "the student (m)", category: "occupation" },
            { german: "der Koch", english: "the chef (m)", category: "occupation" },
            { german: "der Ingenieur", english: "the engineer (m)", category: "occupation" },
            { german: "der Verkäufer", english: "the salesperson (m)", category: "occupation" }
        ],
        tip: "Many occupations have feminine forms ending in '-in': Lehrerin, Ärztin, etc."
    },
    {
        day: 20,
        title: "Hobbies & Activities",
        type: "Vocabulary",
        description: "Discuss your hobbies and interests in German.",
        words: [
            { german: "lesen", english: "to read", category: "hobby" },
            { german: "schwimmen", english: "to swim", category: "hobby" },
            { german: "kochen", english: "to cook", category: "hobby" },
            { german: "tanzen", english: "to dance", category: "hobby" },
            { german: "wandern", english: "to hike", category: "hobby" },
            { german: "spielen", english: "to play", category: "hobby" }
        ],
        tip: "Say 'Ich spiele gern...' (I like to play...) or 'Mein Hobby ist...' (My hobby is...)."
    },
    {
        day: 21,
        title: "Animals",
        type: "Vocabulary",
        description: "Learn the names of common animals in German.",
        words: [
            { german: "der Hund", english: "the dog", category: "animal" },
            { german: "die Katze", english: "the cat", category: "animal" },
            { german: "der Vogel", english: "the bird", category: "animal" },
            { german: "das Pferd", english: "the horse", category: "animal" },
            { german: "die Kuh", english: "the cow", category: "animal" },
            { german: "das Schwein", english: "the pig", category: "animal" }
        ],
        tip: "Animal genders in German don't always match biological genders. Always learn the article!"
    },
    {
        day: 22,
        title: "House & Rooms",
        type: "Vocabulary",
        description: "Vocabulary for describing your home.",
        words: [
            { german: "das Haus", english: "the house", category: "home" },
            { german: "die Wohnung", english: "the apartment", category: "home" },
            { german: "das Zimmer", english: "the room", category: "home" },
            { german: "die Küche", english: "the kitchen", category: "home" },
            { german: "das Badezimmer", english: "the bathroom", category: "home" },
            { german: "das Schlafzimmer", english: "the bedroom", category: "home" }
        ],
        tip: "German apartments are often rented without kitchens - this is normal!"
    },
    {
        day: 23,
        title: "School & Education",
        type: "Vocabulary",
        description: "Essential vocabulary for educational contexts.",
        words: [
            { german: "die Schule", english: "the school", category: "education" },
            { german: "das Buch", english: "the book", category: "education" },
            { german: "der Stift", english: "the pen", category: "education" },
            { german: "das Heft", english: "the notebook", category: "education" },
            { german: "lernen", english: "to learn", category: "education" },
            { german: "die Prüfung", english: "the exam", category: "education" }
        ],
        tip: "Education is highly valued in Germany. Universities are mostly free for all students!"
    },
    {
        day: 24,
        title: "Months of the Year",
        type: "Vocabulary",
        description: "Learn to name all the months in German.",
        words: [
            { german: "Januar", english: "January", category: "time" },
            { german: "Februar", english: "February", category: "time" },
            { german: "März", english: "March", category: "time" },
            { german: "April", english: "April", category: "time" },
            { german: "Mai", english: "May", category: "time" },
            { german: "Juni", english: "June", category: "time" },
            { german: "Juli", english: "July", category: "time" },
            { german: "August", english: "August", category: "time" }
        ],
        tip: "All months are masculine in German and use 'der' as the article."
    },
    {
        day: 25,
        title: "Polite Expressions",
        type: "Phrases",
        description: "Be polite and courteous in German.",
        words: [
            { german: "Bitte", english: "Please / You're welcome", category: "polite" },
            { german: "Danke", english: "Thank you", category: "polite" },
            { german: "Entschuldigung", english: "Excuse me / Sorry", category: "polite" },
            { german: "Es tut mir leid", english: "I'm sorry", category: "polite" },
            { german: "Kein Problem", english: "No problem", category: "polite" },
            { german: "Gern geschehen", english: "You're welcome", category: "polite" }
        ],
        tip: "Germans value politeness. Always say 'Bitte' and 'Danke' in service situations."
    },
    {
        day: 26,
        title: "Common Prepositions",
        type: "Grammar",
        description: "Master essential German prepositions.",
        words: [
            { german: "in", english: "in", category: "preposition" },
            { german: "auf", english: "on", category: "preposition" },
            { german: "mit", english: "with", category: "preposition" },
            { german: "für", english: "for", category: "preposition" },
            { german: "von", english: "from/of", category: "preposition" },
            { german: "zu", english: "to", category: "preposition" }
        ],
        tip: "Prepositions in German determine the case of the following noun. This is important for grammar!"
    },
    {
        day: 27,
        title: "Clothes & Fashion",
        type: "Vocabulary",
        description: "Vocabulary for clothing and fashion.",
        words: [
            { german: "die Hose", english: "the pants", category: "clothing" },
            { german: "das Hemd", english: "the shirt", category: "clothing" },
            { german: "die Jacke", english: "the jacket", category: "clothing" },
            { german: "die Schuhe", english: "the shoes", category: "clothing" },
            { german: "der Mantel", english: "the coat", category: "clothing" },
            { german: "der Hut", english: "the hat", category: "clothing" }
        ],
        tip: "When shopping for clothes, ask 'Kann ich das anprobieren?' (Can I try this on?)"
    },
    {
        day: 28,
        title: "Technology",
        type: "Vocabulary",
        description: "Modern technology vocabulary in German.",
        words: [
            { german: "das Handy", english: "the mobile phone", category: "tech" },
            { german: "der Computer", english: "the computer", category: "tech" },
            { german: "das Internet", english: "the internet", category: "tech" },
            { german: "die E-Mail", english: "the email", category: "tech" },
            { german: "die App", english: "the app", category: "tech" },
            { german: "der Laptop", english: "the laptop", category: "tech" }
        ],
        tip: "'Handy' is a uniquely German word for mobile phone - it's not used this way in English!"
    },
    {
        day: 29,
        title: "Emergency Phrases",
        type: "Phrases",
        description: "Important phrases for emergency situations.",
        words: [
            { german: "Hilfe!", english: "Help!", category: "emergency" },
            { german: "Rufen Sie einen Arzt!", english: "Call a doctor!", category: "emergency" },
            { german: "Rufen Sie die Polizei!", english: "Call the police!", category: "emergency" },
            { german: "Ich brauche Hilfe", english: "I need help", category: "emergency" },
            { german: "Wo ist das Krankenhaus?", english: "Where is the hospital?", category: "emergency" },
            { german: "Notfall", english: "Emergency", category: "emergency" }
        ],
        tip: "Emergency number in Germany is 112 for medical/fire and 110 for police."
    },
    {
        day: 30,
        title: "Celebrations & Holidays",
        type: "Vocabulary",
        description: "Vocabulary for German celebrations and holidays.",
        words: [
            { german: "Weihnachten", english: "Christmas", category: "celebration" },
            { german: "Ostern", english: "Easter", category: "celebration" },
            { german: "der Geburtstag", english: "the birthday", category: "celebration" },
            { german: "das Fest", english: "the festival/party", category: "celebration" },
            { german: "Herzlichen Glückwunsch", english: "Congratulations", category: "celebration" },
            { german: "Prost!", english: "Cheers!", category: "celebration" }
        ],
        tip: "Germans celebrate Christmas on December 24th evening, not the 25th!"
    }
];

// ============================================
// STATE MANAGEMENT
// ============================================

let currentLessonIndex = 0;
let quizActive = false;
let currentQuizQuestion = null;
let stats = {
    currentDay: 1,
    streak: 0,
    wordsLearned: 0,
    lastVisit: null
};

// OpenAI API
let openAIKey = null;
let chatHistory = [];

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    loadProgress();
    loadApiKey();
    checkStreak();
    displayLesson(currentLessonIndex);
    updateStats();
    setupEventListeners();
});

// ============================================
// EVENT LISTENERS
// ============================================

function setupEventListeners() {
    document.getElementById('prevLesson').addEventListener('click', () => previousLesson());
    document.getElementById('nextLesson').addEventListener('click', () => nextLesson());
    document.getElementById('startQuiz').addEventListener('click', () => startQuiz());
    document.getElementById('resetProgress').addEventListener('click', () => resetProgress());

    // API Key Management
    document.getElementById('saveApiKey').addEventListener('click', () => saveApiKey());
    document.getElementById('removeApiKey').addEventListener('click', () => removeApiKey());

    // Chat functionality
    document.getElementById('sendMessage').addEventListener('click', () => sendChatMessage());
    document.getElementById('chatInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendChatMessage();
    });
}

// ============================================
// LESSON DISPLAY
// ============================================

function displayLesson(index) {
    const lesson = lessons[index];
    currentLessonIndex = index;

    // Update header
    document.getElementById('lessonTitle').textContent = lesson.title;
    document.getElementById('lessonType').textContent = lesson.type;
    document.getElementById('lessonDescription').textContent = lesson.description;
    document.getElementById('dailyTip').textContent = lesson.tip;

    // Clear and create flashcards
    const container = document.getElementById('flashcardsContainer');
    container.innerHTML = '';

    lesson.words.forEach((word, idx) => {
        const card = createFlashcard(word, idx);
        container.appendChild(card);
    });

    // Update navigation buttons
    document.getElementById('prevLesson').disabled = index === 0;
    document.getElementById('nextLesson').disabled = index === lessons.length - 1;

    // Hide quiz
    hideQuiz();

    // Update progress if this is a new day
    if (index + 1 > stats.currentDay) {
        stats.currentDay = index + 1;
        stats.wordsLearned += lesson.words.length;
        saveProgress();
        updateStats();
    }
}

function createFlashcard(word, index) {
    const card = document.createElement('div');
    card.className = 'flashcard';
    card.innerHTML = `
        <div class="flashcard-front">
            <div class="german">${word.german}</div>
            <div class="category">${word.category}</div>
            <button class="speaker-btn" data-word="${word.german}" title="Hear pronunciation">🔊</button>
        </div>
    `;

    let isFlipped = false;

    card.addEventListener('click', (e) => {
        // Don't flip if speaker button was clicked
        if (e.target.classList.contains('speaker-btn')) {
            e.stopPropagation();
            pronounceWord(e.target.dataset.word);
            return;
        }

        isFlipped = !isFlipped;
        if (isFlipped) {
            card.classList.add('flipped');
            card.innerHTML = `
                <div class="flashcard-back">
                    <div class="english">${word.english}</div>
                    <div class="german">${word.german}</div>
                    <div class="category">${word.category}</div>
                    <button class="speaker-btn" data-word="${word.german}" title="Hear pronunciation">🔊</button>
                </div>
            `;
            // Re-attach speaker button listener
            const speakerBtn = card.querySelector('.speaker-btn');
            speakerBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                pronounceWord(e.target.dataset.word);
            });
        } else {
            card.classList.remove('flipped');
            card.innerHTML = `
                <div class="flashcard-front">
                    <div class="german">${word.german}</div>
                    <div class="category">${word.category}</div>
                    <button class="speaker-btn" data-word="${word.german}" title="Hear pronunciation">🔊</button>
                </div>
            `;
            // Re-attach speaker button listener
            const speakerBtn = card.querySelector('.speaker-btn');
            speakerBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                pronounceWord(e.target.dataset.word);
            });
        }
    });

    return card;
}

// ============================================
// PRONUNCIATION FUNCTIONALITY
// ============================================

function pronounceWord(text) {
    // Check if browser supports Speech Synthesis
    if ('speechSynthesis' in window) {
        // Cancel any ongoing speech
        window.speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'de-DE'; // German language
        utterance.rate = 0.8; // Slightly slower for learning
        utterance.pitch = 1.0;

        // Try to find a German voice
        const voices = window.speechSynthesis.getVoices();
        const germanVoice = voices.find(voice => voice.lang.startsWith('de'));
        if (germanVoice) {
            utterance.voice = germanVoice;
        }

        window.speechSynthesis.speak(utterance);
    } else {
        alert('Sorry, your browser does not support text-to-speech. Try using Chrome, Edge, or Safari.');
    }
}

// Load voices when they become available
if ('speechSynthesis' in window) {
    window.speechSynthesis.onvoiceschanged = () => {
        window.speechSynthesis.getVoices();
    };
}

// ============================================
// QUIZ FUNCTIONALITY
// ============================================

function startQuiz() {
    const lesson = lessons[currentLessonIndex];
    quizActive = true;

    // Generate random quiz question
    const randomWord = lesson.words[Math.floor(Math.random() * lesson.words.length)];
    const correctAnswer = randomWord.english;

    // Get wrong answers from other lessons
    const wrongAnswers = [];
    const allWords = lessons.flatMap(l => l.words);
    while (wrongAnswers.length < 3) {
        const randomOther = allWords[Math.floor(Math.random() * allWords.length)];
        if (randomOther.english !== correctAnswer && !wrongAnswers.includes(randomOther.english)) {
            wrongAnswers.push(randomOther.english);
        }
    }

    // Shuffle answers
    const allAnswers = [correctAnswer, ...wrongAnswers].sort(() => Math.random() - 0.5);

    currentQuizQuestion = {
        word: randomWord,
        correct: correctAnswer,
        options: allAnswers
    };

    displayQuiz();
}

function displayQuiz() {
    document.getElementById('quizSection').style.display = 'block';
    document.getElementById('flashcardsContainer').style.display = 'none';

    const questionEl = document.getElementById('quizQuestion');
    questionEl.innerHTML = `
        What does "${currentQuizQuestion.word.german}" mean?
        <button class="speaker-btn inline-speaker" data-word="${currentQuizQuestion.word.german}" title="Hear pronunciation">🔊</button>
    `;

    // Add click listener to the speaker button in quiz
    const quizSpeaker = questionEl.querySelector('.speaker-btn');
    quizSpeaker.addEventListener('click', (e) => {
        pronounceWord(e.target.dataset.word);
    });

    const optionsEl = document.getElementById('quizOptions');
    optionsEl.innerHTML = '';

    currentQuizQuestion.options.forEach(option => {
        const button = document.createElement('button');
        button.className = 'quiz-option';
        button.textContent = option;
        button.addEventListener('click', () => checkQuizAnswer(option, button));
        optionsEl.appendChild(button);
    });

    document.getElementById('quizFeedback').innerHTML = '';
    document.getElementById('startQuiz').textContent = 'New Quiz';
}

function checkQuizAnswer(selected, button) {
    const isCorrect = selected === currentQuizQuestion.correct;
    const feedback = document.getElementById('quizFeedback');

    // Disable all options
    document.querySelectorAll('.quiz-option').forEach(opt => {
        opt.classList.add('disabled');
        if (opt.textContent === currentQuizQuestion.correct) {
            opt.classList.add('correct');
        }
    });

    if (isCorrect) {
        button.classList.add('correct');
        feedback.className = 'quiz-feedback correct';
        feedback.textContent = 'Richtig! (Correct!) Well done!';
    } else {
        button.classList.add('incorrect');
        feedback.className = 'quiz-feedback incorrect';
        feedback.textContent = `Falsch! (Wrong!) The correct answer is "${currentQuizQuestion.correct}".`;
    }
}

function hideQuiz() {
    document.getElementById('quizSection').style.display = 'none';
    document.getElementById('flashcardsContainer').style.display = 'grid';
    document.getElementById('startQuiz').textContent = 'Take Quiz';
    quizActive = false;
}

// ============================================
// NAVIGATION
// ============================================

function previousLesson() {
    if (currentLessonIndex > 0) {
        displayLesson(currentLessonIndex - 1);
    }
}

function nextLesson() {
    if (currentLessonIndex < lessons.length - 1) {
        displayLesson(currentLessonIndex + 1);
    }
}

// ============================================
// PROGRESS TRACKING
// ============================================

function updateStats() {
    document.getElementById('currentDay').textContent = stats.currentDay;
    document.getElementById('streak').textContent = stats.streak;
    document.getElementById('wordsLearned').textContent = stats.wordsLearned;
}

function saveProgress() {
    stats.lastVisit = new Date().toISOString();
    localStorage.setItem('germanLearningStats', JSON.stringify(stats));
    localStorage.setItem('germanLearningCurrentLesson', currentLessonIndex);
}

function loadProgress() {
    const savedStats = localStorage.getItem('germanLearningStats');
    const savedLesson = localStorage.getItem('germanLearningCurrentLesson');

    if (savedStats) {
        stats = JSON.parse(savedStats);
    }

    if (savedLesson) {
        currentLessonIndex = parseInt(savedLesson);
    }
}

function checkStreak() {
    if (stats.lastVisit) {
        const lastVisit = new Date(stats.lastVisit);
        const today = new Date();
        const diffDays = Math.floor((today - lastVisit) / (1000 * 60 * 60 * 24));

        if (diffDays === 1) {
            // Consecutive day - increment streak
            stats.streak++;
        } else if (diffDays > 1) {
            // Missed days - reset streak
            stats.streak = 1;
        }
        // Same day - keep current streak
    } else {
        stats.streak = 1;
    }

    saveProgress();
}

function resetProgress() {
    if (confirm('Are you sure you want to reset all progress? This cannot be undone.')) {
        localStorage.removeItem('germanLearningStats');
        localStorage.removeItem('germanLearningCurrentLesson');
        stats = {
            currentDay: 1,
            streak: 0,
            wordsLearned: 0,
            lastVisit: null
        };
        currentLessonIndex = 0;
        displayLesson(0);
        updateStats();
    }
}

// ============================================
// OPENAI API INTEGRATION
// ============================================

function loadApiKey() {
    const savedKey = localStorage.getItem('openai_api_key');
    if (savedKey) {
        openAIKey = savedKey;
        updateApiStatus(true);
        showChatInterface();
    }
}

function saveApiKey() {
    const keyInput = document.getElementById('apiKeyInput');
    const key = keyInput.value.trim();

    if (key.startsWith('sk-')) {
        openAIKey = key;
        localStorage.setItem('openai_api_key', key);
        updateApiStatus(true);
        showChatInterface();
        keyInput.value = '';
    } else {
        alert('Please enter a valid OpenAI API key (starts with sk-)');
    }
}

function removeApiKey() {
    if (confirm('Remove AI Assistant connection?')) {
        openAIKey = null;
        localStorage.removeItem('openai_api_key');
        chatHistory = [];
        updateApiStatus(false);
        hideChatInterface();
    }
}

function updateApiStatus(connected) {
    const statusEl = document.getElementById('apiStatus');
    const removeBtn = document.getElementById('removeApiKey');

    if (connected) {
        statusEl.textContent = 'Connected';
        statusEl.className = 'api-status connected';
        removeBtn.style.display = 'inline-block';
    } else {
        statusEl.textContent = 'Not Connected';
        statusEl.className = 'api-status disconnected';
        removeBtn.style.display = 'none';
    }
}

function showChatInterface() {
    document.getElementById('chatContainer').style.display = 'block';
}

function hideChatInterface() {
    document.getElementById('chatContainer').style.display = 'none';
    document.getElementById('chatMessages').innerHTML = '';
}

async function sendChatMessage() {
    if (!openAIKey) {
        alert('Please connect your OpenAI API key first.');
        return;
    }

    const input = document.getElementById('chatInput');
    const message = input.value.trim();

    if (!message) return;

    // Add user message to chat
    addMessageToChat('user', message);
    input.value = '';

    // Add to chat history
    chatHistory.push({
        role: 'user',
        content: message
    });

    // Show loading indicator
    const loadingId = addMessageToChat('assistant', 'Thinking...');

    try {
        // Call OpenAI API
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${openAIKey}`
            },
            body: JSON.stringify({
                model: 'gpt-3.5-turbo',
                messages: [
                    {
                        role: 'system',
                        content: `You are a helpful German language tutor. Help users learn German by:
                        - Answering questions about German grammar, vocabulary, and culture
                        - Providing translations between English and German
                        - Explaining German concepts clearly
                        - Giving examples and practice exercises
                        - Being encouraging and supportive
                        - Correcting mistakes gently

                        The user is currently learning: ${lessons[currentLessonIndex].title} (${lessons[currentLessonIndex].type})`
                    },
                    ...chatHistory
                ],
                temperature: 0.7,
                max_tokens: 500
            })
        });

        if (!response.ok) {
            throw new Error(`API Error: ${response.status}`);
        }

        const data = await response.json();
        const assistantMessage = data.choices[0].message.content;

        // Remove loading message
        removeMessage(loadingId);

        // Add assistant response
        addMessageToChat('assistant', assistantMessage);

        // Add to chat history
        chatHistory.push({
            role: 'assistant',
            content: assistantMessage
        });

    } catch (error) {
        removeMessage(loadingId);
        addMessageToChat('assistant', `Error: ${error.message}. Please check your API key and try again.`);
        console.error('OpenAI API Error:', error);
    }
}

function addMessageToChat(role, content) {
    const messagesEl = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    const messageId = 'msg-' + Date.now();
    messageDiv.id = messageId;
    messageDiv.className = `message ${role}`;
    messageDiv.textContent = content;
    messagesEl.appendChild(messageDiv);
    messagesEl.scrollTop = messagesEl.scrollHeight;
    return messageId;
}

function removeMessage(messageId) {
    const message = document.getElementById(messageId);
    if (message) {
        message.remove();
    }
}
