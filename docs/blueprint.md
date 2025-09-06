# **App Name**: BreedWise

## Core Features:

- Image Upload & Prediction: Allow the FLW to upload a photo of a cow/buffalo, send it to the backend for breed prediction, and show the top 3 predicted breeds with confidence scores.
- Breed Description: Use a generative AI tool to fetch a concise description of the predicted breed, covering origin, key traits, and milk yield. Display this information to the user.
- Translation: Offer the ability to translate the breed description into local languages (English and Hindi).
- Manual Correction: Provide a dropdown menu to manually correct the breed if the AI prediction is incorrect. Store the corrections for model retraining.
- Image Quality Check: Perform a basic check on the uploaded image for blurriness or darkness, and display a warning message if the image quality is poor.
- API Endpoint: Provide a REST API endpoint to classify an image. The image file is expected in the multipart/form-data format. This endpoint provides integration with other applications like the Bharat Pashudhan App (BPA).

## Style Guidelines:

- Primary color: Grass Green (#3DDC84) to evoke the natural environment where cattle and buffalo reside.
- Background color: Light Sage (#E0EEE8), providing a calm and unobtrusive backdrop.
- Accent color: Earthy Brown (#A0522D) as a contrast color that suggests stability and reliability.
- Body and headline font: 'PT Sans', a humanist sans-serif, will be used for both body text and headings to offer a modern yet welcoming feel, which is easy to read for users of varying literacy levels.
- Use simple, easily recognizable icons related to cattle and buffalo breeds. Ensure icons are distinct and intuitive for users with varying levels of literacy.
- Employ a mobile-first, single-column layout for ease of use on various devices. Prioritize key information (breed predictions, confidence scores) at the top.
- Use subtle animations (e.g., loading spinners, progress bars) during image upload and processing to provide feedback without overwhelming the user.