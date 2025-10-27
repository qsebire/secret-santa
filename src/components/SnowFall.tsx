// components/Snowfall.tsx
'use client';
import { useEffect } from 'react';

export default function Snowfall() {
    useEffect(() => {
        const canvas = document.createElement('canvas');
        canvas.style.position = 'fixed';
        canvas.style.top = '0';
        canvas.style.left = '0';
        canvas.style.pointerEvents = 'none';
        canvas.style.width = '100%';
        canvas.style.height = '100%';
        canvas.style.zIndex = '0';
        canvas.style.filter = 'blur(2px)';
        document.body.appendChild(canvas);

        const ctx = canvas.getContext('2d')!;
        const flakes: { x: number; y: number; r: number; d: number }[] = [];
        const numFlakes = 80; // Number of flakes

        let width = (canvas.width = window.innerWidth);
        let height = (canvas.height = window.innerHeight);

        for (let i = 0; i < numFlakes; i++) {
            flakes.push({
                x: Math.random() * width,
                y: Math.random() * height,
                r: Math.random() * 8 + 4, // Size between 3 and 8 px
                d: Math.random() * numFlakes,
            });
        }

        function draw() {
            ctx.clearRect(0, 0, width, height);
            ctx.fillStyle = 'rgba(255, 255, 255, 0.1)'; // Color and opicity of flakes
            ctx.beginPath();
            for (let i = 0; i < numFlakes; i++) {
                const f = flakes[i];
                ctx.moveTo(f.x, f.y);
                ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2, true);
            }
            ctx.fill();
            update();
        }

        let angle = 10; // Flakes movement
        function update() {
            angle += 0.005; // Manage variation speed
            for (let i = 0; i < numFlakes; i++) {
                const f = flakes[i];
                f.y += (Math.cos(angle + f.d) + 1 + f.r / 2) * 0.3; // Manage vertical speed
                f.x += Math.sin(angle) * 1; // Manage horizontal speed

                if (f.y > height) {
                    flakes[i] = {
                        x: Math.random() * width,
                        y: 0,
                        r: f.r,
                        d: f.d,
                    };
                }
            }
        }

        function loop() {
            draw();
            requestAnimationFrame(loop);
        }

        loop();

        const resize = () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        };
        window.addEventListener('resize', resize);

        return () => {
            window.removeEventListener('resize', resize);
            document.body.removeChild(canvas);
        };
    }, []);

    return null;
}
