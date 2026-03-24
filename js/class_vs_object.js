// <!-- Application Logic -->
// State Variables
let currentStep = 0;
let hasBuiltCar = false;
let honked = false;
let fleet = [];

// Steps Data
const steps = [
    {
        title: "1. The Big Picture: Class vs. Object",
        subtitle: "The Blueprint and the Real Thing",
        content: "In Object-Oriented Programming (OOP), a **Class** is like a blueprint or a factory design. It is not a real object; it is just the instructions on *how* to make one.\n\nAn **Object** (also called an Instance) is the actual, physical thing built from that blueprint.",
        code: `# Think of it like this:\n\n# CLASS = The Blueprint (The Idea)\n# OBJECT = The Actual Car (The Reality)\n\n# You can't drive a blueprint!\n# You use the blueprint to build a car \n# that you CAN drive.`,
        visual: () => `
            <div class="flex flex-col items-center justify-center space-y-8 h-full">
                <div class="flex items-center space-x-8">
                    <div class="flex flex-col items-center bg-blue-50 p-6 rounded-xl border-2 border-blue-200 shadow-sm">
                        <i data-lucide="file-text" class="w-16 h-16 text-blue-500 mb-2"></i>
                        <span class="font-bold text-blue-700">Car Class</span>
                        <span class="text-sm text-blue-500">(Blueprint)</span>
                    </div>

                    <i data-lucide="arrow-right" class="w-8 h-8 text-gray-400 animate-pulse"></i>

                    <div class="flex flex-col space-y-4">
                        <div class="flex items-center space-x-3 bg-red-50 p-3 rounded-xl border-2 border-red-200">
                            <i data-lucide="car" class="w-8 h-8 text-red-500"></i>
                            <div>
                                <div class="font-bold text-red-700">Car Object 1</div>
                                <div class="text-xs text-red-500">Red Toyota</div>
                            </div>
                        </div>
                        <div class="flex items-center space-x-3 bg-green-50 p-3 rounded-xl border-2 border-green-200">
                            <i data-lucide="car" class="w-8 h-8 text-green-500"></i>
                            <div>
                                <div class="font-bold text-green-700">Car Object 2</div>
                                <div class="text-xs text-green-500">Green Ford</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `
    },
    {
        title: "2. Creating the Class (The Factory)",
        subtitle: "Defining the blueprint in Python",
        content: "To create a Class in Python, we use the `class` keyword. \n\nInside the class, we define a special setup method called `__init__`. Think of `__init__` as the factory worker: the moment you ask for a new car, this worker sets up its initial features (called **attributes**), like its color and make.",
        code: `class Car:\n    # The setup method (Constructor)\n    def __init__(self, color, make):\n        # These are ATTRIBUTES (Variables)\n        self.color = color\n        self.make = make\n        \n        print(f"Factory: Built a {color} {make}!")`,
        visual: () => `
            <div class="flex flex-col items-center justify-center h-full p-6 text-center space-y-6">
                <div class="relative">
                    <i data-lucide="settings" class="w-20 h-20 text-gray-400 animate-spin-slow"></i>
                    <i data-lucide="wrench" class="w-10 h-10 text-gray-600 absolute -bottom-2 -right-2"></i>
                </div>
                <div class="bg-gray-100 p-4 rounded-lg w-full max-w-sm text-left shadow-inner border border-gray-200">
                    <h4 class="font-bold text-gray-700 mb-2 flex items-center">
                        <i data-lucide="check-circle" class="w-4 h-4 mr-2 text-green-500"></i> Blueprint Ready
                    </h4>
                    <ul class="text-sm text-gray-600 space-y-2">
                        <li>• Needs a <strong>Color</strong></li>
                        <li>• Needs a <strong>Make</strong></li>
                        <li>• Instructions stored in <code>__init__</code></li>
                    </ul>
                </div>
            </div>
        `
    },
    {
        title: "3. Building an Object (Instantiation)",
        subtitle: "Bringing the blueprint to life",
        content: "Now let's use our blueprint to build a real object! \n\nWe do this by calling the class name `Car()` and passing in the features we want. This creates an **Instance** of the class. We save this instance in a variable called `my_car`.",
        code: `# 1. Use the Blueprint to build a Car\nmy_car = Car("Red", "Toyota")\n\n# 2. Access its attributes\nprint(my_car.color)  # Output: Red\nprint(my_car.make)   # Output: Toyota`,
        visual: () => {
            if (!hasBuiltCar) {
                return `
                    <div class="flex flex-col items-center justify-center h-full space-y-6">
                        <button onclick="window.buildCar()" class="group flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full font-bold transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                            <i data-lucide="play" class="w-5 h-5 group-hover:animate-ping"></i>
                            <span>Run Code: Build Car</span>
                        </button>
                    </div>
                `;
            } else {
                return `
                    <div class="flex flex-col items-center justify-center h-full space-y-6">
                        <div class="flex flex-col items-center space-y-4 animate-fade-in-up">
                            <div class="bg-red-50 border-4 border-red-200 p-8 rounded-2xl shadow-xl flex flex-col items-center transform transition-transform hover:scale-105">
                                <i data-lucide="car" class="w-20 h-20 text-red-500 mb-4"></i>
                                <div class="bg-white px-4 py-2 rounded-lg shadow-sm w-full text-center">
                                    <span class="font-mono font-bold text-gray-800">my_car</span>
                                </div>
                                <div class="mt-4 grid grid-cols-2 gap-4 w-full text-sm">
                                    <div class="bg-red-100 p-2 rounded text-center">
                                        <span class="block text-red-400 text-xs uppercase font-bold">Color</span>
                                        <span class="font-semibold text-red-900">Red</span>
                                    </div>
                                    <div class="bg-gray-100 p-2 rounded text-center">
                                        <span class="block text-gray-400 text-xs uppercase font-bold">Make</span>
                                        <span class="font-semibold text-gray-900">Toyota</span>
                                    </div>
                                </div>
                            </div>
                            <span class="text-green-600 font-bold flex items-center bg-green-50 px-4 py-2 rounded-full">
                                <i data-lucide="check-circle" class="w-5 h-5 mr-2"></i> Object Created Successfully!
                            </span>
                        </div>
                    </div>
                `;
            }
        }
    },
    {
        title: "4. Methods (Object Actions)",
        subtitle: "Making our objects do things",
        content: "Objects don't just hold data (attributes); they can also perform actions! In OOP, functions inside a class are called **Methods**.\n\nLet's add a `honk()` method to our blueprint. The special word `self` means 'the specific object performing the action'.",
        code: `class Car:\n    def __init__(self, color, make):\n        self.color = color\n        self.make = make\n\n    # This is a METHOD (Action)\n    def honk(self):\n        print(f"The {self.color} {self.make} says: BEEP BEEP!")\n\n# Create object and trigger method\nmy_car = Car("Red", "Toyota")\nmy_car.honk()`,
        visual: () => `
            <div class="flex flex-col items-center justify-center h-full space-y-2">
                <div class="relative bg-red-50 border-4 border-red-200 p-8 rounded-2xl shadow-md">
                    ${honked ? `
                        <div class="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-yellow-300 text-yellow-900 font-bold px-4 py-2 rounded-xl shadow-lg animate-bounce flex items-center whitespace-nowrap">
                            <i data-lucide="message-square" class="w-4 h-4 mr-2"></i>
                            BEEP BEEP!
                            <div class="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-yellow-300 rotate-45"></div>
                        </div>
                    ` : ''}
                    <i data-lucide="car" class="w-20 h-20 text-red-500 transition-transform duration-300 ${honked ? 'scale-110' : ''}"></i>
                </div>

                <button onclick="window.triggerHonk()" class="flex items-center space-x-2 bg-yellow-500 hover:bg-yellow-600 text-yellow-950 px-6 py-3 rounded-full font-bold transition-all shadow-md active:scale-95">
                    <i data-lucide="volume-2" class="w-5 h-5"></i>
                    <span>Call my_car.honk()</span>
                </button>
            </div>
        `
    },
    {
        title: "5. The Power of OOP",
        subtitle: "One Blueprint, Many Objects",
        content: "The true magic of Classes is reusability. We wrote the `Car` blueprint **once**, but we can use it to create hundreds of completely independent car objects.\n\nEach object has its own separate memory and attributes.",
        code: `# One Class, Multiple Objects!\n\ncar1 = Car("Blue", "Ford")\ncar2 = Car("Green", "Honda")\ncar3 = Car("Black", "Tesla")\n\n# They are independent!\ncar1.honk() # The Blue Ford says BEEP\ncar2.honk() # The Green Honda says BEEP`,
        visual: () => {
            const buttonsDisabled = fleet.length >= 3;
            const fleetHtml = fleet.length === 0
                ? `<div class="text-gray-400 italic text-center mt-10">Click buttons above to build objects...</div>`
                : fleet.map((car, idx) => {
                    const bgColor = car.color === 'Blue' ? '#eff6ff' : car.color === 'Green' ? '#f0fdf4' : '#f3f4f6';
                    const borderColor = car.color === 'Blue' ? '#bfdbfe' : car.color === 'Green' ? '#bbf7d0' : '#d1d5db';
                    const iconColor = car.color.toLowerCase() === 'black' ? '#374151' : car.color.toLowerCase();

                    return `
                        <div class="flex items-center justify-between p-3 rounded-xl shadow-sm border animate-fade-in" style="background-color: ${bgColor}; border-color: ${borderColor};">
                            <div class="flex items-center space-x-4">
                                <i data-lucide="car" class="w-8 h-8" style="color: ${iconColor};"></i>
                                <div>
                                    <div class="font-bold text-sm">car${idx + 1} = Car("${car.color}", "${car.make}")</div>
                                    <div class="text-xs text-gray-500">Independent Object ${idx + 1}</div>
                                </div>
                            </div>
                        </div>
                    `;
                }).join('');

            return `
                <div class="flex flex-col items-center justify-start h-full space-y-6 pt-4">
                    <div class="flex space-x-2">
                        <button onclick="window.addCarToFleet('Blue', 'Ford')" ${buttonsDisabled ? 'disabled' : ''} class="px-3 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 text-sm font-bold shadow disabled:opacity-50 transition-all">Build Ford</button>
                        <button onclick="window.addCarToFleet('Green', 'Honda')" ${buttonsDisabled ? 'disabled' : ''} class="px-3 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 text-sm font-bold shadow disabled:opacity-50 transition-all">Build Honda</button>
                        <button onclick="window.addCarToFleet('Black', 'Tesla')" ${buttonsDisabled ? 'disabled' : ''} class="px-3 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 text-sm font-bold shadow disabled:opacity-50 transition-all">Build Tesla</button>
                    </div>

                    <div class="w-full grid grid-cols-1 gap-3 overflow-y-auto max-h-64 pr-2">
                        ${fleetHtml}
                    </div>
                </div>
            `;
        }
    }
];

// Action Functions
window.buildCar = () => {
    hasBuiltCar = true;
    render();
};

window.triggerHonk = () => {
    honked = true;
    render();
    setTimeout(() => {
        honked = false;
        render();
    }, 2000);
};

window.addCarToFleet = (color, make) => {
    if (fleet.length < 3) {
        fleet.push({ color, make, id: Math.random() });
        render();
    }
};

window.handleNext = () => {
    if (currentStep < steps.length - 1) {
        currentStep++;
        hasBuiltCar = false;
        fleet = [];
        render();
    }
};

window.handlePrev = () => {
    if (currentStep > 0) {
        currentStep--;
        hasBuiltCar = false;
        fleet = [];
        render();
    }
};

// Render Function
function render() {
    const step = steps[currentStep];

    // Render Progress Bar
    const progressPercent = (currentStep / (steps.length - 1)) * 100;
    let progressHtml = `
        <div class="absolute top-1/2 left-0 w-full h-1 bg-slate-200 -z-10 transform -translate-y-1/2 rounded-full"></div>
        <div class="absolute top-1/2 left-0 h-1 bg-blue-500 -z-10 transform -translate-y-1/2 transition-all duration-500 ease-in-out rounded-full" style="width: ${progressPercent}%;"></div>
    `;
    steps.forEach((_, idx) => {
        const isActive = idx <= currentStep;
        const classes = isActive
            ? 'bg-blue-600 text-white border-2 border-blue-600'
            : 'bg-white text-slate-400 border-2 border-slate-300';
        progressHtml += `<div class="w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-colors duration-300 shadow-sm ${classes}">${idx + 1}</div>`;
    });
    document.getElementById('progress-container').innerHTML = progressHtml;

    // Render Text Content
    document.getElementById('step-subtitle').innerText = step.subtitle;
    document.getElementById('step-title').innerText = step.title;
    // Handle basic markdown replacement for bolding
    let contentHtml = step.content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    contentHtml = contentHtml.replace(/\*(.*?)\*/g, '<em>$1</em>');
    contentHtml = contentHtml.replace(/`(.*?)`/g, '<code>$1</code>');
    document.getElementById('step-content').innerHTML = contentHtml;

    // Render Visuals
    document.getElementById('step-visual').innerHTML = step.visual();

    // Render Code Highlighting
    const codeHtml = step.code.split('\n').map((line, i) => {
        let highlighted = line
            .replace(/class /g, '<span class="text-pink-400">class </span>')
            .replace(/def /g, '<span class="text-blue-400">def </span>')
            .replace(/__init__/g, '<span class="text-green-300">__init__</span>')
            .replace(/self/g, '<span class="text-purple-400">self</span>')
            .replace(/print/g, '<span class="text-yellow-200">print</span>');

        if (line.trim().startsWith('#')) {
            highlighted = `<span class="text-slate-500 italic">${line}</span>`;
        }

        return `
            <div class="table-row">
                <span class="table-cell pr-4 text-slate-600 select-none text-right w-8">${i + 1}</span>
                <span class="table-cell">${highlighted}</span>
            </div>
        `;
    }).join('');
    document.getElementById('code-container').innerHTML = codeHtml;

    // Render Navigation Buttons
    const btnPrev = document.getElementById('btn-prev');
    const btnNext = document.getElementById('btn-next');

    if (currentStep === 0) {
        btnPrev.className = "flex items-center px-6 py-3 rounded-full font-bold transition-all shadow-sm bg-slate-200 text-slate-400 cursor-not-allowed";
        btnPrev.disabled = true;
    } else {
        btnPrev.className = "flex items-center px-6 py-3 rounded-full font-bold transition-all shadow-sm bg-white text-slate-700 hover:bg-slate-100 hover:shadow-md border border-slate-200";
        btnPrev.disabled = false;
    }

    if (currentStep === steps.length - 1) {
        btnNext.className = "flex items-center px-6 py-3 rounded-full font-bold transition-all shadow-sm bg-slate-200 text-slate-400 cursor-not-allowed";
        btnNext.disabled = true;
    } else {
        btnNext.className = "flex items-center px-6 py-3 rounded-full font-bold transition-all shadow-sm bg-blue-600 text-white hover:bg-blue-700 hover:shadow-lg hover:-translate-y-0.5";
        btnNext.disabled = false;
    }

    document.getElementById('step-counter').innerText = `Step ${currentStep + 1} of ${steps.length}`;

    // Initialize/Refresh Lucide Icons for dynamically generated content
    lucide.createIcons();
}

// Initial render
render();