### 🛡️ BCC Checker
Aquesta extensió per a navegadors Chromium (Chrome, Edge, Brave) ajuda a prevenir la vulneració de dades personals a les escoles, evitant l'enviament accidental de correus massius sense còpia oculta (CCO).

#### 🚀 Com funciona?
L'extensió detecta automàticament si estàs intentant enviar un correu amb **més d'un destinatari** al camp "Per a" (visible). En prémer el botó d'enviar o fer servir l'atall `Ctrl + Enter`, apareixerà un avís de seguretat:
*   **Cancel·lar:** Atura l'enviament per permetre moure els contactes a CCO.
*   **Acceptar:** Procedeix amb l'enviament si realment vols que les adreces siguin visibles.

#### 🛠️ Instal·lació (Mode Desenvolupador)
Com que és una eina d'ús intern, no cal descarregar-la de la botiga oficial:

1.  Descarrega aquest repositori o copia els fitxers `manifest.json` i `content.js` en una carpeta al teu ordinador.
2.  Obre el navegador i ves a la gestió d'extensions: `chrome://extensions/`.
3.  Activa el **"Mode de desenvolupador"** (selector a la part superior dreta).
4.  Fes clic a **"Carrega l'extensió sense empaquetar"**.
5.  Selecciona la carpeta on has guardat els fitxers.
6.  Refresca la pestanya de Gmail si la tenies oberta.

#### 📋 Requisits
*   Navegador basat en Chromium.
*   Interfície de Gmail en català o castellà.

#### ⚖️ Llicència
Projecte de codi obert creat per a la millora de la protecció de dades a l'entorn escolar.