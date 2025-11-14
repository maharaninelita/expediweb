from flask import Flask, render_template, request, jsonify
from models.population import simulate_population

app = Flask(__name__)

catch_history = []  # Menyimpan jumlah tangkapan

# =========================
# ROUTES HALAMAN
# =========================
@app.route('/')
def index():
    return render_template('index.html')

@app.route('/about')
def about():
    return render_template('aboutus.html')

@app.route('/contact')
def contact():
    return render_template('contact.html')

@app.route('/dashboard')
def dashboard():
    return render_template('dashboard.html')

@app.route('/game')
def game():
    return render_template('game.html')

@app.route('/oceanpedia')
def oceanpedia():
    return render_template('oceanpedia.html')

# =========================
# ROUTES TAMBAHAN (AGAR TIDAK 404)
# =========================

@app.route('/makan')
def makan():
    return render_template('makan.html')   # pastikan makan.html ada di templates/

@app.route('/produk')
def produk():
    return render_template('produk.html')  # pastikan produk.html ada di templates/

@app.route('/tentang')
def tentang():
    return render_template('tentang.html')  # atau aboutus.html kalau namanya beda

# Jika dashboard punya menu lain, tambahkan di sini:
# @app.route('/xxx')
# def xxx():
#     return render_template('xxx.html')


# =========================
# API GAME
# =========================
@app.route('/api/catch', methods=['POST'])
def catch_fish():
    data = request.get_json()
    caught = data.get('fish_count', 1)
    catch_history.append(caught)

    result = simulate_population(catch_history)
    return jsonify(result)

# =========================
# RUN SERVER
# =========================
if __name__ == '__main__':
    app.run(debug=True)
