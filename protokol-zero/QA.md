# QA — wyniki, nie deklaracje
| Test | Wynik | Dowód |
|---|---|---|
| Automatyczny browser-smoke 0.2 i preview | PASS | https://github.com/michalnicki/portfolio/actions/runs/49752364969 |
| Publikacja i weryfikacja publicznego pliku | PASS | https://github.com/michalnicki/portfolio/actions/runs/49752364920 |
| Prawdziwe urządzenia i różne sieci | NIE WYKONANO | Wymaga testerów |
| Prawdziwe kamery, prawa i CORS | NIE WYKONANO | Etap 3 |
| Nowa sprawa, jej dedukcja i długość | NIE WYKONANO | Etapy 2, 6, 7 |
| Generowanie wideo i jakość CCTV | NIE WYKONANO | Etap 3 |

Testy preview używają zamockowanych zewnętrznych zasobów. Sukces CI nie potwierdza działania rzeczywistych zdjęć/map/kamer ani multiplayera na żywo.