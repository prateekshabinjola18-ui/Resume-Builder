export async function POST(request) {
  try {
    const body = await request.json();
    const {
      user_name = 'Your Name',
      email = '',
      phone = '',
      location = '',
      summary = '',
      skills = [],
      experience = [],
      education = [],
      projects = [],
      template = 'modern'
    } = body;

    // Generate HTML content for the resume
    const htmlContent = generateResumeHTML({
      user_name,
      email,
      phone,
      location,
      summary,
      skills,
      experience,
      education,
      projects,
      template
    });

    // For now, we'll return a simple text-based PDF placeholder
    // In a real implementation, you would use a PDF generation library
    const pdfContent = generateSimplePDF(htmlContent);
    
    const headers = new Headers({
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="${user_name.replace(/[^a-zA-Z0-9]/g, '_')}_resume.pdf"`
    });

    return new Response(pdfContent, { headers });
  } catch (error) {
    console.error('Error generating PDF:', error);
    return Response.json({ error: 'Failed to generate PDF' }, { status: 500 });
  }
}

function generateResumeHTML(data) {
  const { user_name, email, phone, location, summary, skills, experience, education, projects } = data;
  
  const contactInfo = [email, phone, location].filter(Boolean).join(' | ');
  
  const experienceSection = experience.length > 0 ? `
    <div class="section">
      <h2>Experience</h2>
      ${experience.map(exp => `
        <div class="item">
          <div class="item-header">
            <h3>${exp.title}</h3>
            <span class="date">${exp.startDate} - ${exp.endDate || 'Present'}</span>
          </div>
          <div class="company">${exp.company}${exp.location ? `, ${exp.location}` : ''}</div>
          ${exp.description ? `<p>${exp.description}</p>` : ''}
        </div>
      `).join('')}
    </div>
  ` : '';

  const educationSection = education.length > 0 ? `
    <div class="section">
      <h2>Education</h2>
      ${education.map(edu => `
        <div class="item">
          <div class="item-header">
            <h3>${edu.degree}</h3>
            <span class="date">${edu.startDate} - ${edu.endDate}</span>
          </div>
          <div class="company">${edu.school}${edu.location ? `, ${edu.location}` : ''}</div>
          ${edu.gpa ? `<p>GPA: ${edu.gpa}</p>` : ''}
        </div>
      `).join('')}
    </div>
  ` : '';

  const skillsSection = skills.length > 0 ? `
    <div class="section">
      <h2>Skills</h2>
      <div class="skills">${skills.join(', ')}</div>
    </div>
  ` : '';

  const projectsSection = projects.length > 0 ? `
    <div class="section">
      <h2>Projects</h2>
      ${projects.map(project => `
        <div class="item">
          <h3>${project.name}</h3>
          ${project.description ? `<p>${project.description}</p>` : ''}
          ${project.technologies && project.technologies.length > 0 ? 
            `<p><strong>Technologies:</strong> ${Array.isArray(project.technologies) ? project.technologies.join(', ') : project.technologies}</p>` : ''}
          ${project.url ? `<p><a href="${project.url}">${project.url}</a></p>` : ''}
        </div>
      `).join('')}
    </div>
  ` : '';

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>${user_name} - Resume</title>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 800px; margin: 0 auto; padding: 20px; }
        .header { text-align: center; border-bottom: 2px solid #333; padding-bottom: 20px; margin-bottom: 20px; }
        .header h1 { margin: 0; font-size: 2.5em; }
        .contact { color: #666; margin-top: 10px; }
        .section { margin-bottom: 25px; }
        .section h2 { border-bottom: 1px solid #ccc; padding-bottom: 5px; margin-bottom: 15px; }
        .item { margin-bottom: 15px; }
        .item-header { display: flex; justify-content: space-between; align-items: baseline; }
        .item-header h3 { margin: 0; }
        .date { color: #666; font-size: 0.9em; }
        .company { color: #666; font-style: italic; margin-bottom: 5px; }
        .skills { font-weight: normal; }
        p { margin: 5px 0; }
        a { color: #0066cc; }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>${user_name}</h1>
        ${contactInfo ? `<div class="contact">${contactInfo}</div>` : ''}
      </div>
      
      ${summary ? `
        <div class="section">
          <h2>Professional Summary</h2>
          <p>${summary}</p>
        </div>
      ` : ''}
      
      ${experienceSection}
      ${educationSection}
      ${skillsSection}
      ${projectsSection}
    </body>
    </html>
  `;
}

function generateSimplePDF(htmlContent) {
  // This is a placeholder for PDF generation
  // In a real implementation, you would use a library like puppeteer, html-pdf, or similar
  // For now, we'll return a simple text representation
  
  const textContent = htmlContent
    .replace(/<[^>]*>/g, '\n')
    .replace(/\n\s*\n/g, '\n')
    .trim();
  
  // Create a simple PDF-like structure (this is just a placeholder)
  const pdfHeader = '%PDF-1.4\n';
  const pdfContent = `1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R >>\nendobj\n4 0 obj\n<< /Length ${textContent.length} >>\nstream\nBT\n/F1 12 Tf\n50 750 Td\n(${textContent.replace(/\n/g, ') Tj\\n(')})\nTj\nET\nendstream\nendobj\nxref\n0 5\n0000000000 65535 f\n0000000009 00000 n\n0000000074 00000 n\n0000000120 00000 n\n0000000179 00000 n\ntrailer\n<< /Size 5 /Root 1 0 R >>\nstartxref\n${200 + textContent.length}\n%%EOF`;
  
  // Convert to ArrayBuffer
  const encoder = new TextEncoder();
  return encoder.encode(pdfHeader + pdfContent);
}