Web app for recording water meter readings. It scans the customer QR code and reads the meter serial number with OCR.

Built for Tirta Musi meter readers. A reader logs in, scans the customer's QR code to open their record, then points the camera at the meter. OCR runs in the browser with Tesseract.js and on the server with OpenCV and Pytesseract to read the serial number.

Each visit records the start reading, end reading and usage in cubic meters, together with photos of the meter and the house. The app shows the last three months of usage and estimates the end reading from that average.

A monthly status view lists which customers have been recorded and which are still pending. The frontend uses React and Vite, and the backend is Flask with SQLAlchemy on MySQL.
