// utils/ffmpegHelper.js
import ffmpeg from "fluent-ffmpeg";
import fs from "fs";
import path from "path";

// Definir caminho do FFmpeg
ffmpeg.setFfmpegPath('C:/ffmpeg/bin/ffmpeg.exe');

// Garante que a pasta tmp exista
const tmpDir = path.join(process.cwd(), "tmp");
if (!fs.existsSync(tmpDir)) fs.mkdirSync(tmpDir, { recursive: true });

/**
 * Retorna o conteúdo do M3U8 (metadados do vídeo)
 * @param {string} url - URL do M3U8
 */
export async function getVideoMetadata(url) {
  const response = await fetch(url);
  const text = await response.text();
  return text;
}

/**
 * Converte M3U8 para MP4 usando FFmpeg e mostra progresso no console
 * @param {string} m3u8Url - URL do vídeo
 * @param {string} name - Nome do arquivo de saída
 * @returns {Promise<string>} - Caminho do arquivo convertido
 */
export async function convertToMP4(m3u8Url, name) {
  const safeName = sanitizeFileName(name);
  const outputPath = path.join(tmpDir, `${safeName}.mp4`);

  // Obter duração total do vídeo
  const duration = await new Promise((resolve, reject) => {
    ffmpeg.ffprobe(m3u8Url, (err, metadata) => {
      if (err) return reject(err);
      resolve(metadata.format.duration); // duração em segundos
    });
  });

  return new Promise((resolve, reject) => {
    ffmpeg(m3u8Url)
      .videoCodec("copy")
      .audioCodec("aac")
      .outputOptions("-bsf:a aac_adtstoasc")
      .on("progress", (progress) => {
        if (!progress.timemark) return;
        const parts = progress.timemark.split(":").map(parseFloat);
        const seconds = parts[0] * 3600 + parts[1] * 60 + parts[2];
        const percent = (seconds / duration) * 100;
        console.log(`Progresso: ${percent.toFixed(2)}% (${progress.timemark})`);
      })
      .on("end", () => {
        console.log("Conversão concluída!");
        resolve(outputPath);
      })
      .on("error", (err) => {
        console.error("Erro no FFmpeg:", err);
        reject(err);
      })
      .save(outputPath);
  });
}

// função para sanitizar o nome do arquivo
function sanitizeFileName(name) {
  return name.replace(/[\/\\:*?"<>|]/g, "-"); // troca caracteres proibidos por "-"
}