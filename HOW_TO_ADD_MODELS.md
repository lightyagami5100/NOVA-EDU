# How to Add Models to Portable Nova

Since Nova runs off a USB stick, it uses its own isolated `data` folder for models, instead of the one installed on your main computer. This means even if you have `llama3` installed on your PC, you need to "export" it to the USB drive for Nova to see it.

There are two ways to do this:

## Method 1: The Easy Way (Automated Script)

We have included a PowerShell script to automatically find models on your PC and copy them to the USB drive.

1.  **Open a Terminal** (PowerShell) in the root of your USB drive (where `usb_run.bat` is).
2.  **Run the script**:
    ```powershell
    .\tools\export_model.ps1 -Model "llama3"
    ```
    *(Replace "llama3" with the name of the model you want to copy)*

The script will:
- Find your local Ollama installation.
- Locate the model's "manifest" (the recipe) and "blobs" (the data).
- Copy them into the correct folders on your USB drive (`data\ollama_models`).

## Method 2: The Hard Way (Manual Copy)

If the script doesn't work or you prefer doing it manually, here is how Ollama stores models.

### 1. Understand the Structure
Ollama models are split into two parts:
- **Manifests**: JSON files that describe the model.
- **Blobs**: The actual data files (sha256 hashes).

On your PC, these are usually located at:
`C:\Users\<YourName>\.ollama\models`

On the USB, they need to go to:
`[USB_ROOT]\data\ollama_models`

### 2. Copy the Manifest
1.  Navigate to your PC's folder: `C:\Users\<YourName>\.ollama\models\manifests\registry.ollama.ai\library`.
2.  Find the folder for your model (e.g., `llama3`).
3.  Inside, you'll find a file named `latest` (or another tag name). This is the manifest.
4.  **Create the same folder structure on your USB**:
    `data\ollama_models\manifests\registry.ollama.ai\library\llama3`
5.  Copy the `latest` file into that folder.

### 3. Copy the Blobs
1.  Open the manifest file (the `latest` file you just copied) with a text editor (Notepad).
2.  Look for `"digest"` fields like this:
    ```json
    "digest": "sha256:8934d96d3f08982e95922b2b7a2c6a96a855582d05d9e05d0765e05d5d6776b"
    ```
3.  These long strings are filenames in the `blobs` directory.
4.  Go to your PC's blobs folder: `C:\Users\<YourName>\.ollama\models\blobs`.
5.  Find the files that match the digests in your manifest. Note: The files on disk usually have `sha256-` prefix replaced by just the hash, or sometimes `sha256-` is part of the name depending on version. Usually, it's just the hash.
    *Actually, in Windows `.ollama\models\blobs`, the files are named `sha256-<hash>`.*
6.  **Create the blobs folder on your USB**:
    `data\ollama_models\blobs`
7.  Copy the specific blob files referenced in the manifest to this folder.

### 4. Restart Nova
Once the files are copied, run `usb_run.bat` again. The model should now be available!
