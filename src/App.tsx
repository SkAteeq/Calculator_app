import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Delete, Divide, Equal, Minus, Plus, X, ChevronRight, ChevronLeft } from 'lucide-react';

type Operator = '+' | '-' | '*' | '/' | '^' | null;
type Mode = 'basic' | 'scientific';

export default function App() {
  const [display, setDisplay] = useState('0');
  const [prevValue, setPrevValue] = useState<number | null>(null);
  const [operator, setOperator] = useState<Operator>(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);
  const [mode, setMode] = useState<Mode>('basic');

  const handleDigit = (digit: string) => {
    if (waitingForOperand) {
      setDisplay(digit);
      setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? digit : display + digit);
    }
  };

  const handleOperator = (nextOperator: Operator) => {
    const inputValue = parseFloat(display);

    if (prevValue === null) {
      setPrevValue(inputValue);
    } else if (operator) {
      const currentValue = prevValue || 0;
      const newValue = performCalculation(currentValue, inputValue, operator);
      setPrevValue(newValue);
      setDisplay(String(newValue));
    }

    setWaitingForOperand(true);
    setOperator(nextOperator);
  };

  const performCalculation = (left: number, right: number, op: Operator): number => {
    switch (op) {
      case '+': return left + right;
      case '-': return left - right;
      case '*': return left * right;
      case '/': return right !== 0 ? left / right : 0;
      case '^': return Math.pow(left, right);
      default: return right;
    }
  };

  const calculate = () => {
    if (!operator || prevValue === null) return;
    const inputValue = parseFloat(display);
    const result = performCalculation(prevValue, inputValue, operator);
    setDisplay(String(result));
    setPrevValue(null);
    setOperator(null);
    setWaitingForOperand(true);
  };

  const clear = () => {
    setDisplay('0');
    setPrevValue(null);
    setOperator(null);
    setWaitingForOperand(false);
  };

  const handleBackspace = () => {
    if (display.length > 1) {
      setDisplay(display.slice(0, -1));
    } else {
      setDisplay('0');
    }
  };

  const toggleSign = () => {
    setDisplay(String(parseFloat(display) * -1));
  };

  const handlePercent = () => {
    setDisplay(String(parseFloat(display) / 100));
  };

  const addDecimal = () => {
    if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  // Scientific Functions
  const applyScientific = (func: (n: number) => number) => {
    const val = parseFloat(display);
    setDisplay(String(func(val)));
    setWaitingForOperand(true);
  };

  const basicButtons = [
    { label: 'AC', action: clear, type: 'util' },
    { label: '+/-', action: toggleSign, type: 'util' },
    { label: '%', action: handlePercent, type: 'util' },
    { label: '÷', icon: <Divide size={20} />, action: () => handleOperator('/'), type: 'op' },
    { label: '7', action: () => handleDigit('7'), type: 'num' },
    { label: '8', action: () => handleDigit('8'), type: 'num' },
    { label: '9', action: () => handleDigit('9'), type: 'num' },
    { label: '×', icon: <X size={20} />, action: () => handleOperator('*'), type: 'op' },
    { label: '4', action: () => handleDigit('4'), type: 'num' },
    { label: '5', action: () => handleDigit('5'), type: 'num' },
    { label: '6', action: () => handleDigit('6'), type: 'num' },
    { label: '−', icon: <Minus size={20} />, action: () => handleOperator('-'), type: 'op' },
    { label: '1', action: () => handleDigit('1'), type: 'num' },
    { label: '2', action: () => handleDigit('2'), type: 'num' },
    { label: '3', action: () => handleDigit('3'), type: 'num' },
    { label: '+', icon: <Plus size={20} />, action: () => handleOperator('+'), type: 'op' },
    { label: '0', action: () => handleDigit('0'), type: 'num', span: 2 },
    { label: '.', action: addDecimal, type: 'num' },
    { label: '=', icon: <Equal size={20} />, action: calculate, type: 'equal' },
  ];

  const sciButtons = [
    { label: 'sin', action: () => applyScientific(Math.sin), type: 'num' },
    { label: 'cos', action: () => applyScientific(Math.cos), type: 'num' },
    { label: 'tan', action: () => applyScientific(Math.tan), type: 'num' },
    { label: '√', action: () => applyScientific(Math.sqrt), type: 'num' },
    { label: 'log', action: () => applyScientific(Math.log10), type: 'num' },
    { label: 'ln', action: () => applyScientific(Math.log), type: 'num' },
    { label: 'x²', action: () => applyScientific((x) => x * x), type: 'num' },
    { label: 'xʸ', action: () => handleOperator('^'), type: 'op' },
    { label: 'π', action: () => setDisplay(String(Math.PI)), type: 'num' },
    { label: 'e', action: () => setDisplay(String(Math.E)), type: 'num' },
    { label: '!', action: () => applyScientific((n) => {
      let r = 1;
      for (let i = 2; i <= n; i++) r *= i;
      return r;
    }), type: 'num' },
    { label: 'INV', action: () => applyScientific((x) => 1/x), type: 'num' },
  ];

  return (
    <div className="flex flex-col items-center justify-center p-4">
      {/* Hardware Container */}
      <motion.div 
        layout
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`bg-[#151619] p-6 rounded-[32px] shadow-2xl border border-white/5 transition-all duration-300 ${mode === 'scientific' ? 'w-[480px]' : 'w-[320px]'}`}
      >
        {/* Brand / Model Info */}
        <div className="flex justify-between items-center mb-6 px-2">
          <div className="flex flex-col">
            <span className="text-white/20 font-mono text-[10px] uppercase tracking-widest leading-none">Harpal-Calc</span>
            <span className="text-[#FF4444] font-mono text-[8px] uppercase tracking-widest mt-1 opacity-50">
              {mode === 'scientific' ? 'Adv. Processing' : 'Basic Interface'}
            </span>
          </div>
          <div className="flex gap-2 items-center">
            <button 
              onClick={() => setMode(mode === 'basic' ? 'scientific' : 'basic')}
              className="text-white/40 hover:text-white transition-colors p-1"
            >
              {mode === 'basic' ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
            </button>
            <div className="flex gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-[#FF4444] shadow-[0_0_8px_rgba(255,68,68,0.4)]" />
              <div className="w-1.5 h-1.5 rounded-full bg-white/5" />
            </div>
          </div>
        </div>

        {/* Display Area */}
        <div className="bg-[#050505] rounded-2xl mb-6 p-4 border border-white/10 overflow-hidden relative">
          <div className="absolute top-2 right-4 flex gap-1">
            <AnimatePresence>
              {operator && (
                <motion.span 
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="text-[#FF4444] font-mono text-[10px]"
                >
                  {operator === '*' ? '×' : operator === '/' ? '÷' : operator === '^' ? '^' : operator}
                </motion.span>
              )}
            </AnimatePresence>
          </div>
          <div className="h-16 flex items-end justify-end overflow-hidden">
            <motion.span 
              key={display}
              initial={{ y: 5, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="text-white font-mono text-4xl tracking-tighter"
            >
              {display.length > 12 ? parseFloat(display).toExponential(5) : display}
            </motion.span>
          </div>
        </div>

        {/* Keypad Layout */}
        <div className="flex gap-4">
          {/* Scientific Block */}
          {mode === 'scientific' && (
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="grid grid-cols-2 gap-3 w-[140px]"
            >
              {sciButtons.map((btn, idx) => (
                <motion.button
                  key={`sci-${idx}`}
                  onClick={btn.action}
                  whileTap={{ scale: 0.92, y: 2 }}
                  className="h-14 rounded-xl flex items-center justify-center font-mono text-sm bg-white/5 text-white/60 hover:bg-white/10 border border-white/5"
                >
                  {btn.label}
                </motion.button>
              ))}
            </motion.div>
          )}

          {/* Basic Block */}
          <div className="grid grid-cols-4 gap-3 flex-1">
            {basicButtons.map((btn, idx) => (
              <motion.button
                key={`basic-${idx}`}
                id={`btn-${btn.label}`}
                onClick={btn.action}
                whileTap={{ scale: 0.92, y: 2 }}
                className={`
                  h-14 rounded-xl flex items-center justify-center font-medium transition-colors
                  ${btn.span === 2 ? 'col-span-2' : ''}
                  ${btn.type === 'num' ? 'bg-white/5 text-white hover:bg-white/10' : ''}
                  ${btn.type === 'util' ? 'bg-white/10 text-white/50 hover:bg-white/15' : ''}
                  ${btn.type === 'op' ? 'bg-[#FF4444]/10 text-[#FF4444] hover:bg-[#FF4444]/20' : ''}
                  ${btn.type === 'equal' ? 'bg-[#FF4444] text-white hover:bg-[#FF4444]/90' : ''}
                `}
              >
                {btn.icon || btn.label}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Utility Footer */}
        <div className="grid grid-cols-1 mt-4">
          <motion.button
              onClick={handleBackspace}
              whileTap={{ scale: 0.92, y: 2 }}
              className="h-14 rounded-xl flex items-center justify-center bg-white/5 text-white/50 hover:bg-white/10"
          >
            <Delete size={18} className="mr-2" />
            <span className="font-mono text-[10px] uppercase tracking-widest font-semibold text-white/20">Clear Buffer</span>
          </motion.button>
        </div>
      </motion.div>

      {/* Footer Instructions */}
      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-8 text-black/30 font-mono text-[10px] uppercase tracking-widest text-center"
      >
        Precision Engineering · {mode.toUpperCase()} MODE
      </motion.p>
    </div>
  );
}
