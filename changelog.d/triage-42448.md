### Fixed

- Use Qwen3-ASR, which knows Cantonese better, when you select Cantonese or Chinese in Settings › Voice ›
  Language while dictation uses Parakeet. Before, dictation changed to Whisper large-v3 turbo, which
  often wrote wrong words for Cantonese. If you already use Whisper, select Qwen3-ASR under Speech
  recognition in Settings › Voice.
