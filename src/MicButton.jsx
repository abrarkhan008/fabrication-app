import { Mic, MicOff } from "lucide-react";

export default function MicButton({
  isListening,
  onStart,
  onStop,
  label = "बोलो / Speak",
  size = "md",
}) {
  const sizes = {
    sm: "w-10 h-10 text-sm",
    md: "w-14 h-14 text-base",
    lg: "w-20 h-20 text-lg",
  };

  return (
    <div className="flex flex-col items-center gap-1">
      <button
        onClick={isListening ? onStop : onStart}
        className={`${sizes[size]} rounded-full flex items-center justify-center font-bold transition-all
          ${
            isListening
              ? "bg-red-500 mic-pulse text-white"
              : "btn-flame text-white"
          }`}
        aria-label={isListening ? "Stop listening" : "Start voice input"}
      >
        {isListening ? (
          <MicOff size={size === "lg" ? 32 : 22} />
        ) : (
          <Mic size={size === "lg" ? 32 : 22} />
        )}
      </button>
      <span className="text-xs text-steel-300 text-center leading-tight">
        {isListening ? "🔴 सुन रहा है..." : label}
      </span>
    </div>
  );
}
