import { useEffect, useState } from "react";
import styles from "./calculator.module.css";

const formatResult = (value) => {
    if (!Number.isFinite(value)) {
        return "Error";
    }
    const rounded = Number(value.toPrecision(12));
    return String(rounded);
};

const compute = (left, right, operator) => {
    const a = parseFloat(left);
    const b = parseFloat(right);

    if (Number.isNaN(a) || Number.isNaN(b)) {
        return "0";
    }

    switch (operator) {
        case "+":
            return formatResult(a + b);
        case "-":
            return formatResult(a - b);
        case "*":
            return formatResult(a * b);
        case "/":
            return b === 0 ? "Error" : formatResult(a / b);
        default:
            return right;
    }
};

const displayOperator = (op) => {
    if (op === "*") return "×";
    if (op === "/") return "÷";
    return op;
};

const Calculator = () => {
    const [current, setCurrent] = useState("0");
    const [previous, setPrevious] = useState("");
    const [operator, setOperator] = useState(null);
    const [overwrite, setOverwrite] = useState(false);

    const handleClear = () => {
        setCurrent("0");
        setPrevious("");
        setOperator(null);
        setOverwrite(false);
    };

    const handleDelete = () => {
        if (current === "Error" || overwrite) {
            setCurrent("0");
            setOverwrite(false);
            return;
        }
        if (current.length === 1 || (current.length === 2 && current.startsWith("-"))) {
            setCurrent("0");
            return;
        }
        setCurrent(current.slice(0, -1));
    };

    const handleDigit = (digit) => {
        if (current === "Error" || overwrite) {
            setCurrent(digit);
            setOverwrite(false);
            return;
        }
        setCurrent(current === "0" ? digit : current + digit);
    };

    const handleDecimal = () => {
        if (current === "Error" || overwrite) {
            setCurrent("0.");
            setOverwrite(false);
            return;
        }
        if (!current.includes(".")) {
            setCurrent(current + ".");
        }
    };

    const handleToggleSign = () => {
        if (current === "0" || current === "Error") {
            return;
        }
        setCurrent(current.startsWith("-") ? current.slice(1) : "-" + current);
    };

    const handlePercent = () => {
        if (current === "Error") {
            return;
        }
        const value = parseFloat(current);
        if (!Number.isNaN(value)) {
            setCurrent(formatResult(value / 100));
        }
    };

    const handleOperator = (nextOperator) => {
        if (current === "Error") {
            handleClear();
            return;
        }

        if (operator && !overwrite && previous !== "") {
            const result = compute(previous, current, operator);
            setCurrent(result);
            if (result === "Error") {
                setPrevious("");
                setOperator(null);
                setOverwrite(true);
                return;
            }
            setPrevious(result);
        } else {
            setPrevious(current);
        }

        setOperator(nextOperator);
        setOverwrite(true);
    };

    const handleEquals = () => {
        if (!operator || previous === "" || current === "Error") {
            return;
        }

        const result = compute(previous, current, operator);
        setCurrent(result);
        setPrevious("");
        setOperator(null);
        setOverwrite(true);
    };

    useEffect(() => {
        const onKeyDown = (event) => {
            const { key } = event;

            if (key >= "0" && key <= "9") {
                handleDigit(key);
            } else if (key === ".") {
                handleDecimal();
            } else if (key === "+" || key === "-" || key === "*" || key === "/") {
                handleOperator(key);
            } else if (key === "Enter" || key === "=") {
                event.preventDefault();
                handleEquals();
            } else if (key === "Backspace") {
                handleDelete();
            } else if (key === "Escape") {
                handleClear();
            } else if (key === "%") {
                handlePercent();
            }
        };

        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    });

    const buttons = [
        { label: "AC", variant: styles.utilityBtn, action: handleClear },
        { label: "DEL", variant: styles.utilityBtn, action: handleDelete },
        { label: "%", variant: styles.utilityBtn, action: handlePercent },
        { label: "÷", variant: styles.operatorBtn, action: () => handleOperator("/") },
        { label: "7", variant: "", action: () => handleDigit("7") },
        { label: "8", variant: "", action: () => handleDigit("8") },
        { label: "9", variant: "", action: () => handleDigit("9") },
        { label: "×", variant: styles.operatorBtn, action: () => handleOperator("*") },
        { label: "4", variant: "", action: () => handleDigit("4") },
        { label: "5", variant: "", action: () => handleDigit("5") },
        { label: "6", variant: "", action: () => handleDigit("6") },
        { label: "-", variant: styles.operatorBtn, action: () => handleOperator("-") },
        { label: "1", variant: "", action: () => handleDigit("1") },
        { label: "2", variant: "", action: () => handleDigit("2") },
        { label: "3", variant: "", action: () => handleDigit("3") },
        { label: "+", variant: styles.operatorBtn, action: () => handleOperator("+") },
        { label: "+/-", variant: styles.utilityBtn, action: handleToggleSign },
        { label: "0", variant: "", action: () => handleDigit("0") },
        { label: ".", variant: "", action: handleDecimal },
        { label: "=", variant: styles.equalsBtn, action: handleEquals },
    ];

    const expressionText = operator ? `${previous} ${displayOperator(operator)}` : "";

    return (
        <div className={styles.wrapper}>
            <header>
                <div className={styles.pageBanner}>
                    <h1 className={styles.title}>Basic Calculator</h1>
                    <p className={styles.subtitle}>Simple Arithmetic</p>
                </div>
            </header>

            <main className={styles.calculatorBody}>
                <div className={styles.display}>
                    <div className={styles.previousOperand}>
                        {expressionText}
                    </div>
                    <div className={styles.currentOperand}>
                        {current}
                    </div>
                </div>

                <div className={styles.keypad}>
                    {buttons.map((btn) => (
                        <button
                            key={btn.label}
                            type="button"
                            className={btn.variant ? `${styles.btn} ${btn.variant}` : styles.btn}
                            onClick={btn.action}
                        >
                            {btn.label}
                        </button>
                    ))}
                </div>
            </main>
        </div>
    );
};

export default Calculator;
