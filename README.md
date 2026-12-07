# Shadow English 0.5
Ver.0.4の録音・評価・教材を維持。AI音声はGitHub Actionsで事前生成したMP3（3話者、14教材）を利用。端末上のAIモデルは不要。音声生成前のZIPにはMP3はありません。

## 更新手順
1. ZIPを展開し、直下のファイルを既存リポジトリのmainにアップロード（.githubは手順2で登録してもよい）。
2. GitHubのAdd file > Create new fileで `.github/workflows/shadow-pages.yml` を作成し、同梱の同名ファイルの内容を貼り付けてCommit。既にアップロード済みなら不要。
3. Settings > Pages > Sourceを GitHub Actions に変更。
4. Actions > Shadow English MP3 and Pages > Run workflow > main > Run workflow。成功後、既存URLで利用可能。以後教材変更時も手動実行。
5. AI教材を開き、配信音声確認後に再生。保存リンクは全体MP3。人間音声は従来の外部配信。

生成にAPIキーは不要。GitHub Actionsの利用制限、モデル配信元への接続、依存ライブラリの動作に依存します。実機・生成・公開は未検証。シャドーイングの連続再生は文間約0.35秒、文同期は生成時の時刻。保存したMP3はファイルアプリ等で再生できるがアプリ内オフライン再生は未対応。Kokoro: https://github.com/hexgrad/kokoro (Apache-2.0)。人間音声の出典・手動同期仕様は従来どおり。
