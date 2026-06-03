import { useState, useEffect, useRef } from 'react';
import { X, Send, Bot, AlertTriangle } from 'lucide-react';

interface Message {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  isTyping?: boolean;
}

interface Props {
  isOpen: boolean;
  onClose: () => void;
  anomalyData?: any;
}

export function AICopilotModal({ isOpen, onClose }: Props) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setMessages([
        {
          id: '1',
          sender: 'ai',
          text: '異常を検知しました。アラームログと直前のセンサーデータを分析中です...',
          isTyping: true
        }
      ]);

      const timer = setTimeout(() => {
        setMessages([
          {
            id: '1',
            sender: 'ai',
            text: '分析が完了しました。'
          },
          {
            id: '2',
            sender: 'ai',
            text: `【原因推論】\nスピンドルモーター（M01）の温度が急激に上昇（92℃）し、同時に振動値（2.8G）のスパイクが記録されています。\n\n過去の類似事例（Error Code: E-402）およびマニュアルのナレッジベースから、**クーラント液の供給不足** または **切粉の堆積によるモーターへの過負荷** が原因である可能性が85%と推論されます。`
          },
          {
            id: '3',
            sender: 'ai',
            text: `【推奨される復旧手順】\n1. スピンドルの回転を完全に停止させてください。\n2. クーラントタンクの液量およびフィルターの詰まりを確認してください。\n3. 加工エリアを開け、スピンドル周辺の切粉（AIチップリムーバル対象外エリア）を手動で清掃してください。\n\n詳細なマニュアル図解を表示しますか？`
          }
        ]);
      }, 3000);

      return () => clearTimeout(timer);
    } else {
      setMessages([]);
    }
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!inputText.trim()) return;

    const newUserMsg: Message = { id: Date.now().toString(), sender: 'user', text: inputText };
    setMessages(prev => [...prev, newUserMsg]);
    setInputText('');

    setTimeout(() => {
      setMessages(prev => [
        ...prev,
        { id: Date.now().toString(), sender: 'ai', text: '承知いたしました。該当箇所の分解図とクーラントフィルターの清掃マニュアルをモニターに転送しました。他に確認したいことはありますか？' }
      ]);
    }, 1500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[1000] animate-[fadeIn_0.2s_ease]">
      <div className="w-[600px] h-[700px] max-w-[95vw] max-h-[90vh] flex flex-col bg-slate-900/85 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5),0_0_0_1px_rgba(255,255,255,0.1)] overflow-hidden rounded-2xl">
        
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-white/10 flex justify-between items-center bg-gradient-to-r from-blue-500/10 to-transparent">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-500 rounded-lg text-white">
              <Bot size={20} />
            </div>
            <div>
              <h3 className="m-0 text-base text-slate-100 font-medium">AI Copilot for Maintenance</h3>
              <span className="text-xs text-cyan-400">Powered by Generative AI</span>
            </div>
          </div>
          <button className="btn btn-ghost p-2 rounded-full hover:bg-white/10" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* Anomaly Context Banner */}
        <div className="px-6 py-3 bg-red-500/10 border-b border-red-500/20 flex items-center gap-3 text-sm">
          <AlertTriangle className="text-red-500" size={16} />
          <span className="text-slate-100">
            <strong>Context:</strong> Machine 01 stopped with ALARM E-402 (Spindle Overload)
          </span>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-5">
          {messages.map(msg => (
            <div key={msg.id} className={`flex gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              {msg.sender === 'ai' && (
                <div className="w-8 h-8 rounded-full bg-slate-800/80 flex items-center justify-center shrink-0 border border-white/5">
                  <Bot size={16} className="text-blue-500" />
                </div>
              )}
              <div className={`
                px-4 py-3 rounded-2xl max-w-[80%] text-sm leading-relaxed whitespace-pre-wrap
                ${msg.sender === 'user' 
                  ? 'bg-blue-500 text-white rounded-tr-sm' 
                  : 'bg-white/5 text-slate-200 border border-white/10 rounded-tl-sm'}
              `}>
                {msg.isTyping ? (
                  <span className="animate-pulse">分析中...</span>
                ) : (
                  msg.text
                )}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Chat Input */}
        <div className="p-5 border-t border-white/10 bg-slate-950/50">
          <div className="flex gap-3">
            <input
              type="text"
              value={inputText}
              onChange={e => setInputText(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
              placeholder="AIに質問する（例：フィルターの清掃手順を教えて）..."
              className="flex-1 px-4 py-3 rounded-xl bg-black/20 border border-white/10 text-white outline-none text-sm focus:border-blue-500/50 transition-colors"
            />
            <button className="btn btn-primary px-5 rounded-xl" onClick={handleSend}>
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
