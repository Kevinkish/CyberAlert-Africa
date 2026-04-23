import React, { useState, useRef } from 'react';
import { Upload, FileText, Camera, Mic, Video, AlertCircle, Loader2, Square, Radio } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { InputMode } from '../types';

interface AnalysisFormProps {
  onAnalyze: (mode: InputMode, data: string, mimeType?: string) => void;
  isLoading: boolean;
}

export default function AnalysisForm({ onAnalyze, isLoading }: AnalysisFormProps) {
  const [mode, setMode] = useState<InputMode>('text');
  const [text, setText] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreviewUrl(URL.createObjectURL(selectedFile));
    }
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const recordedFile = new File([audioBlob], 'recorded_audio.webm', { type: 'audio/webm' });
        setFile(recordedFile);
        setPreviewUrl(URL.createObjectURL(recordedFile));
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch (err) {
      console.error("Erreur lors de l'accès au micro:", err);
      alert("Impossible d'accéder au microphone. Veuillez vérifier les permissions.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'text') {
      if (!text.trim()) return;
      onAnalyze('text', text);
    } else {
      if (!file) return;
      
      const reader = new FileReader();
      reader.onloadend = () => {
        onAnalyze(mode, reader.result as string, file.type);
      };
      reader.readAsDataURL(file);
    }
  };

  const modes: { id: InputMode; icon: any; label: string; mime: string }[] = [
    { id: 'text', icon: FileText, label: 'Texte', mime: '' },
    { id: 'image', icon: Camera, label: 'Image', mime: 'image/*' },
    { id: 'audio', icon: Mic, label: 'Audio', mime: 'audio/*' },
    { id: 'video', icon: Video, label: 'Vidéo', mime: 'video/*' },
  ];

  return (
    <div className="bg-white brutal-border brutal-shadow p-8 flex flex-col gap-8 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-slate-900"></div>
      
      <div className="flex flex-wrap gap-3">
        {modes.map((m) => {
          const Icon = m.icon;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => {
                setMode(m.id);
                setFile(null);
                setPreviewUrl(null);
                setIsRecording(false);
              }}
              className={`flex items-center gap-2 px-6 py-2 border-2 text-[10px] uppercase font-bold tracking-widest transition-all ${
                mode === m.id
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-400 border-slate-200 hover:border-slate-900 hover:text-slate-900'
              }`}
            >
              <Icon className="w-4 h-4" />
              {m.label}
            </button>
          );
        })}
      </div>

      <form onSubmit={handleSubmit} className="space-y-8 flex-1 flex flex-col">
        <AnimatePresence mode="wait">
          {mode === 'text' ? (
            <motion.div
              key="text-input"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1"
            >
              <div className="flex justify-between items-center mb-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Contenu à analyser</label>
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-300">Format: TXT/SMS</span>
              </div>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Entrez le texte suspect pour analyse cryptographique..."
                className="w-full h-48 bg-slate-50 brutal-border p-6 text-slate-900 placeholder:text-slate-300 focus:outline-none focus:bg-white transition-all resize-none font-mono text-sm leading-relaxed"
              />
            </motion.div>
          ) : (
            <motion.div
              key="file-input"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex flex-col"
            >
              <div className="flex justify-between items-center mb-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                  {mode === 'audio' ? 'Enregistrement ou Fichier Audio' : 'Fichier Multimédia'}
                </label>
                <div className="flex gap-2">
                  <span className="px-2 py-0.5 bg-slate-100 text-slate-600 text-[9px] font-bold rounded uppercase">{mode}</span>
                  {file && <span className="px-2 py-0.5 bg-slate-100 text-slate-600 text-[9px] font-bold rounded uppercase">{(file.size / 1024).toFixed(0)} KB</span>}
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
                {/* Upload Zone */}
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className={`group border-2 border-dashed flex flex-col items-center justify-center p-8 transition-all hover:bg-slate-100 cursor-pointer relative ${
                    file && !isRecording ? 'border-slate-900 bg-slate-50' : 'border-slate-200 bg-slate-50'
                  }`}
                >
                  {previewUrl && !isRecording ? (
                    <div className="w-full h-full flex items-center justify-center overflow-hidden">
                      {mode === 'image' && <img src={previewUrl} className="max-h-32 border border-slate-300" alt="Preview" />}
                      {mode === 'audio' && (
                        <div className="flex flex-col items-center gap-2">
                          <Mic className="w-6 h-6 text-slate-900" />
                          <span className="text-[8px] font-bold uppercase tracking-tight text-slate-900 truncate max-w-[150px]">{file?.name}</span>
                          <audio src={previewUrl} controls className="h-8 scale-75" />
                        </div>
                      )}
                      {mode === 'video' && <video src={previewUrl} controls className="max-h-32 border border-slate-300" />}
                    </div>
                  ) : (
                    <>
                      <Upload className="w-8 h-8 text-slate-300 mb-2 group-hover:text-slate-900 transition-colors" />
                      <p className="text-[9px] font-bold uppercase tracking-widest text-slate-400 group-hover:text-slate-900 text-center">Importer un fichier</p>
                    </>
                  )}
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept={modes.find(m => m.id === mode)?.mime}
                    className="hidden"
                  />
                </div>

                {/* Recording Zone (Audio only) */}
                {mode === 'audio' ? (
                  <div className={`p-8 border-2 flex flex-col items-center justify-center gap-4 transition-all ${
                    isRecording ? 'border-red-500 bg-red-50 animate-pulse' : 'border-slate-200 bg-slate-50'
                  }`}>
                    {isRecording ? (
                      <>
                        <div className="relative">
                          <div className="absolute inset-0 bg-red-500/20 rounded-full animate-ping"></div>
                          <Radio className="w-10 h-10 text-red-500 relative z-10" />
                        </div>
                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-red-500">Enregistrement actif...</p>
                        <button 
                          type="button"
                          onClick={stopRecording}
                          className="px-6 py-2 bg-red-600 text-white text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 hover:bg-red-700 transition-all"
                        >
                          <Square className="w-3 h-3 fill-current" />
                          Arrêter
                        </button>
                      </>
                    ) : (
                      <>
                        <Mic className="w-8 h-8 text-slate-300" />
                        <p className="text-[9px] font-bold uppercase tracking-widest text-slate-400">Capturer l'audio en direct</p>
                        <button 
                          type="button"
                          onClick={startRecording}
                          className="px-6 py-2 bg-slate-900 text-white text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 hover:bg-slate-800 transition-all"
                        >
                          Démarrer le Micro
                        </button>
                      </>
                    )}
                  </div>
                ) : (
                  <div className="p-8 bg-slate-50/50 border-2 border-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-300 uppercase tracking-widest italic text-center">
                    Fonctionnalité d'enregistrement direct indisponible pour ce format
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex flex-col sm:flex-row items-end justify-between gap-6 pt-4 border-t border-slate-100">
          <div className="flex items-start gap-3 max-w-sm">
            <AlertCircle className="w-4 h-4 text-slate-300 shrink-0 mt-0.5" />
            <p className="text-[9px] font-bold uppercase tracking-widest text-slate-400 leading-normal">
              Protocole de sécurité actif. Les données sont traitées via un backend crypté.
            </p>
          </div>
          
          <button
            type="submit"
            disabled={isLoading || (mode === 'text' ? !text.trim() : !file) || isRecording}
            className="w-full sm:w-auto px-12 py-4 bg-slate-900 text-white font-black text-xs uppercase tracking-[0.2em] hover:bg-slate-800 disabled:bg-slate-200 transition-all flex items-center justify-center gap-3"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Analyse...</span>
              </>
            ) : (
              <span>Lancer l'Analyse</span>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}


