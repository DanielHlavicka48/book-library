# BookLibrary – Moje knihovna

## Popis aplikace

BookLibrary je mobilní aplikace určená pro správu osobní knihovny. Umožňuje evidovat knihy, jejich postavy, mapy a informace o průběhu čtení.

## Funkcionalita

- Přidávání, úprava a mazání knih.
- Vyhledávání knih prostřednictvím Open Library REST API.
- Automatické předvyplnění názvu a autora knihy.
- Evidence postav a jejich charakteristik.
- Nahrávání obálek knih a obrázků map.
- Interaktivní prohlížení map s možností přibližování.
- Čtenářský deník a osobní hodnocení knih.
- Trvalé lokální ukládání dat.

## Použité technologie

- Ionic Framework
- Angular
- TypeScript
- SCSS
- Capacitor
- Capacitor Preferences
- Capacitor Filesystem
- Open Library REST API
- Panzoom

## Instalace a spuštění

Instalace závislostí:

`npm install`

Spuštění vývojového serveru:

`ionic serve`

Sestavení webové části:

`ionic build`

## Sestavení Android aplikace

`npx cap sync android`

`npx cap open android`

APK lze následně sestavit prostřednictvím Android Studia nebo Gradlu.

## Ukládání dat

Strukturovaná data aplikace jsou ukládána pomocí Capacitor Preferences ve formátu JSON. Obrázky jsou ukládány samostatně pomocí Capacitor Filesystem. V datovém modelu knihy jsou uchovávány pouze odkazy na uložené soubory.

Aplikace může pracovat bez připojení k internetu. Internetové připojení je vyžadováno pouze při vyhledávání knih prostřednictvím Open Library API.

## Autor

Daniel Hlavička

Semestrální projekt do předmětu Mobilní aplikace.