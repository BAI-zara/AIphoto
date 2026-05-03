export type AgeTarget = 20 | 40 | 60 | 80;

type TransformResponse = {
  url?: string;
  imageUrl?: string;
};

const MAX_MOCK_DELAY_MS = 1400;

export async function generateAgeTransform(
  file: File,
  targetAge: AgeTarget
) {
  const form = new FormData();
  form.append("image", file);
  form.append("target_age", String(targetAge));

  const endpoint =
    process.env.NEXT_PUBLIC_AGE_API_URL || "/api/age-transform";

  if (!process.env.NEXT_PUBLIC_AGE_API_URL) {
    await delay(MAX_MOCK_DELAY_MS);
    return createMockAgePreview(file, targetAge);
  }

  const res = await fetch(endpoint, {
    method: "POST",
    body: form
  });

  if (!res.ok) {
    throw new Error("Generation failed");
  }

  const data = (await res.json()) as TransformResponse;
  const resultUrl = data.url || data.imageUrl;

  if (!resultUrl) {
    throw new Error("Generation failed");
  }

  return resultUrl;
}

export function readImagePreview(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

async function createMockAgePreview(file: File, targetAge: AgeTarget) {
  const source = await readImagePreview(file);
  const image = await loadImage(source);
  const canvas = document.createElement("canvas");
  const size = 1024;
  canvas.width = size;
  canvas.height = size;

  const context = canvas.getContext("2d");
  if (!context) {
    throw new Error("Generation failed");
  }

  const crop = getCenterCrop(image.width, image.height);
  context.fillStyle = "#f8fafc";
  context.fillRect(0, 0, size, size);
  context.filter = getAgeFilter(targetAge);
  context.drawImage(
    image,
    crop.x,
    crop.y,
    crop.width,
    crop.height,
    0,
    0,
    size,
    size
  );
  context.filter = "none";

  applyAgeOverlay(context, size, targetAge);
  applyWatermark(context, size, targetAge);

  return canvas.toDataURL("image/jpeg", 0.9);
}

function getCenterCrop(width: number, height: number) {
  const side = Math.min(width, height);
  return {
    x: Math.max(0, (width - side) / 2),
    y: Math.max(0, (height - side) / 2),
    width: side,
    height: side
  };
}

function getAgeFilter(targetAge: AgeTarget) {
  const filters: Record<AgeTarget, string> = {
    20: "brightness(1.06) saturate(1.08) contrast(1.02)",
    40: "brightness(0.99) saturate(0.96) contrast(1.05)",
    60: "grayscale(0.22) sepia(0.14) brightness(0.96) contrast(1.08)",
    80: "grayscale(0.42) sepia(0.22) brightness(0.92) contrast(1.12)"
  };

  return filters[targetAge];
}

function applyAgeOverlay(
  context: CanvasRenderingContext2D,
  size: number,
  targetAge: AgeTarget
) {
  const overlayOpacity: Record<AgeTarget, number> = {
    20: 0.06,
    40: 0.1,
    60: 0.14,
    80: 0.2
  };
  const gradient = context.createLinearGradient(0, 0, size, size);
  gradient.addColorStop(0, `rgba(99, 102, 241, ${overlayOpacity[targetAge]})`);
  gradient.addColorStop(0.48, "rgba(255, 255, 255, 0)");
  gradient.addColorStop(1, `rgba(15, 23, 42, ${overlayOpacity[targetAge]})`);
  context.fillStyle = gradient;
  context.fillRect(0, 0, size, size);

  if (targetAge >= 60) {
    context.save();
    context.globalAlpha = targetAge === 80 ? 0.2 : 0.12;
    context.strokeStyle = "#0f172a";
    context.lineWidth = 5;
    context.lineCap = "round";
    drawLine(context, 330, 378, 466, 368);
    drawLine(context, 558, 370, 696, 382);
    drawLine(context, 405, 625, 618, 632);
    drawLine(context, 376, 697, 662, 705);
    context.restore();
  }
}

function applyWatermark(
  context: CanvasRenderingContext2D,
  size: number,
  targetAge: AgeTarget
) {
  context.save();
  context.fillStyle = "rgba(15, 23, 42, 0.68)";
  roundRect(context, 36, 36, 330, 62, 31);
  context.fill();
  context.fillStyle = "#ffffff";
  context.font = "700 28px Inter, Arial, sans-serif";
  context.fillText("AI-generated preview", 64, 76);

  context.fillStyle = "rgba(255, 255, 255, 0.88)";
  roundRect(context, size - 184, 36, 148, 62, 31);
  context.fill();
  context.fillStyle = "#0f172a";
  context.font = "800 28px Inter, Arial, sans-serif";
  context.fillText(`Age ${targetAge}`, size - 156, 76);
  context.restore();
}

function roundRect(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number
) {
  context.beginPath();
  context.moveTo(x + radius, y);
  context.arcTo(x + width, y, x + width, y + height, radius);
  context.arcTo(x + width, y + height, x, y + height, radius);
  context.arcTo(x, y + height, x, y, radius);
  context.arcTo(x, y, x + width, y, radius);
  context.closePath();
}

function drawLine(
  context: CanvasRenderingContext2D,
  startX: number,
  startY: number,
  endX: number,
  endY: number
) {
  context.beginPath();
  context.moveTo(startX, startY);
  context.quadraticCurveTo(
    (startX + endX) / 2,
    startY - 18,
    endX,
    endY
  );
  context.stroke();
}

function loadImage(source: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("Generation failed"));
    image.src = source;
  });
}

function delay(ms: number) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}
