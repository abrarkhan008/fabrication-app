import { useState } from "react";
import { Calculator, Volume2 } from "lucide-react";
import { useSpeech } from "../hooks/useSpeech";

// Weight per meter in kg for common steel profiles
const PROFILES = {
  'Square Tube 2.5"x2.5" 14G': 4.5,
  'Square Tube 2"x2" 14G': 3.5,
  'Square Tube 1.5"x1.5" 14G': 2.5,
  'Square Tube 0.75"x0.75" 16G': 0.85,
  'Round Pipe 1" 14G': 1.8,
  'Round Pipe 1.5" 14G': 2.7,
  'Angle 1.5"x1.5" 4mm': 3.6,
  'Angle 2"x2" 5mm': 4.8,
  "Flat Bar 50x6mm": 2.36,
  "Flat Bar 40x5mm": 1.57,
  "Square Bright Rod 12mm": 1.13,
  "Square Bright Rod 16mm": 2.01,
  "Round Rod 10mm": 0.62,
  "Round Rod 12mm": 0.89,
};

export default function MetalCalculator() {
  const [profile, setProfile] = useState(Object.keys(PROFILES)[0]);
  const [length, setLength] = useState("");
  const [qty, setQty] = useState("1");
  const [result, setResult] = useState(null);
  const { speak } = useSpeech();

  const calculate = () => {
    const wpm = PROFILES[profile];
    const len = parseFloat(length);
    const q = parseFloat(qty) || 1;
    if (!len) return;
    const totalMeters = (len * q) / 1000; // input in mm → meters
    const weight = (totalMeters * wpm).toFixed(2);
    const res = { weight, totalMeters: totalMeters.toFixed(2) };
    setResult(res);
    speak(
      `${profile}, ${length} millimeter, ${q} piece, total weight ${weight} kilogram`,
      "en-IN",
    );
  };

  return (
    <div className="card-glass rounded-2xl p-5 space-y-4">
      <div className="flex items-center gap-2 mb-1">
        <Calculator className="text-gold-400" size={22} />
        <h2 className="font-bold text-lg text-white">
          Metal Weight Calculator
        </h2>
        <span className="text-steel-300 text-sm">/ धातु वजन</span>
      </div>

      <div className="space-y-3">
        <div>
          <label className="text-steel-300 text-xs font-semibold uppercase tracking-wide">
            Profile / प्रोफाइल
          </label>
          <select
            value={profile}
            onChange={(e) => setProfile(e.target.value)}
            className="w-full mt-1 bg-steel-800 border border-steel-600 rounded-xl px-3 py-2.5 text-white text-sm"
          >
            {Object.keys(PROFILES).map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-steel-300 text-xs font-semibold uppercase tracking-wide">
              Length (mm) / लंबाई
            </label>
            <input
              type="number"
              value={length}
              onChange={(e) => setLength(e.target.value)}
              placeholder="e.g. 3000"
              className="w-full mt-1 bg-steel-800 border border-steel-600 rounded-xl px-3 py-2.5 text-white text-sm placeholder-steel-500"
            />
          </div>
          <div>
            <label className="text-steel-300 text-xs font-semibold uppercase tracking-wide">
              Qty / संख्या
            </label>
            <input
              type="number"
              value={qty}
              onChange={(e) => setQty(e.target.value)}
              placeholder="1"
              className="w-full mt-1 bg-steel-800 border border-steel-600 rounded-xl px-3 py-2.5 text-white text-sm placeholder-steel-500"
            />
          </div>
        </div>
      </div>

      <button
        onClick={calculate}
        className="btn-flame w-full py-3 rounded-xl text-white font-bold text-base"
      >
        Calculate Weight / वजन निकालो
      </button>

      {result && (
        <div className="bg-steel-800 rounded-xl p-4 flex items-center justify-between">
          <div>
            <div className="text-steel-400 text-xs">Total Weight / कुल वजन</div>
            <div className="text-3xl font-bold text-gold-400">
              {result.weight} <span className="text-lg">KG</span>
            </div>
            <div className="text-steel-400 text-xs mt-1">
              Length: {result.totalMeters} meters
            </div>
          </div>
          <button
            onClick={() =>
              speak(`Total weight is ${result.weight} kilogram`, "en-IN")
            }
            className="w-12 h-12 rounded-full bg-steel-700 flex items-center justify-center text-gold-400"
          >
            <Volume2 size={20} />
          </button>
        </div>
      )}
    </div>
  );
}
