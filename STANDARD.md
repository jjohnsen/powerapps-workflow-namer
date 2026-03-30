#
They say naming things is the most diffuclut 
Blah blah bla naming is important it allows us to x, y,z. This was espesialiy something we saw with the rise of the new admin interface (maker.powerapps.com) and power automate, as the workflows was no longer accessable directly under the entity.

My main source for inspriation has been https with xxxx.

The basic format is as follows: `Primary Entity|Trigger(Context): Description`

The components:

1. **Primary Entity:** Display name of the main table. Usually the triggering table for a flow, or the entity for a process. Pipe (|) is used as separator.
    * Use `Global` if the logic in not tied to a spesific table
2. **Trigger:** How the flow is triggered
    * For Dataverse triggers:
      *`C(...)` = Create    
      *`U(...)` = Update    
      *`CU(...)` = Create or Update
      *`D(...)` = Delete
  

Her er den oppdaterte navnestandarden.

Jeg har strammet inn reglene for **Child Flows** (alt må nå ha prefiks) og formalisert syntaksen i **parentesene** (forskjellen på endring og filter), slik vi diskuterte.

---

# Navnestandard og Utviklerguide v2.0
**For Dataverse: Modern Flows, Classic Workflows og Business Rules**

Denne standarden er utformet for å sikre at logikk sorteres logisk i løsninger, er lett å scanne visuelt, og gir presis informasjon om *når* og *hvorfor* noe kjører uten at man må åpne komponenten.

---

## 1. Hovedformat

Alle prosesser (unntatt Business Rules) skal følge dette formatet:

`Primærenhet|Trigger(Kontekst): Beskrivelse`

### Komponenter
1.  **Primærenhet:** Navnet på tabellen. Skal være **rent** (ingen parenteser/filtre her).
    *   Bruk `Global` dersom logikken er generell og ikke hører til en spesifikk tabell.
2.  **Trigger/Flagg:** Koden for hva som starter logikken (f.eks. `CU`, `RT>C`, `Every`).
3.  **Kontekst `(...)`:** Spesifiserer felter eller betingelser. Se eget punkt om syntaks.
4.  **Beskrivelse:** Kort forklaring av funksjon.

---

## 2. Syntaks for Kontekst `(...)`

Det er nå et formelt skille på hvordan innholdet i parentesen skal skrives for å skille mellom *endringer* og *betingelser*:

*   **Komma `,` (Endringstrigger):** Brukes når flyten trigger ved *endring* av feltene.
    *   Eks: `(Startdato, Sluttdato)` betyr "Kjør når en av disse endres".
*   **Likhetstegn `=` (Filter/Betingelse):** Brukes når flyten kun kjører ved en spesifikk *verdi*.
    *   Eks: `(Status=Inaktiv)` betyr "Kjør kun hvis Status er Inaktiv".
*   **Kombinasjon:**
    *   Eks: `(Status=Ny, Tildelt til)` betyr "Kjør hvis Status er 'Ny' ELLER 'Tildelt til' endres".

---

## 3. Modern Flow (Power Automate)

### A. Dataverse Trigger (Data)
Bruk bokstavkoder for operasjoner, sortert **CRUDA** (Create, Read, Update, Delete, Assign).

**Format:** `Enhet|Operasjon(Kontekst): Beskrivelse`

*   **Create:** `Ordre|C: Opprettlinjer`
*   **Update:** `Avtale|U(Startdato, Sluttdato): Valider periode`
*   **Create & Update:** `Hentebestilling|CU(Status=Godkjent): Lås post`
*   **Delete:** `Kontakt|D: Rydd opp relaterte poster`

### B. Scheduled Trigger (Tid)
**Format:** `Enhet|Every(Frekvens): Beskrivelse`

*   **Tabellspesifikk:** `Sertifisering|Every(Day): Deaktiver utløpte`
*   **System/Global:** `Global|Every(Day at 23:00): Nullstill tellere`

### C. Child Flows
Alle Child Flows skal ha et prefiks. Hvis de er generelle, bruk `Global`. "Løse" navn uten pipe `|` er ikke lenger tillatt.

**Format:** `Enhet|Child(Input): Beskrivelse`

*   **Entitets-spesifikk:** `Sak|Child(KundeID): Beregn ansiennitet`
*   **Generell/Global:** `Global|Child(JSON): Send feilmelding til Teams`

### D. HTTP Trigger
**Format:** `Enhet|HTTP(Metode/Endepunkt): Beskrivelse`

*   **Eksempel:** `Avtale|HTTP(Scrive Callback): Signering fullført`

---

## 4. Classic Workflow (Prosesser)

Disse krever et **Flagg** før operasjonen for å indikere kjøremodus.

**Format:** `Enhet|Flagg>Operasjon(Felt): Beskrivelse`

### Flagg-koder:
*   **RT>** (Real Time / Synkron) – *Stopper brukeren ved feil.*
*   **OD>** (On Demand / Manuell) – *Kjøres av brukeren.*
*   **CW>** (Child Workflow) – *Kalles av andre workflows.*

### Eksempler:
*   `Avtale|RT>C: Sett standardnavn`
*   `Hentebestilling|OD>U(Status=Allokert): Send e-postkvittering`
*   `Sak|CW: Oppdater eier`

---

## 5. Business Rules

Siden Business Rules ligger "under" tabellen i Dataverse-grensesnittet, utelater vi entitetsnavnet for å spare plass.

**Format:** `Felt(Verdi/Tilstand): Handling`

*   **Logikk:** Det som står før kolon er "HVIS", det etter er "SÅ".
*   **Eksempel (Verdi):** `Effektuer(Ja): Lås Medlem og Type`
*   **Eksempel (Endring/Data):** `Gyldig til(Data): Valider datoer`
*   **Eksempel (Tomt felt):** `Notifikasjon(Tom): Sett default verdier`

---

## 6. Regler og "Best Practice"

### ❌ VIKTIG: Ingen filtre i Entitetsnavnet
Entitetsnavnet skal være rent for å sikre korrekt sortering.
*   **FEIL:** `Avtale(Inaktiv)|CU: ...`
*   **RIKTIG:** `Avtale|CU(Status=Inaktiv): ...`

### Beskrivelses-tagger
Bruk gjerne disse kodene først i beskrivelsen for kommunikasjonsflyter:
*   **(PR)** = Primary Recipient (Ekstern mottaker / Kunde)
*   **(NR)** = Notification Required (Intern varsling / Kopi)
*   *Eks:* `...: (PR) Send bekreftelse til kunde`

### Forkortelser i parentes
Hvis triggeren har mange felter, nevn de 2 viktigste og bruk `...`.
*   *Eks:* `Avtale|CU(Startdato, Sluttdato, ...): Oppdater periode`

---

## 7. Oppsummering (Cheat Sheet)

| Type | Format | Eksempel |
| :--- | :--- | :--- |
| **Flow (Data)** | `Enhet|Ops(Felt): Beskrivelse` | `Ordre|CU(Status=Ny): ...` |
| **Flow (Tid)** | `Enhet|Every(Tid): Beskrivelse` | `Sak|Every(Day at 08:00): ...` |
| **Flow (Child)** | `Enhet|Child(Input): Beskrivelse` | `Global|Child(Underlag): ...` |
| **Flow (HTTP)** | `Enhet|HTTP(Metode): Beskrivelse` | `Avtale|HTTP(POST): ...` |
| **Process (RT)** | `Enhet|RT>Ops(Felt): Beskrivelse` | `Kontakt|RT>C: ...` |
| **Process (OD)** | `Enhet|OD>Ops(Felt): Beskrivelse` | `Ordre|OD: Kanseller` |
| **Biz Rule** | `Felt(Verdi): Handling` | `E-post(Data): Lås felt` |