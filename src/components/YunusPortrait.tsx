import React, { useState, useRef } from 'react';
import { Camera, Upload, Trash2, CheckCircle2, Image as ImageIcon } from 'lucide-react';

interface YunusPortraitProps {
  className?: string;
  currentLang?: 'tr' | 'en';
}

export default function YunusPortrait({ className = '', currentLang = 'tr' }: YunusPortraitProps) {
  const [imageSrc, setImageSrc] = useState<string | null>(() => {
    return localStorage.getItem('yunus_custom_photo') || null;
  });
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processFile = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        if (result) {
          setImageSrc(result);
          try {
            localStorage.setItem('yunus_custom_photo', result);
          } catch (err) {
            console.warn('Storage limit reached, cached in session memory', err);
          }
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    setImageSrc(null);
    localStorage.removeItem('yunus_custom_photo');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className={`relative group rounded-2xl overflow-hidden border border-zinc-800 bg-[#121316] shadow-2xl ${className}`}>
      
      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      {imageSrc ? (
        /* Display User's Actual Real Photo Cleanly with NO fake text overlays */
        <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden bg-black flex items-center justify-center">
          <img
            src={imageSrc}
            alt="Yunus Aydın"
            className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
            referrerPolicy="no-referrer"
          />

          {/* Subtle hover controls for changing / updating photo */}
          <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center gap-2">
            <button
              onClick={() => fileInputRef.current?.click()}
              className="p-2 rounded-lg bg-black/80 hover:bg-black text-white hover:text-amber-400 border border-zinc-700/80 backdrop-blur-md text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer shadow-lg"
              title={currentLang === 'tr' ? 'Fotoğrafı Değiştir' : 'Change Photo'}
            >
              <Camera className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{currentLang === 'tr' ? 'Fotoğrafı Değiştir' : 'Change'}</span>
            </button>
            <button
              onClick={handleRemove}
              className="p-2 rounded-lg bg-black/80 hover:bg-rose-900/80 text-zinc-300 hover:text-rose-300 border border-zinc-700/80 backdrop-blur-md text-xs transition-colors cursor-pointer shadow-lg"
              title={currentLang === 'tr' ? 'Fotoğrafı Kaldır' : 'Remove Photo'}
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      ) : (
        /* Clean Upload Dropzone asking specifically for the user's FOTO.png */
        <div
          onClick={() => fileInputRef.current?.click()}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`aspect-[16/10] sm:aspect-[16/9] w-full p-6 sm:p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300 ${
            isDragging
              ? 'bg-amber-950/20 border-2 border-dashed border-amber-400'
              : 'bg-zinc-900/60 hover:bg-zinc-900/90 border-2 border-dashed border-zinc-700 hover:border-amber-400/70'
          }`}
        >
          <div className="w-14 h-14 rounded-2xl bg-zinc-800/80 border border-zinc-700 flex items-center justify-center text-amber-400 mb-4 group-hover:scale-110 group-hover:border-amber-400/50 transition-all shadow-lg">
            <Camera className="w-7 h-7" />
          </div>

          <h4 className="text-base font-bold text-white font-display mb-1.5">
            {currentLang === 'tr' ? 'Fotoğrafınızı Ekleyin (FOTO.png)' : 'Upload Your Photo (FOTO.png)'}
          </h4>

          <p className="text-xs text-zinc-400 max-w-sm leading-relaxed mb-4">
            {currentLang === 'tr'
              ? 'Cihazınızdaki FOTO.png görselini buraya seçmek için tıklayın veya sürükleyip bırakın.'
              : 'Click to select FOTO.png from your device or drag and drop it here.'
            }
          </p>

          <span className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-black bg-amber-400 hover:bg-amber-300 rounded-xl shadow-md shadow-amber-400/20 transition-all">
            <Upload className="w-3.5 h-3.5" />
            <span>{currentLang === 'tr' ? 'FOTO.png Seç' : 'Select FOTO.png'}</span>
          </span>
        </div>
      )}
    </div>
  );
}
