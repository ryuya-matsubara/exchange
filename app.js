function calculate() {
    const midRate = parseFloat(document.getElementById('midRate').value);
    const buyingRate = parseFloat(document.getElementById('buyingRate').value);
    const sellingRate = parseFloat(document.getElementById('sellingRate').value);

    // バリデーション
    if (isNaN(midRate) || isNaN(buyingRate) || isNaN(sellingRate)) {
        alert('すべての項目に数値を入力してください。');
        return;
    }

    if (midRate <= 0 || buyingRate <= 0 || sellingRate <= 0) {
        alert('0より大きい値を入力してください。');
        return;
    }

    // --- BUYING（換金所が外貨を買う＝あなたが外貨を売って円を得る）---
    // 1円 = ○外貨 のレート
    // BUYINGレートが仲値より大きい → 1円で多くの外貨を渡す必要がある → あなたが損
    // BUYINGレートが仲値より小さい → 1円で少ない外貨で済む → 通常こちら（換金所が得する方向）
    // 実際は: あなたが外貨を売る場合、BUYINGレートが大きいほどあなたに有利（1円もらうのに渡す外貨が少ない…ではなく）
    // 整理: 1円=0.0064外貨(BUYING) vs 1円=0.0067外貨(仲値)
    // → あなたが100外貨を売る場合: BUYING: 100/0.0064=15,625円 もらえる、仲値: 100/0.0067=14,925円
    // → BUYINGが小さい方があなたに有利？ いや逆。
    // 正しい考え方: あなたが外貨を売って円をもらう
    // 1円あたりBUYINGレートの外貨を渡す → BUYINGが小さい＝少ない外貨で1円もらえる＝あなたに有利
    // 仲値より BUYINGが小さい → あなたに有利（通常ありえない）
    // 仲値より BUYINGが大きい → あなたに不利（多くの外貨を渡して1円）
    // 通常、換金所は BUYING > 仲値 にして利益を得る（あなたから多く外貨を取る）
    // 損失率: (BUYING - 仲値) / 仲値
    const buyingDiffValue = buyingRate - midRate;
    const buyingLossPercent = (buyingDiffValue / midRate) * 100;

    // --- SELLING（換金所が外貨を売る＝あなたが円を払って外貨を得る）---
    // 1円=○外貨 のレート
    // SELLINGが小さい → 1円でもらえる外貨が少ない → あなたに不利
    // 仲値より SELLINGが小さい → あなたに不利
    // 損失率: (仲値 - SELLING) / 仲値
    const sellingDiffValue = midRate - sellingRate;
    const sellingLossPercent = (sellingDiffValue / midRate) * 100;

    // --- スプレッド ---
    // BUYING > SELLING が通常（換金所の利益）
    const spread = buyingRate - sellingRate;
    const spreadPercent = (spread / midRate) * 100;

    // 表示
    document.getElementById('midRateDisplay').textContent = midRate.toFixed(4);
    document.getElementById('midRateDisplay2').textContent = midRate.toFixed(4);
    document.getElementById('buyingRateDisplay').textContent = buyingRate.toFixed(4);
    document.getElementById('sellingRateDisplay').textContent = sellingRate.toFixed(4);

    document.getElementById('buyingDiff').textContent = buyingDiffValue.toFixed(4) + ' 外貨';
    document.getElementById('buyingLoss').textContent = buyingLossPercent.toFixed(2) + ' %';

    document.getElementById('sellingDiff').textContent = sellingDiffValue.toFixed(4) + ' 外貨';
    document.getElementById('sellingLoss').textContent = sellingLossPercent.toFixed(2) + ' %';

    // 具体例の表示（BUYING: 外貨100単位を円に換える）
    const buyingExample = document.getElementById('buyingExample');
    const amountForeign = 100;
    const idealYenFromSell = amountForeign / midRate;
    const actualYenFromSell = amountForeign / buyingRate;
    const buyingLossYen = idealYenFromSell - actualYenFromSell;
    buyingExample.innerHTML = `<strong>例:</strong> 外貨${amountForeign}単位を円に換金する場合<br>` +
        `相場なら ${Math.round(idealYenFromSell).toLocaleString()} 円 → 実際は ${Math.round(actualYenFromSell).toLocaleString()} 円<br>` +
        `<strong>差額: ${buyingLossYen >= 0 ? '-' : '+'}${Math.abs(Math.round(buyingLossYen)).toLocaleString()} 円${buyingLossYen >= 0 ? 'の損失' : 'の得'}</strong>`;

    // 具体例の表示（SELLING: 10,000円を外貨に換える）
    const sellingExample = document.getElementById('sellingExample');
    const amountJPY = 10000;
    const idealForeignFromBuy = amountJPY * midRate;
    const actualForeignFromBuy = amountJPY * sellingRate;
    const sellingLossForeign = idealForeignFromBuy - actualForeignFromBuy;
    sellingExample.innerHTML = `<strong>例:</strong> ${amountJPY.toLocaleString()} 円を外貨に換金する場合<br>` +
        `相場なら ${idealForeignFromBuy.toFixed(2)} 外貨 → 実際は ${actualForeignFromBuy.toFixed(2)} 外貨<br>` +
        `<strong>差額: ${sellingLossForeign >= 0 ? '-' : '+'}${Math.abs(sellingLossForeign).toFixed(2)} 外貨${sellingLossForeign >= 0 ? 'の損失' : 'の得'}</strong>`;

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
