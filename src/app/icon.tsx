import { ImageResponse } from 'next/og';
 
export const runtime = 'edge';
export const size = { width: 32, height: 32 };
export const contentType = 'image/png';
 
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#ffffff',
          borderRadius: '50%',
          border: '2.5px solid #1e293b',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div 
          style={{ 
            position: 'absolute', 
            left: 0, 
            width: '50%', 
            height: '100%', 
            background: '#ea580c'
          }} 
        />
        <div 
          style={{ 
            position: 'absolute', 
            right: 0, 
            width: '50%', 
            height: '100%', 
            background: '#1e293b'
          }} 
        />
        
        <div 
          style={{ 
            width: '16px', 
            height: '16px', 
            background: '#ffffff', 
            borderRadius: '50%', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center' 
          }}
        >
           <div 
            style={{ 
              width: '3px', 
              height: '8px', 
              background: '#1e293b', 
              borderRadius: '4px' 
            }} 
          />
        </div>
      </div>
    ),
    { ...size }
  );
}
