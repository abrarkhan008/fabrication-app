import { useState, useRef } from "react";
import {
  Plus,
  Trash2,
  Volume2,
  Mic,
  MicOff,
  Send,
  FileText,
  RefreshCw,
} from "lucide-react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { useSpeech } from "./hooks/useSpeech";
import MicButton from "./MicButton";

const INITIAL_ITEM = {
  description: "",
  size: "",
};



const QUICK_ITEMS = [
  {
    label: 'Square Tube 2.5"',
    description: "SQUARE TUBE",
    size: '2.5"X2.5"X14G',
  },
  {
    label: 'Square Tube 0.75"',
    description: "SQUARE TUBE",
    size: '0.75"X0.75"X16G',
  },
  { label: "Berchi", description: "BERCHI", size: "" },
  { label: "Ball", description: "BALL", size: "" },
  { label: "Bright Rod 12mm", description: "SQUARE BRIGHT ROD", size: "12MM" },
  { label: "Angle", description: "ANGLE", size: "" },
  { label: "Flat Bar", description: "FLAT BAR", size: "" },
  { label: "Round Pipe", description: "ROUND PIPE", size: "" },
  { label: "Welding", description: "WELDING CHARGES", size: "" },
  { label: "Primer", description: "YELLOW PRIMER COAT", size: "" },
];

export default function EstimationForm({ onPreview }) {
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [workDesc, setWorkDesc] = useState("");
  const [items, setItems] = useState([{ ...INITIAL_ITEM }]);
  const [showSecondTable, setShowSecondTable] = useState(false);

const [secondItems, setSecondItems] = useState([{ ...INITIAL_ITEM }]);
  const [notes, setNotes] = useState("");
  // const [pricingMode, setPricingMode] = useState("sqft"); // 'sqft' | 'kg' | 'custom'
  // const [sqftRate, setSqftRate] = useState("220");
  // const [kgRate, setKgRate] = useState("130");
  const [activeVoiceField, setActiveVoiceField] = useState(null);
  const { isListening, startListening, stopListening, speak } = useSpeech();

  const listenFor = (field, callback) => {
    setActiveVoiceField(field);
    startListening("en-IN", (translated, raw) => {
      callback(translated, raw);
      setActiveVoiceField(null);
    });
  };

  const updateItem = (idx, key, value) => {
    setItems((prev) => {
      const next = [...prev];
      next[idx] = { ...next[idx], [key]: value };
      // Auto-calculate amount if rate and qty present
      // if (
      //   (key === "rate" || key === "qty") &&
      //   next[idx].rate &&
      //   next[idx].qty
      // ) {
      //   next[idx].amount = (
      //     parseFloat(next[idx].rate) * parseFloat(next[idx].qty)
      //   ).toFixed(0);
      // }
      return next;
    });
  };

  const addItem = (template = null) => {
    setItems((prev) => [
      ...prev,
      template ? { ...INITIAL_ITEM, ...template } : { ...INITIAL_ITEM },
    ]);
  };

  const removeItem = (idx) => {
    setItems((prev) => prev.filter((_, i) => i !== idx));
  };
  const updateSecondItem = (idx, key, value) => {
  setSecondItems((prev) => {
    const next = [...prev];
    next[idx] = { ...next[idx], [key]: value };
    return next;
  });
};

const addSecondItem = (template = null) => {
  setSecondItems((prev) => [
    ...prev,
    template ? { ...INITIAL_ITEM, ...template } : { ...INITIAL_ITEM },
  ]);
};

const removeSecondItem = (idx) => {
  setSecondItems((prev) => prev.filter((_, i) => i !== idx));
};

 

  const speakSummary = () => {
   const text = `Estimation for ${clientName}`;
    speak(text, "en-IN");
  };

  // const handlePreview = () => {
  //   console.log("Preview clicked");
  //   console.log(onPreview);
  //   onPreview?.({
  //     clientName,
  //     clientPhone,
  //     workDesc,
  //     items,
  //     notes,
  //     pricingMode,
  //     sqftRate,
  //     kgRate,
  //     totalAmount,
  //   });
  // };
  const handlePreview = async () => {
    const doc = new jsPDF("p", "mm", "a4");
    function drawHeader(y = 10) {
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(180, 0, 0);

  // Left
  doc.text("Prop : Irfan", 10, y);

  // Right
  doc.text("Cell : 9846519576", 200, y, { align: "right" });

  // Company Name
  doc.setFontSize(24);
  doc.text("A.W FABRICATION WORKS", 105, y + 12, {
    align: "center",
  });

  doc.setDrawColor(0);
  // doc.line(10, y + 18, 200, y + 18);
}

    // Company Name
    // doc.setFont("helvetica", "bold");
    // doc.setFontSize(22);
    // doc.text("AW FABRICATION", 105, 15, { align: "center" });

    // doc.setFontSize(11);
    // doc.setFont("helvetica", "normal");

    // doc.text("Mobile : 9876543210", 105, 22, {
    //   align: "center",
    // });

    // doc.text("Bangalore", 105, 28, {
    //   align: "center",
    // });

    // doc.line(10, 33, 200, 33);
    // Left side
   
doc.setFont("times", "bold");
doc.setFontSize(11);
doc.setTextColor(180,0,0);

doc.text("Prop : Irfan",10,10);

// Right side
doc.text("Cell : 9845311576",200,10,{align:"right"});

// Company Name
doc.setFontSize(28);
doc.text("A.W FABRICATION WORKS",105,22,{
  align:"center"
});

// Black line
doc.setDrawColor(0);
doc.line(10,28,200,28);

    // doc.setFont("helvetica", "bold");
    // doc.text("ESTIMATION", 105, 42, {
    //   align: "center",
    // });

    doc.setFont("helvetica", "bold");
doc.setFontSize(11);
doc.setTextColor(0,0,0);

doc.text(`WORK : ${workDesc}`, 10, 40);

    doc.line(10, 78, 200, 78);

    // let y = 88;

    // doc.setFont("helvetica", "bold");

    // doc.text("Description", 10, y);
    // doc.text("Size", 80, y);
    // doc.text("Qty", 120, y);
    // doc.text("Rate", 145, y);
    // doc.text("Amount", 175, y);

    // y += 8;

    doc.setFont("helvetica", "normal");

    autoTable(doc, {
startY:48,
    head: [["SL NO", "DESCRIPTION", "SIZE"]],
     body: items.map((item, index) => [
  index + 1,
  item.description,
  item.size,
]),
      theme: "grid",
      // styles: {
      //   fontSize: 10,
      //   cellPadding: 3,
      //   halign: "center",
      //   valign: "middle",
      // },
    headStyles: {
  fillColor: [255, 255, 255], // White
  textColor: [0, 0, 0],       // Black
  lineColor: [0, 0, 0],
  lineWidth: 0.2,
  fontStyle: "bold",
},

styles: {
  fontSize: 10,
  cellPadding: 2,
  textColor: [0, 0, 0],
  lineColor: [0, 0, 0],
  lineWidth: 0.2,
},
      columnStyles:{
0:{cellWidth:20},
1:{cellWidth:100},
2:{cellWidth:70},
},
    });

    // Get Y position after the table
    let y = doc.lastAutoTable.finalY + 10;
    if (showSecondTable) {

autoTable(doc, {
  startY: y,

  head: [["SL NO", "DESCRIPTION", "SIZE"]],

  body: secondItems.map((item, index) => [
    index + 1,
    item.description,
    item.size,
  ]),

  theme: "grid",

  headStyles: {
    fillColor: [255,255,255],
    textColor: [0,0,0],
    lineColor:[0,0,0],
    lineWidth:0.2
  },

  styles:{
    textColor:[0,0,0],
    lineColor:[0,0,0],
    lineWidth:0.2
  }

});

y = doc.lastAutoTable.finalY + 10;

}
    

    // Line
    doc.line(10, y, 200, y);

 

    // Total
    doc.setFont("helvetica", "bold");
    doc.setFontSize(15);
    // doc.text(`TOTAL : ₹${totalAmount}`, 140, y);

    y += 12;

    // Notes
   doc.setFont("helvetica","bold");
doc.setFontSize(11);
doc.setTextColor(0,0,0);
doc.text("Notes:",10,y);

    y += 6;
    doc.setFont("helvetica","normal");
doc.setTextColor(0,0,0);
doc.text(notes || "With Material + Primer Included",10,y);

    y += 15;

    // Thank You
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.text("Thank You!", 105, y, { align: "center" });

    const blob = doc.output("blob");

    const file = new File([blob], "Estimation.pdf", {
      type: "application/pdf",
    });

    if (navigator.canShare?.({ files: [file] })) {
      await navigator.share({
        files: [file],
        title: "Estimation",
      });
    } else {
      window.open(URL.createObjectURL(blob));
    }
  };

  return (
    <div className="space-y-5 pb-24">
      {/* Client Info */}
      <div className="card-glass rounded-2xl p-5 space-y-3">
        <h2 className="font-bold text-white text-lg flex items-center gap-2">
          <span>👤</span> Client Details
        </h2>

        <div className="space-y-3">
          {/* <div className="relative">
            <label className="text-steel-300 text-xs font-semibold uppercase tracking-wide">
              Client Name
            </label>
            <div className="flex gap-2 mt-1">
              <input
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="Enter Client Name"
                className="flex-1 bg-steel-800 border border-steel-600 rounded-xl px-3 py-2.5 text-white placeholder-steel-500 text-sm"
              />
              <button
                onClick={() => listenFor("clientName", (t) => setClientName(t))}
                className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all
                  ${activeVoiceField === "clientName" && isListening ? "bg-red-500 mic-pulse" : "bg-steel-700 text-flame-400"}`}
              >
                {activeVoiceField === "clientName" && isListening ? (
                  <MicOff size={18} />
                ) : (
                  <Mic size={18} />
                )}
              </button>
            </div>
          </div>

          <div>
            <label className="text-steel-300 text-xs font-semibold uppercase tracking-wide">
              WhatsApp Number
            </label>
            <input
              type="tel"
              value={clientPhone}
              onChange={(e) => setClientPhone(e.target.value)}
              placeholder="91XXXXXXXXXX"
              className="w-full mt-1 bg-steel-800 border border-steel-600 rounded-xl px-3 py-2.5 text-white placeholder-steel-500 text-sm"
            />
          </div> */}

          <div>
            <label className="text-steel-300 text-xs font-semibold uppercase tracking-wide">
              Work Description
            </label>
            <div className="flex gap-2 mt-1">
              <input
                type="text"
                value={workDesc}
                onChange={(e) => setWorkDesc(e.target.value)}
                placeholder="e.g. Main Gate, Grill, Railing..."
                className="flex-1 bg-steel-800 border border-steel-600 rounded-xl px-3 py-2.5 text-white placeholder-steel-500 text-sm"
              />
              <button
                onClick={() => listenFor("workDesc", (t) => setWorkDesc(t))}
                className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all
                  ${activeVoiceField === "workDesc" && isListening ? "bg-red-500 mic-pulse" : "bg-steel-700 text-flame-400"}`}
              >
                {activeVoiceField === "workDesc" && isListening ? (
                  <MicOff size={18} />
                ) : (
                  <Mic size={18} />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Add Buttons */}
      <div className="card-glass rounded-2xl p-4">
        <h2 className="font-bold text-white text-sm mb-3 flex items-center gap-2">
          <span>⚡</span> Quick Add
        </h2>
        <div className="flex flex-wrap gap-2">
          {QUICK_ITEMS.map((item) => (
            <button
              key={item.label}
              onClick={() => addItem(item)}
              className="px-3 py-1.5 bg-steel-700 hover:bg-steel-600 border border-steel-500 rounded-lg text-xs text-white font-medium transition-all"
            >
              + {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Items Table */}
      <div className="card-glass rounded-2xl p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-bold text-white text-lg flex items-center gap-2">
            <span>🔧</span> Items
          </h2>
          <button
            onClick={() => addItem()}
            className="flex items-center gap-1.5 px-3 py-1.5 btn-flame rounded-xl text-white text-sm font-bold"
          >
            <Plus size={16} /> Add
          </button>
        </div>

        {items.map((item, idx) => (
          <div
            key={idx}
            className="bg-steel-800 rounded-xl p-4 space-y-3 border border-steel-600"
          >
            <div className="flex items-center justify-between">
              <span className="text-flame-400 font-bold text-sm">
                Item {idx + 1}
              </span>
              <button
                onClick={() => removeItem(idx)}
                className="text-red-400 hover:text-red-300 p-1"
              >
                <Trash2 size={16} />
              </button>
            </div>

            {/* Description with mic */}
            <div>
              <label className="text-steel-400 text-xs uppercase tracking-wide">
                Description
              </label>
              <div className="flex gap-2 mt-1">
                <input
                  type="text"
                  value={item.description}
                  onChange={(e) =>
                    updateItem(idx, "description", e.target.value)
                  }
                  placeholder="SQUARE TUBE, GRILL..."
                  className="flex-1 bg-steel-700 border border-steel-500 rounded-lg px-3 py-2 text-white placeholder-steel-500 text-sm"
                />
                <button
                  onClick={() =>
                    listenFor(`desc-${idx}`, (t) =>
                      updateItem(idx, "description", t),
                    )
                  }
                  className={`w-10 h-10 rounded-lg flex items-center justify-center
                    ${activeVoiceField === `desc-${idx}` && isListening ? "bg-red-500 mic-pulse" : "bg-steel-600 text-flame-400"}`}
                >
                  {activeVoiceField === `desc-${idx}` && isListening ? (
                    <MicOff size={16} />
                  ) : (
                    <Mic size={16} />
                  )}
                </button>
              </div>
            </div>

            {/* Size */}
            <div>
              <label className="text-steel-400 text-xs uppercase tracking-wide">
                Size
              </label>
              <div className="flex gap-2 mt-1">
                <input
                  type="text"
                  value={item.size}
                  onChange={(e) => updateItem(idx, "size", e.target.value)}
                  placeholder='2.5"X2.5"X14G or 12MM'
                  className="flex-1 bg-steel-700 border border-steel-500 rounded-lg px-3 py-2 text-white placeholder-steel-500 text-sm"
                />
                <button
                  onClick={() =>
                    listenFor(`size-${idx}`, (t) => updateItem(idx, "size", t))
                  }
                  className={`w-10 h-10 rounded-lg flex items-center justify-center
                    ${activeVoiceField === `size-${idx}` && isListening ? "bg-red-500 mic-pulse" : "bg-steel-600 text-flame-400"}`}
                >
                  {activeVoiceField === `size-${idx}` && isListening ? (
                    <MicOff size={16} />
                  ) : (
                    <Mic size={16} />
                  )}
                </button>
              </div>
            </div>

            {/* Qty, Unit, Rate, Amount */}
            {/* <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-steel-400 text-xs uppercase tracking-wide">
                  Qty
                </label>
                <input
                  type="number"
                  value={item.qty}
                  onChange={(e) => updateItem(idx, "qty", e.target.value)}
                  placeholder="0"
                  className="w-full mt-1 bg-steel-700 border border-steel-500 rounded-lg px-3 py-2 text-white placeholder-steel-500 text-sm"
                />
              </div>
              <div>
                <label className="text-steel-400 text-xs uppercase tracking-wide">
                  Unit
                </label>
                <select
                  value={item.unit}
                  onChange={(e) => updateItem(idx, "unit", e.target.value)}
                  className="w-full mt-1 bg-steel-700 border border-steel-500 rounded-lg px-3 py-2 text-white text-sm"
                >
                  {UNIT_OPTIONS.map((u) => (
                    <option key={u}>{u}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-steel-400 text-xs uppercase tracking-wide">
                  Rate ₹
                </label>
                <input
                  type="number"
                  value={item.rate}
                  onChange={(e) => updateItem(idx, "rate", e.target.value)}
                  placeholder="0"
                  className="w-full mt-1 bg-steel-700 border border-steel-500 rounded-lg px-3 py-2 text-white placeholder-steel-500 text-sm"
                />
              </div>
              <div>
                <label className="text-steel-400 text-xs uppercase tracking-wide">
                  Amount ₹
                </label>
                <input
                  type="number"
                  value={item.amount}
                  onChange={(e) => updateItem(idx, "amount", e.target.value)}
                  placeholder="0"
                  className="w-full mt-1 bg-steel-700 border border-steel-500 rounded-lg px-3 py-2 text-gold-400 font-bold placeholder-steel-500 text-sm"
                />
              </div>
            </div> */}
          </div>
        ))}

        {/* Total */}
       
      </div>

      {/* Pricing Mode
      <div className="card-glass rounded-2xl p-5 space-y-3">
        <h2 className="font-bold text-white text-lg flex items-center gap-2">
          <span>💰</span> Pricing Mode
        </h2>
        <div className="grid grid-cols-3 gap-2">
          {[
            { key: "sqft", label: "Per SQ.FT", sub: "प्रति वर्ग फुट" },
            { key: "kg", label: "Per KG", sub: "प्रति किलो" },
            { key: "custom", label: "Custom", sub: "कस्टम" },
          ].map((opt) => (
            <button
              key={opt.key}
              onClick={() => setPricingMode(opt.key)}
              className={`p-3 rounded-xl border text-center transition-all text-sm font-semibold
                ${
                  pricingMode === opt.key
                    ? "bg-flame-500 border-flame-400 text-white"
                    : "bg-steel-800 border-steel-600 text-steel-300"
                }`}
            >
              <div>{opt.label}</div>
              <div className="text-xs font-normal mt-0.5">{opt.sub}</div>
            </button>
          ))}
        </div>

        {pricingMode === "sqft" && (
          <div className="bg-steel-800 rounded-xl p-3">
            <label className="text-steel-400 text-xs">Rate per SQ.FT (₹)</label>
            <input
              type="number"
              value={sqftRate}
              onChange={(e) => setSqftRate(e.target.value)}
              className="w-full mt-1 bg-steel-700 border border-steel-500 rounded-lg px-3 py-2 text-gold-400 font-bold text-lg"
            />
            <div className="text-steel-400 text-xs mt-1">
              With material + Yellow Primer finishing
            </div>
          </div>
        )}
        {pricingMode === "kg" && (
          <div className="bg-steel-800 rounded-xl p-3">
            <label className="text-steel-400 text-xs">Rate per KG (₹)</label>
            <input
              type="number"
              value={kgRate}
              onChange={(e) => setKgRate(e.target.value)}
              className="w-full mt-1 bg-steel-700 border border-steel-500 rounded-lg px-3 py-2 text-gold-400 font-bold text-lg"
            />
            <div className="text-steel-400 text-xs mt-1">
              With material + Yellow Primer finishing
            </div>
          </div>
        )}
      </div> */}

      {/* Notes with mic */}
      <div className="card-glass rounded-2xl p-5 space-y-3">
        <h2 className="font-bold text-white text-lg flex items-center gap-2">
          <span>📝</span> Notes
        </h2>
        <div className="flex gap-2">
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Additional notes, terms... (बोलकर भी जोड़ सकते हैं)"
            rows={3}
            className="flex-1 bg-steel-800 border border-steel-600 rounded-xl px-3 py-2.5 text-white placeholder-steel-500 text-sm resize-none"
          />
          <button
            onClick={() =>
              listenFor("notes", (t) =>
                setNotes((prev) => (prev ? prev + ". " + t : t)),
              )
            }
            className={`w-12 rounded-xl flex items-center justify-center self-stretch
              ${activeVoiceField === "notes" && isListening ? "bg-red-500 mic-pulse" : "bg-steel-700 text-flame-400"}`}
          >
            {activeVoiceField === "notes" && isListening ? (
              <MicOff size={18} />
            ) : (
              <Mic size={18} />
            )}
          </button>
        </div>
        <div className="text-steel-400 text-xs">
          Default: With material, Yellow Primer coat, 1 coat finishing included
        </div>
      </div>

    {/* Second Table Button */}

<button
  onClick={() => setShowSecondTable(!showSecondTable)}
  
  className="w-full bg-blue-600 text-white py-3 rounded-xl mb-3"
>
  {showSecondTable ? "Remove Second Table" : "Add Second Table"}
</button>
{showSecondTable && (
<div className="card-glass rounded-2xl p-5 space-y-4">

<div className="flex items-center justify-between">
<h2 className="font-bold text-white text-lg">
Second Table
</h2>

<button
onClick={() => addSecondItem()}
className="flex items-center gap-2 px-3 py-2 btn-flame rounded-xl text-white"
>
<Plus size={16}/>
Add Item
</button>

</div>

{secondItems.map((item,idx)=>(
<div
key={idx}
className="bg-steel-800 rounded-xl p-4 space-y-3 border border-steel-600"
>

<div className="flex justify-between">
<span className="text-white">
Item {idx+1}
</span>

<button
onClick={()=>removeSecondItem(idx)}
className="text-red-500"
>
<Trash2 size={16}/>
</button>

</div>

<input
type="text"
placeholder="Description"
value={item.description}
onChange={(e)=>updateSecondItem(idx,"description",e.target.value)}
className="w-full bg-steel-700 rounded-lg p-2 text-white"
/>

<input
type="text"
placeholder="Size"
value={item.size}
onChange={(e)=>updateSecondItem(idx,"size",e.target.value)}
className="w-full bg-steel-700 rounded-lg p-2 text-white"
/>

</div>
))}

</div>
)}

{/* Action Buttons */}
<div className="grid grid-cols-2 gap-3">
        <button
          onClick={speakSummary}
          className="flex items-center justify-center gap-2 bg-steel-700 border border-steel-500 py-4 rounded-2xl text-white font-bold"
        >
          <Volume2 size={20} className="text-gold-400" />
          <span>
            <br />
            <span className="text-xs font-normal text-steel-300">
              Hear Summary
            </span>
          </span>
        </button>
        <button
          onClick={handlePreview}
          className="flex items-center justify-center gap-2 btn-flame py-4 rounded-2xl text-white font-bold"
        >
          <FileText size={20} />
          <span>
            Preview
            <br />
            <span className="text-xs font-normal text-orange-200"></span>
          </span>
        </button>
      </div>
    </div>
  );
}
