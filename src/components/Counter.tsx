import React, { useState } from 'react';

interface CounterProps {
  title: string;
  initialValue?: number;
}

const Counter: React.FC<CounterProps> = ({ title, initialValue = 0 }) => {
  const [count, setCount] = useState<number>(initialValue);

  // カウントアップ関数
  const handleIncrement = (): void => {
    setCount((prev) => prev + 1);
  };

  // 【追加】カウントダウン関数
  // 戻り値がないため void 型を指定
  const handleDecrement = (): void => {
    setCount((prev) => prev - 1);
  };

  const handleReset = (): void => {
    setCount(initialValue);
  };

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px', marginBottom: '10px' }}>
      <h2>{title}</h2>
      <p style={{ fontSize: '24px', fontWeight: 'bold' }}>現在のカウント: {count}</p>
      
      {/* ボタンの配置エリア */}
      <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
        <button onClick={handleIncrement}>
          + 増やす
        </button>

        {/* 【追加】カウントダウンボタン */}
        <button onClick={handleDecrement}>
          - 減らす
        </button>
        
        <button onClick={handleReset}>
          リセット
        </button>
      </div>
    </div>
  );
};

export default Counter;