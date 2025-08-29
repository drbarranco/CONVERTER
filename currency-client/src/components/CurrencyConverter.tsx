import { useState } from "react";
import axios from "axios";
import CircularProgress from "@mui/material/CircularProgress";

type ConversionResponse = {
  from: string;
  to: string;
  amount: number;
  convertedAmount: number;
  exchangeRate: number;
};

function CurrencyConverter() {
  const [from, setFrom] = useState("EUR");
  const [to, setTo] = useState("USD");
  const [integerPart, setIntegerPart] = useState("1");
  const [decimalPart, setDecimalPart] = useState("00");
  const [result, setResult] = useState<ConversionResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const getCombinedAmount = (): number => {
    const intPart = integerPart === "" ? "0" : integerPart;
    const decPart = decimalPart.padEnd(2, "0");
    return parseFloat(`${intPart}.${decPart}`);
  };

  const handleConvert = async () => {
    const amount = getCombinedAmount();
    setLoading(true);
    setResult(null);
    try {
      const response = await axios.post(
        "https://drbarranco.alwaysdata.net/api/convert",
        {
          from,
          to,
          amount,
        }
      );
      setResult(response.data);
    } catch (error) {
      console.error("Error converting currency:", error);
      alert("Conversion failed. Check the console.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center h-screen p-6 bg-cover bg-center bg-no-repeat">
      <div className="max-w-md w-full p-8 bg-white shadow-md rounded-lg bg-opacity-90">
        <h2 className="text-2xl font-bold mb-8 text-blue-600 text-center">
          Currency Converter
        </h2>

        {/* Inputs de parte entera y decimal */}
        <div className="flex mb-6 justify-center">
          <input
            className="border p-2 rounded w-1/2 mr-2 text-center"
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={10}
            placeholder="1"
            value={integerPart}
            onChange={(e) =>
              setIntegerPart(e.target.value.replace(/\D/g, ""))
            }
          />
          <span className="self-center font-stretch-100% px-3">.</span>
          <input
            className="border p-2 rounded w-1/2 ml-2 text-center"
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={2}
            placeholder="00"
            value={decimalPart}
            onChange={(e) =>
              setDecimalPart(e.target.value.replace(/\D/g, ""))
            }
          />
        </div>

        {/* Selección de monedas */}
        <div className="flex items-center mb-8">
          <select
            className="border p-2 rounded mr-2 w-1/2"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
          >
            <option>EUR</option>
            <option>USD</option>
            <option>JPY</option>
            <option>GBP</option>
          </select>
          <span className="mx-2">to</span>
          <select
            className="border p-2 rounded ml-2 w-1/2"
            value={to}
            onChange={(e) => setTo(e.target.value)}
          >
            <option>EUR</option>
            <option>USD</option>
            <option>JPY</option>
            <option>GBP</option>
          </select>
        </div>

        {/* Botón o loader */}
        <div className="flex justify-center">
          {loading ? (
            <CircularProgress color="primary" />
          ) : (
            <button
              onClick={handleConvert}
              className="bg-blue-600 text-white px-4 py-2 rounded w-full hover:bg-blue-700 transition mb-4"
            >
              Convert
            </button>
          )}
        </div>

        {/* Resultado */}
        {result && (
          <div className="mt-4 text-center">
            <p>
              {result.amount.toFixed(2)} {from} ={" "}
              <strong>
                {result.convertedAmount.toFixed(2)} {to}
              </strong>
            </p>
            <p className="text-sm text-gray-600">
              Exchange rate: {result.exchangeRate}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default CurrencyConverter;
