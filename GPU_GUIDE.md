# Enabling GPU Acceleration for Nova

To achieve "buttery smooth" performance, Nova (via Ollama) must utilize your GPU.

## Step 1: Check Detection
When you run `usb_run.bat`, look for this message:
```
[SYSTEM] Scanning for Neural Processing Unit (GPU)...
[OK] NVIDIA GPU Detected.
[HARDWARE] NVIDIA GeForce RTX 3060 (example)
```
OR
```
[OK] AMD Radeon GPU Detected.
```

## Step 2: Troubleshooting

### If it says "[WARNING] No dedicated GPU detected"
1.  **NVIDIA Users**:
    *   **Fix**: Download and install the [NVIDIA CUDA Toolkit](https://developer.nvidia.com/cuda-downloads).
2.  **AMD Users**:
    *   **Requirements**: Ollama on Windows supports AMD Radeon RX 6000, 7000, and some older series.
    *   **Drivers**: Ensure you have the latest [AMD Adrenalin Drivers](https://www.amd.com/en/support).
    *   **Optimization**: If your card is older (e.g., RX 580), you might need to set `HSA_OVERRIDE_GFX_VERSION=10.3.0` in your environment variables, though Nova tries to handle defaults.

### If it detects GPU but is still slow
1.  **Model Size**: You might be running a model too large for your VRAM.
    *   *Check*: Try a smaller model like `phi3:mini` or `gemma:2b`.
2.  **VRAM Spillover**: If the model is larger than your GPU VRAM, it "leaks" to CPU RAM, becoming very slow.
    *   *Fix*: Use quantized models (e.g., `q4_0` or `q5_0` tags).

## Technical Note
Nova attempts to force GPU usage. If this fails due to missing drivers or incompatible hardware, it silently falls back to CPU to prevent crashing. The key is ensuring your **Drivers** are installed so Ollama can "see" the hardware.
