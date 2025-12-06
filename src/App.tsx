import React from 'react';
import './App.css';
import Counter from './components/Counter';

const App: React.FC = () => {
  return (
    <div className="App" style={{ margin: '20px' }}>
      <h1>TypeScript カウンターアプリ</h1>
      
      {/* 正常な呼び出し */}
      <Counter title="カウンター A" initialValue={0} />
      
      <hr style={{ margin: '20px 0' }} />

      {/* initialValueを省略しても、Counter側でデフォルト値(=0)を設定しているのでOK */}
      <Counter title="カウンター B (初期値なし)" />
    </div>
  );
}

export default App;