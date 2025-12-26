from flask import Flask, render_template, send_from_directory
import os
from datetime import datetime

app = Flask(__name__,
            static_folder='static',
            template_folder='templates')


@app.route('/')
def home():
    now = datetime.now()
    new_year = datetime(now.year + 1, 1, 1, 0, 0, 0) if now.month == 12 and now.day == 31 else datetime(now.year, 12,
                                                                                                        31, 23, 59, 59)
    time_left = new_year - now

    return render_template('index.html',
                           year=now.year,
                           next_year=now.year + 1,
                           days_left=time_left.days,
                           hours_left=time_left.seconds // 3600,
                           minutes_left=(time_left.seconds % 3600) // 60)


@app.route('/static/<path:filename>')
def static_files(filename):
    return send_from_directory('static', filename)


@app.route('/secret-message')
def secret_message():
    return {
        'message': 'Я безумно сильно тебя люблю! 💖',
        'from': 'Твой парень',
        'year': 2025,
        'wishes': [
            'Будь счастлива каждый день',
            'Пусть все мечты сбудутся',
            'Здоровья и улыбок',
            'Любви и тепла'
        ]
    }


@app.route('/api/random-compliment')
def random_compliment():
    compliments = [
        "Ты самая красивая девушка на свете",
        "Твоя улыбка освещает мою жизнь",
        "Ты невероятно умная",
        "Твое чувство юмора делает меня счастливым",
        "Ты самая добрая душа, которую я знаю",
    ]
    import random
    return {
        'compliment': random.choice(compliments),
        'timestamp': datetime.now().strftime('%Y-%m-%d %H:%M:%S')
    }


@app.route('/api/send-love', methods=['POST'])
def send_love():
    return {
        'status': 'success',
        'message': 'Любовь отправлена! ❤️',
        'delivered_to': 'Самая прекрасная девушка',
        'timestamp': datetime.now().isoformat()
    }


@app.route('/about')
def about():
    return """
    <!DOCTYPE html>
    <html>
    <head>
        <title>О сайте-поздравлении</title>
        <style>
            body { font-family: Arial; background: linear-gradient(135deg, #0c0032, #240090); color: white; text-align: center; padding: 50px; }
            .container { max-width: 800px; margin: 0 auto; background: rgba(255,255,255,0.1); padding: 30px; border-radius: 20px; }
            h1 { color: #ff6b9d; }
            .heart { font-size: 50px; color: #ff6b9d; animation: pulse 2s infinite; }
            @keyframes pulse { 0% { transform: scale(1); } 50% { transform: scale(1.2); } 100% { transform: scale(1); } }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="heart">❤️</div>
            <h1>Сайт-поздравление с Новым Годом</h1>
            <p>Этот сайт был создан с любовью специально для самой прекрасной девушки.</p>
            <p><a href="/" style="color: #00ffea;">← Вернуться на главную</a></p>
        </div>
    </body>
    </html>
    """


if __name__ == '__main__':
    os.makedirs('static/css', exist_ok=True)
    os.makedirs('static/js', exist_ok=True)
    os.makedirs('templates', exist_ok=True)

    print("🎄 Сервер запускается на Replit...")
    print("💖 Скоро появится ссылка...")

    app.run(debug=False, host='0.0.0.0', port=5000)