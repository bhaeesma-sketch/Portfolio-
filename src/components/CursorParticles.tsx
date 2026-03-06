import { useEffect, useRef } from "react";

const CursorParticles = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const particles: {
            x: number;
            y: number;
            vx: number;
            vy: number;
            life: number;
            maxLife: number;
            size: number;
            hue: number;
        }[] = [];

        let mouseX = 0;
        let mouseY = 0;
        let isMoving = false;
        let moveTimeout: ReturnType<typeof setTimeout>;

        const onMouseMove = (e: MouseEvent) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            isMoving = true;
            clearTimeout(moveTimeout);
            moveTimeout = setTimeout(() => {
                isMoving = false;
            }, 100);

            // Spawn particles
            for (let i = 0; i < 2; i++) {
                particles.push({
                    x: mouseX,
                    y: mouseY,
                    vx: (Math.random() - 0.5) * 2,
                    vy: (Math.random() - 0.5) * 2,
                    life: 0,
                    maxLife: 30 + Math.random() * 20,
                    size: 2 + Math.random() * 3,
                    hue: 260 + Math.random() * 30, // purple range
                });
            }
        };

        const onResize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            for (let i = particles.length - 1; i >= 0; i--) {
                const p = particles[i];
                p.x += p.vx;
                p.y += p.vy;
                p.life++;
                p.vy += 0.02; // slight gravity

                const alpha = 1 - p.life / p.maxLife;
                const size = p.size * alpha;

                ctx.beginPath();
                ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
                ctx.fillStyle = `hsla(${p.hue}, 70%, 70%, ${alpha * 0.6})`;
                ctx.fill();

                if (p.life >= p.maxLife) {
                    particles.splice(i, 1);
                }
            }

            // Limit particles
            if (particles.length > 80) {
                particles.splice(0, particles.length - 80);
            }

            requestAnimationFrame(animate);
        };

        window.addEventListener("mousemove", onMouseMove);
        window.addEventListener("resize", onResize);
        animate();

        return () => {
            window.removeEventListener("mousemove", onMouseMove);
            window.removeEventListener("resize", onResize);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                width: "100vw",
                height: "100vh",
                pointerEvents: "none",
                zIndex: 99999999,
            }}
        />
    );
};

export default CursorParticles;
