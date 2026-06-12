document.addEventListener('DOMContentLoaded', () => {
    const qrInput = document.getElementById('qr-input');
    const generateBtn = document.getElementById('generate-btn');
    const qrImage = document.getElementById('qr-image');
    const downloadBtn = document.getElementById('download-btn');

    let currentQrUrl = '';

    function generateQR() {
        const text = qrInput.value.trim();
        if (!text) {
            alert('Por favor, insira uma URL ou texto.');
            return;
        }

        // Utilizando a API qrserver
        currentQrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(text)}`;
        
        qrImage.src = currentQrUrl;
        qrImage.style.display = 'block';
    }

    generateBtn.addEventListener('click', generateQR);

    qrInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            generateQR();
        }
    });

    downloadBtn.addEventListener('click', async () => {
        if (!currentQrUrl) {
            alert('Gere um código QR primeiro!');
            return;
        }

        try {
            const response = await fetch(currentQrUrl);
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.style.display = 'none';
            a.href = url;
            a.download = 'qrcode.png';
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error('Erro ao baixar o QR Code:', error);
            alert('Não foi possível baixar o QR Code. Tente abrir a imagem em uma nova aba e salvar.');
        }
    });

    // Gerar o QR code inicial
    generateQR();
});
