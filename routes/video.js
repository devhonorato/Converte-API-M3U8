// router/videos.js
import express from "express";
import fetch from "node-fetch";
import m3u8Parser from "m3u8-parser";
import { getVideoMetadata, convertToMP4 } from "../utils/ffmpegHelper.js";

const router = express.Router();

/**
 * Retorna metadados de vários M3U8
 */
router.post("/metadata", async (req, res) => {
  const { videos } = req.body; // espera { videos: [ {url, name}, ... ] }
  if (!Array.isArray(videos) || videos.length === 0) {
    return res.status(400).json({ error: "Array de vídeos é obrigatório" });
  }

  try {
    const results = await Promise.all(
      videos.map(async ({ url, name }) => {
        try {
          const response = await fetch(url);
          const m3u8Text = await response.text();

          const parser = new m3u8Parser.Parser();
          parser.push(m3u8Text);
          parser.end();

          const playlist = parser.manifest;
          const resolutions = playlist.playlists?.map(p => p.attributes.RESOLUTION) || ["original"];
          const segmentsCount = playlist.segments?.length || 0;

          return {
            url,
            name,
            resolutions,
            segmentsCount,
          };
        } catch (err) {
          return { url, name, error: err.message };
        }
      })
    );

    res.json(results);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/**
 * Converte vários M3U8 para MP4
 */
router.post("/convert", async (req, res) => {
  const { videos } = req.body; // espera { videos: [ {url, name}, ... ] }
  if (!Array.isArray(videos) || videos.length === 0) {
    return res.status(400).json({ error: "Array de vídeos é obrigatório" });
  }

  try {
    const results = [];

    for (const { url, name } of videos) {
      if (!url || !name) {
        results.push({ url, name, error: "url e name são obrigatórios" });
        continue;
      }

      try {
        const outputPath = await convertToMP4(url, name);
        results.push({ url, name, success: true, file: outputPath });
      } catch (err) {
        results.push({ url, name, error: err.message });
      }
    }

    res.json(results);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;

