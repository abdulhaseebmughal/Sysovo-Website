"use client"
import { useEffect, useRef, useCallback } from 'react';

const CustomCursor = () => {
    const arrowRef = useRef<SVGSVGElement>(null);
    const rafRef = useRef<number | undefined>(undefined);

    const updateCursor = useCallback((e: MouseEvent) => {
        const arrow = arrowRef.current;
        if (!arrow) return;

        // Cancel previous animation frame
        if (rafRef.current) {
            cancelAnimationFrame(rafRef.current);
        }

        const target = e.target as HTMLElement;
        const isHovering =
            target.tagName === 'A' ||
            target.tagName === 'BUTTON' ||
            target.tagName === 'INPUT' ||
            target.tagName === 'TEXTAREA' ||
            !!(target.closest('a')) ||
            !!(target.closest('button')) ||
            target.classList.contains('clickable');

        arrow.style.display = isHovering ? 'none' : 'block';

        if (!isHovering) {
            rafRef.current = requestAnimationFrame(() => {
                arrow.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
            });
        }
    }, []);

    useEffect(() => {
        window.addEventListener('mousemove', updateCursor, { passive: true });

        return () => {
            window.removeEventListener('mousemove', updateCursor);
            if (rafRef.current) {
                cancelAnimationFrame(rafRef.current);
            }
        };
    }, [updateCursor]);

    return (
        <>
            <svg
                ref={arrowRef}
                style={{
                    position: 'fixed',
                    left: 0,
                    top: 0,
                    pointerEvents: 'none',
                    zIndex: 9999,
                    width: '24px',
                    height: '24px',
                    willChange: 'transform',
                }}
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
            >
                <path
                    d="M3 3L10.07 19.97L12.58 12.58L19.97 10.07L3 3Z"
                    fill="#000000"
                    stroke="#FFFFFF"
                    strokeWidth="1"
                    strokeLinejoin="round"
                />
            </svg>

            <style jsx global>{`
                * {
                    cursor: none !important;
                }

                a, button, input, textarea, .clickable, a *, button * {
                    cursor: pointer !important;
                }
            `}</style>
        </>
    );
};

export default CustomCursor;
