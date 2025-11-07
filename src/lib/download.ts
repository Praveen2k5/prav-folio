export async function downloadFile(url: string, filename?: string): Promise<void> {
  // Attempt to fetch the file and download via blob for better cross-browser behavior
  const res = await fetch(url, { method: "GET" });
  if (!res.ok) {
    throw new Error(`Failed to fetch file (${res.status})`);
  }
  const blob = await res.blob();
  const blobUrl = URL.createObjectURL(blob);
  try {
    const a = document.createElement("a");
    a.href = blobUrl;
    if (filename) a.download = filename;
    a.rel = "noopener";
    document.body.appendChild(a);
    a.click();
    a.remove();
  } finally {
    URL.revokeObjectURL(blobUrl);
  }
}

export function getResumeUrl(): string {
  // Allow override via env; otherwise expect /resume.pdf in public/
  const fromEnv = (import.meta as any)?.env?.VITE_RESUME_URL as string | undefined;
  return fromEnv || "/praveen_cv.pdf";
}