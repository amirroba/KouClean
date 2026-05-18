package com.nettoyage.backend.service;

import com.itextpdf.text.*;
import com.itextpdf.text.pdf.*;
import com.itextpdf.text.pdf.draw.LineSeparator;
import com.nettoyage.backend.entity.Facture;
import org.springframework.stereotype.Service;
import java.io.ByteArrayOutputStream;

@Service
public class PdfService {

    public byte[] generateFacturePdf(Facture facture) throws Exception {
        ByteArrayOutputStream baos = new ByteArrayOutputStream();
        Document doc = new Document(PageSize.A4, 50, 50, 60, 60);
        PdfWriter.getInstance(doc, baos);
        doc.open();

        Font fontTitre  = new Font(Font.FontFamily.HELVETICA, 22, Font.BOLD,   new BaseColor(15, 23, 42));
        Font fontSub    = new Font(Font.FontFamily.HELVETICA, 11, Font.NORMAL, new BaseColor(100, 116, 139));
        Font fontLabel  = new Font(Font.FontFamily.HELVETICA, 10, Font.BOLD,   new BaseColor(71, 85, 105));
        Font fontValue  = new Font(Font.FontFamily.HELVETICA, 10, Font.NORMAL, new BaseColor(30, 41, 59));
        Font fontTotal  = new Font(Font.FontFamily.HELVETICA, 14, Font.BOLD,   new BaseColor(99, 102, 241));

        // ── En-tête entreprise ──
        Paragraph entreprise = new Paragraph("PROPRE & CONFORT — KOUCLEAN", fontTitre);
        entreprise.setAlignment(Element.ALIGN_LEFT);
        doc.add(entreprise);
        doc.add(new Paragraph("08 29200 Brest, France", fontSub));
        doc.add(new Paragraph("propreteconfort29@gmail.com", fontSub));
        doc.add(Chunk.NEWLINE);

        // ── Séparateur ──
        LineSeparator sep = new LineSeparator();
        sep.setLineColor(new BaseColor(226, 232, 240));
        doc.add(new Chunk(sep));
        doc.add(Chunk.NEWLINE);

        // ── Titre facture ──
        String numFacture = String.format("FACTURE N° FACT-%04d", facture.getId());
        Paragraph titre = new Paragraph(numFacture, fontTitre);
        titre.setAlignment(Element.ALIGN_CENTER);
        doc.add(titre);
        doc.add(Chunk.NEWLINE);

        // ── Tableau infos ──
        PdfPTable table = new PdfPTable(2);
        table.setWidthPercentage(100);
        table.setSpacingBefore(10f);

        addTableRow(table, "Date :", facture.getDate() != null ? facture.getDate().toString() : "—", fontLabel, fontValue);
        addTableRow(table, "Client :", facture.getClient() != null ? facture.getClient().getNom() : "—", fontLabel, fontValue);
        addTableRow(table, "Email client :", facture.getClient() != null ? facture.getClient().getEmail() : "—", fontLabel, fontValue);
        addTableRow(table, "Téléphone :", facture.getClient() != null ? facture.getClient().getTelephone() : "—", fontLabel, fontValue);
        addTableRow(table, "Description :", facture.getDescription() != null ? facture.getDescription() : "—", fontLabel, fontValue);
        addTableRow(table, "Statut :", facture.getStatut() != null ? facture.getStatut() : "EN_ATTENTE", fontLabel, fontValue);
        doc.add(table);
        doc.add(Chunk.NEWLINE);

        // ── Montant total ──
        doc.add(new Chunk(sep));
        doc.add(Chunk.NEWLINE);
        Paragraph total = new Paragraph("MONTANT TOTAL : " + String.format("%.2f €", facture.getMontant()), fontTotal);
        total.setAlignment(Element.ALIGN_RIGHT);
        doc.add(total);
        doc.add(Chunk.NEWLINE);

        // ── Pied de page ──
        Font fontFooter = new Font(Font.FontFamily.HELVETICA, 9, Font.ITALIC, new BaseColor(148, 163, 184));
        Paragraph footer = new Paragraph("Document généré automatiquement par KOUCLEAN — Propre & Confort", fontFooter);
        footer.setAlignment(Element.ALIGN_CENTER);
        doc.add(footer);

        doc.close();
        return baos.toByteArray();
    }

    private void addTableRow(PdfPTable table, String label, String value, Font fl, Font fv) {
        PdfPCell cellLabel = new PdfPCell(new Phrase(label, fl));
        cellLabel.setBorder(Rectangle.NO_BORDER);
        cellLabel.setPaddingBottom(6f);
        cellLabel.setBackgroundColor(new BaseColor(248, 250, 252));

        PdfPCell cellValue = new PdfPCell(new Phrase(value, fv));
        cellValue.setBorder(Rectangle.NO_BORDER);
        cellValue.setPaddingBottom(6f);

        table.addCell(cellLabel);
        table.addCell(cellValue);
    }
}
