/**
 * ============================================
 * GENERADOR DE PDF INTERACTIVO - Script
 * TP10 - PISWD 7° 2° B
 * ============================================
 */

// Variable global para almacenar el PDF generado
let currentPDF = null;

/**
 * Inicialización al cargar la página
 */
document.addEventListener('DOMContentLoaded', function () {
    // Establecer la fecha actual como valor por defecto
    const dateInput = document.getElementById('date');
    const today = new Date().toISOString().split('T')[0];
    dateInput.value = today;

    // Agregar validación en tiempo real
    addFormValidation();
});

/**
 * Agregar validación visual en tiempo real a los campos del formulario
 */
function addFormValidation() {
    const inputs = document.querySelectorAll('input, select, textarea');

    inputs.forEach(input => {
        input.addEventListener('blur', function () {
            if (this.required && !this.value.trim()) {
                this.style.borderColor = '#ef4444';
            } else {
                this.style.borderColor = '';
            }
        });

        input.addEventListener('input', function () {
            if (this.value.trim()) {
                this.style.borderColor = '';
            }
        });
    });
}

/**
 * Generar el informe PDF con los datos del formulario
 */
async function generateReport() {
    // Validar campos requeridos
    const form = document.getElementById('reportForm');
    const requiredFields = form.querySelectorAll('[required]');
    let isValid = true;

    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            field.style.borderColor = '#ef4444';
            isValid = false;
        }
    });

    if (!isValid) {
        showNotification('⚠️ Por favor, completá todos los campos requeridos.', 'error');
        return;
    }

    // Obtener la librería jsPDF
    const { jsPDF } = window.jspdf;

    // Obtener los valores del formulario
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const age = document.getElementById('age').value.trim();
    const bloodType = document.getElementById('bloodType').value;
    const project = document.getElementById('project').value.trim();
    const date = document.getElementById('date').value;
    const observations = document.getElementById('observations').value.trim();

    // Formatear la fecha
    const formattedDate = formatDate(date);

    // Crear nuevo documento PDF
    const doc = new jsPDF();

    // Configuración de colores
    const primaryColor = [99, 102, 241];    // Indigo
    const secondaryColor = [100, 116, 139]; // Slate
    const textDark = [15, 23, 42];          // Slate-900
    const textLight = [148, 163, 184];      // Slate-400

    // ========== ENCABEZADO ==========
    // Fondo del encabezado
    doc.setFillColor(...primaryColor);
    doc.rect(0, 0, 210, 45, 'F');

    // Título principal
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(24);
    doc.setFont('helvetica', 'bold');
    doc.text('INFORME DE USUARIO', 105, 22, { align: 'center' });

    // Subtítulo
    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    doc.text('EEST N.º 1 - "Eduardo Ader" Vicente López', 105, 32, { align: 'center' });
    doc.text('Proyecto de Implementación de Sitios Web Dinámicos', 105, 39, { align: 'center' });

    // ========== INFORMACIÓN DEL DOCUMENTO ==========
    doc.setFillColor(241, 245, 249); // Fondo gris claro
    doc.rect(0, 45, 210, 12, 'F');

    doc.setTextColor(...textLight);
    doc.setFontSize(9);
    doc.text(`Documento generado el ${formattedDate} | 7° año 2° B - 2025`, 105, 52, { align: 'center' });

    // ========== SECCIÓN DE DATOS PERSONALES ==========
    let yPos = 70;

    // Título de sección
    doc.setFillColor(...primaryColor);
    doc.rect(15, yPos - 5, 4, 15, 'F');

    doc.setTextColor(...textDark);
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('DATOS PERSONALES', 25, yPos + 5);

    yPos += 20;

    // Línea divisoria
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.5);
    doc.line(15, yPos - 5, 195, yPos - 5);

    // Grid de datos
    const leftCol = 20;
    const rightCol = 110;

    // Columna izquierda
    drawDataField(doc, leftCol, yPos, '👤 Nombre Completo', name, textLight, textDark);
    drawDataField(doc, leftCol, yPos + 20, '📧 Correo Electrónico', email, textLight, textDark);
    drawDataField(doc, leftCol, yPos + 40, '💼 Proyecto / Curso', project, textLight, textDark);

    // Columna derecha  
    drawDataField(doc, rightCol, yPos, '🎂 Edad', age + ' años', textLight, textDark);
    drawDataField(doc, rightCol, yPos + 20, '🩸 Grupo Sanguíneo', bloodType, textLight, textDark);
    drawDataField(doc, rightCol, yPos + 40, '📅 Fecha', formattedDate, textLight, textDark);

    yPos += 70;

    // ========== SECCIÓN DE OBSERVACIONES ==========
    if (observations) {
        // Título de sección
        doc.setFillColor(...primaryColor);
        doc.rect(15, yPos - 5, 4, 15, 'F');

        doc.setTextColor(...textDark);
        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.text('OBSERVACIONES', 25, yPos + 5);

        yPos += 20;

        // Caja de observaciones
        doc.setFillColor(248, 250, 252);
        doc.roundedRect(15, yPos - 5, 180, 40, 3, 3, 'F');

        doc.setTextColor(...secondaryColor);
        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');

        // Dividir el texto en líneas
        const lines = doc.splitTextToSize(observations, 170);
        doc.text(lines, 20, yPos + 5);

        yPos += 50;
    }

    // ========== PIE DE PÁGINA ==========
    const pageHeight = doc.internal.pageSize.height;

    // Línea decorativa
    doc.setDrawColor(...primaryColor);
    doc.setLineWidth(1);
    doc.line(15, pageHeight - 25, 195, pageHeight - 25);

    // Texto del pie
    doc.setTextColor(...textLight);
    doc.setFontSize(8);
    doc.text('Este documento fue generado automáticamente mediante la aplicación "Generador de PDF Interactivo"', 105, pageHeight - 18, { align: 'center' });
    doc.text('TP10 - PISWD | © 2025 - Todos los derechos reservados', 105, pageHeight - 12, { align: 'center' });

    // Guardar referencia al PDF
    currentPDF = doc;

    // Generar vista previa
    const pdfDataUri = doc.output('datauristring');
    const reportContainer = document.getElementById('reportContainer');
    reportContainer.innerHTML = '<iframe src="' + pdfDataUri + '"></iframe>';

    // Mostrar botón de descarga
    document.getElementById('downloadSection').style.display = 'block';

    // Mostrar notificación de éxito
    showNotification('✅ ¡PDF generado exitosamente!', 'success');
}

/**
 * Dibujar un campo de datos en el PDF
 */
function drawDataField(doc, x, y, label, value, labelColor, valueColor) {
    // Etiqueta
    doc.setTextColor(...labelColor);
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.text(label, x, y);

    // Valor
    doc.setTextColor(...valueColor);
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.text(value || 'N/A', x, y + 8);
}

/**
 * Formatear fecha a formato legible en español
 */
function formatDate(dateString) {
    const date = new Date(dateString + 'T00:00:00');
    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    };
    return date.toLocaleDateString('es-AR', options);
}

/**
 * Descargar el PDF generado
 */
function downloadPDF() {
    if (currentPDF) {
        const name = document.getElementById('name').value.trim();
        const fileName = 'Informe_' + name.replace(/\s+/g, '_') + '_' + Date.now() + '.pdf';
        currentPDF.save(fileName);
        showNotification('⬇️ Descargando: ' + fileName, 'success');
    } else {
        showNotification('⚠️ Primero debes generar un PDF', 'error');
    }
}

/**
 * Limpiar el formulario y resetear la vista previa
 */
function clearForm() {
    const form = document.getElementById('reportForm');
    form.reset();

    // Restablecer la fecha actual
    const dateInput = document.getElementById('date');
    const today = new Date().toISOString().split('T')[0];
    dateInput.value = today;

    // Resetear estilos de validación
    const inputs = form.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.style.borderColor = '';
    });

    // Resetear vista previa
    document.getElementById('reportContainer').innerHTML = `
        <div class="preview-placeholder">
            <span class="placeholder-icon">📄</span>
            <p>Completá el formulario y hacé clic en <strong>"Generar Informe PDF"</strong> para ver la vista previa aquí.</p>
        </div>
    `;

    // Ocultar botón de descarga
    document.getElementById('downloadSection').style.display = 'none';

    // Limpiar referencia al PDF
    currentPDF = null;

    showNotification('🗑️ Formulario limpiado', 'info');
}

/**
 * Mostrar notificación temporal
 */
function showNotification(message, type = 'info') {
    // Remover notificación existente si la hay
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    // Crear elemento de notificación
    const notification = document.createElement('div');
    notification.className = 'notification notification-' + type;
    notification.textContent = message;

    // Estilos inline para la notificación
    notification.style.cssText = `
        position: fixed;
        bottom: 24px;
        right: 24px;
        padding: 16px 24px;
        border-radius: 12px;
        font-size: 0.95rem;
        font-weight: 500;
        color: white;
        z-index: 1000;
        animation: slideIn 0.3s ease;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
    `;

    // Color según tipo
    switch (type) {
        case 'success':
            notification.style.background = 'linear-gradient(135deg, #10b981, #059669)';
            break;
        case 'error':
            notification.style.background = 'linear-gradient(135deg, #ef4444, #dc2626)';
            break;
        default:
            notification.style.background = 'linear-gradient(135deg, #6366f1, #4f46e5)';
    }

    // Agregar animación CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    document.head.appendChild(style);

    document.body.appendChild(notification);

    // Remover después de 3 segundos
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease forwards';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}
