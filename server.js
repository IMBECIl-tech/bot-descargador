import express from 'express';
import yts from 'yt-search';
import ytdl from 'ytdl-core';

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/download', async (req, res) => {
    const text = req.query.text;
    if (!text) return res.status(400).json({ error: 'Falta el nombre de la canción' });

    try {
        const resultado = await yts(text);
        const video = resultado.videos[0];
        if (!video) return res.status(404).json({ error: 'No encontrado' });

        res.setHeader('Content-Type', 'audio/mpeg');
        res.setHeader('Content-Disposition', `attachment; filename="audio.mp3"`);
        res.setHeader('X-Video-Title', encodeURIComponent(video.title));
        res.setHeader('X-Video-Url', video.url);

        ytdl(video.url, { filter: 'audioonly', quality: 'highestaudio' }).pipe(res);

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error al procesar YouTube' });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor de música corriendo en el puerto ${PORT}`);
});