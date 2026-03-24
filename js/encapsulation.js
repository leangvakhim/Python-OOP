// <!-- Application Logic -->
// --- Content & Data for each Step ---
const slides = [
    {
        title: "The Core Concept",
        desc: "<strong>Encapsulation</strong> is like putting your data inside a protective capsule. <br><br>In the real world, think of a <strong>Bank Account</strong>. You have a balance (data), but you don't want anyone to just arbitrarily change that number. Encapsulation means bundling the data and the rules to access it together inside an Object.",
        code: `class BankAccount:
"""
We are about to build a secure bank account.

In Object-Oriented Programming, Encapsulation
helps us bundle our data (like a balance)
and the methods that operate on that data
into a single protective unit (a Class).
"""
pass

# Click 'Next' to see what happens when
# we DON'T use Encapsulation!`,
        visualHtml: `
            <div class="relative flex flex-col items-center">
                <div class="w-32 h-48 border-4 border-blue-400 rounded-full flex flex-col items-center justify-center bg-blue-50 relative z-10 animate-bounce shadow-lg">
                    <div class="bg-blue-100 px-4 py-2 rounded mb-2 text-blue-800 font-bold border border-blue-300">Data<br><span class="text-xs font-normal">(Balance)</span></div>
                    <div class="bg-green-100 px-4 py-2 rounded text-green-800 font-bold border border-green-300">Methods<br><span class="text-xs font-normal">(Deposit)</span></div>
                </div>
                <div class="absolute top-1/2 -translate-y-1/2 text-center w-full mt-24">
                    <span class="bg-slate-800 text-white text-xs px-3 py-1 rounded-full uppercase tracking-wider font-bold">Class</span>
                </div>
            </div>
        `,
        setupInteraction: () => { }
    },
    {
        title: "Without Encapsulation (Public)",
        desc: "If we don't encapsulate, our data is <strong>Public</strong>. Anyone from outside the class can directly access and change the balance. <br><br>Try clicking the 'Hack Balance' button to see why this is dangerous in the real world!",
        code: `class BankAccount:
    def __init__(self):
    # By default, attributes are PUBLIC.
    # Anyone can access and change this!
    self.balance = 1000

# Create a new account
my_account = BankAccount()

# OH NO! A hacker directly modified our data!
# They bypassed all bank rules!
my_account.balance = 0

print(f"Balance: \${my_account.balance}")`,
        visualHtml: `
            <div class="text-center w-full">
                <div class="mb-4 text-slate-500 font-semibold uppercase text-sm flex items-center justify-center gap-2">
                    <svg class="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 11V7a4 4 0 118 0m-4 8v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z"></path></svg>
                    Unsecured Public Box
                </div>
                <div class="bg-amber-100 border-2 border-amber-300 p-6 rounded-xl shadow-inner mb-6 relative overflow-hidden transition-colors" id="public-box">
                    <h3 class="text-xl font-bold text-amber-900 mb-2">Bob's Life Savings</h3>
                    <div class="text-4xl font-extrabold text-green-600 mb-2" id="public-balance">$1000</div>
                    <p class="text-xs text-amber-700">my_account.balance</p>
                </div>
                <button id="btn-hack" class="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg font-bold shadow-lg flex items-center gap-2 mx-auto transition-transform active:scale-95">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                    Execute: my_account.balance = 0
                </button>
            </div>
        `,
        setupInteraction: () => {
            const btn = document.getElementById('btn-hack');
            const balanceEl = document.getElementById('public-balance');
            const box = document.getElementById('public-box');
            btn.addEventListener('click', () => {
                balanceEl.innerText = "$0";
                balanceEl.classList.replace('text-green-600', 'text-red-600');
                box.classList.replace('bg-amber-100', 'bg-red-100');
                box.classList.replace('border-amber-300', 'border-red-400');
                btn.disabled = true;
                btn.classList.add('opacity-50', 'cursor-not-allowed');
                btn.innerHTML = "Account Hacked!";
            });
        }
    },
    {
        title: "Data Hiding (Private)",
        desc: "To protect the data, we make it <strong>Private</strong>. In Python, we do this by adding two underscores <code>__</code> before the variable name. <br><br>Now, the balance is locked inside a vault. Outside code cannot directly read or write to it. Try hacking it now!",
        code: `class BankAccount:
    def __init__(self):
    # Adding '__' makes it PRIVATE.
    # It's locked safely inside the class.
    self.__balance = 1000

my_account = BankAccount()

# The hacker tries to steal money again...
try:
    my_account.__balance = 0
except AttributeError as e:
# ACCESS DENIED!
print("Error: Cannot access private attribute")`,
        visualHtml: `
            <div class="text-center w-full relative">
                <div class="mb-4 text-slate-500 font-semibold uppercase text-sm flex items-center justify-center gap-2">
                    <svg class="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clip-rule="evenodd"></path></svg>
                    Secure Private Vault
                </div>

                <div class="bg-slate-700 border-4 border-slate-900 p-8 rounded-xl shadow-2xl mb-6 relative flex flex-col items-center justify-center h-40">
                    <!-- Vault Wheel -->
                    <div class="w-16 h-16 rounded-full border-4 border-slate-400 flex items-center justify-center mb-2">
                        <div class="w-2 h-2 bg-slate-400 rounded-full"></div>
                    </div>
                    <p class="text-xs text-slate-300 font-mono">self.__balance</p>

                    <!-- Error Notification (Hidden by default) -->
                    <div id="error-toast" class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-red-600 text-white px-4 py-2 rounded-lg font-bold shadow-xl opacity-0 transition-opacity whitespace-nowrap z-20 pointer-events-none ">
                        ❌ AttributeError! Access Denied!
                    </div>
                </div>

                <button id="btn-hack-fail" class="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg font-bold shadow-lg flex items-center gap-2 mx-auto transition-transform active:scale-95">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                    Execute: my_account.__balance = 0
                </button>
            </div>
        `,
        setupInteraction: () => {
            const btn = document.getElementById('btn-hack-fail');
            const toast = document.getElementById('error-toast');
            btn.addEventListener('click', () => {
                // Show error toast
                toast.classList.remove('opacity-0');
                toast.classList.add('animate-bounce');

                // Shake the button
                btn.classList.add('-translate-x-2', 'translate-x-2');
                setTimeout(() => { btn.classList.remove('-translate-x-2', 'translate-x-2'); }, 300);

                setTimeout(() => {
                    toast.classList.add('opacity-0');
                    toast.classList.remove('animate-bounce');
                }, 2000);
            });
        }
    },
    {
        title: "Methods (Getters & Setters)",
        desc: "If the vault is locked, how do we use our money? We provide a controlled public interface (like an ATM). <br><br>These are called <strong>Getters</strong> (to read data safely) and <strong>Setters</strong> (to modify data using rules). The ATM verifies if your transaction is legal before talking to the vault.",
        code: `class BankAccount:
    def __init__(self):
    self.__balance = 1000  # Private Vault

    # GETTER Method
    def get_balance(self):
    return self.__balance

    # SETTER Method (with validation rules!)
    def withdraw(self, amount):
    if amount > 0 and amount <= self.__balance:
        self.__balance -= amount
        return True
    else:
        # Rejects illegal transactions
        return False

my_account = BankAccount()
my_account.withdraw(200) # Approved!
my_account.withdraw(9000) # Denied: Insufficient Funds!`,
        visualHtml: `
            <div class="w-full flex flex-col items-center">
                <div class="flex items-center gap-4 mb-6 w-full max-w-sm">
                    <!-- ATM (Interface) -->
                    <div class="bg-blue-600 rounded-lg p-3 text-white flex-1 text-center shadow-lg relative">
                        <div class="bg-blue-900 rounded p-2 mb-2">
                            <div class="text-xs text-blue-300">ATM Screen (Public)</div>
                            <div id="atm-screen" class="font-mono text-green-400 font-bold">$1000</div>
                        </div>
                        <div class="text-[10px] uppercase font-bold tracking-wider">Interface</div>
                    </div>

                    <!-- Connection -->
                    <div class="flex flex-col items-center">
                        <svg class="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"></path></svg>
                        <span class="text-[10px] font-bold text-slate-500">Secure Comm</span>
                    </div>

                    <!-- Vault (Private) -->
                    <div class="bg-slate-700 rounded-lg p-3 text-white flex-1 text-center shadow-lg border-2 border-slate-900">
                        <div class="bg-slate-800 rounded p-2 mb-2 flex justify-center">
                                <svg class="w-6 h-6 text-slate-400" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clip-rule="evenodd"></path></svg>
                        </div>
                        <div class="text-[10px] uppercase font-bold tracking-wider">__balance</div>
                    </div>
                </div>

                <!-- User Controls -->
                <div class="bg-white p-4 rounded-xl border border-slate-200 shadow-sm w-full max-w-sm">
                    <p class="text-xs font-bold text-slate-500 uppercase mb-3 text-center">Execute Methods</p>
                    <div class="flex gap-2 mb-2">
                        <button id="btn-withdraw-valid" class="flex-1 bg-green-100 hover:bg-green-200 text-green-700 py-2 rounded font-bold text-sm transition-colors border border-green-300">
                            withdraw(200)
                        </button>
                        <button id="btn-withdraw-invalid" class="flex-1 bg-red-100 hover:bg-red-200 text-red-700 py-2 rounded font-bold text-sm transition-colors border border-red-300">
                            withdraw(9000)
                        </button>
                    </div>
                    <div id="atm-message" class="text-center text-sm font-semibold h-5 text-slate-600 mt-2">Ready.</div>
                </div>
            </div>
        `,
        setupInteraction: () => {
            let internalBalance = 1000;
            const screen = document.getElementById('atm-screen');
            const msg = document.getElementById('atm-message');
            const btnValid = document.getElementById('btn-withdraw-valid');
            const btnInvalid = document.getElementById('btn-withdraw-invalid');

            function updateAtm(newBalance, message, isError) {
                screen.innerText = `$${newBalance}`;
                msg.innerText = message;
                msg.className = `text-center text-sm font-semibold h-5 mt-2 ${isError ? 'text-red-600' : 'text-green-600'}`;
            }

            btnValid.addEventListener('click', () => {
                if (internalBalance >= 200) {
                    internalBalance -= 200;
                    updateAtm(internalBalance, "✅ Success: Withdrew $200", false);
                } else {
                    updateAtm(internalBalance, "❌ Denied: Insufficient funds", true);
                }
            });

            btnInvalid.addEventListener('click', () => {
                updateAtm(internalBalance, "❌ Denied: Logic rule failed! (Not enough money)", true);
            });
        }
    }
];

// --- Application State ---
let currentStep = 0;

// --- DOM Elements ---
const uiTitle = document.getElementById('slide-title');
const uiDesc = document.getElementById('slide-desc');
const uiVisual = document.getElementById('visual-canvas');
const uiCode = document.getElementById('code-block');
const uiContainer = document.getElementById('slide-container');

const btnNext = document.getElementById('btn-next');
const btnPrev = document.getElementById('btn-prev');
const progressBar = document.getElementById('progress-bar');
const stepBadge = document.getElementById('step-badge');
const dotContainer = document.getElementById('dot-indicators');

// --- Core Functions ---
function initApp() {
    // Generate dots
    slides.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.className = `w-2 h-2 rounded-full transition-colors ${index === 0 ? 'bg-blue-600' : 'bg-slate-300'}`;
        dotContainer.appendChild(dot);
    });

    // Event Listeners
    btnNext.addEventListener('click', () => changeStep(1));
    btnPrev.addEventListener('click', () => changeStep(-1));

    // Initial render
    renderStep(0);
}

function changeStep(direction) {
    const nextStep = currentStep + direction;
    if (nextStep >= 0 && nextStep < slides.length) {
        currentStep = nextStep;

        // Add tiny animation class refresh
        uiContainer.classList.remove('slide-fade');
        void uiContainer.offsetWidth; // trigger reflow
        uiContainer.classList.add('slide-fade');

        renderStep(currentStep);
    }
}

function renderStep(index) {
    const slide = slides[index];

    // Update Text
    stepBadge.innerText = `Step ${index + 1} of ${slides.length}`;
    uiTitle.innerText = slide.title;
    uiDesc.innerHTML = slide.desc;

    // Update Visuals and attach interactions
    uiVisual.innerHTML = slide.visualHtml;
    slide.setupInteraction();

    // Update Code and trigger highlight.js
    uiCode.textContent = slide.code;
    delete uiCode.dataset.highlighted; // Force re-highlight
    hljs.highlightElement(uiCode);

    // Update UI State (Buttons, Progress Bar, Dots)
    btnPrev.disabled = index === 0;
    btnNext.disabled = index === slides.length - 1;

    // Change Next button text on last slide
    if (index === slides.length - 1) {
        btnNext.innerHTML = 'Finished <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>';
        btnNext.classList.replace('bg-blue-600', 'bg-green-600');
        btnNext.classList.replace('hover:bg-blue-700', 'hover:bg-green-700');
    } else {
        btnNext.innerHTML = 'Next <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>';
        btnNext.classList.replace('bg-green-600', 'bg-blue-600');
        btnNext.classList.replace('hover:bg-green-700', 'hover:bg-blue-700');
    }

    progressBar.style.width = `${((index + 1) / slides.length) * 100}%`;

    // Update dots
    Array.from(dotContainer.children).forEach((dot, idx) => {
        dot.className = `w-2 h-2 rounded-full transition-colors ${idx === index ? 'bg-blue-600' : 'bg-slate-300'}`;
    });
}

// --- Start Application ---
document.addEventListener('DOMContentLoaded', initApp);