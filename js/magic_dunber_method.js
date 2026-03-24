// <!-- Application Logic -->
// Database of slides/steps
const slides = [
    {
        id: "intro",
        title: "What are \"Dunder\" Methods?",
        icon: "ph-sparkle",
        analogy: "The Secret Superpowers",
        text: "\"Dunder\" stands for <strong>Double UNDERscore</strong> (like <code>__init__</code>). In Python, they are hidden methods that let your custom objects behave like built-in Python objects.<br><br>Instead of calling them directly (like <code>obj.__str__()</code>), Python calls them automatically in the background when you use standard operators like <code>+</code>, <code>==</code>, or functions like <code>print()</code> and <code>len()</code>.",
        code: `# They look like this:
__init__
__str__
__add__
__len__

# Let's see them in action! 👉`,
        vizHtml: `
            <div class="h-full flex flex-col items-center justify-center text-center p-6 bg-magic-50 rounded-2xl border border-magic-100">
                <i class="ph-duotone ph-magic-wand text-6xl text-magic-600 mb-4 animate-bounce"></i>
                <h3 class="text-xl font-bold text-magic-900 mb-2">Ready to learn some magic?</h3>
                <p class="text-magic-600">Click 'Next' to explore real-world examples.</p>
            </div>
        `
    },
    {
        id: "init",
        title: "__init__",
        icon: "ph-factory",
        analogy: "The Builder / Factory",
        text: "Imagine a robot factory. The <code>__init__</code> method is the assembly line. It is called automatically the exact moment a new object is created to set up its initial state (like giving the robot a name).",
        code: `class Robot:
def __init__(self, name):
# Setting up the new robot
self.name = name

# Python calls __init__ automatically here:
my_bot = Robot("WALL-E")`,
        vizHtml: `
            <div class="bg-slate-100 rounded-2xl p-6 flex flex-col h-full">
                <div class="flex gap-2 mb-4">
                    <input type="text" id="bot-name" placeholder="Enter robot name..." class="flex-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-magic-500" value="WALL-E">
                    <button id="build-bot" class="bg-slate-800 text-white px-4 py-2 rounded-lg font-medium hover:bg-slate-700 transition-colors">Build()</button>
                </div>
                <div class="flex-1 flex items-center justify-center border-2 border-dashed border-slate-300 rounded-xl bg-white" id="factory-floor">
                    <p class="text-slate-400">Factory Floor Empty</p>
                </div>
            </div>
        `,
        setup: () => {
            document.getElementById('build-bot').onclick = () => {
                const name = document.getElementById('bot-name').value || 'UnknownBot';
                const floor = document.getElementById('factory-floor');
                floor.innerHTML = `
                    <div class="text-center pop flex flex-col items-center">
                        <div class="w-16 h-16 bg-magic-100 rounded-full flex items-center justify-center mb-2 shadow-inner border-4 border-white shadow-md">
                            <i class="ph-duotone ph-robot text-3xl text-magic-600"></i>
                        </div>
                        <span class="bg-slate-800 text-white text-xs px-2 py-1 rounded shadow">${name}</span>
                        <p class="text-xs text-magic-600 font-medium mt-2">__init__ completed!</p>
                    </div>
                `;
            };
        }
    },
    {
        id: "str",
        title: "__str__",
        icon: "ph-identification-badge",
        analogy: "The ID Badge",
        text: "Without <code>__str__</code>, if you print an object, Python just shows you its raw memory address. The <code>__str__</code> method tells Python exactly how to describe your object in a friendly, human-readable way.",
        code: `class Robot:
def __init__(self, name):
self.name = name

def __str__(self):
return f"🤖 Robot named {self.name}"

my_bot = Robot("WALL-E")
print(my_bot) # Automatically calls __str__`,
        vizHtml: `
            <div class="flex flex-col gap-4 h-full">
                <div class="flex gap-2">
                    <button id="print-bad" class="flex-1 bg-slate-200 text-slate-700 py-2 rounded-lg font-medium hover:bg-slate-300 transition text-sm">Print without __str__</button>
                    <button id="print-good" class="flex-1 bg-magic-600 text-white py-2 rounded-lg font-medium hover:bg-magic-500 transition shadow text-sm">Print with __str__</button>
                </div>
                <div class="flex-1 bg-[#1e1e1e] rounded-xl p-4 font-mono text-sm shadow-inner relative overflow-hidden flex flex-col">
                    <div class="flex items-center gap-2 mb-2 border-b border-slate-700 pb-2">
                        <div class="w-3 h-3 rounded-full bg-red-500"></div>
                        <div class="w-3 h-3 rounded-full bg-yellow-500"></div>
                        <div class="w-3 h-3 rounded-full bg-green-500"></div>
                        <span class="text-slate-400 text-xs ml-2">Terminal</span>
                    </div>
                    <div id="terminal-output" class="text-slate-300 flex-1 whitespace-pre-wrap"></div>
                </div>
            </div>
        `,
        setup: () => {
            const term = document.getElementById('terminal-output');
            document.getElementById('print-bad').onclick = () => {
                term.innerHTML += `<div class="text-red-400 mb-1 pop">> print(my_bot)</div>`;
                term.innerHTML += `<div class="text-slate-400 mb-3 pop">&lt;__main__.Robot object at 0x7f8b9c2a&gt;</div>`;
                term.scrollTop = term.scrollHeight;
            };
            document.getElementById('print-good').onclick = () => {
                term.innerHTML += `<div class="text-green-400 mb-1 pop">> print(my_bot)</div>`;
                term.innerHTML += `<div class="text-white mb-3 pop font-bold">🤖 Robot named WALL-E</div>`;
                term.scrollTop = term.scrollHeight;
            };
        }
    },
    {
        id: "add",
        title: "__add__",
        icon: "ph-wallet",
        analogy: "The Combiner",
        text: "How do you add two Wallets together? Python doesn't know what <code>+</code> means for custom objects until you teach it using <code>__add__</code>!",
        code: `class Wallet:
def __init__(self, dollars):
self.dollars = dollars

# Teaches Python what the '+' sign does!
def __add__(self, other):
return Wallet(self.dollars + other.dollars)

wallet1 = Wallet(10)
wallet2 = Wallet(50)

# Calls wallet1.__add__(wallet2)
total_wallet = wallet1 + wallet2`,
        vizHtml: `
            <div class="bg-slate-100 rounded-2xl p-6 flex flex-col h-full justify-center items-center">
                <div class="flex items-center gap-4 mb-8">
                    <div class="bg-white p-4 rounded-xl shadow border border-slate-200 flex flex-col items-center">
                        <i class="ph-duotone ph-wallet text-4xl text-green-600"></i>
                        <span class="font-bold text-slate-700 mt-2">$10</span>
                    </div>
                    <i class="ph-bold ph-plus text-2xl text-slate-400"></i>
                    <div class="bg-white p-4 rounded-xl shadow border border-slate-200 flex flex-col items-center">
                        <i class="ph-duotone ph-wallet text-4xl text-green-600"></i>
                        <span class="font-bold text-slate-700 mt-2">$50</span>
                    </div>
                </div>

                <div class="flex items-center gap-4 w-full">
                    <button id="btn-add" class="bg-magic-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-magic-500 transition shadow-lg mx-auto flex items-center gap-2">
                        <i class="ph-bold ph-equals"></i> Calculate Total
                    </button>
                </div>

                <div id="add-result" class="mt-8 h-24 flex items-center justify-center w-full">
                    <!-- Result goes here -->
                </div>
            </div>
        `,
        setup: () => {
            document.getElementById('btn-add').onclick = () => {
                const res = document.getElementById('add-result');
                res.innerHTML = `
                    <div class="bg-green-100 p-4 rounded-xl shadow-md border border-green-200 flex flex-col items-center pop w-48">
                        <div class="flex items-center gap-2 text-green-700 mb-1">
                            <i class="ph-fill ph-check-circle"></i>
                            <span class="text-xs font-bold uppercase tracking-wider">New Wallet</span>
                        </div>
                        <i class="ph-duotone ph-wallet text-5xl text-green-600"></i>
                        <span class="font-bold text-2xl text-green-800 mt-1">$60</span>
                    </div>
                `;
            };
        }
    },
    {
        id: "len",
        title: "__len__",
        icon: "ph-playlist",
        analogy: "The Measuring Tape",
        text: "If you create a custom <code>Playlist</code> object containing songs, <code>__len__</code> lets you use Python's built-in <code>len()</code> function to instantly count how many items are inside.",
        code: `class Playlist:
def __init__(self, songs):
self.songs = songs

def __len__(self):
# Tell Python how to measure this
return len(self.songs)

my_jams = Playlist(["Song A", "Song B", "Song C"])
print(len(my_jams)) # Output: 3`,
        vizHtml: `
            <div class="bg-slate-100 rounded-2xl p-6 flex flex-col h-full relative">
                <div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden mb-4">
                    <div class="bg-slate-800 text-white px-4 py-2 text-sm font-semibold flex items-center justify-between">
                        <span>🎵 my_jams (Playlist Object)</span>
                        <span class="text-xs bg-slate-600 px-2 rounded-full py-0.5">Hidden memory</span>
                    </div>
                    <div class="p-2 space-y-1">
                        <div class="bg-slate-50 border border-slate-100 p-2 rounded flex items-center gap-3">
                            <div class="bg-magic-100 text-magic-600 w-6 h-6 rounded flex items-center justify-center text-xs font-bold">1</div>
                            <span class="text-sm font-medium">Bohemian Rhapsody</span>
                        </div>
                        <div class="bg-slate-50 border border-slate-100 p-2 rounded flex items-center gap-3">
                            <div class="bg-magic-100 text-magic-600 w-6 h-6 rounded flex items-center justify-center text-xs font-bold">2</div>
                            <span class="text-sm font-medium">Hotel California</span>
                        </div>
                        <div class="bg-slate-50 border border-slate-100 p-2 rounded flex items-center gap-3">
                            <div class="bg-magic-100 text-magic-600 w-6 h-6 rounded flex items-center justify-center text-xs font-bold">3</div>
                            <span class="text-sm font-medium">Stairway to Heaven</span>
                        </div>
                    </div>
                </div>

                <div class="flex items-center gap-3 justify-center mt-auto">
                    <button id="btn-len" class="bg-slate-800 text-white px-5 py-2.5 rounded-lg font-mono text-sm hover:bg-slate-700 transition shadow">len(my_jams)</button>
                    <i class="ph-bold ph-arrow-right text-slate-400"></i>
                    <div id="len-result" class="w-12 h-12 bg-white border-2 border-slate-200 rounded-xl flex items-center justify-center font-bold text-xl text-slate-300 shadow-inner">?</div>
                </div>
            </div>
        `,
        setup: () => {
            document.getElementById('btn-len').onclick = () => {
                const res = document.getElementById('len-result');
                res.classList.remove('text-slate-300');
                res.classList.add('text-magic-600', 'border-magic-500', 'bg-magic-50', 'pop');
                res.innerHTML = `3`;
            };
        }
    },
    {
        id: "eq",
        title: "__eq__",
        icon: "ph-scales",
        analogy: "The Twin Checker",
        text: "When you use <code>==</code> to compare two objects, Python normally checks if they are the <em>exact same object in memory</em>. <code>__eq__</code> lets you teach Python to check if their <em>values</em> are the same instead.",
        code: `class Coin:
def __init__(self, value):
self.value = value

# Teaches Python how to handle '=='
def __eq__(self, other):
return self.value == other.value

coin1 = Coin(25)
coin2 = Coin(25)

# Without __eq__: False (different memory addresses)
# With __eq__: True (values match)
print(coin1 == coin2)`,
        vizHtml: `
            <div class="bg-slate-100 rounded-2xl p-6 flex flex-col h-full justify-center">
                <div class="flex justify-center items-center gap-8 mb-6">
                    <div class="text-center relative">
                        <div class="w-20 h-20 bg-yellow-400 rounded-full border-4 border-yellow-500 shadow-lg flex items-center justify-center mb-2">
                            <span class="font-bold text-yellow-800 text-xl">25¢</span>
                        </div>
                        <span class="text-xs font-mono text-slate-400 bg-slate-200 px-2 py-1 rounded">Mem: 0xA1</span>
                    </div>
                    <div class="flex flex-col items-center gap-2">
                        <span class="font-bold text-2xl text-slate-400">==</span>
                    </div>
                    <div class="text-center relative">
                        <div class="w-20 h-20 bg-yellow-400 rounded-full border-4 border-yellow-500 shadow-lg flex items-center justify-center mb-2">
                            <span class="font-bold text-yellow-800 text-xl">25¢</span>
                        </div>
                        <span class="text-xs font-mono text-slate-400 bg-slate-200 px-2 py-1 rounded">Mem: 0xB2</span>
                    </div>
                </div>

                <div class="flex gap-4">
                    <button id="btn-eq-bad" class="flex-1 bg-white border-2 border-slate-200 text-slate-600 py-3 rounded-xl font-medium hover:bg-slate-50 transition">Check default (No __eq__)</button>
                    <button id="btn-eq-good" class="flex-1 bg-magic-600 text-white py-3 rounded-xl font-medium hover:bg-magic-500 transition shadow">Check with __eq__</button>
                </div>

                <div id="eq-result" class="mt-4 text-center h-12 flex items-center justify-center"></div>
            </div>
        `,
        setup: () => {
            const res = document.getElementById('eq-result');
            document.getElementById('btn-eq-bad').onclick = () => {
                res.innerHTML = `<span class="bg-red-100 text-red-700 px-4 py-2 rounded-lg font-bold border border-red-200 pop">False (Addresses 0xA1 and 0xB2 don't match)</span>`;
            };
            document.getElementById('btn-eq-good').onclick = () => {
                res.innerHTML = `<span class="bg-green-100 text-green-700 px-4 py-2 rounded-lg font-bold border border-green-200 pop">True (Both have value 25¢)</span>`;
            };
        }
    }
];

let currentStep = 0;

// DOM Elements
const slideContainer = document.getElementById('slide-container');
const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');
const stepCounter = document.getElementById('step-counter');
const progressContainer = document.getElementById('progress-container');

function initProgress() {
    progressContainer.innerHTML = '';
    slides.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.className = `h-2 rounded-full transition-all duration-300 ${index === 0 ? 'w-8 bg-white' : 'w-2 bg-magic-400/40'}`;
        dot.id = `dot-${index}`;
        progressContainer.appendChild(dot);
    });
}

function updateProgress() {
    slides.forEach((_, index) => {
        const dot = document.getElementById(`dot-${index}`);
        if (index === currentStep) {
            dot.className = 'h-2 rounded-full transition-all duration-300 w-8 bg-white';
        } else if (index < currentStep) {
            dot.className = 'h-2 rounded-full transition-all duration-300 w-2 bg-magic-300';
        } else {
            dot.className = 'h-2 rounded-full transition-all duration-300 w-2 bg-magic-400/40';
        }
    });
    stepCounter.textContent = `Step ${currentStep + 1} of ${slides.length}`;
}

function renderSlide() {
    const slide = slides[currentStep];

    // Build the HTML structure for the slide
    const html = `
        <div class="slide-enter flex flex-col md:flex-row gap-6 md:gap-8 h-full">
            <!-- Left: Explanation -->
            <div class="flex-1 flex flex-col justify-center">
                <div class="inline-flex items-center gap-2 text-magic-600 bg-magic-50 px-3 py-1.5 rounded-full text-sm font-semibold mb-4 w-max border border-magic-100">
                    <i class="ph-duotone ${slide.icon} text-lg"></i>
                    ${slide.analogy}
                </div>
                <h2 class="text-3xl md:text-4xl font-bold text-slate-800 mb-4 font-mono tracking-tight">${slide.title}</h2>
                <p class="text-slate-600 text-lg leading-relaxed mb-6">
                    ${slide.text}
                </p>

                <div class="bg-[#1e1e1e] rounded-xl overflow-hidden shadow-lg border border-slate-700 mt-auto">
                    <div class="bg-slate-800 px-4 py-2 flex items-center gap-2 border-b border-slate-700">
                        <i class="ph-fill ph-file-code text-slate-400"></i>
                        <span class="text-slate-300 text-xs font-mono">example.py</span>
                    </div>
                    <pre class="p-4 text-sm font-mono text-blue-300 overflow-x-auto"><code>${slide.code.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</code></pre>
                </div>
            </div>

            <!-- Right: Visualization -->
            <div class="flex-1 min-h-[300px] flex flex-col mt-6 md:mt-0">
                <div class="bg-white border-2 border-slate-100 rounded-2xl flex-1 shadow-sm p-2 flex flex-col relative overflow-hidden">
                    <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-magic-300 to-magic-600 opacity-50"></div>
                    <h3 class="text-xs font-bold uppercase tracking-wider text-slate-400 p-2 text-center mb-2">Live Visualization</h3>
                    <div class="flex-1">
                        ${slide.vizHtml}
                    </div>
                </div>
            </div>
        </div>
    `;

    slideContainer.innerHTML = html;

    // Run any specific JS setup for the visualization
    if (slide.setup) {
        slide.setup();
    }

    // Update buttons
    btnPrev.disabled = currentStep === 0;

    if (currentStep === slides.length - 1) {
        btnNext.innerHTML = 'Finish <i class="ph ph-check-circle font-bold"></i>';
        btnNext.classList.remove('bg-magic-600', 'hover:bg-magic-500');
        btnNext.classList.add('bg-green-600', 'hover:bg-green-500', 'shadow-green-500/30');
    } else {
        btnNext.innerHTML = 'Next <i class="ph ph-arrow-right font-bold"></i>';
        btnNext.classList.add('bg-magic-600', 'hover:bg-magic-500');
        btnNext.classList.remove('bg-green-600', 'hover:bg-green-500', 'shadow-green-500/30');
    }

    updateProgress();
}

// Event Listeners
btnNext.addEventListener('click', () => {
    if (currentStep < slides.length - 1) {
        currentStep++;
        renderSlide();
    } else {
        // Celebration on finish
        slideContainer.innerHTML = `
            <div class="h-full flex flex-col items-center justify-center text-center p-8 slide-enter">
                <i class="ph-duotone ph-party-popper text-8xl text-magic-500 mb-6 pop"></i>
                <h2 class="text-4xl font-bold text-slate-800 mb-4">You're a Python Magician! 🪄</h2>
                <p class="text-xl text-slate-600 max-w-md mx-auto mb-8">
                    You now understand how to make your custom objects act like native Python types using Dunder methods.
                </p>
                <button onclick="currentStep = 0; renderSlide();" class="bg-slate-800 text-white px-8 py-3 rounded-xl font-bold hover:bg-slate-700 transition shadow-lg flex items-center gap-2">
                    <i class="ph-bold ph-arrow-counter-clockwise"></i> Start Over
                </button>
            </div>
        `;
        btnNext.style.display = 'none';
        btnPrev.style.display = 'none';
        stepCounter.style.display = 'none';
        progressContainer.style.display = 'none';
    }
});

btnPrev.addEventListener('click', () => {
    if (currentStep > 0) {
        currentStep--;
        renderSlide();
    }
});

// Initialize
initProgress();
renderSlide();