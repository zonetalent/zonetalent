<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="2.0" 
                xmlns:html="http://www.w3.org/TR/REC-html40"
                xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
                xmlns:sitemap="http://www.sitemaps.org/schemas/sitemap/0.9"
                xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/">
    <html xmlns="http://www.w3.org/1999/xhtml" lang="fr">
      <head>
        <title>Sitemap XML - ZoneTalent</title>
        <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
        <style type="text/css">
          body {
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
            color: #1e293b;
            background-color: #f8fafc;
            margin: 0;
            padding: 40px 20px;
          }
          .container {
            max-width: 1000px;
            margin: 0 auto;
            background: #ffffff;
            padding: 30px;
            border-radius: 16px;
            box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.05), 0 2px 4px -2px rgb(0 0 0 / 0.05);
            border: 1px solid #e2e8f0;
          }
          h1 {
            color: #0f172a;
            font-size: 26px;
            font-weight: 700;
            margin-top: 0;
            margin-bottom: 10px;
          }
          h1 span {
            color: #f97316;
          }
          p {
            color: #64748b;
            font-size: 15px;
            line-height: 1.6;
            margin-bottom: 30px;
          }
          .badge {
            display: inline-block;
            background-color: #fff7ed;
            color: #c2410c;
            font-size: 12px;
            font-weight: 600;
            padding: 4px 10px;
            border-radius: 9999px;
            border: 1px solid #ffedd5;
          }
          table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 20px;
            text-align: left;
          }
          th {
            background-color: #f1f5f9;
            color: #475569;
            font-weight: 600;
            font-size: 13px;
            padding: 12px 16px;
            border-bottom: 2px solid #e2e8f0;
            text-transform: uppercase;
            letter-spacing: 0.05em;
          }
          tr:hover td {
            background-color: #fafafa;
          }
          td {
            padding: 14px 16px;
            border-bottom: 1px solid #e2e8f0;
            font-size: 14px;
            word-break: break-all;
          }
          a {
            color: #f97316;
            text-decoration: none;
            font-weight: 500;
          }
          a:hover {
            text-decoration: underline;
          }
          .priority-bar {
            background-color: #e2e8f0;
            border-radius: 9999px;
            height: 6px;
            width: 80px;
            overflow: hidden;
            display: inline-block;
            vertical-align: middle;
            margin-right: 8px;
          }
          .priority-fill {
            background-color: #f97316;
            height: 100%;
            border-radius: 9999px;
          }
          .footer {
            margin-top: 40px;
            text-align: center;
            font-size: 13px;
            color: #94a3b8;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <h1>ZoneTalent <span>— Plan du Site (Sitemap XML)</span></h1>
          <p>
            Ce fichier XML sert d'index pour permettre aux moteurs de recherche comme Google, Bing ou Yahoo d'indexer rapidement toutes les pages de notre portail d'offres d'emploi <strong>ZoneTalent</strong>. Cette page stylisée facilite la vérification visuelle humaine.
          </p>
          <div style="margin-bottom: 20px; display: flex; justify-content: space-between; align-items: center;">
            <span class="badge">Index Sitemaps.org réactif</span>
            <span style="font-size: 14px; color: #64748b;">
              Total : <strong><xsl:value-of select="count(sitemap:urlset/sitemap:url)"/></strong> liens d'envergure
            </span>
          </div>
          <table>
            <thead>
              <tr>
                <th style="width: 55%;">Lien permanent de la page (URL)</th>
                <th style="width: 15%; text-align: center;">Priorité</th>
                <th style="width: 15%; text-align: center;">Fréquence</th>
                <th style="width: 15%; text-align: right;">Dernière mise à jour</th>
              </tr>
            </thead>
            <tbody>
              <xsl:for-each select="sitemap:urlset/sitemap:url">
                <xsl:sort select="sitemap:priority" data-type="number" order="descending"/>
                <tr>
                  <td>
                    <a href="{sitemap:loc}"><xsl:value-of select="sitemap:loc"/></a>
                  </td>
                  <td style="text-align: center;">
                    <div class="priority-bar">
                      <div class="priority-fill">
                        <xsl:attribute name="style">
                          <xsl:value-of select="concat('width: ', number(sitemap:priority) * 100, '%')"/>
                        </xsl:attribute>
                      </div>
                    </div>
                    <span style="font-weight: 600; font-size: 13px; color: #475569;">
                      <xsl:value-of select="sitemap:priority"/>
                    </span>
                  </td>
                  <td style="text-align: center; text-transform: capitalize; color: #475569; font-size: 13px;">
                    <xsl:value-of select="sitemap:changefreq"/>
                  </td>
                  <td style="text-align: right; color: #64748b; font-family: monospace; font-size: 13px;">
                    <xsl:value-of select="sitemap:lastmod"/>
                  </td>
                </tr>
              </xsl:for-each>
            </tbody>
          </table>
        </div>
        <div class="footer">
          Généré par ZoneTalent.net — © 2026. Tous droits réservés.
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
