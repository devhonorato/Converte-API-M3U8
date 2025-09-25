# Converte-API-M3U8

API em Node.js para **baixar e/ou converter vídeos HLS (.m3u8)** em arquivos MP4.  
Pode ser usada em conjunto com a extensão **Sniffer-M3U8** ou de forma independente.

---

## ✨ Funcionalidades
- Recebe uma lista de vídeos HLS (`.m3u8`) e:
  - Retorna **metadados** (resoluções disponíveis, número de segmentos).
  - Converte para **MP4** usando FFmpeg.
- Gera arquivos temporários prontos para download.

---

## 🚀 Instalação
1. Clone o repositório:
```
git clone https://github.com/devhonorato/Converte-API-M3U8.git
cd Converte-API-M3U8
```

2. Instale as dependências:

```
npm install
```

3. Configure o caminho do FFmpeg:

- Edite utils/ffmpegHelper.js e ajuste a linha:

```
ffmpeg.setFfmpegPath('C:/ffmpeg/bin/ffmpeg.exe');
```
para o caminho do seu executável FFmpeg.

4. Inicie o servidor:

```
npm start
```

5. A API estará rodando em:

```
http://localhost:3000
```

## 📡 Endpoints
`POST /video/metadata`

Retorna informações sobre cada playlist M3U8 enviada.

Exemplo de requisição:

```
{
  "videos": [
    { "url": "https://meu-stream.com/video1/playlist.m3u8", "name": "Video 1" }
  ]
}
```
Resposta:

```
[
  {
    "url": "...",
    "name": "Video 1",
    "resolutions": ["1920x1080", "1280x720"],
    "segmentsCount": 42
  }
]
```

`POST /video/convert`

Converte cada M3U8 em MP4 e retorna o caminho do arquivo gerado na pasta tmp/.

Requisição:

```
{
  "videos": [
    { "url": "https://meu-stream.com/video1/playlist.m3u8", "name": "Video 1" }
  ]
}
```

Resposta:

```
[
  {
    "url": "...",
    "name": "Video 1",
    "success": true,
    "file": "tmp/Video-1.mp4"
  }
]
```

## 🗂 Estrutura do Projeto
```
Converte-API-M3U8/
├─ server.js             # Ponto de entrada da aplicação
├─ routes/
│  └─ video.js           # Rotas de metadados e conversão
├─ utils/
│  └─ ffmpegHelper.js    # Funções de integração com FFmpeg
├─ tmp/                  # Pasta de saída dos arquivos MP4
└─ README.md
```

## ⚙️ Tecnologias

- Node.js / Express: criação da API.

- fluent-ffmpeg: interface para o FFmpeg.

- m3u8-parser: leitura e extração de dados das playlists.

## ⚠️ Aviso Legal
Este projeto é para uso educacional e de desenvolvimento.

Respeite direitos autorais e termos de serviço de terceiros.


