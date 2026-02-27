# Emerald Horizon | System Walkthrough

This system uses a Random Forest Regressor trained on the California Housing dataset to provide real-time market valuations for homes.

## 🧠 The Brain: Random Forest Regressor
- **Architecture**: An ensemble of 100 Decision Trees.
- **Training Data**: 20,640 house block groups in California.
- **Accuracy**: achieving an R² score of ~0.80 and RMSE of ~0.50 (in $100k units).
- **Features Analyzed**:
  - `Median Income`: The median income for households within a block.
  - `House Age`: Median age of a house within a block.
  - `Avg Rooms`: Average number of rooms per household.
  - `Avg Bedrooms`: Average number of bedrooms per household.
  - `Population`: Total number of people residing within a block.
  - `Avg Occupation`: Average number of household members.
  - `Latitude/Longitude`: Geographic coordinates.

## 🌐 The Interface: Emerald Horizon UI
- **Tech Stack**: FastAPI (Python), Vanilla JS, CSS3 (Glassmorphism).
- **Aesthetic**: Premium Dark Mode with dynamic background blobs and emerald accents.
- **Real-time**: Leverages `fetch` API for asynchronous predictions without page reloads.

## 🚀 How to Use
1.  **Access**: Open your browser and navigate to `http://localhost:8000`.
2.  **Input**: Enter values for the house parameters. We've provided realistic defaults.
3.  **Predict**: Click "Calculate Valuation".
4.  **Result**: Watch the price counter animate to the predicted market value.

## 📁 Project Structure
```bash
/
├── main.py           # FastAPI Application
├── model_train.py    # Training Script
├── models/           # Serialized Model & Scalers
├── static/           # UI Assets (CSS, JS)
├── templates/        # HTML Layout
└── requirements.txt  # Dependencies
```
