# ERD - Backend

Descripción: Diagrama ER (Mermaid) que muestra las entidades persistidas en la aplicación.

```mermaid
erDiagram
    USERS {
      ObjectId _id PK
      string email "unique, required"
      string password "required (hashed)"
      string name
      datetime createdAt
      datetime updatedAt
    }

    %% Nota: La aplicación consume la Cat API pero no persiste entidades de la API en la DB.
```

Archivo generado a partir del modelo `src/models/user.ts`.
