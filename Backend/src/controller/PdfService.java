package com.resumebuilder.service;

import com.lowagie.text.*;
import com.lowagie.text.pdf.PdfWriter;
import com.resumebuilder.model.ResumeData;
import java.io.ByteArrayOutputStream;
//import org.springframework.stereotype.Service;

@Service
public class PdfService {

    public byte[] createResumePDF(ResumeData data) {
        ByteArrayOutputStream out = new ByteArrayOutputStream();

        Document document = new Document();
        PdfWriter.getInstance(document, out);
        document.open();

        Font titleFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 20);
        Font sectionFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 14);
        Font textFont = FontFactory.getFont(FontFactory.HELVETICA, 12);

        document.add(new Paragraph(data.getName(), titleFont));
        document.add(new Paragraph(data.getEmail(), textFont));
        document.add(new Paragraph(" "));

        document.add(new Paragraph("Education", sectionFont));
        document.add(new Paragraph(data.getEducation(), textFont));
        document.add(new Paragraph(" "));

        document.add(new Paragraph("Experience", sectionFont));
        document.add(new Paragraph(data.getExperience(), textFont));
        document.add(new Paragraph(" "));

        document.add(new Paragraph("Skills", sectionFont));
        document.add(new Paragraph(data.getSkills(), textFont));

        document.close();
        return out.toByteArray();
    }
}