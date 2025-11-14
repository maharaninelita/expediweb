import numpy as np
import pandas as pd

def predict_production(species: str):
    """
    Prediksi produksi ikan dan MSY (Maximum Sustainable Yield)
    dengan model logistic growth sederhana.
    """

    # Parameter default tiap spesies
    base_params = {
        "Tongkol": {"r": 0.45, "K": 10000},
        "Tuna": {"r": 0.35, "K": 12000},
        "Cakalang": {"r": 0.5, "K": 9000},
        "default": {"r": 0.4, "K": 8000}
    }

    params = base_params.get(species, base_params["default"])
    r, K = params["r"], params["K"]

    # Simulasi produksi 10 tahun terakhir
    years = np.arange(2015, 2025)
    N = [K * 0.4]  # stok awal
    for _ in range(1, len(years)):
        growth = N[-1] + r * N[-1] * (1 - N[-1] / K)
        harvest = np.random.uniform(0.3, 0.6) * N[-1]
        N.append(max(0, growth - harvest))

    N = np.array(N)
    prediksi = N * np.random.uniform(0.9, 1.1, len(N))

    # Hitung MSY
    msy_value = (r * K) / 4
    trend = (prediksi[-1] - prediksi[0]) / prediksi[0]

    hasil = {
        "years": years.tolist(),
        "production": prediksi.round(2).tolist(),
        "r": r,
        "K": K,
        "msy_value": round(msy_value, 2),
        "trend": round(trend, 3)
    }

    return hasil
