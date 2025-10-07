declare module 'file-saver' {
  //Blob= un'interfaccia standard del web (fa parte delle Web APIs che TypeScript tipizza) 
  export function saveAs(data: Blob | File | string, filename?: string, options?: unknown): void;
}

