import math

def calculate_msy(r, K):
    """
    Hitung Maximum Sustainable Yield (MSY)
    r = growth rate
    K = carrying capacity
    """
    msy = (r * K) / 4
    return msy

def simulate_population(catch_data):
    """
    Simulasi populasi ikan berdasarkan tangkapan (catch_data)
    """
    r = 0.8  # tingkat pertumbuhan alami
    K = 1000  # kapasitas maksimum populasi
    msy = calculate_msy(r, K)

    total_catch = sum(catch_data)
    remaining_population = K - total_catch
    remaining_population = max(remaining_population, 0)

    return {
        "msy": round(msy, 2),
        "remaining_population": round(remaining_population, 2),
        "total_catch": total_catch
    }
