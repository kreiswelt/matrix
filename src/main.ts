import "./style.css";

const getFontMetric = (
  context: CanvasRenderingContext2D,
  maxWidth: number,
  maxHeight: number,
  font = '16px monospace'
): { maxChars: number, maxLines: number, charWidth: number, glyphHeight: number } => {
  context.font = font;
  const metrics = context.measureText("Mg");
  const charWidth = metrics.width;
  const glyphHeight = metrics.fontBoundingBoxAscent + metrics.fontBoundingBoxDescent;
  return {
    maxChars: Math.ceil(maxWidth / charWidth),
    maxLines: Math.floor(maxHeight / glyphHeight),
    charWidth,
    glyphHeight,
  }
};

const matrix = (context: CanvasRenderingContext2D) => {
  const y: number[] = [];
  let word = "The quick brown fox jumps over the lazy dog 0123456789";
  word = word.split(" ").join("");
  context.font = "32px monospace";
  const metric = getFontMetric(
    context,
    canvas.clientWidth,
    canvas.clientHeight,
    context.font
  );

  for (let i = 0; i < metric.maxChars; i++) y[i] = 0;
  setInterval(function () {
    context.fillStyle = "rgba(0, 0, 0, 0.1)";
    context.fillRect(0, 0, canvas.clientWidth, canvas.clientHeight);

    context.fillStyle = "lime";
    for (let i = 0; i < metric.maxChars; i++) {
      const number = Math.floor(Math.random() * 100 % word.length);
      context.fillText(word[number], i * metric.charWidth, y[i]);
      y[i] += metric.glyphHeight;

      if (y[i] > 530 && Math.random() > .95) {
        y[i] = 0;
      }
    }
  }, 100);
};

const canvas = document.getElementById("canvas") as HTMLCanvasElement;
const context = canvas?.getContext("2d");

if (context) {
  const resizeCanvas = () => {
    const dpr = window.devicePixelRatio || 1;
    const width = Math.max(1, Math.round(canvas.clientWidth * dpr));
    const height = Math.max(1, Math.round(canvas.clientHeight * dpr));

    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      matrix(context);
    }
  };

  const observer = new ResizeObserver(resizeCanvas);
  observer.observe(canvas);
}

