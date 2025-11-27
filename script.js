// Quote database
const quotes = [
    {
        text: "The only way to do great work is to love what you do.",
        author: "Steve Jobs"
    },
    {
        text: "Innovation distinguishes between a leader and a follower.",
        author: "Steve Jobs"
    },
    {
        text: "Life is what happens to you while you're busy making other plans.",
        author: "John Lennon"
    },
    {
        text: "The future belongs to those who believe in the beauty of their dreams.",
        author: "Eleanor Roosevelt"
    },
    {
        text: "It is during our darkest moments that we must focus to see the light.",
        author: "Aristotle"
    },
    {
        text: "The way to get started is to quit talking and begin doing.",
        author: "Walt Disney"
    },
    {
        text: "Don't let yesterday take up too much of today.",
        author: "Will Rogers"
    },
    {
        text: "You learn more from failure than from success.",
        author: "Unknown"
    },
    {
        text: "If you are working on something exciting that you really care about, you don't have to be pushed. The vision pulls you.",
        author: "Steve Jobs"
    },
    {
        text: "People who are crazy enough to think they can change the world, are the ones who do.",
        author: "Rob Siltanen"
    },
    {
        text: "We may encounter many defeats but we must not be defeated.",
        author: "Maya Angelou"
    },
    {
        text: "The only impossible journey is the one you never begin.",
        author: "Tony Robbins"
    },
    {
        text: "In this life we cannot do great things. We can only do small things with great love.",
        author: "Mother Teresa"
    },
    {
        text: "What lies behind you and what lies in front of you, pales in comparison to what lies inside of you.",
        author: "Ralph Waldo Emerson"
    },
    {
        text: "It's not whether you get knocked down, it's whether you get up.",
        author: "Vince Lombardi"
    }
];

// DOM elements
const quoteText = document.getElementById('quote-text');
const quoteAuthor = document.getElementById('quote-author');
const generateBtn = document.getElementById('generate-btn');
const copyBtn = document.getElementById('copy-btn');
const toast = document.getElementById('toast');

let currentQuote = null;

// Function to get a random quote
function getRandomQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    return quotes[randomIndex];
}

// Function to display quote with animation
function displayQuote(quote) {
    quoteText.style.opacity = '0';
    quoteAuthor.style.opacity = '0';
    
    setTimeout(() => {
        quoteText.textContent = quote.text;
        quoteAuthor.textContent = quote.author;
        quoteText.style.opacity = '1';
        quoteAuthor.style.opacity = '1';
    }, 300);
}

// Function to show toast notification
function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2000);
}

// Function to copy quote to clipboard
function copyToClipboard() {
    if (!currentQuote) return;
    
    const textToCopy = `"${currentQuote.text}" — ${currentQuote.author}`;
    
    navigator.clipboard.writeText(textToCopy).then(() => {
        showToast('Quote copied to clipboard!');
    }).catch(() => {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = textToCopy;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        showToast('Quote copied to clipboard!');
    });
}

// Event listeners
generateBtn.addEventListener('click', () => {
    currentQuote = getRandomQuote();
    displayQuote(currentQuote);
});

copyBtn.addEventListener('click', copyToClipboard);

// Generate a quote on page load
window.addEventListener('DOMContentLoaded', () => {
    currentQuote = getRandomQuote();
    displayQuote(currentQuote);
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        generateBtn.click();
    }
    if (e.key === 'c' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        copyBtn.click();
    }
});

