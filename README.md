# Crack Survey

Extract the ZIP. Create a repository at https://github.com/new and upload all five extracted files directly to its top level. Commit the files. Keep survey photos out of the repository.

At https://vercel.com/new connect GitHub and import this repository. Select Other if prompted. Keep the project root at the repository root, with no build command or dependencies. Deploy and open the production URL on your phone. Share that URL with colleagues.

## On site

1. Open the link online in your phone browser and wait for Offline ready. Test a reload in airplane mode before relying on offline use. Clearing site data removes the offline copy and saved numbers.
2. Enter enclosure and crack numbers from 1 to 9999. Enclosure 1 and crack 17 produce E01 above 17.
3. Open camera and allow access. Keep the crack clear of the bottom-centre label. Capture uses the video stream resolution. For a full-resolution original, take a picture with your phone camera first and choose the existing photo.
4. Check the label. Save to the selected folder or download the JPEG and verify the file before leaving the preview. Next crack increases the number by one. Change both fields when moving to another enclosure.
5. The app saves a flattened JPEG with a UTC timestamp in its filename. It does not retain original EXIF metadata. Keep original images separately for survey records. No image is uploaded by this app.

Local development uses Python 3. In the extracted folder run `python -m http.server 8000` and open http://localhost:8000 on the same computer. For phone camera access use the HTTPS deployment.

## Save location and print size

Choose a writable survey folder each time you open the app. Change switches folders. With browser downloads, your browser decides the location. For desktop testing open http://localhost:8000 in Chrome or Edge. Run the server from the updated folder.

Exports are 960 × 720 JPEGs with 300 dpi JFIF density, corresponding to 3.2 inches wide by 2.4 inches high. Imported photos use light grey margins to preserve the entire field of view. Landscape 4:3 fills the frame. If your report editor ignores density, set width to 3.2 inches with proportions locked. Keep full-resolution originals separately for close inspection.

## Full-screen camera

Use Open camera for the live view. The white outline marks the 4:3 area saved from the centre of the screen. Rotate to landscape for a wider view. The shaded area and camera controls are excluded from the JPEG. A tap sends a focus point on supported devices. The yellow square shows your tap and cannot guarantee sharpness. Check the preview before saving.

Phone camera opens the system capture or file picker. Use the phone's own focus controls, then accept the photo. The app adds the label after capture. For this option and imported photos, the whole photo is fitted with margins if needed. Some desktop browsers show a file picker. Use HTTPS or localhost. To update, replace the project files and reopen the site after closing old tabs.
