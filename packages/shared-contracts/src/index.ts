// Standardisierte Antwort des Health-Endpunkts.
// Dieser Vertrag wird von Backend und Frontend gemeinsam verwendet,
// damit beide Seiten denselben Typ erwarten.
export interface HealthResponse {
  // Status wird hier bewusst auf den Literalwert `ok` eingeschränkt,
  // um den minimalen, klaren Health-Case abzubilden.
  status: 'ok';
  // Name des Services, der den Health-Status liefert.
  service: string;
  // Zeitpunkt der Antworterzeugung als ISO-String.
  timestamp: string;
}

// Gemeinsames User-Datenmodell für API und UI.
export interface User {
  // Technische, eindeutige ID.
  id: string;
  // E-Mail-Adresse des Users.
  email: string;
  // Anzeigename des Users.
  name: string;
}

// Eingabevertrag für das Erstellen eines Users.
// Enthält nur Felder, die der Client senden darf.
export interface CreateUserRequest {
  email: string;
  name: string;
}

// Eingabevertrag für einen einfachen Login-Request.
// Für dieses Starterprojekt verwenden wir E-Mail + Passwort.
export interface LoginRequest {
  email: string;
  password: string;
}

// Standardisierte Auth-Antwort für erfolgreiche Login-Vorgänge.
export interface AuthSession {
  token: string;
  expiresAt: string;
  user: User;
}

// Inhalt des signierten JWT-Payloads.
export interface AuthTokenPayload {
  sub: string;
  email: string;
  name: string;
}
