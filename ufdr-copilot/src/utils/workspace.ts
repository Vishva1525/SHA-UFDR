export function loadNotes(): Array<{
  id: number;
  text: string;
  created: string;
}> {
  try { 
    return JSON.parse(localStorage.getItem("ufdr_notes") || "[]"); 
  }
  catch { 
    return []; 
  }
}

export function saveNotes(notes: Array<{
  id: number;
  text: string;
  created: string;
}>) {
  localStorage.setItem("ufdr_notes", JSON.stringify(notes));
}
