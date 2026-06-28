export const fadeUpProps = {
  initial: { opacity: 0, y: 60, filter: "blur(4px)" },
  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 1, ease: [0.16, 1, 0.3, 1] as const }
};
