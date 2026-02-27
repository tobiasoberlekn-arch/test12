// Liefert einen ISO-8601 Zeitstempel (UTC),
// der sich gut für Logs, API-Responses und persistente Zeitangaben eignet.
export function nowIso(): string {
  return new Date().toISOString();
}

// Runtime-Guard für Werte, die laut Logik vorhanden sein müssen.
// Diese Hilfsfunktion reduziert wiederholte Null/Undefined-Prüfungen
// und schärft gleichzeitig den TypeScript-Typ für den Rückgabewert.
export function assertDefined<T>(value: T | undefined | null, message: string): T {
  // Falls der Wert fehlt, wird mit einer klaren Fehlermeldung abgebrochen,
  // um Fehler früh zu erkennen statt später schwer auffindbare Folgefehler zu erzeugen.
  if (value === undefined || value === null) {
    throw new Error(message);
  }

  // Nach erfolgreicher Prüfung kann der Wert typsicher verwendet werden.
  return value;
}
