---
layout: page
title: Zorgvergoedingen 2027
seo_title: Zorgvergoedingen Manuele Therapie E.S.® 2027
description: Overzicht zorgvergoedingen 2027 voor Manuele Therapie E.S.® per aanvullende verzekering, vergoeding per behandeling, jaarmaximum en VMT-voorwaarden.
extra_css: /assets/vergoedingen.css
extra_js: /assets/vergoedingen.js
last_modified_at: "2026-12-24"
---
# Zorgvergoedingen 2027

<div class="vergoedingen-prose">
    <p class="vergoedingen-meta">
        <time datetime="{{ site.data.vergoedingen_2027.laatst_bijgewerkt }}">Laatst bijgewerkt: {{ site.data.vergoedingen_2027.laatst_bijgewerkt }}</time> · Geldig van 1 januari 2027 t/m 31 december 2027
    </p>

    <p>
        Dit overzicht toont de vergoedingen van Nederlandse zorgverzekeraars voor behandelingen volgens <strong>Manuele Therapie E.S.®</strong> in 2027. De lijst is met uiterste zorg samengesteld; desondanks kunnen hieraan geen rechten worden ontleend en zijn wijzigingen voorbehouden.
    </p>

    <div class="notice-box" role="note" aria-label="Belangrijk om te weten over zorgvergoedingen">
        <p><strong>Belangrijk om te weten:</strong></p>
        <ul>
            <li><strong>Alleen aanvullende verzekering (geen eigen risico):</strong> de basisverzekering vergoedt Manuele Therapie E.S.® nooit. Vergoeding uit een aanvullend pakket gaat <strong>niet</strong> ten koste van uw verplichte eigen risico.</li>
            <li><strong>Alternatieve geneeswijzen:</strong> Manuele Therapie E.S.® valt meestal onder <em>alternatieve geneeswijzen</em>; losse fysiotherapiepakketten vergoeden meestal € 0.</li>
            <li><strong>Gedeeld jaarbudget:</strong> het maximale jaarbedrag geldt vrijwel altijd voor álle alternatieve geneeswijzen samen (zoals acupunctuur, osteopathie en homeopathie) per kalenderjaar.</li>
            <li><strong>Let op lage jaarmaxima:</strong> pakketten met een maximum van € 100 tot € 150 per jaar dekken minder dan het gemiddelde van 3 à 4 behandelingen.</li>
            <li><strong>Gedeeltelijke vergoeding:</strong> de bedragen hieronder zijn maximale <em>vergoedingen</em>, géén consulttarieven. Vraag uw therapeut vooraf naar het praktijktarief en bereken uw eigen bijdrage.</li>
            <li><strong>Zelf declareren en VMT-eis:</strong> meestal betaalt u de factuur vooraf en declareert u deze bij uw verzekeraar. Controleer altijd of uw therapeut <a href="/therapeuten.html">gecertificeerd VMT E.S.®-lid</a> is en of een maximum van 1 behandeling per dag geldt.</li>
        </ul>
    </div>

    <p>
        Wij adviseren u om vóór uw eerste behandeling contact op te nemen met uw zorgverzekeraar. Vraag specifiek naar de vergoeding voor <em>Manuele Therapie E.S.® (VMT) onder alternatieve geneeswijzen</em>, het gedeelde jaarbudget en de vereiste registratie of AGB-code van de behandelaar.
    </p>
</div>

<div class="vergoedingen-controls">
    <input type="search" id="vergoeding-search"
        placeholder="Zoek op verzekeraar of pakket (bijv. CZ, Zilveren Kruis, DSW)..."
        aria-label="Zoek op verzekeraar of pakket">
    <label>
        <input type="checkbox" id="vergoeding-only-paid">
        Alleen met vergoeding (&gt; € 0)
    </label>
    <span class="vergoedingen-count" id="vergoeding-count" aria-live="polite"></span>
</div>

<noscript>
    <p class="vergoedingen-meta">JavaScript staat uit; gebruik Ctrl+F of Command+F in uw browser om in de onderstaande tabel te zoeken.</p>
</noscript>

<table class="vergoedingen-table vergoedingen-active">
    <caption>Actuele en bestaande zorgverzekeringspakketten 2027 voor Manuele Therapie E.S.®</caption>
    <thead>
        <tr>
            <th scope="col">Verzekeraar / label</th>
            <th scope="col">Pakket</th>
            <th scope="col">Vergoeding 2027 per behandeling (€)</th>
            <th scope="col">Voorwaarden aan behandelaar</th>
            <th scope="col">Jaarmaximum en bijzonderheden</th>
        </tr>
    </thead>
    <tbody>
{%- for item in site.data.vergoedingen_2027.pakketten %}
        <tr data-amount="{{ item.vergoeding_eur }}" data-status="{{ item.status }}">
            <td>{{ item.verzekeraar | escape }}</td>
            <td>{{ item.pakket | escape }}{% if item.status == "gesloten" %} <span class="status-badge">gesloten voor nieuwe aanmeldingen</span>{% endif %}</td>
            <td>€ {{ item.vergoeding_eur }}</td>
            <td>{{ item.voorwaarde_behandelaar | escape }}</td>
            <td>{{ item.opmerkingen | escape }}</td>
        </tr>
{%- endfor %}
    </tbody>
</table>

## Vervallen pakketten en fusies

<div class="vergoedingen-prose">
    <p>Onderstaande verzekeraars of pakketten zijn gefuseerd, ondergebracht bij een ander label of vervallen. Controleer bij het genoemde label welke vergoeding in 2027 voor u geldt.</p>
</div>

<table class="vergoedingen-table vergoedingen-archived">
    <caption>Overzicht van vervallen pakketten en verzekeraarsfusies relevant voor 2027</caption>
    <thead>
        <tr>
            <th scope="col">Verzekeraar / label</th>
            <th scope="col">Pakket</th>
            <th scope="col">Status</th>
            <th scope="col">Toelichting</th>
        </tr>
    </thead>
    <tbody>
{%- for item in site.data.vergoedingen_2027.vervallen_en_fusies %}
        <tr>
            <td>{{ item.verzekeraar | escape }}</td>
            <td>{{ item.pakket | escape }}</td>
            <td>{{ item.status | escape }}</td>
            <td>{{ item.toelichting | escape }}</td>
        </tr>
{%- endfor %}
    </tbody>
</table>

## Verklaring van begrippen

<div class="vergoedingen-prose">
    <ul>
        <li><strong>per jaar:</strong> per kalenderjaar (1 januari t/m 31 december 2027).</li>
        <li><strong>n.v.t.:</strong> niet van toepassing (bij pakketten zonder vergoeding).</li>
        <li><strong>VMT:</strong> Vereniging van Manueel Therapeuten, de beroepsvereniging voor Manuele Therapie E.S.®. Zie <a href="/therapeuten.html">Zoek een therapeut</a>.</li>
        <li><strong>AGB-code:</strong> unieke Vektis-registratiecode van een zorgverlener of praktijk op de factuur (geen betaald telefoonnummer).</li>
        <li><strong>Aangewezen zorgaanbieder / erkende koepelorganisatie:</strong> een therapeut die voldoet aan de kwaliteits- en lidmaatschapsvoorwaarden die uw verzekeraar stelt voor alternatieve geneeswijzen (controleer in de zorggids van uw verzekeraar of VMT / uw therapeut hieronder valt).</li>
    </ul>
</div>

<div class="cta-center">
    <a href="/therapeuten.html" class="btn-primary">Zoek een gecertificeerde therapeut</a>
    <a href="/contact.html" class="btn-secondary">Vragen? Neem contact op</a>
</div>

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Dataset",
  "@id": "https://pvmt.nl/vergoedingen.html#dataset",
  "name": "Zorgvergoedingen Manuele Therapie E.S.® 2027",
  "description": "Overzicht van Nederlandse aanvullende zorgverzekeringen met vergoeding per behandeling, jaarmaximum en behandelaarseisen voor Manuele Therapie E.S.® in 2027.",
  "url": "https://pvmt.nl/vergoedingen.html",
  "inLanguage": "nl-NL",
  "dateModified": {{ site.data.vergoedingen_2027.laatst_bijgewerkt | jsonify }},
  "temporalCoverage": "2027-01-01/2027-12-31",
  "creator": {
    "@id": "https://pvmt.nl/#org"
  }
}
</script>
