### Fixed

- Voice: Cohere Transcribe, Qwen3-ASR, Parakeet, Groq and a voice server no longer give text that repeats one phrase many times, for example "The city of the city of the city of…". A video transcript leaves out that part and says that some speech in the video could not be understood. Dictation shows "OpenBot could not understand this recording" and keeps the text that it understood before that part. Lists and schedules with similar sentences are kept. A server must also be on this version.
