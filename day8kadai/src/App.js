import React, { useState } from 'react';

function App() {
  // 1. 状態（State）の定義
  const [city, setCity] = useState(''); // 入力された都市名
  const [weather, setWeather] = useState(null); // 取得した天気データ
  const [loading, setLoading] = useState(false); // 読み込み中かどうか
  const [error, setError] = useState(null); // エラーメッセージ

  // APIキーの貼り付け
  const API_KEY = 'API_KEY';

  // 2. 天気情報を取得する関数
  const fetchWeather = async (e) => {
    e.preventDefault(); // フォーム送信時のページリロードを防ぐ
    
    if (!city) return; // 空の場合は何もしない

    setLoading(true);
    setError(null);
    setWeather(null);

    try {
      // APIへのリクエストURL (lang=jaで日本語化, units=metricで摂氏温度)
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&lang=ja&appid=${API_KEY}`;
      
      const response = await fetch(url);
      const data = await response.json();

      if (response.ok) {
        setWeather(data); // 成功したらデータをセット
      } else {
        setError(`エラー: ${data.message}`); // APIからエラーが返った場合（都市名間違いなど）
      }
    } catch (err) {
      setError('通信エラーが発生しました');
    } finally {
      setLoading(false); // 成功しても失敗してもロード状態を解除
    }
  };

  // 3. 画面の表示
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>お天気検索アプリ</h1>
      
      <form onSubmit={fetchWeather} style={styles.form}>
        <input
          type="text"
          placeholder="都市名を入力 (例: Tokyo, Osaka)"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          style={styles.input}
        />
        <button type="submit" style={styles.button}>検索</button>
      </form>

      {/* 読み込み中の表示 */}
      {loading && <p>読み込み中...</p>}

      {/* エラーの表示 */}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {/* 天気データの表示（weatherデータがある時だけ表示） */}
      {weather && (
        <div style={styles.weatherCard}>
          <h2>{weather.name} の天気</h2>
          <div style={styles.weatherInfo}>
            <img 
              src={`http://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`} 
              alt="天気アイコン" 
            />
            <p style={styles.temp}>{Math.round(weather.main.temp)}°C</p>
          </div>
          <p style={styles.desc}>{weather.weather[0].description}</p>
          <p>湿度: {weather.main.humidity}% / 風速: {weather.wind.speed}m/s</p>
        </div>
      )}
    </div>
  );
}

// 簡易的なスタイリング（CSSファイルの代わりにJSオブジェクトで定義）
const styles = {
  container: {
    textAlign: 'center',
    padding: '20px',
    fontFamily: 'sans-serif',
    maxWidth: '500px',
    margin: '0 auto',
  },
  title: {
    color: '#333',
  },
  form: {
    marginBottom: '20px',
  },
  input: {
    padding: '10px',
    fontSize: '16px',
    borderRadius: '4px',
    border: '1px solid #ccc',
    marginRight: '10px',
  },
  button: {
    padding: '10px 20px',
    fontSize: '16px',
    backgroundColor: '#007BFF',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  weatherCard: {
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '20px',
    marginTop: '20px',
    backgroundColor: '#f9f9f9',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
  weatherInfo: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  temp: {
    fontSize: '48px',
    margin: '0 10px',
    fontWeight: 'bold',
  },
  desc: {
    fontSize: '20px',
    textTransform: 'capitalize',
  }
};

export default App;