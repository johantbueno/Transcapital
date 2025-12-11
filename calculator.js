// Loan Calculator for Transcapital Grupo

let chart = null;

// Calculate loan function
function calculateLoan() {
    const loanAmount = parseFloat(document.getElementById('loanAmount').value);
    const interestRate = parseFloat(document.getElementById('interestRate').value) / 100 / 12;
    const loanTerm = parseInt(document.getElementById('loanTerm').value);
    
    if (!loanAmount || !interestRate || !loanTerm) {
        showNotification('Por favor completa todos los campos', 'error');
        return;
    }
    
    // Calculate monthly payment using the formula: M = P * (r * (1 + r)^n) / ((1 + r)^n - 1)
    const monthlyPayment = loanAmount * (interestRate * Math.pow(1 + interestRate, loanTerm)) / (Math.pow(1 + interestRate, loanTerm) - 1);
    const totalPayment = monthlyPayment * loanTerm;
    const totalInterest = totalPayment - loanAmount;
    
    // Display results
    document.getElementById('monthlyPayment').textContent = formatCurrency(monthlyPayment);
    document.getElementById('totalPayment').textContent = formatCurrency(totalPayment);
    document.getElementById('totalInterest').textContent = formatCurrency(totalInterest);
    
    // Show results section
    const resultsSection = document.getElementById('results');
    resultsSection.style.display = 'block';
    
    // Animate results appearance
    anime({
        targets: resultsSection,
        opacity: [0, 1],
        translateY: [20, 0],
        duration: 500,
        easing: 'easeOutQuad'
    });
    
    // Create or update chart
    createLoanChart(loanAmount, totalInterest, loanTerm, monthlyPayment);
    
    // Add to recent calculations
    addToRecentCalculations({
        amount: loanAmount,
        rate: interestRate * 12 * 100,
        term: loanTerm,
        monthlyPayment: monthlyPayment,
        totalPayment: totalPayment,
        totalInterest: totalInterest
    });
}

// Create loan breakdown chart
function createLoanChart(principal, interest, term, monthlyPayment) {
    const chartContainer = document.getElementById('chartContainer');
    
    if (chart) {
        chart.dispose();
    }
    
    chart = echarts.init(chartContainer);
    
    const option = {
        tooltip: {
            trigger: 'item',
            formatter: '{a} <br/>{b}: {c} ({d}%)'
        },
        legend: {
            orient: 'horizontal',
            bottom: 0,
            textStyle: {
                fontSize: 12
            }
        },
        series: [
            {
                name: 'Desglose del Préstamo',
                type: 'pie',
                radius: ['40%', '70%'],
                center: ['50%', '45%'],
                avoidLabelOverlap: false,
                label: {
                    show: false,
                    position: 'center'
                },
                emphasis: {
                    label: {
                        show: true,
                        fontSize: '16',
                        fontWeight: 'bold'
                    }
                },
                labelLine: {
                    show: false
                },
                data: [
                    {
                        value: principal,
                        name: 'Capital',
                        itemStyle: { color: '#1a365d' }
                    },
                    {
                        value: interest,
                        name: 'Intereses',
                        itemStyle: { color: '#d4af37' }
                    }
                ]
            }
        ]
    };
    
    chart.setOption(option);
    
    // Make chart responsive
    window.addEventListener('resize', function() {
        if (chart) {
            chart.resize();
        }
    });
}

// Create payment schedule
function createPaymentSchedule(loanAmount, monthlyRate, term, monthlyPayment) {
    const schedule = [];
    let balance = loanAmount;
    
    for (let month = 1; month <= term; month++) {
        const interestPayment = balance * monthlyRate;
        const principalPayment = monthlyPayment - interestPayment;
        balance -= principalPayment;
        
        schedule.push({
            month: month,
            payment: monthlyPayment,
            principal: principalPayment,
            interest: interestPayment,
            balance: Math.max(0, balance)
        });
    }
    
    return schedule;
}

// Generate amortization table
function generateAmortizationTable() {
    const loanAmount = parseFloat(document.getElementById('loanAmount').value);
    const interestRate = parseFloat(document.getElementById('interestRate').value) / 100 / 12;
    const loanTerm = parseInt(document.getElementById('loanTerm').value);
    const monthlyPayment = loanAmount * (interestRate * Math.pow(1 + interestRate, loanTerm)) / (Math.pow(1 + interestRate, loanTerm) - 1);
    
    const schedule = createPaymentSchedule(loanAmount, interestRate, loanTerm, monthlyPayment);
    
    // Create modal with amortization table
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4';
    modal.innerHTML = `
        <div class="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
            <div class="p-6 border-b border-gray-200">
                <div class="flex justify-between items-center">
                    <h3 class="text-2xl font-bold text-gray-900">Tabla de Amortización</h3>
                    <button onclick="closeModal()" class="text-gray-400 hover:text-gray-600">
                        <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
            </div>
            <div class="p-6 overflow-auto max-h-[70vh]">
                <table class="w-full text-sm">
                    <thead class="bg-gray-50">
                        <tr>
                            <th class="px-4 py-3 text-left font-semibold text-gray-900">Mes</th>
                            <th class="px-4 py-3 text-right font-semibold text-gray-900">Pago Mensual</th>
                            <th class="px-4 py-3 text-right font-semibold text-gray-900">Capital</th>
                            <th class="px-4 py-3 text-right font-semibold text-gray-900">Interés</th>
                            <th class="px-4 py-3 text-right font-semibold text-gray-900">Balance</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${schedule.map(payment => `
                            <tr class="border-b border-gray-100">
                                <td class="px-4 py-3 text-left">${payment.month}</td>
                                <td class="px-4 py-3 text-right font-mono">${formatCurrency(payment.payment)}</td>
                                <td class="px-4 py-3 text-right font-mono">${formatCurrency(payment.principal)}</td>
                                <td class="px-4 py-3 text-right font-mono">${formatCurrency(payment.interest)}</td>
                                <td class="px-4 py-3 text-right font-mono">${formatCurrency(payment.balance)}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
            <div class="p-6 border-t border-gray-200">
                <div class="flex justify-between items-center">
                    <div class="text-sm text-gray-600">
                        Total de pagos: ${formatCurrency(monthlyPayment * loanTerm)}
                    </div>
                    <button onclick="downloadAmortizationTable()" class="bg-blue-900 text-white px-4 py-2 rounded-lg hover:bg-blue-800 transition-colors">
                        Descargar PDF
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Animate modal appearance
    anime({
        targets: modal,
        opacity: [0, 1],
        duration: 300,
        easing: 'easeOutQuad'
    });
    
    anime({
        targets: modal.querySelector('.bg-white'),
        scale: [0.8, 1],
        opacity: [0, 1],
        duration: 300,
        easing: 'easeOutBack'
    });
}

// Close modal
function closeModal() {
    const modal = document.querySelector('.fixed.inset-0.bg-black.bg-opacity-50');
    if (modal) {
        anime({
            targets: modal,
            opacity: [1, 0],
            duration: 300,
            easing: 'easeInQuad',
            complete: () => {
                document.body.removeChild(modal);
            }
        });
    }
}

// Add to recent calculations
function addToRecentCalculations(calculation) {
    let recentCalculations = JSON.parse(localStorage.getItem('recentCalculations') || '[]');
    
    // Add timestamp
    calculation.timestamp = new Date().toISOString();
    calculation.id = Date.now();
    
    // Add to beginning of array
    recentCalculations.unshift(calculation);
    
    // Keep only last 10 calculations
    recentCalculations = recentCalculations.slice(0, 10);
    
    // Save to localStorage
    localStorage.setItem('recentCalculations', JSON.stringify(recentCalculations));
}

// Get recent calculations
function getRecentCalculations() {
    return JSON.parse(localStorage.getItem('recentCalculations') || '[]');
}

// Show recent calculations
function showRecentCalculations() {
    const recentCalculations = getRecentCalculations();
    
    if (recentCalculations.length === 0) {
        showNotification('No hay cálculos recientes', 'info');
        return;
    }
    
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4';
    modal.innerHTML = `
        <div class="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
            <div class="p-6 border-b border-gray-200">
                <div class="flex justify-between items-center">
                    <h3 class="text-2xl font-bold text-gray-900">Cálculos Recientes</h3>
                    <button onclick="closeModal()" class="text-gray-400 hover:text-gray-600">
                        <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
            </div>
            <div class="p-6 overflow-auto max-h-[70vh]">
                <div class="space-y-4">
                    ${recentCalculations.map(calc => `
                        <div class="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors cursor-pointer" onclick="loadCalculation(${calc.id})">
                            <div class="flex justify-between items-start mb-2">
                                <div class="font-semibold text-gray-900">${formatCurrency(calc.amount)}</div>
                                <div class="text-sm text-gray-500">${new Date(calc.timestamp).toLocaleDateString('es-DO')}</div>
                            </div>
                            <div class="text-sm text-gray-600">
                                ${calc.term} meses • ${calc.rate.toFixed(2)}% anual
                            </div>
                            <div class="text-sm font-medium text-blue-900 mt-1">
                                Cuota: ${formatCurrency(calc.monthlyPayment)}
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

// Load calculation
function loadCalculation(calculationId) {
    const recentCalculations = getRecentCalculations();
    const calculation = recentCalculations.find(calc => calc.id === calculationId);
    
    if (calculation) {
        document.getElementById('loanAmount').value = calculation.amount;
        document.getElementById('interestRate').value = calculation.rate;
        document.getElementById('loanTerm').value = calculation.term;
        
        calculateLoan();
        closeModal();
        
        // Scroll to calculator
        document.getElementById('calculadora').scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        });
    }
}

// Download amortization table as PDF (placeholder)
function downloadAmortizationTable() {
    showNotification('Función de descarga de PDF próximamente disponible', 'info');
}

// Loan comparison
function compareLoans(loans) {
    const comparisonData = loans.map(loan => ({
        ...loan,
        totalInterest: (loan.monthlyPayment * loan.term) - loan.amount,
        totalPayment: loan.monthlyPayment * loan.term
    }));
    
    return comparisonData.sort((a, b) => a.totalInterest - b.totalInterest);
}

// Predefined loan scenarios
function getLoanScenarios() {
    return [
        {
            name: 'Préstamo Personal',
            amount: 300000,
            rate: 15,
            term: 24,
            description: 'Préstamo personal estándar'
        },
        {
            name: 'Préstamo Vehicular',
            amount: 800000,
            rate: 12,
            term: 36,
            description: 'Financiamiento con garantía vehicular'
        },
        {
            name: 'Préstamo Empresarial',
            amount: 2000000,
            rate: 10,
            term: 48,
            description: 'Financiamiento para capital de trabajo'
        }
    ];
}

// Show loan scenarios
function showLoanScenarios() {
    const scenarios = getLoanScenarios();
    
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4';
    modal.innerHTML = `
        <div class="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
            <div class="p-6 border-b border-gray-200">
                <div class="flex justify-between items-center">
                    <h3 class="text-2xl font-bold text-gray-900">Escenarios de Préstamo</h3>
                    <button onclick="closeModal()" class="text-gray-400 hover:text-gray-600">
                        <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
            </div>
            <div class="p-6 overflow-auto max-h-[70vh]">
                <div class="grid md:grid-cols-3 gap-6">
                    ${scenarios.map(scenario => `
                        <div class="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
                            <h4 class="text-lg font-semibold text-gray-900 mb-2">${scenario.name}</h4>
                            <p class="text-gray-600 mb-4">${scenario.description}</p>
                            <div class="space-y-2 mb-4">
                                <div class="flex justify-between">
                                    <span class="text-gray-600">Monto:</span>
                                    <span class="font-mono">${formatCurrency(scenario.amount)}</span>
                                </div>
                                <div class="flex justify-between">
                                    <span class="text-gray-600">Tasa:</span>
                                    <span class="font-mono">${scenario.rate}%</span>
                                </div>
                                <div class="flex justify-between">
                                    <span class="text-gray-600">Plazo:</span>
                                    <span class="font-mono">${scenario.term} meses</span>
                                </div>
                            </div>
                            <button onclick="loadScenario('${scenario.name}')" class="w-full bg-blue-900 text-white py-2 rounded-lg hover:bg-blue-800 transition-colors">
                                Calcular Este Escenario
                            </button>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

// Load scenario
function loadScenario(scenarioName) {
    const scenarios = getLoanScenarios();
    const scenario = scenarios.find(s => s.name === scenarioName);
    
    if (scenario) {
        document.getElementById('loanAmount').value = scenario.amount;
        document.getElementById('interestRate').value = scenario.rate;
        document.getElementById('loanTerm').value = scenario.term;
        
        calculateLoan();
        closeModal();
        
        // Scroll to calculator
        document.getElementById('calculadora').scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        });
    }
}

// Initialize calculator when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Add event listeners for real-time calculation
    const inputs = ['loanAmount', 'interestRate', 'loanTerm'];
    inputs.forEach(inputId => {
        const input = document.getElementById(inputId);
        if (input) {
            input.addEventListener('input', debounce(calculateLoan, 500));
        }
    });
    
    // Add buttons for additional features
    const calculatorCard = document.querySelector('.calculator-card');
    if (calculatorCard) {
        const buttonsContainer = document.createElement('div');
        buttonsContainer.className = 'mt-6 flex flex-col sm:flex-row gap-3';
        buttonsContainer.innerHTML = `
            <button onclick="showLoanScenarios()" class="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-3 px-4 rounded-lg transition-colors">
                Ver Escenarios
            </button>
            <button onclick="showRecentCalculations()" class="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-3 px-4 rounded-lg transition-colors">
                Cálculos Recientes
            </button>
            <button onclick="generateAmortizationTable()" class="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-3 px-4 rounded-lg transition-colors">
                Tabla de Pagos
            </button>
        `;
        
        const resultsSection = document.getElementById('results');
        if (resultsSection) {
            resultsSection.parentNode.insertBefore(buttonsContainer, resultsSection.nextSibling);
        }
    }
});