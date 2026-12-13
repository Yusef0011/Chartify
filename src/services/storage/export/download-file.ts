
export function downloadFile(
    content: string,
    filename: string,
    mimeType = "application/json"
  ): void {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
  
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = filename;
  
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
  
    URL.revokeObjectURL(url);
  }
  