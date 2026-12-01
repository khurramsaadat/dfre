"use client";
import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import ResolutionReport from './ResolutionReport';

type Box = {
  width: number;
  height: number;
  left: number;
  top: number;
  image?: string;
  imageSize?: { width: number; height: number };
  fileName?: string;
};

const boxesConfig: Box[] = [
  { width: 640, height: 360, left: 868, top: 139 },
  { width: 1280, height: 720, left: 228, top: 593 },
  { width: 800, height: 180, left: 228, top: 1413 },
  { width: 640, height: 360, left: 1601, top: 139 },
  { width: 1280, height: 720, left: 1601, top: 593 },
  { width: 800, height: 180, left: 2081, top: 1413 }
];

export default function DM6AssetsHeroLayout({ widthFraction = 1 }: { widthFraction?: number } = {}) {
  const layoutWidth = 3105;
  const layoutHeight = 1734;
  const [scale, setScale] = useState(1);
  const [boxes, setBoxes] = useState<Box[]>(boxesConfig.map(box => ({ ...box, image: undefined })));
  const [currentBoxIndex, setCurrentBoxIndex] = useState<number | null>(null);
  const [backgroundColor, setBackgroundColor] = useState('#000000');
  const [labelText, setLabelText] = useState('DFRE Promo');
  const [isLoadingLogos, setIsLoadingLogos] = useState(false);
  const [showInfoBars, setShowInfoBars] = useState(true);
  const [originalImages, setOriginalImages] = useState<Record<number, { image: string; imageSize: { width: number; height: number } }>>({});
  const [fittedBoxes, setFittedBoxes] = useState<Record<number, boolean>>({});
  const [isCapturing, setIsCapturing] = useState(false);
  const [showReport, setShowReport] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const layoutRef = useRef<HTMLDivElement>(null);
  const reportSectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateScale = () => {
      const availableWidth = window.innerWidth * widthFraction;
      const availableHeight = window.innerHeight;
      const scaleWidth = availableWidth / layoutWidth;
      const scaleHeight = availableHeight / layoutHeight;
      setScale(Math.max(Math.min(scaleWidth, scaleHeight, 1), 0.2));
    };
    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, [widthFraction]);

  const handleBoxClick = (index: number) => {
    setCurrentBoxIndex(index);
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && currentBoxIndex !== null) {
      const fileName = file.name;
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new window.Image();
        img.onload = () => {
          const newBoxes = [...boxes];
          newBoxes[currentBoxIndex] = {
            ...newBoxes[currentBoxIndex],
            image: typeof e.target?.result === 'string' ? e.target.result : undefined,
            imageSize: { width: img.width, height: img.height },
            fileName,
          };
          setBoxes(newBoxes);
        };
        img.src = typeof e.target?.result === 'string' ? e.target.result : '';
      };
      reader.readAsDataURL(file);
    }
    // Reset so the same file can be selected again
    event.target.value = '';
  };

  const handleDragEnter = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentBoxIndex(index);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentBoxIndex(index);
    const files = Array.from(e.dataTransfer.files);
    const imageFile = files.find(file => file.type.startsWith('image/'));
    if (imageFile) {
      const fileName = imageFile.name;
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new window.Image();
        img.onload = () => {
          const newBoxes = [...boxes];
          newBoxes[index] = {
            ...newBoxes[index],
            image: typeof e.target?.result === 'string' ? e.target.result : undefined,
            imageSize: { width: img.width, height: img.height },
            fileName,
          };
          setBoxes(newBoxes);
        };
        img.src = typeof e.target?.result === 'string' ? e.target.result : '';
      };
      reader.readAsDataURL(imageFile);
    }
  };

  // Capture functionality
  const handleCaptureImage = async () => {
    if (layoutRef.current) {
      setIsCapturing(true);
      try {
        // Hide controls and add white border for capture
        const controlsOverlay = layoutRef.current.querySelector('.controls-overlay');
        const boxEls = layoutRef.current.querySelectorAll('.box-border');
        const imageSizeInfo = layoutRef.current.querySelectorAll('.image-size-info');
        
        if (controlsOverlay) {
          (controlsOverlay as HTMLElement).style.display = 'none';
        }
        
        boxEls.forEach((box: Element) => {
          (box as HTMLElement).style.border = 'none';
        });

        imageSizeInfo.forEach((info: Element) => {
          (info as HTMLElement).style.display = 'none';
        });

        // Hide aspect ratio warning badges and fit buttons during capture
        const arBadges = layoutRef.current.querySelectorAll('.aspect-ratio-badge');
        arBadges.forEach((badge: Element) => {
          (badge as HTMLElement).style.display = 'none';
        });
        const fitBtns = layoutRef.current.querySelectorAll('.fit-to-screen-btn');
        fitBtns.forEach((btn: Element) => {
          (btn as HTMLElement).style.display = 'none';
        });

        const html2canvas = (await import('html2canvas')).default;
        const canvas = await html2canvas(layoutRef.current, {
          scale: 1,
          backgroundColor: backgroundColor,
          width: layoutWidth,
          height: layoutHeight,
          logging: false,
          windowWidth: layoutWidth,
          windowHeight: layoutHeight,
          x: 0,
          y: 0,
          useCORS: true,
          allowTaint: true,
          onclone: (clonedDoc) => {
            const clonedElement = clonedDoc.querySelector('[data-layout-ref="dm6-pole17"]') as HTMLElement;
            if (clonedElement) {
              clonedElement.style.transform = 'none';
              clonedElement.style.width = layoutWidth + 'px';
              clonedElement.style.height = layoutHeight + 'px';
              clonedElement.style.border = '5px solid white';
            }
          }
        });

        // Restore controls and borders
        if (controlsOverlay) {
          (controlsOverlay as HTMLElement).style.display = 'flex';
        }
        boxEls.forEach((box: Element) => {
          (box as HTMLElement).style.border = '';
        });
        imageSizeInfo.forEach((info: Element) => {
          (info as HTMLElement).style.display = '';
        });
        arBadges.forEach((badge: Element) => {
          (badge as HTMLElement).style.display = '';
        });
        fitBtns.forEach((btn: Element) => {
          (btn as HTMLElement).style.display = '';
        });

        // Download with prefixed filename
        const link = document.createElement('a');
        const fileName = labelText ? `DM_Approval_${labelText}` : 'DM_Approval_layout';
        link.download = `${fileName}.jpg`;
        link.href = canvas.toDataURL('image/jpeg', 0.9);
        link.click();
      } catch (error) {
        console.error('Error capturing image:', error);
      } finally {
        setIsCapturing(false);
      }
    }
  };


  // Date display
  const getCurrentDate = () => {
    const date = new Date();
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const calculateAspectRatio = (width: number, height: number): string => {
    const gcd = (a: number, b: number): number => b === 0 ? a : gcd(b, a % b);
    const divisor = gcd(width, height);
    return `${width / divisor}:${height / divisor}`;
  };

  const aspectRatioDecimal = (width: number, height: number): number => {
    return width / height;
  };

  const aspectRatioMatches = (w1: number, h1: number, w2: number, h2: number, tolerancePercent = 0.03): boolean => {
    const r1 = aspectRatioDecimal(w1, h1);
    const r2 = aspectRatioDecimal(w2, h2);
    const avg = (r1 + r2) / 2;
    return avg === 0 ? true : Math.abs(r1 - r2) / avg <= tolerancePercent;
  };

  const handleFitToScreen = (index: number) => {
    const box = boxes[index];
    if (!box.image || !box.imageSize) return;

    if (fittedBoxes[index]) {
      const orig = originalImages[index];
      if (orig) {
        const newBoxes = [...boxes];
        newBoxes[index] = { ...newBoxes[index], image: orig.image, imageSize: orig.imageSize };
        setBoxes(newBoxes);
        setFittedBoxes(prev => ({ ...prev, [index]: false }));
      }
      return;
    }

    setOriginalImages(prev => ({
      ...prev,
      [index]: { image: box.image!, imageSize: { ...box.imageSize! } }
    }));

    const img = new window.Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = box.width;
      canvas.height = box.height;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(img, 0, 0, box.width, box.height);
        const resizedData = canvas.toDataURL('image/jpeg', 1.0);
        const newBoxes = [...boxes];
        newBoxes[index] = {
          ...newBoxes[index],
          image: resizedData,
          imageSize: { width: box.width, height: box.height },
        };
        setBoxes(newBoxes);
        setFittedBoxes(prev => ({ ...prev, [index]: true }));
      }
    };
    img.src = box.image;
  };

  // Load Dubai Logos function - loads specific images to specific boxes
  const handleLoadDubaiLogos = async () => {
    setIsLoadingLogos(true);
    try {
      // Map images to specific boxes:
      // Box 1 (index 0) and Box 4 (index 3) → 640x360 01.jpg
      // Box 2 (index 1) and Box 5 (index 4) → 1280x720.jpg
      // Box 3 (index 2) and Box 6 (index 5) → 800x180 01.jpg
      const imageMapping = [
        { boxIndex: 0, imagePath: '/images/640x360 01.jpg' }, // Box 1
        { boxIndex: 1, imagePath: '/images/1280x720.jpg' },   // Box 2
        { boxIndex: 2, imagePath: '/images/800x180 01.jpg' }, // Box 3
        { boxIndex: 3, imagePath: '/images/640x360 01.jpg' }, // Box 4
        { boxIndex: 4, imagePath: '/images/1280x720.jpg' },   // Box 5
        { boxIndex: 5, imagePath: '/images/800x180 01.jpg' }  // Box 6
      ];

      const newBoxes = [...boxes];
      
      // Load all images in parallel
      const loadPromises = imageMapping.map(async ({ boxIndex, imagePath }) => {
        try {
          const img = new window.Image();
          img.crossOrigin = 'anonymous';
          
          await new Promise<void>((resolve, reject) => {
            img.onload = () => {
              const canvas = document.createElement('canvas');
              canvas.width = img.width;
              canvas.height = img.height;
              const ctx = canvas.getContext('2d');
              if (ctx) {
                ctx.drawImage(img, 0, 0);
                const imageData = canvas.toDataURL('image/jpeg');
                newBoxes[boxIndex] = {
                  ...newBoxes[boxIndex],
                  image: imageData,
                  imageSize: { width: img.width, height: img.height },
                  fileName: imagePath.split('/').pop() || 'Dubai Logo',
                };
                resolve();
              } else {
                reject(new Error('Canvas context not available'));
              }
            };
            img.onerror = () => reject(new Error(`Failed to load image: ${imagePath}`));
            img.src = imagePath;
          });
        } catch (error) {
          console.error(`Error loading logo for Box ${boxIndex + 1}:`, error);
        }
      });
      
      await Promise.all(loadPromises);
      setBoxes(newBoxes);
    } finally {
      setIsLoadingLogos(false);
    }
  };

  // Check if any box has aspect ratio mismatches
  const hasMismatches = boxes.some(
    (b) => b.image && b.imageSize && !aspectRatioMatches(b.imageSize.width, b.imageSize.height, b.width, b.height)
  );

  const handleToggleReport = () => {
    setShowReport(!showReport);
    if (!showReport) {
      setTimeout(() => {
        reportSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  };

  // Build report boxes data
  const reportBoxes = boxes.map((box, index) => ({
    index,
    width: box.width,
    height: box.height,
    image: box.image,
    imageSize: box.imageSize,
    fileName: box.fileName,
  }));

  return (
    <div
      ref={containerRef}
      style={{
        width: `${100 * widthFraction}vw`,
        minHeight: widthFraction < 1 ? 'auto' : '100vh',
        overflow: showReport ? 'auto' : 'hidden',
        background: backgroundColor,
        position: 'relative',
      }}
    >
      <div
        ref={layoutRef}
        data-layout-ref="dm6-pole17"
        style={{
          width: layoutWidth,
          height: layoutHeight,
          position: 'relative',
          margin: '0 auto',
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
          overflow: 'hidden',
        }}
      >
        {/* Label Text and Date */}
        <div 
          data-date-title-container
          style={{ position: 'absolute', left: 228, top: 150, zIndex: 10 }}
        >
          {/* Date first (on top) */}
          <div style={{ fontSize: 20, fontFamily: 'Arial', fontWeight: 600, color: '#fff', marginBottom: 8 }}>
            {getCurrentDate()}
          </div>
          
          {/* Promo title below date */}
          <div style={{
            fontSize: 20,
            background: '#fff',
            border: '1px solid #ccc',
            padding: '1px 1px',
            paddingBottom: '10px'
          }}>
            {labelText}
          </div>
        </div>


        {/* Boxes */}
        {boxes.map((box, index) => (
          <div key={index} style={{ position: 'relative' }}>
            <div
              className="box-border group"
              style={{
                position: 'absolute',
                width: box.width,
                height: box.height,
                left: box.left,
                top: box.top,
                background: '#fff',
                border: '2px solid #ccc',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                overflow: 'hidden',
                transition: 'all 0.3s ease-in-out',
              }}
              onClick={() => handleBoxClick(index)}
              onDragEnter={e => handleDragEnter(e, index)}
              onDragOver={handleDragOver}
              onDrop={e => handleDrop(e, index)}
            >
              {box.image ? (
                <div className="relative w-full h-full">
                  <Image
                    src={box.image}
                    alt={`Box ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/0 to-black/0 group-hover:from-black/20 group-hover:via-black/10 group-hover:to-black/30 transition-all duration-300" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="bg-white/70 backdrop-blur-xl px-5 py-4 rounded-2xl shadow-2xl border border-white/30 transform -translate-y-2 group-hover:translate-y-0 transition-transform duration-300 text-center max-w-[90%]">
                      {box.fileName && (
                        <div className="text-gray-500 text-xs tracking-wide mb-1.5 truncate uppercase" title={box.fileName}>{box.fileName}</div>
                      )}
                      <div className="text-gray-700 text-sm font-medium mb-1">
                        {box.imageSize ? `${box.imageSize.width} × ${box.imageSize.height}` : 'N/A'}
                        <span className="text-gray-400 mx-1.5">→</span>
                        {box.width} × {box.height}
                      </div>
                      {box.imageSize && (
                        <div className="text-sm mb-2" style={{ color: aspectRatioMatches(box.imageSize.width, box.imageSize.height, box.width, box.height) ? '#059669' : '#dc2626' }}>
                          {calculateAspectRatio(box.imageSize.width, box.imageSize.height)} ({(box.imageSize.width / box.imageSize.height).toFixed(2)})
                          <span className="text-gray-400 mx-1.5">·</span>
                          {calculateAspectRatio(box.width, box.height)} ({(box.width / box.height).toFixed(2)})
                        </div>
                      )}
                      <span className="text-gray-500 font-medium text-xs tracking-wider uppercase">Click to Change</span>
                    </div>
                  </div>
                  {/* Fit to Screen / Actual Size toggle button – only when aspect ratios differ */}
                  {((box.imageSize && !aspectRatioMatches(box.imageSize.width, box.imageSize.height, box.width, box.height)) || fittedBoxes[index]) && (
                    <button
                      className={`fit-to-screen-btn absolute top-2 left-2 z-10 text-white text-xs font-semibold px-2.5 py-1.5 rounded-lg shadow-lg flex items-center gap-1.5 opacity-100 transition-all duration-300 ${fittedBoxes[index] ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-blue-600 hover:bg-blue-700'}`}
                      onClick={(e) => { e.stopPropagation(); handleFitToScreen(index); }}
                      title={fittedBoxes[index] ? 'Restore original image size' : 'Resize image to match box dimensions'}
                    >
                      <svg width={14} height={14} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                        {fittedBoxes[index] ? (
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 9V4.5M9 9H4.5M9 9L3.75 3.75M9 15v4.5M9 15H4.5M9 15l-5.25 5.25M15 9h4.5M15 9V4.5M15 9l5.25-5.25M15 15h4.5M15 15v4.5m0-4.5l5.25 5.25" />
                        ) : (
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                        )}
                      </svg>
                      {fittedBoxes[index] ? 'Actual Size' : 'Fit to Screen'}
                    </button>
                  )}
                  {/* Inside-box info bar */}
                  {showInfoBars && box.imageSize && (
                    <div
                      className="image-size-info absolute bottom-0 left-0 right-0 z-10 pointer-events-none"
                      style={{
                        fontSize: 12,
                        color: '#f0f0f0',
                        background: 'linear-gradient(to top, rgba(0,0,0,0.6), rgba(0,0,0,0.35))',
                        backdropFilter: 'blur(8px)',
                        WebkitBackdropFilter: 'blur(8px)',
                        padding: '5px 10px',
                        lineHeight: 1.7,
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span>Box: {box.width}×{box.height}</span>
                        <span>Image: {box.imageSize.width}×{box.imageSize.height}</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: aspectRatioMatches(box.imageSize.width, box.imageSize.height, box.width, box.height) ? '#4ade80' : '#f87171' }}>
                        <span>Box Aspect Ratio: {calculateAspectRatio(box.width, box.height)} ({(box.width / box.height).toFixed(2)})</span>
                        <span>Image Aspect Ratio: {calculateAspectRatio(box.imageSize.width, box.imageSize.height)} ({(box.imageSize.width / box.imageSize.height).toFixed(2)})</span>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="relative w-full h-full flex items-center justify-center">
                  <div className="text-center text-gray-500 group-hover:text-gray-700 transition-colors duration-300 w-full">
                    <div className="font-bold text-base mb-2" style={{marginTop: 8}}>
                      Box {index + 1}
                    </div>
                    <div className="text-xl text-gray-400 mb-1 font-semibold">
                      {box.width} × {box.height}
                    </div>
                    <div className="font-bold text-2xl mb-2 transform group-hover:scale-110 transition-transform duration-300">
                      Drag & Drop
                    </div>
                    <div className="text-lg transform group-hover:scale-105 transition-transform duration-300">
                      or Click to Import
                    </div>
                    <div className="text-sm mt-4 transform group-hover:scale-105 transition-transform duration-300">
                      [Placeholder]
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-b from-blue-500/0 via-blue-500/0 to-blue-500/0 group-hover:from-blue-500/10 group-hover:via-blue-500/5 group-hover:to-blue-500/10 transition-all duration-300" />
                </div>
              )}
              {/* Persistent aspect ratio warning badge */}
              {box.image && box.imageSize && !aspectRatioMatches(box.imageSize.width, box.imageSize.height, box.width, box.height) && (
                <div className="aspect-ratio-badge absolute top-2 right-2 z-10 bg-red-600 text-white text-xs font-bold px-2.5 py-1.5 rounded-lg shadow-lg flex items-center gap-1.5 pointer-events-none">
                  <svg width={14} height={14} fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4.5c-.77-.833-2.694-.833-3.464 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                  Aspect Ratio Mismatch
                </div>
              )}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-blue-500 group-hover:shadow-[0_0_20px_rgba(59,130,246,0.6)] transition-all duration-300" />
            </div>
          </div>
        ))}
        <input
          type="file"
          ref={fileInputRef}
          className="hidden"
          accept="image/*"
          onChange={handleFileChange}
        />
        {/* Controls Overlayed at Bottom Center - Improved UI/UX */}
        <div
          className="controls-overlay"
          style={{ 
            position: 'absolute', 
            left: '50%', 
            bottom: 20,
            transform: 'translateX(-50%)', 
            zIndex: 20, 
            background: 'rgba(30, 41, 59, 0.95)', 
            borderRadius: 16, 
            boxShadow: '0 4px 20px rgba(0,0,0,0.3)', 
            padding: '20px 24px', 
            display: 'flex', 
            alignItems: 'center', 
            gap: 16, 
            flexWrap: 'wrap', 
            width: '700px',
            border: '1px solid rgba(255,255,255,0.1)'
          }}
        >
          {/* First row - Title and BG Color */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, width: '100%', marginBottom: 8 }}>
            {/* Promo Title */}
            <div style={{ display: 'flex', flexDirection: 'column', flex: 1, position: 'relative' }}>
              <label htmlFor="labelText" style={{ fontSize: 14, marginBottom: 6, color: '#ffffff', fontWeight: 600, letterSpacing: '0.5px' }}>
                Promo Title:
              </label>
              <input
                id="labelText"
                type="text"
                value={labelText}
                onChange={e => setLabelText(e.target.value)}
                placeholder="Enter promo title"
                title="Enter the Promo title"
                style={{ 
                  padding: '10px 14px', 
                  border: '1px solid rgba(255,255,255,0.2)', 
                  borderRadius: 8, 
                  fontSize: 15,
                  background: 'rgba(255,255,255,0.1)',
                  color: '#ffffff',
                  outline: 'none',
                  transition: 'all 0.2s'
                }}
                onFocus={(e) => {
                  e.target.style.border = '1px solid rgba(59, 130, 246, 0.5)';
                  e.target.style.background = 'rgba(255,255,255,0.15)';
                }}
                onBlur={(e) => {
                  e.target.style.border = '1px solid rgba(255,255,255,0.2)';
                  e.target.style.background = 'rgba(255,255,255,0.1)';
                }}
              />
            </div>
            
            {/* Background Color */}
            <div style={{ display: 'flex', flexDirection: 'column', width: '85px', position: 'relative' }}>
              <label htmlFor="backgroundColor" style={{ fontSize: 14, marginBottom: 6, color: '#ffffff', fontWeight: 600, letterSpacing: '0.5px' }}>
                BG Color:
              </label>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <input
                  id="backgroundColor"
                  type="color"
                  value={backgroundColor}
                  onChange={e => setBackgroundColor(e.target.value)}
                  title="Select the background color for the entire layout"
                  style={{ 
                    width: 48, 
                    height: 48, 
                    borderRadius: 8, 
                    cursor: 'pointer',
                    border: '2px solid rgba(255,255,255,0.2)',
                    background: 'transparent'
                  }}
                />
              </div>
            </div>
          </div>
          
          {/* Second row - Load Dubai Logos button with preview */}
          <div style={{ display: 'flex', flexDirection: 'column', width: '100%', marginBottom: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
              <button
                onClick={handleLoadDubaiLogos}
                disabled={isLoadingLogos}
                title="Load Dubai Logos into all boxes"
                style={{ 
                  padding: '12px 24px', 
                  background: isLoadingLogos ? '#9ca3af' : '#3b82f6', 
                  color: '#ffffff', 
                  borderRadius: 8, 
                  border: 'none', 
                  fontWeight: 600, 
                  fontSize: 16, 
                  cursor: isLoadingLogos ? 'not-allowed' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 10,
                  transition: 'all 0.2s',
                  boxShadow: '0 2px 8px rgba(59, 130, 246, 0.3)',
                  flex: 1,
                  opacity: isLoadingLogos ? 0.7 : 1
                }}
                onMouseEnter={(e) => {
                  if (!isLoadingLogos) {
                    e.currentTarget.style.background = '#2563eb';
                    e.currentTarget.style.transform = 'translateY(-1px)';
                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(59, 130, 246, 0.4)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isLoadingLogos) {
                    e.currentTarget.style.background = '#3b82f6';
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 2px 8px rgba(59, 130, 246, 0.3)';
                  }
                }}
              >
                {isLoadingLogos ? (
                  <>
                    <svg className="animate-spin" width={22} height={22} fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Loading...
                  </>
                ) : (
                  <>
                    <svg width={22} height={22} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    Load Dubai Logos
                  </>
                )}
              </button>
              {/* Preview image */}
              <div 
                style={{
                  width: 100,
                  height: 50,
                  borderRadius: 8,
                  overflow: 'hidden',
                  border: '2px solid rgba(255,255,255,0.2)',
                  flexShrink: 0
                }}
                title="Dubai Logo Preview"
              >
                <Image
                  src="/images/640x360 01.jpg"
                  alt="Dubai Logo Preview"
                  width={100}
                  height={50}
                  style={{ objectFit: 'cover', width: '100%', height: '100%' }}
                />
              </div>
            </div>
          </div>
          
          {/* Info Bar Toggle */}
          <div style={{ display: 'flex', alignItems: 'center', width: '100%', justifyContent: 'center' }}>
            <button
              onClick={() => setShowInfoBars(prev => !prev)}
              title={showInfoBars ? 'Hide resolution info bars' : 'Show resolution info bars'}
              style={{
                padding: '8px 20px',
                background: showInfoBars ? 'rgba(55, 65, 81, 0.9)' : 'rgba(255,255,255,0.15)',
                color: '#ffffff',
                borderRadius: 8,
                border: showInfoBars ? 'none' : '1px solid rgba(255,255,255,0.3)',
                fontWeight: 500,
                fontSize: 14,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                transition: 'all 0.2s',
                width: '100%',
                justifyContent: 'center',
              }}
            >
              <svg width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                {showInfoBars ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178zM15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                )}
              </svg>
              {showInfoBars ? 'Hide Info Bars' : 'Show Info Bars'}
            </button>
          </div>

          {/* Third row - Capture Image and Resolution Report buttons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, width: '100%', justifyContent: 'center' }}>
            <button
              onClick={handleCaptureImage}
              disabled={isCapturing}
              title="Capture the current layout as a JPG image file"
              style={{ 
                padding: '10px 22px', 
                background: isCapturing ? '#9ca3af' : '#3b82f6', 
                color: '#ffffff', 
                borderRadius: 8, 
                border: 'none', 
                fontWeight: 600, 
                fontSize: 15, 
                cursor: isCapturing ? 'not-allowed' : 'pointer', 
                display: 'flex', 
                alignItems: 'center', 
                gap: 8,
                transition: 'all 0.2s',
                boxShadow: '0 2px 8px rgba(59, 130, 246, 0.3)',
                opacity: isCapturing ? 0.7 : 1
              }}
              onMouseEnter={(e) => {
                if (!isCapturing) {
                  e.currentTarget.style.background = '#2563eb';
                  e.currentTarget.style.transform = 'translateY(-1px)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(59, 130, 246, 0.4)';
                }
              }}
              onMouseLeave={(e) => {
                if (!isCapturing) {
                  e.currentTarget.style.background = '#3b82f6';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 2px 8px rgba(59, 130, 246, 0.3)';
                }
              }}
            >
              {isCapturing ? (
                <>
                  <svg className="animate-spin" width={22} height={22} fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Capturing...
                </>
              ) : (
                <>
                  <svg width={22} height={22} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Capture Image
                </>
              )}
            </button>

            {/* Resolution Report Button */}
            {hasMismatches && (
              <button
                onClick={handleToggleReport}
                title="View resolution mismatch report to share with client"
                style={{
                  padding: '10px 22px',
                  background: showReport ? '#b91c1c' : '#dc2626',
                  color: '#ffffff',
                  borderRadius: 8,
                  border: 'none',
                  fontWeight: 600,
                  fontSize: 15,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  transition: 'all 0.2s',
                  boxShadow: '0 2px 8px rgba(220, 38, 38, 0.3)',
                  position: 'relative',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#991b1b';
                  e.currentTarget.style.transform = 'translateY(-1px)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(220, 38, 38, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = showReport ? '#b91c1c' : '#dc2626';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 2px 8px rgba(220, 38, 38, 0.3)';
                }}
              >
                <svg width={22} height={22} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4.5c-.77-.833-2.694-.833-3.464 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
                {showReport ? 'Hide Report' : 'Resolution Report'}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Resolution Report Section */}
      {showReport && (
        <div
          ref={reportSectionRef}
          style={{
            width: '100%',
            paddingTop: Math.max(layoutHeight * scale - layoutHeight + 20, 20),
          }}
        >
          <ResolutionReport
            boxes={reportBoxes}
            promoTitle={labelText}
          />
        </div>
      )}
    </div>
  );
}