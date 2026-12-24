---
layout: page
title: Zorgvergoedingen
---
<style>
/* Widen prose container on this page so the 5-column table breathes on desktop */
.prose {
    max-width: 1100px;
    width: 100%;
}

/* Filter bar */
.vergoedingen-controls {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    align-items: center;
    margin: 20px 0 16px 0;
}
.vergoedingen-controls input[type="search"] {
    flex: 1 1 260px;
    padding: 8px 12px;
    border: 1px solid #d1d5db;
    border-radius: 6px;
    font-size: 15px;
    outline: none;
}
.vergoedingen-controls input[type="search"]:focus {
    border-color: #ec4899;
    box-shadow: 0 0 0 2px rgba(236, 72, 153, 0.2);
}
.vergoedingen-controls label {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 14px;
    color: #374151;
    cursor: pointer;
    user-select: none;
}
.vergoedingen-count {
    font-size: 13px;
    color: #6b7280;
    margin-left: auto;
}

/* Desktop table styles */
.prose table {
    border-collapse: collapse;
    text-align: left;
    width: 100%;
    font-size: 14px;
    margin-top: 0;
}
.prose table thead th {
    background: #f9fafb;
    border-bottom: 2px solid #d1d5db;
    padding: 10px 14px;
    position: sticky;
    top: 0;
    z-index: 1;
}
.prose table tbody tr {
    background: #ffffff;
    border-bottom: 1px solid #e5e7eb;
}
.prose table tbody tr:nth-child(even) {
    background: #fcfcfd;
}
.prose table tbody tr:hover {
    background: #fdf2f8;
}
.prose table tbody td {
    padding: 10px 14px;
    vertical-align: top;
}

/* Responsive stacked cards on mobile (uses ::before so Markdown tables need no extra markup) */
@media (max-width: 800px) {
    .prose table thead {
        position: absolute;
        left: -9999px;
        visibility: hidden;
    }
    .prose table,
    .prose table tbody,
    .prose table tbody tr,
    .prose table tbody td {
        display: block;
        width: 100%;
    }
    .prose table tbody tr {
        border: 1px solid #d1d5db;
        border-radius: 6px;
        margin-bottom: 16px;
        overflow: hidden;
        background: #ffffff;
    }
    .prose table tbody tr:nth-child(even) {
        background: #ffffff;
    }
    .prose table tbody td,
    .prose table tbody td:first-child,
    .prose table tbody td:last-child {
        border: 0;
        border-bottom: 1px solid #e5e7eb;
        padding: 28px 12px 10px 12px;
        position: relative;
        min-height: 44px;
    }
    .prose table tbody td:last-child {
        border-bottom: 0;
    }
    .prose table tbody td::before {
        background: #f3f4f6;
        color: #4b5563;
        display: block;
        font-size: 11px;
        font-weight: 600;
        left: 0;
        padding: 4px 12px;
        position: absolute;
        right: 0;
        text-transform: uppercase;
        top: 0;
    }
    .prose table tbody td:nth-child(1)::before { content: "Naam label/verzekering"; }
    .prose table tbody td:nth-child(2)::before { content: "Pakket"; }
    .prose table tbody td:nth-child(3)::before { content: "Vergoeding 2027 per behandeling"; }
    .prose table tbody td:nth-child(4)::before { content: "Behandelaar moet contract hebben?"; }
    .prose table tbody td:nth-child(5)::before { content: "Specifieke voorwaarden pakket"; }
}
</style>

# Zorgvergoedingen 2027

De onderstaande lijst geeft een overzicht van Nederlandse zorgverzekeraars en de door hen aangegeven vergoedingen voor de behandelingen volgens de methode Manuele Therapie E.S.® in 2027. Deze lijst is met uiterste zorg samengesteld. Desondanks kunnen er geen rechten aan ontleend worden en zijn wijzigingen voorbehouden.

Wij adviseren dat je, alvorens je een behandeling ondergaat, eerst contact met jouw verzekeraar opneemt om navraag te doen naar jouw specifieke situatie. Het is mogelijk dat jouw aanvullende verzekeringspolis hieronder niet is vermeld.

💡 Tip: gebruik het zoekveld hieronder (of Control-F / Command-F in je browser) om snel op verzekeraar of pakket te zoeken.

<div class="vergoedingen-controls">
    <input type="search" id="vergoeding-search" placeholder="Zoek op verzekeraar of pakket (bijv. CZ, Zilveren Kruis, DSW)..." aria-label="Zoek op verzekeraar of pakket">
    <label>
        <input type="checkbox" id="vergoeding-only-paid">
        Alleen met vergoeding (&gt; € 0)
    </label>
    <span class="vergoedingen-count" id="vergoeding-count"></span>
</div>

| Naam label/verzekering | Pakket | Vergoeding 2027 € per Behandeling | Behandelaar moet Contract Hebben? | Specifieke Voorwaarden Pakket |
|---|---|---|---|---|
| Aevitae | Basis | € 0 | | |
| Aevitae | Leef! 1 | € 0 | | |
| Aevitae | Leef! 2 | € 0 | | |
| Aevitae | Leef! 3 | € 40 | Lid zijn van VMT | Max. € 250 p/j |
| Aevitae | Leef! 4 | € 40 | Lid zijn van VMT | Max. € 450 p/j |
| Aevitae BLEND | Blend Basis Plus | € 0 | | |
| Aevitae BLEND | Blend Intro | € 0 | | |
| Aevitae BLEND | Blend Start | € 40 | | Max. € 350 p/j |
| Aevitae BLEND | Blend Royaal | € 40 | | Max. € 550 p/j |
| Aevitae BLEND | Blend Excellent | € 40 | | Max. € 1.200 p/j |
| Anderzorg | Extra | n.v.t. | Anderzorg fuseert met Menzis | n.v.t. |
| Anderzorg | Flex | n.v.t. | Anderzorg fuseert met Menzis | n.v.t. |
| AON/IAK = opGroen = CZ | zie CZ | zie CZ | | |
| AON/IAK Zilveren Kruis (collectief) | Basis Vitaal | € 0 | | |
| AON/IAK Zilveren Kruis (collectief) | Vitaal 1 | € 0 | | |
| AON/IAK Zilveren Kruis (collectief) | Vitaal 2 | € 40 | VMT gecertificeerd lid | Tot € 250 p/j onder alternatieve geneeswijzen |
| AON/IAK Zilveren Kruis (collectief) | Vitaal 3 | € 40 | VMT gecertificeerd lid | Tot € 500 p/j onder alternatieve geneeswijzen |
| AON/IAK Zilveren Kruis (collectief) | Vitaal Premium | € 40 | VMT gecertificeerd lid | Tot € 750 p/j onder alternatieve geneeswijzen |
| AON/IAK Zilveren Kruis (collectief) | Jongeren | n.v.t. | Is vervallen | n.v.t. |
| AON/IAK Zilveren Kruis (collectief) | Vitaal Senior | € 40 | VMT gecertificeerd lid | Tot € 800 p/j onder alternatieve geneeswijzen |
| ASR | ZorgInstap | € 0 | | |
| ASR | ZorgBasis | € 0 | | |
| ASR | ZorgBewust | € 0 | | |
| ASR | ZorgGoed | € 0 | | |
| ASR | ZorgBeter | € 0 | | |
| ASR | ZorgBest | € 0 | | |
| ASR Aanvullend | Start | € 45 | Lid zijn van VMT | Max. € 100 p/j |
| ASR Aanvullend | Extra | € 45 | Lid zijn van VMT | Max. € 250 p/j |
| ASR Aanvullend | Uitgebreid | € 45 | Lid zijn van VMT | Max. € 500 p/j |
| ASR Aanvullend | Optimaal | € 45 | Lid zijn van VMT | Max. € 1.000 p/j |
| AZVZ | AV-AZVZ-comfort | € 0 | | Geen vergoeding voor MT E.S. |
| AZVZ | AV-AZVZ-comfort extra | € 0 | | Geen vergoeding voor MT E.S. |
| CZ | Start | € 0 | n.v.t. | n.v.t. |
| CZ | Jongeren | € 30 | nee | Max. € 200 p/j |
| CZ | Gezinnen | € 40 | nee | Max. € 350 p/j |
| CZ | 50+ | € 40 | nee | Max. € 350 p/j |
| CZ | Basis | € 0 | nee | n.v.t. |
| CZ | Plus | € 40 | nee | Max. € 350 p/j |
| CZ | Top | € 40 | nee | Max. € 550 p/j |
| CZ | Excellent | € 50 | nee | Max. € 750 p/j |
| CZ | Supertop | € 50 | nee | Max. € 750 p/j |
| CZ | Ideaal | € 0 | n.v.t. | n.v.t. |
| CZdirect | Wereld | € 0 | n.v.t. | n.v.t. |
| CZdirect | Fysio 3 | € 0 | n.v.t. | n.v.t. |
| CZdirect | Fysio 3+ | € 0 | n.v.t. | n.v.t. |
| CZdirect | Fysio 6 | € 0 | n.v.t. | n.v.t. |
| CZdirect | Fysio 4 | € 0 | Bestaat niet meer | n.v.t. |
| CZdirect | Fysio 6+ | € 0 | n.v.t. | n.v.t. |
| CZdirect | Fysio 9 | € 0 | Bestaat niet meer | n.v.t. |
| CZdirect | Fysio 9+ | € 0 | nee | n.v.t. |
| CZdirect | Fysio 12+ | € 25 | nee | Max. € 250 p/j |
| CZdirect | Start | € 0 | n.v.t. | |
| CZdirect | Goed | € 0 | n.v.t. | |
| CZdirect | Slim | € 0 | n.v.t. | |
| De Christelijke Zorgverzekeraar (Pro Life) | Smallpolis | € 0 | Gecertificeerd VMT lid | Geen vergoeding |
| De Christelijke Zorgverzekeraar (Pro Life) | Mediumpolis | € 40 | Gecertificeerd VMT lid | € 320 p/j voor gezamenlijke kosten alternatieve geneeswijzen en homeopathische geneesmiddelen |
| De Christelijke Zorgverzekeraar (Pro Life) | Largepolis | € 40 | Gecertificeerd VMT lid | € 440 p/j voor gezamenlijke kosten alternatieve geneeswijzen en homeopathische geneesmiddelen |
| De Christelijke Zorgverzekeraar (Pro Life) | Extra-Largepolis | € 40 | Gecertificeerd VMT lid | € 600 p/j voor gezamenlijke kosten alternatieve geneeswijzen en homeopathische geneesmiddelen |
| De Friesland Zorgverzekeraar | AV Instap | € 0 | | |
| De Friesland Zorgverzekeraar | AV Budget | € 0 | | |
| De Friesland Zorgverzekeraar | AV Standaard | € 40 | Lid zijn van VMT | Max. € 200 p/j |
| De Friesland Zorgverzekeraar | AV Extra | € 40 | Lid zijn van VMT | Max. € 400 p/j |
| De Friesland Zorgverzekeraar | AV Optimaal | € 40 | Lid zijn van VMT | Max. € 600 p/j |
| De Friesland Zorgverzekeraar | AV Frieso Compleet | € 40 | Lid zijn van VMT | Max. € 500 p/j |
| DSW | AV Standaard | € 30 | Gecertificeerd lid zijn van VMT E.S.® | Max. € 450 p/j |
| DSW | AV Top | € 35 | Gecertificeerd lid zijn van VMT E.S.® | Max. € 450 p/j |
| DSW | AV Student | € 30 | Gecertificeerd lid zijn van VMT E.S.® | Max. € 450 p/j |
| DSW | AV Compact | € 25 | Gecertificeerd lid zijn van VMT E.S.® | Max. € 250 p/j |
| DVZ Achmea | Smallpolis | € 0 | | |
| DVZ Achmea | Medium | € 40 | Lid zijn van VMT | Max. € 320 p/j |
| DVZ Achmea | Large | € 40 | Lid zijn van VMT | Max. € 440 p/j |
| DVZ Achmea | Extra large | € 40 | Lid zijn van VMT | Max. € 600 p/j |
| FBTO | Module alternatieve geneeswijzen | € 0 | Geen vergoeding voor alternatieve geneeswijzen | |
| FBTO Achmea | zie FBTO | € 0 | Geen vergoeding voor alternatieve geneeswijzen | |
| Gemeente optimaal (Zilveren Kruis) | Optimaal Aanvullend 1 ster | € 0 | | |
| Gemeente optimaal (Zilveren Kruis) | Optimaal Aanvullend 2 ster | € 40 | VMT E.S. lid en persoonlijk geldige AGB-code | Tot € 350 p/j onder alternatieve geneeswijzen |
| Gemeente optimaal (Zilveren Kruis) | Optimaal Aanvullend 3 ster | € 40 | VMT E.S. lid en persoonlijk geldige AGB-code | Tot € 500 p/j onder alternatieve geneeswijzen |
| Hema | Op alle aanvullende | € 0 | | Sinds 1 januari 2025 ondergebracht bij Menzis |
| Ik kies Zelf | ZorgInstap | € 0 | | |
| Ik kies Zelf | ZorgBasis | € 0 | | |
| Ik kies Zelf | ZorgBewust | € 0 | | |
| Ik kies Zelf | ZorgGoed | € 0 | | |
| Ik kies Zelf | ZorgBeter | € 0 | | |
| Ik kies Zelf | ZorgBest | € 0 | | |
| In Twente | AV Compact | € 25 | Gecertificeerd lid zijn van VMT E.S.® | Max. € 250 p/j |
| In Twente | AV Standaard | € 30 | Gecertificeerd lid zijn van VMT E.S.® | Max. € 450 p/j |
| In Twente | AV Top | € 35 | Gecertificeerd lid zijn van VMT E.S.® | Max. € 450 p/j |
| In Twente | AV Student | € 30 | Gecertificeerd lid zijn van VMT E.S.® | Max. € 450 p/j |
| Interpolis ZorgActief | ZonderMeer | € 0 | | |
| Interpolis ZorgActief | MeerZeker | € 0 | | |
| Interpolis ZorgActief | ZonderZorgen | € 40 | VMT E.S. lid | Max. € 550 p/j |
| IZA Zorgverzekeraar | IZA Extra Zorg 1 | € 0 | | |
| IZA Zorgverzekeraar | IZA Extra Zorg 2 | € 40 | Erkende alternatieve zorgaanbieder | Max. € 500 p/j |
| IZA Zorgverzekeraar | IZA Extra Zorg 3 | € 40 | Erkende alternatieve zorgaanbieder | Max. € 650 p/j |
| IZA Zorgverzekeraar | IZA Classic Comfort | € 25 | Erkende alternatieve zorgaanbieder | Max. € 600 p/j |
| IZZ Zorgverzekeraar (door CZ) | Start | € 0 | | |
| IZZ Zorgverzekeraar (door CZ) | Basis | € 0 | | |
| IZZ Zorgverzekeraar (door CZ) | Plus | € 40 | Manuele Therapie E.S. | Max. € 350 p/j |
| IZZ Zorgverzekeraar (door CZ) | Top | € 40 | Manuele Therapie E.S. | Max. € 550 p/j |
| IZZ Zorgverzekeraar (door CZ) | Jongeren | € 30 | Manuele Therapie E.S. | Max. € 200 p/j |
| IZZ Zorgverzekeraar (door CZ) | Gezinnen | € 40 | Manuele Therapie E.S. | Max. € 350 p/j |
| IZZ Zorgverzekeraar (door CZ) | 50+ | € 40 | Manuele Therapie E.S. | Max. € 350 p/j |
| IZZ Zorgverzekeraar (door VGZ) | Fit | € 0 | | |
| IZZ Zorgverzekeraar (door VGZ) | Zorg voor de Zorg Instap | € 0 | | |
| IZZ Zorgverzekeraar (door VGZ) | Gezond | € 0 | | |
| IZZ Zorgverzekeraar (door VGZ) | IZZ Bijzonder Bewust | € 40 | Manuele Therapie E.S. | Max. € 150 p/j |
| IZZ Zorgverzekeraar (door VGZ) | Zorg voor de Zorg | € 0 | | |
| IZZ Zorgverzekeraar (door VGZ) | Zorg voor de Zorg + Extra 1 | € 40 | Manuele Therapie E.S. | Max. € 300 p/j |
| IZZ Zorgverzekeraar (door VGZ) | Zorg voor de Zorg + Extra 2 | € 40 | Manuele Therapie E.S. | Max. € 500 p/j |
| IZZ Zorgverzekeraar (door VGZ) | Zorg voor de Zorg + Extra 3 | € 40 | Manuele Therapie E.S. | Max. € 800 p/j |
| Just | Live | € 0 | Geen vergoeding | n.v.t. |
| Just | GO | € 0 | Geen vergoeding | n.v.t. |
| Just | Move | € 0 | Geen vergoeding | n.v.t. |
| Just | Feel | € 30 | nee (VMT lid) | Max. € 200 p/j |
| Leefkracht collectief | | | | Zelfde vergoedingen als Menzis |
| Menzis | ExtraVerzorgd 1 | € 0 | | |
| Menzis | ExtraVerzorgd 2 | € 40 | Alleen gecertificeerde leden met toevoeging E.S.®; verplichte vermelding AGB-code 0900 op rekening | Max. € 300 p/j |
| Menzis | ExtraVerzorgd 3 | € 40 | Alleen gecertificeerde leden met toevoeging E.S.®; verplichte vermelding AGB-code 0900 op rekening | Max. € 500 p/j |
| Menzis | Basis Voordelig of Vrij | € 0 | | |
| Menzis | Extra Aanvullend | € 0 | | |
| Menzis | Aanvullend | € 0 | | |
| Menzis | Basis | € 0 | | |
| Menzis | Jongeren Verzorgd | € 40 | Alleen gecertificeerde leden met toevoeging E.S.®; verplichte vermelding AGB-code 0900 op rekening | Max. € 200 p/j |
| Nationale-Nederlanden | Instap | € 0 | | |
| Nationale-Nederlanden | Start | € 0 | | |
| Nationale-Nederlanden | Extra | € 50 | Lid zijn VMT | Max. € 250 p/j |
| Nationale-Nederlanden | Compleet | € 50 | Lid zijn VMT | Max. € 500 p/j |
| Nationale-Nederlanden | Jij & Compact | € 0 | | |
| Nationale-Nederlanden | Jij & Gemak | € 25 | Lid zijn VMT | Max. € 250 p/j |
| Nationale-Nederlanden | Jij & Vitaal | € 50 | Lid zijn VMT | Max. € 350 p/j |
| Nationale-Nederlanden | Comfort | € 50 | Lid zijn VMT | Max. € 1.000 p/j |
| Nationale-Nederlanden | Top | € 50 | Lid zijn VMT | Max. € 1.500 p/j |
| OHRA | Compact | € 0 | VMT lid | n.v.t. |
| OHRA | Sterk | € 0 | VMT lid | n.v.t. |
| OHRA | Aanvullend | € 40 | VMT lid | Max. € 200 p/j |
| OHRA | Extra Aanvullend | € 40 | VMT lid | Max. € 350 p/j |
| OHRA | Uitgebreid | € 40 | VMT lid | Max. € 500 p/j |
| OHRA | Compleet | € 45 | VMT lid | Max. € 1.500 p/j |
| OHRA | Zelfverzekerd Compact | € 45 | VMT lid | Max. € 250 p/j |
| OHRA | Extra Uitgebreid | € 45 | VMT lid | Max. € 1.000 p/j |
| OHRA | Uitgebreid Vitaal | € 45 | VMT lid | Max. € 1.000 p/j |
| ONVZ | Vrije Keuze Startfit | € 30 | Lid zijn VMT | Max. € 100 p/j |
| ONVZ | Vrije Keuze Benfit | € 40 | Lid zijn VMT | Max. € 350 p/j |
| ONVZ | Vrije Keuze Optifit | € 50 | Lid zijn VMT | Max. € 550 p/j |
| ONVZ | Vrije Keuze Topfit | € 65 | Lid zijn VMT | Max. € 1.000 p/j |
| ONVZ | Vrije Keuze Superfit | € 75 | Lid zijn VMT | Max. € 1.500 p/j |
| ONVZ | Bewuste Keuze Start | € 0 | | |
| ONVZ | Bewuste Keuze Extra | € 0 | | |
| ONVZ | Bewuste Keuze Alternatief | € 25 | Lid zijn VMT | Max. € 100 p/j |
| PZP (Collectief Politie) | Start | € 0 | | |
| PZP (Collectief Politie) | Compact | € 0 | | |
| PZP (Collectief Politie) | Jongeren-PZP | € 30 | Lid zijn VMT | Max. € 200 p/j |
| PZP (Collectief Politie) | Basis | € 30 | Lid zijn VMT | Max. € 250 p/j |
| PZP (Collectief Politie) | Plus | € 30 | Lid zijn VMT | Max. € 450 p/j |
| PZP (Collectief Politie) | Top Collectief | € 40 | Lid zijn VMT | Max. € 550 p/j |
| Salland Zorg | Start | € 0 | | |
| Salland Zorg | Extra | € 0 | | |
| Salland Zorg | Plus | € 50 | Lid zijn VMT | Max. € 350 p/j |
| Salland Zorg | Top | € 50 | Lid zijn VMT | Max. € 500 p/j |
| Stad Holland Zorgverzekeraar | AV Standaard | € 30 | Gecertificeerd lid zijn van VMT E.S.® | Max. € 450 p/j |
| Stad Holland Zorgverzekeraar | AV Compact | € 25 | Gecertificeerd lid zijn van VMT E.S.® | Max. € 250 p/j |
| Stad Holland Zorgverzekeraar | AV Jongeren | € 30 | Gecertificeerd lid zijn van VMT E.S.® | Max. € 400 p/j |
| Stad Holland Zorgverzekeraar | AV Uitgebreid | € 35 | Gecertificeerd lid zijn van VMT E.S.® | Max. € 450 p/j |
| Stad Holland Zorgverzekeraar | AV Extra Uitgebreid | € 40 | Gecertificeerd lid zijn van VMT E.S.® | Max. € 450 p/j |
| UMC Zorgverzekeraar | UMC Extra Zorg Basis | € 0 | | |
| UMC Zorgverzekeraar | UMC Extra Zorg Instap | € 0 | | |
| UMC Zorgverzekeraar | UMC Extra Zorg 1 | € 0 | | |
| UMC Zorgverzekeraar | UMC Extra Zorg 2 | € 40 | Lid zijn van VMT | Max. € 300 p/j |
| UMC Zorgverzekeraar | UMC Extra Zorg 3 | € 40 | Lid zijn van VMT | Max. € 500 p/j |
| Univé | Buitenland | € 0 | | |
| Univé | Buitenland + Fysio 3 | € 0 | | |
| Univé | Buitenland + Fysio 6 | € 0 | | |
| Univé | Gemeentepakket Compact | € 40 | Aangewezen zorgaanbieder | Max. € 200 p/j |
| Univé | Gemeentepakket Compleet | € 40 | Aangewezen zorgaanbieder | Max. € 300 p/j |
| Univé | Goed | € 0 | | |
| Univé | Beter | € 40 | nee, aangewezen zorgaanbieder | Max. € 200 p/j |
| Univé | Best | € 40 | nee, aangewezen zorgaanbieder | Max. € 300 p/j |
| Univé | Collectief Goed | € 0 | | |
| Univé | Collectief Beter | € 40 | nee, aangewezen zorgaanbieder | Max. € 300 p/j |
| Univé | Collectief Best | € 40 | nee, aangewezen zorgaanbieder | Max. € 500 p/j |
| Univé ZEKUR | Extra ZEKUR | € 25 | nee, aangewezen zorgaanbieder | Max. € 250 p/j voor alle alternatieve therapieën samen |
| VGZ | Primair | € 0 | | |
| VGZ | Royal | € 0 | | |
| VGZ | Optimaal | € 40 | | Max. € 500 p/j |
| VGZ | Excellent | € 40 | | Max. € 650 p/j |
| VGZ | Gemeentepakket Compact | € 40 | Aangewezen zorgaanbieder | Max. € 200 p/j |
| VGZ | Gemeentepakket Compleet | € 40 | Aangewezen zorgaanbieder | Max. € 300 p/j |
| VGZ | Zuid-Limburgpakket Compact | € 40 | Aangewezen zorgaanbieder | Max. € 200 p/j |
| VGZ | Den Haagpakket Compact | € 40 | Aangewezen zorgaanbieder | Max. € 200 p/j |
| VGZ | Zuid-Limburgpakket Compleet | € 40 | Aangewezen zorgaanbieder | Max. € 300 p/j |
| VGZ | Den Haagpakket Compleet | € 40 | Aangewezen zorgaanbieder | Max. € 300 p/j |
| VGZ | Rotterdampakket Compact | € 40 | Aangewezen zorgaanbieder | Max. € 200 p/j |
| VGZ | Rotterdampakket Compleet | € 40 | Aangewezen zorgaanbieder | Max. € 300 p/j |
| VGZ | JongPakket | € 40 | Aangewezen zorgaanbieder | Max. € 200 p/j |
| VGZ | GezinPakket | € 40 | Registratie erkende koepelorganisatie | Max. € 300 p/j |
| VGZ Aanvullend | Instap | € 0 | Registratie erkende koepelorganisatie | |
| VGZ Aanvullend | Goed | € 0 | Registratie erkende koepelorganisatie | |
| VGZ Aanvullend | Beter | € 40 | Registratie erkende koepelorganisatie | Max. € 300 p/j |
| VGZ Aanvullend | Best | € 40 | Registratie erkende koepelorganisatie | Max. € 500 p/j |
| VGZ Alles in 1 | Jong pakket | € 40 | Registratie erkende koepelorganisatie | Max. € 200 p/j |
| VGZ Alles in 1 | Gezin pakket | € 40 | Registratie erkende koepelorganisatie | Max. € 300 p/j |
| VGZ Werkt | Basis | € 0 | Registratie erkende koepelorganisatie | |
| VGZ Werkt | Instap | € 0 | Registratie erkende koepelorganisatie | |
| VGZ Werkt | Goed | € 0 | Registratie erkende koepelorganisatie | |
| VGZ Werkt | Beter | € 40 | Registratie erkende koepelorganisatie | Max. € 300 p/j |
| VGZ Werkt | Best | € 40 | Registratie erkende koepelorganisatie | Max. € 500 p/j |
| VGZ Zorgt | Instap | € 0 | Registratie erkende koepelorganisatie | |
| VGZ Zorgt | Beter | € 40 | Registratie erkende koepelorganisatie | Max. € 300 p/j |
| VGZ Zorgt | Best | € 40 | Registratie erkende koepelorganisatie | Max. € 500 p/j |
| VvAA | | n.v.t. | VvAA stopt, gaat over naar ONVZ | Zie ONVZ |
| ZieZo (Zilveren Kruis) | Aanvullend 1 | € 0 | Geen vergoeding | Geen vergoeding alternatieve geneeswijzen |
| ZieZo (Zilveren Kruis) | Aanvullend 2 | € 40 | VMT E.S. lid | Max. € 250 p/j |
| Zilveren Kruis Achmea | Basis en Basis Plus Module | € 0 | | |
| Zilveren Kruis Achmea | Aanvullend 1 ster | € 0 | Mogelijk uit een collectief | |
| Zilveren Kruis Achmea | Aanvullend 2 sterren | € 40 | VMT E.S. lid en persoonlijk geldige AGB-code | Tot € 250 p/j onder alternatieve geneeswijzen |
| Zilveren Kruis Achmea | Aanvullend 3 sterren | € 40 | VMT E.S. lid en persoonlijk geldige AGB-code | Tot € 450 p/j onder alternatieve geneeswijzen |
| Zilveren Kruis Achmea | Aanvullend 4 sterren | € 40 | VMT E.S. lid en persoonlijk geldige AGB-code | Tot € 650 p/j onder alternatieve geneeswijzen |
| Zorg & Zekerheid | AV Basis | € 0 | | Geen vergoeding voor MT E.S. |
| Zorg & Zekerheid | AV Sure | € 0 | | Geen vergoeding voor MT E.S. |
| Zorg & Zekerheid | AV Standaard | € 0 | | Geen vergoeding voor MT E.S. |
| Zorg & Zekerheid | AV GeZZin Compact | € 0 | | Geen vergoeding voor MT E.S. |
| Zorg & Zekerheid | AV GeZZin | € 0 | | Geen vergoeding voor MT E.S. |
| Zorg & Zekerheid | AV Top | € 0 | | Geen vergoeding voor MT E.S. |
| Zorg & Zekerheid | AV Plus | € 0 | | Geen vergoeding voor MT E.S. |
| Zorg & Zekerheid | AV Totaal | € 0 | | Geen vergoeding voor MT E.S. |
| Zorgzaam (Univé) | Ster 1 | € 25 | nee, aangewezen zorgaanbieder | Max. € 100 p/j onder alternatieve geneeswijzen |
| Zorgzaam (Univé) | Ster 2 | € 25 | nee, aangewezen zorgaanbieder | Max. € 300 p/j onder alternatieve geneeswijzen |
| Zorgzaam (Univé) | Ster 3 | € 25 | nee, aangewezen zorgaanbieder | Max. € 500 p/j onder alternatieve geneeswijzen |
| Zorgzaam (Univé) | Ster 4 | € 40 | nee, aangewezen zorgaanbieder | Max. € 500 p/j onder alternatieve geneeswijzen |
| Zorgzaam (Univé) | Ster 5 | € 40 | nee, aangewezen zorgaanbieder | Max. € 650 p/j onder alternatieve geneeswijzen |

<script>
(function () {
    var searchInput = document.getElementById('vergoeding-search');
    var paidCheckbox = document.getElementById('vergoeding-only-paid');
    var countEl = document.getElementById('vergoeding-count');
    var rows = Array.prototype.slice.call(document.querySelectorAll('table tbody tr'));
    function isPaidOrPointer(row) {
        var amountCell = row.cells[2] ? row.cells[2].textContent : '';
        var match = amountCell.replace(/\s+/g, '').match(/€(\d+)/);
        if (match) return parseInt(match[1], 10) > 0;
        var rowText = row.textContent.toLowerCase();
        return rowText.indexOf('zie cz') !== -1 || rowText.indexOf('zie onvz') !== -1 || rowText.indexOf('als menzis') !== -1 || rowText.indexOf('fuseert met menzis') !== -1;
    }
    function filterTable() {
        var query = (searchInput.value || '').trim().toLowerCase();
        var onlyPaid = paidCheckbox.checked;
        var visible = 0;
        rows.forEach(function (row) {
            var text = row.textContent.toLowerCase();
            var matchesQuery = !query || text.indexOf(query) !== -1;
            var matchesPaid = !onlyPaid || isPaidOrPointer(row);
            var show = matchesQuery && matchesPaid;
            row.style.display = show ? '' : 'none';
            if (show) visible++;
        });
        countEl.textContent = visible + ' van ' + rows.length + ' pakketten';
    }
    if (searchInput && paidCheckbox && countEl && rows.length) {
        searchInput.addEventListener('input', filterTable);
        paidCheckbox.addEventListener('change', filterTable);
        filterTable();
    }
})();
</script>

<!-- CTA -->
<section class="text-gray-700 body-font">
    <a href="contact.html">
        <button class="flex mx-auto text-white bg-pink-500 border-0 py-2 px-8 focus:outline-none hover:bg-gray-600 rounded text-lg">
            Vragen? Neem contact op!
        </button>
    </a>
</section>
