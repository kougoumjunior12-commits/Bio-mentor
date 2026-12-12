import { buildPdfFileName, nettoyerTextePdf } from './academie';
import { parseMarkdownBlocks, stripMarkdownInline } from './markdown';

export async function generateAcademicPdf(params: {
  prefix: 'Cours' | 'TD' | 'Plan' | 'Memoire' | 'Soutenance' | 'Examen';
  titre: string;
  sousTitre: string;
  chapitre: string;
  contenuMarkdown: string;
}): Promise<void> {
  const { jsPDF } = await import('jspdf');
  const { prefix, titre, sousTitre, chapitre, contenuMarkdown } = params;
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 16;
  const maxLineWidth = pageWidth - margin * 2;
  let y = 24;

  const ensureSpace = (neededMm: number) => {
    if (y + neededMm > pageHeight - 18) {
      doc.addPage();
      y = 24;
    }
  };

  // Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(15, 23, 42);
  const titleLines = doc.splitTextToSize(nettoyerTextePdf(titre), maxLineWidth);
  doc.text(titleLines, margin, y);
  y += titleLines.length * 7 + 1;

  // Subtitle
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(10.5);
  doc.setTextColor(71, 85, 105);
  const subLines = doc.splitTextToSize(nettoyerTextePdf(sousTitre), maxLineWidth);
  doc.text(subLines, margin, y);
  y += subLines.length * 5 + 6;

  // Render parsed Markdown blocks
  const blocks = parseMarkdownBlocks(contenuMarkdown);
  for (const block of blocks) {
    if (block.type === 'hr') {
      ensureSpace(6);
      doc.setDrawColor(203, 213, 225);
      doc.line(margin, y, pageWidth - margin, y);
      y += 5;
      continue;
    }

    if (block.type === 'h1' || block.type === 'h2') {
      ensureSpace(12);
      y += 3;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(13);
      doc.setTextColor(15, 118, 110);
      const lines = doc.splitTextToSize(nettoyerTextePdf(stripMarkdownInline(block.text)), maxLineWidth);
      doc.text(lines, margin, y);
      y += lines.length * 6 + 2;
      continue;
    }

    if (block.type === 'h3' || block.type === 'h4') {
      ensureSpace(10);
      y += 2;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11.5);
      doc.setTextColor(3, 105, 161);
      const lines = doc.splitTextToSize(nettoyerTextePdf(stripMarkdownInline(block.text)), maxLineWidth);
      doc.text(lines, margin, y);
      y += lines.length * 5.5 + 1.5;
      continue;
    }

    if (block.type === 'blockquote') {
      doc.setFont('helvetica', 'italic');
      doc.setFontSize(10);
      doc.setTextColor(51, 65, 85);
      const lines = doc.splitTextToSize(nettoyerTextePdf(stripMarkdownInline(block.text)), maxLineWidth - 6);
      ensureSpace(lines.length * 5 + 4);
      doc.text(lines, margin + 4, y);
      y += lines.length * 5 + 3;
      continue;
    }

    if (block.type === 'list') {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(10);
      doc.setTextColor(30, 41, 59);
      block.items.forEach((item, idx) => {
        const bullet = block.ordered ? `${idx + 1}. ` : '- ';
        const text = bullet + nettoyerTextePdf(stripMarkdownInline(item));
        const lines = doc.splitTextToSize(text, maxLineWidth - 4);
        ensureSpace(lines.length * 4.8 + 2);
        doc.text(lines, margin + 3, y);
        y += lines.length * 4.8 + 1.5;
      });
      y += 2;
      continue;
    }

    if (block.type === 'table') {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(15, 23, 42);
      const headerLine = nettoyerTextePdf(block.headers.map(stripMarkdownInline).join(' | '));
      const headerWrapped = doc.splitTextToSize(headerLine, maxLineWidth);
      ensureSpace(headerWrapped.length * 4.8 + 3);
      doc.text(headerWrapped, margin, y);
      y += headerWrapped.length * 4.8 + 1.5;

      doc.setFont('helvetica', 'normal');
      doc.setTextColor(30, 41, 59);
      for (const row of block.rows) {
        const rowLine = nettoyerTextePdf(row.map(stripMarkdownInline).join(' | '));
        const rowWrapped = doc.splitTextToSize(rowLine, maxLineWidth);
        ensureSpace(rowWrapped.length * 4.5 + 2);
        doc.text(rowWrapped, margin, y);
        y += rowWrapped.length * 4.5 + 1.5;
      }
      y += 3;
      continue;
    }

    // Paragraph
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(30, 41, 59);
    const lines = doc.splitTextToSize(nettoyerTextePdf(stripMarkdownInline(block.text)), maxLineWidth);
    ensureSpace(lines.length * 4.8 + 3);
    doc.text(lines, margin, y);
    y += lines.length * 4.8 + 2.5;
  }

  // Add running headers & footers on every page (matching FicheBioPDF in utils_academie.py)
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p += 1) {
    doc.setPage(p);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(100, 116, 139);
    doc.text(
      'BioMentor Academie - Support de Cours & Travaux Diriges',
      pageWidth - margin,
      12,
      { align: 'right' }
    );
    doc.setDrawColor(226, 232, 240);
    doc.line(margin, 15, pageWidth - margin, 15);

    doc.setFont('helvetica', 'italic');
    doc.setFontSize(8);
    doc.setTextColor(128, 128, 128);
    doc.text(`Page ${p}/${totalPages}`, pageWidth / 2, pageHeight - 10, { align: 'center' });
  }

  doc.save(buildPdfFileName(prefix, chapitre));
}
