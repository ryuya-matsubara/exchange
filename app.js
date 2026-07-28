function calculate() {
    const midRate = parseFloat(document.getElementById('midRate').value);
    const buyRate = parseFloat(document.getElementById('buyRate').value);
    const sellRate = parseFloat(document.getElementById('sellRate').value);

    // バリデーション
    if (isNaN(midRate) || isNaN(buyRate) || isNaN(sellRate)) {
        alert('すべての項目に数値を入力してください。');
        return;
    }

    if (midRate <= 0 || buyRate <= 0 || sellRate <= 0) {
        alert('0より大きい値を入力してください。');
        return;
    }

    // --- BUY（換金所が円を買う＝あなたが円を売って外貨をもらう）---
    // 1円 = ○外貨 のレート
    // BUYレートが仲値より小さい → 1円で得られる外貨が少ない → あなたに不利
    // 損失率: (仲値 - BUY) / 仲値
    const buyDiffValue = midRate - buyRate;
    const buyLossPercent = (buyDiffValue / midRate) * 100;

    // --- SELL（換金所が円を売る＝あなたが円を買って外貨を渡す）---
    // 1円 = ○外貨 のレート
    // SELLレートが仲値より大きい → 1円買うのに多くの外貨を渡す → あなたに不利
    // 損失率: (SELL - 仲値) / 仲値
    const sellDiffValue = sellRate - midRate;
    const sellLossPercent = (sellDiffValue / midRate) * 100;

    // --- スプレッド ---
    const spread = sellRate - buyRate;
    const spreadPercent = (spread / midRate) * 100;

    // 表示
    document.getElementById('midRateDisplay').textContent = midRate.toFixed(4);
    document.getElementById('midRateDisplay2').textContent = midRate.toFixed(4);
    document.getElementById('buyRateDisplay').textContent = buyRate.toFixed(4);
    document.getElementById('sellRateDisplay').textContent = sellRate.toFixed(4);

    document.getElementById('buyDiff').textContent = buyDiffValue.toFixed(4) + ' 外貨';
    document.getElementById('buyLoss').textContent = buyLossPercent.toFixed(2) + ' %';

    document.getElementById('sellDiff').textContent = sellDiffValue.toFixed(4) + ' 外貨';
    document.getElementById('sellLoss').textContent = sellLossPercent.toFixed(2) + ' %';

    // 具体例の表示（BUY: 10,000円を外貨に換える）
    const buyExample = document.getElementById('buyExample');
    const amountJPY = 10000;
    const idealForeign = amountJPY * midRate;
    const actualForeign = amountJPY * buyRate;
    const buyLossForeign = idealForeign - actualForeign;
    buyExample.innerHTML = `<strong>例:</strong> ${amountJPY.toLocaleString()} 円を外貨に換金する場合<br>` +
        `相場なら ${idealForeign.toFixed(2)} 外貨 → 実際は ${actualForeign.toFixed(2)} 外貨<br>` +
        `<strong>差額: ${buyLossForeign >= 0 ? '-' : '+'}${Math.abs(buyLossForeign).toFixed(2)} 外貨${buyLossForeign >= 0 ? 'の損失' : 'の得'}</strong>`;

    // 具体例の表示（SELL: 外貨100単位を円に換える）
    const sellExample = document.getElementById('sellExample');
    const amountForeign = 100;
    const idealYen = amountForeign / midRate;
    const actualYen = amountForeign / sellRate;
    const sellLossYen = idealYen - actualYen;
    sellExample.innerHTML = `<strong>例:</strong> 外貨${amountForeign}単位を円に換金する場合<br>` +
        `相場なら ${Math.round(idealYen).toLocaleString()} 円 → 実際は ${Math.round(actualYen).toLocaleString()} 円<br>` +
        `<strong>差額: ${sellLossYen >= 0 ? '-' : '+'}${Math.abs(Math.round(sellLossYen)).toLocaleString()} 円${sellLossYen >= 0 ? 'の損失' : 'の得'}</strong>`;

    // スプレッド
    document.getElementById('spreadValue').textContent = spread.toFixed(4) + ' 外貨';
    document.getElementById('spreadPercent').textContent = `仲値に対して ${spreadPercent.toFixed(2)}% の開き`;

    // 結果セクション表示
    document.getElementById('resultSection').style.display = 'block';

    // スクロール
    document.getElementById('resultSection').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ボタンクリックで計算実行
document.getElementById('calculateBtn').addEventListener('click', calculate);

// Enterキーでも計算実行
document.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
        calculate();
    }
});
