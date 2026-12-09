"use client";
import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import html2canvas from 'html2canvas';

/* ── Types ─────────────────────────────────────────────────── */
type Position = { x: number; y: number };

/* ── Props ─────────────────────────────────────────────────── */
interface AddAdviSectionProps {
  canvasWidth: number;
  canvasHeight: number;
}

/* ── Component ─────────────────────────────────────────────── */
export default function AddAdviSection({ canvasWidth, canvasHeight }: AddAdviSectionProps) {
  /* State */
  const [image, setImage] = useState<string | undefined>(undefined);
  const [imageSize, setImageSize] = useState<{ width: number; height: number } | undefined>(undefined);
  const [dsImageName, setDsImageName] = useState('');
  const [textColor, setTextColor] = useState('#000000');
  const [advNumber, setAdvNumber] = useState('');
  const [scale, setScale] = useState(1);
  const [advPosition, setAdvPosition] = useState<Position>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [startPos, setStartPos] = useState<Position>({ x: 0, y: 0 });
  const [showThumbsUp, setShowThumbsUp] = useState(false);
  const [dragTarget, setDragTarget] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  /* Refs */
  const fileInputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const advRef = useRef<HTMLDivElement>(null);

  /* Layout reference dimensions for scale calculation */
  const layoutWidth = canvasWidth > 1920 ? canvasWidth : 1280;
  const layoutHeight = canvasHeight > 960 ? canvasHeight : 768;

  /* Box 3 geometry derived from canvas size (matches Pole section layouts) */
  const box3Width = canvasHeight === 900 ? 800 : 768;
  const box3Height = canvasHeight === 900 ? 180 : 192;
  const box2Height = canvasHeight - box3Height;
  const defaultAdvPosition: Position = {
    x: box3Width - 220,
    y: box2Height + box3Height - 45,
  };

  /* ── Initialise ADVI position ───────────────────────────── */
  useEffect(() => { setAdvPosition(defaultAdvPosition); }, []);

  /* ── Scale to fit viewport ──────────────────────────────── */
  useEffect(() => {
    const updateScale = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      setScale(Math.min(w / layoutWidth, h / layoutHeight, 0.7));
    };
    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  /* ── Handle image import with strict dimension check ────── */
  const handleImageFile = (file: File) => {
    setErrorMessage('');
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new window.Image();
      img.onload = () => {
        /* Strict dimension validation */
        if (img.width !== canvasWidth || img.height !== canvasHeight) {
          setErrorMessage(`This section requires a ${canvasWidth} × ${canvasHeight} image. The imported image is ${img.width} × ${img.height}.`);
          return;
        }
        setImage(typeof e.target?.result === 'string' ? e.target.result : undefined);
        setImageSize({ width: img.width, height: img.height });
        setDsImageName(file.name.replace(/\.[^/.]+$/, ''));
      };
      img.src = typeof e.target?.result === 'string' ? e.target.result : '';
    };
    reader.readAsDataURL(file);
  };

  const handleBoxClick = () => { fileInputRef.current?.click(); };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) handleImageFile(file);
    event.target.value = '';
  };

  /* ── Drag & drop handlers ───────────────────────────────── */
  const handleDragEnter = (e: React.DragEvent) => { e.preventDefault(); e.stopPropagation(); setDragTarget(true); };
  const handleDragLeave = (e: React.DragEvent) => { e.preventDefault(); e.stopPropagation(); setDragTarget(false); };
  const handleDragOver = (e: React.DragEvent) => { e.preventDefault(); e.stopPropagation(); };
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault(); e.stopPropagation();
    setDragTarget(false);
    const files = Array.from(e.dataTransfer.files);
    const imageFile = files.find(file => file.type.startsWith('image/'));
    if (imageFile) handleImageFile(imageFile);
  };

  /* ── ADVI drag handlers (same pattern as Pole17Section) ── */
  const handleAdvMouseDown = (e: React.MouseEvent) => {
    if (!advRef.current) return;
    setIsDragging(true);
    const rect = advRef.current.getBoundingClientRect();
    setStartPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleAdvMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !canvasRef.current) return;
    const canvasRect = canvasRef.current.getBoundingClientRect();
    const s = Number(canvasRef.current.style.transform.match(/scale\((.*?)\)/)?.[1] || 1);
    const newX = (e.clientX - canvasRect.left - startPos.x) / s;
    const newY = (e.clientY - canvasRect.top - startPos.y) / s;
    const advWidth = advRef.current?.offsetWidth || 0;
    const advHeight = advRef.current?.offsetHeight || 0;
    setAdvPosition({ x: Math.max(0, Math.min(newX, canvasWidth - advWidth)), y: Math.max(0, Math.min(newY, canvasHeight - advHeight)) });
  };

  const handleAdvMouseUp = () => setIsDragging(false);
  const handleResetPosition = () => setAdvPosition(defaultAdvPosition);

  /* ── Attach / detach drag listeners ─────────────────────── */
  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleAdvMouseMove as any);
      document.addEventListener('mouseup', handleAdvMouseUp);
    }
    return () => {
      document.removeEventListener('mousemove', handleAdvMouseMove as any);
      document.removeEventListener('mouseup', handleAdvMouseUp);
    };
  }, [isDragging]);

  /* ── Capture / export ───────────────────────────────────── */
  const handleCaptureImage = async () => {
    if (!canvasRef.current || !dsImageName.trim()) return;
    try {
      const container = canvasRef.current;
      const originalTransform = container.style.transform;
      container.style.transform = 'scale(1)';
      const boxEls = container.querySelectorAll('.box-border');
      boxEls.forEach((box: Element) => { if (box instanceof HTMLElement) { box.style.border = 'none'; box.classList.add('capturing'); } });
      const controls = container.querySelector('.controls-overlay');
      if (controls instanceof HTMLElement) controls.style.display = 'none';

      const canvas = await html2canvas(container, { width: canvasWidth, height: canvasHeight, scale: 1, backgroundColor: '#000000', logging: false, useCORS: true, allowTaint: true });

      container.style.transform = originalTransform;
      boxEls.forEach((box: Element) => { if (box instanceof HTMLElement) { box.style.border = ''; box.classList.remove('capturing'); } });
      if (controls instanceof HTMLElement) controls.style.display = '';

      const link = document.createElement('a');
      link.download = `${dsImageName}.jpg`;
      link.href = canvas.toDataURL('image/jpeg', 1.0);
      link.click();
      setShowThumbsUp(true);
      setTimeout(() => setShowThumbsUp(false), 1500);
    } catch (error) {
      console.error('Error capturing image:', error);
      alert('Failed to capture image. Please try again.');
    }
  };

  /* ── Render ─────────────────────────────────────────────── */
  return (
    <section className="text-black">
      <div className="flex flex-col items-center overflow-hidden">
        <div
          ref={canvasRef}
          className="w-[1920px] flex flex-col items-start overflow-hidden relative mb-0"
          style={{ transform: `scale(${scale})`, transformOrigin: 'top center', marginBottom: '-2rem' }}
        >
          {/* Black canvas background */}
          <div style={{ width: `${canvasWidth}px`, height: `${canvasHeight}px`, backgroundColor: '#000000', position: 'absolute', top: '0', left: '0', zIndex: 0 }} />

          <div className="relative z-10">
            {/* Single full-canvas box */}
            <div
              className={`box-border group ${dragTarget ? 'ring-2 ring-blue-500' : ''}`}
              style={{ width: `${canvasWidth}px`, height: `${canvasHeight}px`, background: '#fff', border: '2px solid #ccc', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', overflow: 'hidden', transition: 'all 0.3s ease-in-out', position: 'relative' }}
              onClick={handleBoxClick}
              onDragEnter={handleDragEnter}
              onDragLeave={handleDragLeave}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
            >
              {image ? (
                <div className="relative w-full h-full">
                  <Image src={image} alt="Imported layout" fill className="object-contain" />
                  <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/0 to-black/0 group-hover:from-black/20 group-hover:via-black/10 group-hover:to-black/30 transition-all duration-300 capturing:opacity-0" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 capturing:hidden">
                    <div className="bg-white/70 backdrop-blur-xl px-5 py-4 rounded-2xl shadow-2xl border border-white/30 transform -translate-y-2 group-hover:translate-y-0 transition-transform duration-300 text-center max-w-[90%]">
                      {imageSize && (
                        <div className="text-gray-700 text-sm font-medium mb-1">
                          {imageSize.width} × {imageSize.height}
                        </div>
                      )}
                      <span className="text-gray-500 font-medium text-xs tracking-wider uppercase">Click to Change</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="relative w-full h-full flex items-center justify-center">
                  <div className="text-center text-gray-500 group-hover:text-gray-700 transition-colors duration-300 w-full">
                    <div className="text-xl text-gray-400 mb-1 font-semibold">{canvasWidth} × {canvasHeight}</div>
                    <div className="font-bold text-2xl mb-2 transform group-hover:scale-110 transition-transform duration-300">Drag & Drop</div>
                    <div className="text-lg transform group-hover:scale-105 transition-transform duration-300">or Click to Import</div>
                    <div className="text-sm mt-4 text-gray-400">Required: {canvasWidth} × {canvasHeight} px</div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-b from-blue-500/0 via-blue-500/0 to-blue-500/0 group-hover:from-blue-500/10 group-hover:via-blue-500/5 group-hover:to-blue-500/10 transition-all duration-300 capturing:opacity-0" />
                </div>
              )}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-blue-500 group-hover:shadow-[0_0_20px_rgba(59,130,246,0.6)] transition-all duration-300 capturing:opacity-0" />
            </div>

            {/* ADVI number overlay (same dual-element pattern as Pole sections) */}
            {advNumber && (
              <>
                <div
                  ref={advRef}
                  className={`adv-number absolute z-30 font-semibold text-lg ${isDragging ? 'dragging' : ''} capturing:hidden`}
                  style={{ color: textColor, left: `${advPosition.x}px`, top: `${advPosition.y}px`, cursor: isDragging ? 'grabbing' : 'grab', padding: '4px 8px' }}
                  onMouseDown={handleAdvMouseDown}
                >{advNumber}</div>
                <div className="absolute z-30 font-semibold text-lg hidden capturing:block" style={{ color: textColor, left: `${advPosition.x}px`, top: `${advPosition.y}px`, padding: '0' }}>{advNumber}</div>
              </>
            )}
          </div>

          {/* Controls Overlay */}
          <div className="controls-overlay absolute bottom-4 right-4 z-20 bg-gray-200/90 p-4 rounded-lg shadow-lg" style={{ backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)' }}>
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Advertisement No.</label>
                <div className="flex gap-2">
                  <input type="text" placeholder="ADVI-012345-123456" value={advNumber} onChange={(e) => setAdvNumber(e.target.value)} className="flex-1 px-3 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  <button onClick={handleResetPosition} className="px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded border border-gray-300 transition-colors duration-200 flex items-center gap-1" title="Reset Position">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" /></svg>
                  </button>
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Text Color</label>
                  <input type="color" value={textColor} onChange={(e) => setTextColor(e.target.value)} className="w-8 h-8 rounded cursor-pointer" />
                  <div className="w-16 h-8 rounded border border-gray-300 flex items-center justify-center text-xs" style={{ backgroundColor: textColor, color: textColor === '#000000' ? '#ffffff' : '#000000' }}>{textColor.toUpperCase()}</div>
                </div>
              </div>
              <div className="border-t border-gray-300 my-2" />
              <div className="flex flex-col gap-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">DS Image Name</label>
                <input type="text" placeholder="DS Image Name" value={dsImageName} onChange={(e) => setDsImageName(e.target.value)} className="w-full px-3 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <button onClick={handleCaptureImage} className="bg-blue-500 text-white px-4 py-2 rounded flex items-center gap-2 hover:bg-blue-600 transition-colors duration-300 w-full justify-center relative overflow-visible" disabled={!dsImageName.trim()} style={{ opacity: !dsImageName.trim() ? 0.5 : 1, cursor: !dsImageName.trim() ? 'not-allowed' : 'pointer' }}>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M4 5a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V7a2 2 0 00-2-2h-1.586a1 1 0 01-.707-.293l-1.121-1.121A2 2 0 0011.172 3H8.828a2 2 0 00-1.414.586L6.293 4.707A1 1 0 015.586 5H4zm6 9a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" /></svg>
                Capture Image
                {showThumbsUp && <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-5xl pointer-events-none graffiti-thumbs animate-bounce" style={{ opacity: 0.85 }} aria-label="Image saved confirmation">👍</span>}
              </button>
            </div>
          </div>
        </div>

        {/* Error message for rejected images */}
        {errorMessage && (
          <div className="mt-4 px-4 py-3 bg-red-900/80 border border-red-700 text-red-200 rounded-lg text-sm max-w-xl text-center" style={{ transform: `scale(${Math.max(scale, 0.6)})`, transformOrigin: 'top center' }}>
            <div className="flex items-center justify-center gap-2">
              <svg width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" /></svg>
              <span>{errorMessage}</span>
            </div>
            <button onClick={() => setErrorMessage('')} className="mt-2 text-red-400 hover:text-red-300 text-xs underline">Dismiss</button>
          </div>
        )}

        {/* Hidden file input */}
        <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileChange} />
      </div>
    </section>
  );
}
