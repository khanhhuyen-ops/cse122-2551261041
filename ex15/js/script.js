/**
 * Chuẩn hóa ký hiệu hiển thị (×, ÷, −) sang toán tử chuẩn (*, /, -) và tách token.
 */
function tokenizeExpression(rawExpression) {
    const normalized = rawExpression
        .replace(/×/g, "*")
        .replace(/÷/g, "/")
        .replace(/−/g, "-")
        .replace(/\s+/g, "");

    const tokens = [];
    const numberPattern = /(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?/y;
    let index = 0;

    while (index < normalized.length) {
        const ch = normalized[index];

        if ((ch >= "0" && ch <= "9") || ch === ".") {
            numberPattern.lastIndex = index;
            const number = numberPattern.exec(normalized);
            if (!number) {
                throw new Error("Lỗi biểu thức");
            }

            tokens.push({ type: "number", value: Number(number[0]) });
            index = numberPattern.lastIndex;
            continue;
        }

        if ("+-*/%()".includes(ch)) {
            tokens.push({ type: "operator", value: ch });
            index += 1;
            continue;
        }

        throw new Error("Lỗi biểu thức");
    }

    return tokens;
}

/**
 * Đánh giá biểu thức toán học an toàn bằng bộ phân tích đệ quy (không dùng eval).
 * Thứ tự ưu tiên: ngoặc () -> dấu âm dương một ngôi -> *, /, % -> +, -.
 */
function evaluateExpression(rawExpression) {
    const tokens = tokenizeExpression(rawExpression);
    if (tokens.length === 0) {
        return 0;
    }

    let pos = 0;

    function peek() {
        return tokens[pos] || null;
    }

    function consume() {
        const token = tokens[pos];
        pos += 1;
        return token;
    }

    function parseAddSub() {
        let left = parseMulDivMod();

        while (peek() && peek().type === "operator" && (peek().value === "+" || peek().value === "-")) {
            const op = consume().value;
            const right = parseMulDivMod();
            left = op === "+" ? left + right : left - right;
        }

        return left;
    }

    function parseMulDivMod() {
        let left = parseUnary();

        while (peek() && peek().type === "operator" && (peek().value === "*" || peek().value === "/" || peek().value === "%")) {
            const op = consume().value;
            const right = parseUnary();

            if (op === "*") {
                left *= right;
            } else if (op === "/") {
                if (right === 0) {
                    throw new Error("Lỗi chia 0");
                }
                left /= right;
            } else {
                if (right === 0) {
                    throw new Error("Lỗi chia 0");
                }
                left %= right;
            }
        }

        return left;
    }

    function parseUnary() {
        if (peek() && peek().type === "operator" && (peek().value === "+" || peek().value === "-")) {
            const op = consume().value;
            const operand = parseUnary();
            return op === "-" ? -operand : operand;
        }
        return parsePrimary();
    }

    function parsePrimary() {
        const token = peek();
        if (!token) {
            throw new Error("Lỗi biểu thức");
        }

        if (token.type === "number") {
            consume();
            return token.value;
        }

        if (token.type === "operator" && token.value === "(") {
            consume();
            const value = parseAddSub();
            const closing = peek();
            if (!closing || closing.type !== "operator" || closing.value !== ")") {
                throw new Error("Lỗi biểu thức");
            }
            consume();
            return value;
        }

        throw new Error("Lỗi biểu thức");
    }

    const result = parseAddSub();

    if (pos < tokens.length) {
        throw new Error("Lỗi biểu thức");
    }

    if (!Number.isFinite(result)) {
        throw new Error("Lỗi biểu thức");
    }

    return Number(result.toPrecision(12));
}

const expressionElement = document.getElementById("expression");
const resultElement = document.getElementById("result");
const keypadElement = document.getElementById("keypad");

const OPERATORS = new Set(["+", "−", "×", "÷", "%"]);

let currentExpression = "";
let currentResult = "0";
let hasEvaluated = false;
let hasError = false;

/**
 * Định dạng biểu thức có khoảng trắng thoáng quanh toán tử hai ngôi.
 */
function formatExpressionForDisplay(expr) {
    return expr.replace(/e[+−]\d+|[+−×÷%]/g, (part) =>
        part.startsWith("e") ? part : ` ${part} `
    ).replace(/\s+/g, " ").trim();
}

function renderDisplay() {
    if (expressionElement) {
        expressionElement.textContent = formatExpressionForDisplay(currentExpression);
        expressionElement.scrollLeft = expressionElement.scrollWidth;
    }

    if (resultElement) {
        resultElement.textContent = currentResult;
        resultElement.classList.toggle("is-error", hasError);
        resultElement.scrollLeft = resultElement.scrollWidth;
    }
}

function clearAll() {
    currentExpression = "";
    currentResult = "0";
    hasEvaluated = false;
    hasError = false;
    renderDisplay();
}

function handleBackspace() {
    if (hasError || hasEvaluated) {
        clearAll();
        return;
    }

    currentExpression = currentExpression.slice(0, -1);
    currentResult = currentExpression ? currentResult : "0";
    renderDisplay();
}

function appendDigitOrDot(char) {
    if (hasError || hasEvaluated) {
        currentExpression = "";
        currentResult = "0";
        hasEvaluated = false;
        hasError = false;
    }

    if (char === ".") {
        const lastSegment = currentExpression.split(/[+−×÷%()]/).pop() || "";
        if (lastSegment.includes(".")) {
            return;
        }
        if (lastSegment === "") {
            currentExpression += "0";
        }
    }

    const lastChar = currentExpression.slice(-1);
    if (lastChar === ")") {
        currentExpression += "×";
    }

    currentExpression += char;
    renderDisplay();
}

function appendOperator(op) {
    if (hasError) {
        clearAll();
    }

    if (hasEvaluated) {
        currentExpression = currentResult.replace(/-/g, "−");
        hasEvaluated = false;
    }

    if (currentExpression === "") {
        if (op === "−") {
            currentExpression = "−";
            renderDisplay();
        }
        return;
    }

    const lastChar = currentExpression.slice(-1);
    const previousChar = currentExpression.slice(-2, -1);
    const endsWithUnaryMinus = lastChar === "−" &&
        (!previousChar || previousChar === "(" || OPERATORS.has(previousChar));

    if (endsWithUnaryMinus) {
        return;
    }
    if (op === "−" && (OPERATORS.has(lastChar) || lastChar === "(")) {
        currentExpression += op;
    } else if (OPERATORS.has(lastChar)) {
        currentExpression = currentExpression.slice(0, -1) + op;
    } else if (lastChar === "(") {
        return;
    } else {
        currentExpression += op;
    }

    renderDisplay();
}

function appendSmartParenthesis() {
    if (hasError || hasEvaluated) {
        currentExpression = "";
        currentResult = "0";
        hasEvaluated = false;
        hasError = false;
    }

    const openCount = (currentExpression.match(/\(/g) || []).length;
    const closeCount = (currentExpression.match(/\)/g) || []).length;
    const lastChar = currentExpression.slice(-1);

    const canClose = openCount > closeCount && lastChar !== "" && !OPERATORS.has(lastChar) && lastChar !== "(";

    if (canClose) {
        currentExpression += ")";
    } else {
        if (lastChar && ((lastChar >= "0" && lastChar <= "9") || lastChar === ")")) {
            currentExpression += "×(";
        } else {
            currentExpression += "(";
        }
    }

    renderDisplay();
}

function appendExplicitParenthesis(paren) {
    if (hasError || hasEvaluated) {
        currentExpression = "";
        currentResult = "0";
        hasEvaluated = false;
        hasError = false;
    }

    const lastChar = currentExpression.slice(-1);
    if (paren === "(" && lastChar && ((lastChar >= "0" && lastChar <= "9") || lastChar === ")")) {
        currentExpression += "×(";
    } else {
        currentExpression += paren;
    }

    renderDisplay();
}

function calculateResult() {
    if (!currentExpression) {
        return;
    }

    try {
        const value = evaluateExpression(currentExpression);
        currentResult = String(value);
        hasError = false;
        hasEvaluated = true;
    } catch (error) {
        currentResult = error instanceof Error ? error.message : "Lỗi biểu thức";
        hasError = true;
        hasEvaluated = true;
    }

    renderDisplay();
}

if (keypadElement) {
    keypadElement.addEventListener("click", (event) => {
        const button = event.target.closest("button.key");
        if (!button) {
            return;
        }

        const { action, value } = button.dataset;

        if (action === "clear") {
            clearAll();
        } else if (action === "paren") {
            appendSmartParenthesis();
        } else if (action === "equals") {
            calculateResult();
        } else if (value) {
            if (OPERATORS.has(value)) {
                appendOperator(value);
            } else {
                appendDigitOrDot(value);
            }
        }
    });
}

document.addEventListener("keydown", (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.isComposing) {
        return;
    }

    const { key } = event;

    if (key >= "0" && key <= "9") {
        appendDigitOrDot(key);
    } else if (key === ".") {
        appendDigitOrDot(".");
    } else if (key === "+") {
        appendOperator("+");
    } else if (key === "-") {
        appendOperator("−");
    } else if (key === "*") {
        appendOperator("×");
    } else if (key === "/") {
        event.preventDefault();
        appendOperator("÷");
    } else if (key === "%") {
        appendOperator("%");
    } else if (key === "(" || key === ")") {
        appendExplicitParenthesis(key);
    } else if (key === "Enter" || key === "=") {
        if (key === "Enter" && event.target instanceof HTMLButtonElement &&
            event.target.matches("#keypad button:focus-visible")) {
            return;
        }
        event.preventDefault();
        calculateResult();
    } else if (key === "Backspace") {
        handleBackspace();
    } else if (key === "Escape" || key.toLowerCase() === "c") {
        clearAll();
    }
});

renderDisplay();
