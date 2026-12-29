# Två tummar 486

En sida som kör ditt eget DOS-spel (Grand Prix 2) på telefonen, med tumzoner för gas, broms och sväng. Fungerar utan nät när den har öppnats en gång.

**Inget spel följer med.** Du väljer din egen zip på telefonen. Den sparas bara där och laddas aldrig upp. Lägg aldrig zippen eller en uthämtad sparfil i det här repot, sparfilen innehåller delar av spelet.

## Lägg på hemskärmen (iPhone)

1. Öppna sidan i Safari och vänta tills det står "Redo att köra utan nät".
2. Tryck på Dela och välj Lägg till på hemskärmen.
3. Öppna från hemskärmen och välj zippen där.

## Licens

GPL-2.0, se LICENSE.txt. Emulatorn är [js-dos emulators](https://github.com/js-dos/emulators) 8.5.3, byggd på DOSBox. Ändringar i `wdosbox.js`: vilan mellan stegen använder en timer i stället för tomgång, fartgränsen kan ändras under körning, mätare för processortid och avläsning av bilarnas lägen (den sista används inte här).
