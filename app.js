function calculate() {
    const midRate = parseFloat(document.getElementById('midRate').value);
    const sellRate = parseFloat(document.getElementById('sellRate').value);
    const buyRate = parseFloat(document.getElementById('buyRate').value);

    // バリデーション
    if (isNaN(midRate) || isNaN(sellRate) || isNaN(buyRate)) {
        alert('すべての項目に数値を入力してください。');
        return;
    }

    if (midRate <= 0 || sellRate <= 0 || buyRate <= 0) {
        alert('0より大きい値を入力してください。');
        return;
    }

    // --- Sell（外貨→円）の計算 ---
    // 仲値より低いレートで売らされる → 損失
    const sellDiff = midRate - sellRate;
    const sellLossPercent = (sellDiff / midRate) * 100;

    // --- Buy（円→外貨）の計算 ---
    // 仲値より高いレートで買わされる → 損失
    const buyDiff = buyRate - midRate;
    const buyLossPercent = (buyDiff / midRate) * 100;

    // --- スプレッド ---
    const spread = buyRate - sellRate;
    const spreadPercent = (spread / midRate) * 100;

    // 表示
    document.getElementById('midRateDisplay').textContent = midRate.toFixed(2);
    document.getElementById('midRateDisplay2').textContent = midRate.toFixed(2);
    document.getElementById('sellRateDisplay').textContent = sellRate.toFixed(2);
    document.getElementById('buyRateDisplay').textContent = buyRate.toFixed(2);

    document.getElementById('sellDiff').textContent = sellDiff.toFixed(2) + ' 円';
    document.getElementById('sellLoss').textContent = sellLossPercent.toFixed(2) + ' %';

    document.getElementById('buyDiff').textContent = buyDiff.toFixed(2) + ' 円';
    document.getElementById('buyLoss').textContent = buyLossPercent.toFixed(2) + ' %';

    // 具体例の表示
    const sellExample = document.getElementById('sellExample');
    const amountForeign = 100;
    const idealSellJPY = amountForeign * midRate;
    const actualSellJPY = amountForeign * sellRate;
    const sellLossJPY = idealSellJPY - actualSellJPY;
    sellExample.innerHTML = `<strong>例:</strong> 外貨${amountForeign}単位を円に換金する場合<br>` +
        `相場なら ${idealSellJPY.toLocaleString()} 円 → 実際は ${actualSellJPY.toLocaleString()} 円<br>` +
        `<strong>差額: -${sellLossJPY.toLocaleString()} 円の損失</strong>`;

    const buyExample = document.getElementById('buyExample');
    const amountJPY = 10000;
    const idealBuyForeign = amountJPY / midRate;
    const actualBuyForeign = amountJPY / buyRate;
    const buyLossForeign = idealBuyForeign - actualBuyForeign;
    buyExample.innerHTML = `<strong>例:</strong> ${amountJPY.toLocaleString()} 円を外貨に換金する場合<br>` +
        `相場なら ${idealBuyForeign.toFixed(2)} 単位 → 実際は ${actualBuyForeign.toFixed(2)} 単位<br>` +
        `<strong>差額: -${buyLossForeign.toFixed(2)} 単位の損失</strong>`;

    // スプレッド
    document.getElementById('spreadValue').textContent = spread.toFixed(2) + ' 円';
    document.getElementById('spreadPercent').textContent = `仲値に対して ${spreadPercent.toFixed(2)}% の開き`;

    // 結果セクション表示
    document.getElementById('resultSection').style.display = 'block';

    // スクロール
    document.getElementById('resultSection').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Enterキーでも計算実行
document.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
        calculate();
    }
});
