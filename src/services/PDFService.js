import jsPDF from 'jspdf';
import 'jspdf-autotable';

export const PDFService = {
    /**
     * Gera uma Portaria de Movimentação/Designação em PDF.
     * @param {object} data - Dados do processo e usuário.
     */
    generatePortaria: (data) => {
        const doc = new jsPDF();
        const pageWidth = doc.internal.pageSize.getWidth();

        // Configurações Iniciais
        doc.setFont("times", "normal");

        // --- CABEÇALHO ---
        // Logotipo (Simulado com texto por enquanto, idealmente addImage)
        doc.setFontSize(12);
        doc.setFont("times", "bold");
        doc.text("GOVERNO DO ESTADO X", pageWidth / 2, 20, { align: "center" });
        doc.text("SECRETARIA DE EDUCAÇÃO - SEDUC", pageWidth / 2, 25, { align: "center" });

        // Linha
        doc.setLineWidth(0.5);
        doc.line(20, 30, pageWidth - 20, 30);

        // --- TÍTULO ---
        doc.setFontSize(14);
        doc.setFont("times", "bold");
        const portariaNum = Math.floor(Math.random() * 1000) + "/" + new Date().getFullYear();
        doc.text(`PORTARIA Nº ${portariaNum}`, pageWidth / 2, 45, { align: "center" });

        // --- EMENTA (Resumo lateral) ---
        doc.setFontSize(10);
        doc.setFont("times", "italic");
        const ementa = "Dispõe sobre a movimentação/designação de servidor público e dá outras providências.";
        // Texto justificado à direita (simulado)
        const splitEmenta = doc.splitTextToSize(ementa, 80);
        doc.text(splitEmenta, pageWidth - 90, 55);

        // --- CORPO DO TEXTO ---
        doc.setFontSize(12);
        doc.setFont("times", "normal");

        const texto = `
      O SECRETÁRIO DE EDUCAÇÃO, no uso de suas atribuições legais,
      
      RESOLVE:
      
      Art. 1º Designar o(a) servidor(a) ${data.servidorNome || "NOME DO SERVIDOR"}, matrícula nº ${data.matricula || "000.000-0"}, ocupante do cargo de ${data.cargo || "Analista"}, para exercer suas atividades junto ao setor ${data.setorDestino || "SETOR DE TI"}, a contar desta data.
      
      Art. 2º Revogam-se as disposições em contrário.
    `;

        const splitTexto = doc.splitTextToSize(texto, pageWidth - 40);
        doc.text(splitTexto, 20, 80);

        // --- DATA E LOCAL ---
        const dataAtual = new Date().toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' });
        doc.text(`Capital, ${dataAtual}.`, pageWidth - 20, 150, { align: "right" });

        // --- ASSINATURA ---
        doc.line(pageWidth / 2 - 40, 180, pageWidth / 2 + 40, 180);
        doc.setFontSize(11);
        doc.setFont("times", "bold");
        doc.text("SECRETÁRIO DE EDUCAÇÃO", pageWidth / 2, 185, { align: "center" });

        // Salvar
        doc.save(`Portaria_${portariaNum.replace('/', '-')}.pdf`);
    }
};
