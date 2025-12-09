import { useState } from "react";
import "./App.css";

function App() {
  const [op, setOp] = useState("0");

  const handlePutNums = (value) => {
    setOp((prev) => (prev === "0" ? value : prev + value));
  };

  const handleDecimal = () => {
    const lastNumber = op.split(/[-+*/]/).pop();
    if (lastNumber.includes(".")) return;

    setOp(op + ".");
  };

  const handleOperator = (opInput) => {
    const last = op.slice(-1);
    const isOp = /[+\-*/]/;

    if (!isOp.test(last)) {
      setOp(op + opInput);
      return;
    }

    // Caso especial: permitir * - o / -
    if (opInput === "-" && (last === "*" || last === "/")) {
      setOp(op + "-");
      return;
    }

    // Reemplazar el último operador por el nuevo
    setOp(op.slice(0, -1) + opInput);
  };

  const normalizeOperators = (input) => {
    return input.replace(/([+\-*/]){2,}/g, (match) => {
      // Si termina en *- o /- → conservar ambos
      if (match.includes("*-") || match.includes("/-")) {
        return match.slice(-2);
      }
      // Si termina en "-" y no es "--" → conservar solo "-"
      if (match.endsWith("-") && match !== "--") {
        return "-";
      }
      // En cualquier otro caso → último operador
      return match.at(-1);
    });
  };

  const result = () => {
    const cleaned = normalizeOperators(op);

    const tokens = cleaned.match(
      /(?:^|(?<=[+\-*/]))-?\d+(?:\.\d+)?|\d+(?:\.\d+)?|[+\-*/]/g
    );

    console.log("TOKENS:", tokens);

    for (let i = 0; i < tokens.length; i++) {
      if (tokens[i] === "/" || tokens[i] === "*") {
        let left = Number(tokens[i - 1]);
        let right = Number(tokens[i + 1]);
        let result = tokens[i] === "*" ? left * right : left / right;
        console.log(result);
        tokens.splice(i - 1, 3, result.toString());
        i--;
        console.log(tokens);
      }
    }

    let result = Number(tokens[0]);
    for (let i = 1; i < tokens.length; i += 2) {
      let operator = tokens[i];
      let nextNum = tokens[i + 1];

      if (operator === "-") {
        result = result - Number(nextNum);
      } else if (operator === "+") {
        result = result + Number(nextNum);
      } else {
        result = 0;
      }

      console.log(tokens, operator, nextNum, result);
    }

    setOp(String(result));
  };

  return (
    <div className="container-cc" id="calculator">
      {/* Display */}
      <div className="display" id="display">
        {op}
      </div>

      {/* Principal Controls */}
      <div className="controls">
        <button id="clear" className="btn-ac" onClick={() => setOp("0")}>
          AC
        </button>
        <button id="equals" className="btn-equals" onClick={() => result()}>
          =
        </button>
      </div>

      {/* Numbers */}
      <div className="numbers">
        <button
          id="zero"
          className="btn-zero"
          onClick={() => {
            handlePutNums("0");
          }}
        >
          0
        </button>
        <button
          id="one"
          className="btn"
          onClick={() => {
            handlePutNums("1");
          }}
        >
          1
        </button>
        <button
          id="two"
          className="btn"
          onClick={() => {
            handlePutNums("2");
          }}
        >
          2
        </button>
        <button
          id="three"
          className="btn"
          onClick={() => {
            handlePutNums("3");
          }}
        >
          3
        </button>
        <button
          id="four"
          className="btn"
          onClick={() => {
            handlePutNums("4");
          }}
        >
          4
        </button>
        <button
          id="five"
          className="btn"
          onClick={() => {
            handlePutNums("5");
          }}
        >
          5
        </button>
        <button
          id="six"
          className="btn"
          onClick={() => {
            handlePutNums("6");
          }}
        >
          6
        </button>
        <button
          id="seven"
          className="btn"
          onClick={() => {
            handlePutNums("7");
          }}
        >
          7
        </button>
        <button
          id="eight"
          className="btn"
          onClick={() => {
            handlePutNums("8");
          }}
        >
          8
        </button>
        <button
          id="nine"
          className="btn"
          onClick={() => {
            handlePutNums("9");
          }}
        >
          9
        </button>
        <button id="decimal" className="btn" onClick={handleDecimal}>
          .
        </button>
      </div>

      {/* Ops */}
      <div className="operators">
        <button
          id="add"
          className="btn-ops"
          onClick={() => {
            handleOperator("+");
          }}
        >
          +
        </button>
        <button
          id="subtract"
          className="btn-ops"
          onClick={() => {
            handleOperator("-");
          }}
        >
          -
        </button>
        <button
          id="multiply"
          className="btn-ops"
          onClick={() => {
            handleOperator("*");
          }}
        >
          *
        </button>
        <button
          id="divide"
          className="btn-ops"
          onClick={() => {
            handleOperator("/");
          }}
        >
          /
        </button>
      </div>
    </div>
  );
}

export default App;
