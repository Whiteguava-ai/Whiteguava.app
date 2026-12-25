/** Kept under the 4.5 MB request limit of the host. */
export const RESUME_MAX = 4 * 1024 * 1024;
export const RESUME_TYPES: Record<string, string> = {
  pdf: 'application/pdf',
  doc: 'application/msword',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
};
export const extensionOf = (name: string) => name.toLowerCase().match(/\.([a-z]+)$/)?.[1] ?? '';

export function resumeProblem(f: { name: string; size: number }): string {
  if (!(extensionOf(f.name) in RESUME_TYPES)) return 'Please add your resume as a PDF or Word file.';
  if (!f.size) return 'That file is empty. Please choose another one.';
  if (f.size > RESUME_MAX) return 'That file is over 4 MB. Please save a smaller copy.';
  return '';
}

/** The first bytes must match the file's name, so a renamed program is refused. */
export function looksRight(ext: string, b: Uint8Array): boolean {
  const starts = (...x: number[]) => x.every((v, i) => b[i] === v);
  if (ext === 'pdf') return starts(0x25, 0x50, 0x44, 0x46);
  if (ext === 'docx') return starts(0x50, 0x4b, 0x03, 0x04);
  return ext === 'doc' && starts(0xd0, 0xcf, 0x11, 0xe0);
}
