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
    let index = 0;

    while (index < normalized.length) {
        const ch = normalized[index];

        if ((ch >= "0" && ch <= "9") || ch === ".") {
            let numberStr = "";
            let dotCount = 0;

            while (index < normalized.length) {
                const c = normalized[index];
                if (c >= "0" && c <= "9") {
                    numberStr += c;
                    index += 1;
                } else if (c === ".") {
                    dotCount += 1;
                    if (dotCount > 1) {
                        throw new Error("Lỗi biểu thức");
                    }
                    numberStr += c;
                    index += 1;
                } else {
                    break;
                }
            }

            if (numberStr === ".") {
                throw new Error("Lỗi biểu thức");
            }

            tokens.push({ type: "number", value: parseFloat(numberStr) });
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
