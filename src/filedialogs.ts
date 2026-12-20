export function openFileDialog({ accept = "*", multiple = false }): Promise<File | File[]> | null {
    return new Promise((resolve) => {
        const input = document.createElement("input") as HTMLInputElement;
        input.type = "file";
        input.accept = accept;
        input.multiple = multiple;
        input.onchange = () => {
            if (input.files) {
                resolve(multiple ? Array.from(input.files) : input.files[0]);
            }
        };
        input.click();
    });
}

export async function saveFileDialog(
    content: string | Blob,
    suggestedName: string,
    mimeType = "text/plain",
    extension = ".nm",
): Promise<void> {
    const blob = content instanceof Blob ? content : new Blob([content], {
        type: mimeType,
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a") as HTMLAnchorElement;
    a.href = url;
    a.download = suggestedName + extension;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 200);
}
