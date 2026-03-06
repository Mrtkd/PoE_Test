import os
import json

# openaiライブラリの利用を想定したコードです
# インストール: pip install openai
try:
    from openai import OpenAI
except ImportError:
    OpenAI = None

def generate_strategy_article(scraped_data: dict, openai_api_key: str = None) -> str:
    """
    スクレイピングしたデータを基に、OpenAI APIを使用して日本語の攻略記事を生成する関数。

    Args:
        scraped_data (dict): スクレイピングしたデータの辞書。
            例:
            {
                "title": "アイテム名やタイトル",
                "description": "概要や説明",
                "acquisition": "入手方法（ドロップ場所、購入場所など）",
                "stats": "ステータスや効果",
                "source_url": "情報元のURL"
            }
        openai_api_key (str, optional): OpenAIのAPIキー。省略時は環境変数 'OPENAI_API_KEY' が使用されます。

    Returns:
        str: 生成されたMarkdown形式の攻略記事。
    """
    if OpenAI is None:
        return "エラー: openaiライブラリがインストールされていません。'pip install openai' を実行してください。"

    # APIキーの設定
    api_key = openai_api_key or os.getenv("OPENAI_API_KEY")
    if not api_key:
        return "エラー: OpenAI APIキーが設定されていません。環境変数 'OPENAI_API_KEY' を設定するか、引数で渡してください。"

    client = OpenAI(api_key=api_key)

    # データをJSON文字列に変換してプロンプトに組み込みやすくする
    data_str = json.dumps(scraped_data, ensure_ascii=False, indent=2)

    # プロンプトの構築
    # ユーザーの要件:
    # 1. 英語の原文がある場合は自然な日本語に翻訳
    # 2. 箇条書きを多用する
    # 3. 入手方法（ドロップする場所や購入できる場所など）が最初にわかる構成にする
    # 4. 記事の末尾に、情報元のソースURLへのリンクを必ず含める
    prompt = f"""
以下のスクレイピングデータを基に、ユーザーが見やすいゲームの攻略記事を作成してください。
原文が英語の場合は、自然な日本語に翻訳してください。

【厳守するルール】
1. 構成の最初に「入手方法（ドロップする場所、購入できる場所、条件など）」を記載すること。
2. 箇条書きを多用し、視覚的にわかりやすく整理すること。
3. 自然で読みやすい日本語の文章にすること。
4. 記事の末尾に、必ず情報元のソースURLへのリンク（例: 「情報元: [URL]」）を含めること。

【スクレイピングデータ】
{data_str}
"""

    try:
        response = client.chat.completions.create(
            model="gpt-3.5-turbo",  # GPT-4を使用する場合は "gpt-4" に変更
            messages=[
                {"role": "system", "content": "あなたは優秀なゲーム攻略サイトの専属ライターです。"},
                {"role": "user", "content": prompt}
            ],
            temperature=0.7,
        )
        return response.choices[0].message.content.strip()
    except Exception as e:
        return f"API呼び出し中にエラーが発生しました: {e}"

if __name__ == "__main__":
    # テスト用のモックデータ（英語の原文を想定）
    mock_scraped_data = {
        "title": "Sword of the Night Sky",
        "description": "A legendary sword forged from the fragments of a fallen star. It emits a faint blue glow in the dark and greatly increases the wielder's agility.",
        "acquisition": "Drops from the 'Starlight Dragon' boss in the 'Celestial Peak' dungeon with a 5% drop rate. Can also be purchased from the mysterious merchant in the 'Hidden Valley' for 500,000 gold.",
        "stats": "Attack Power: 150, Agility: +20, Durability: 100/100",
        "source_url": "https://example.com/wiki/sword_of_the_night_sky"
    }

    print("--- 記事生成テスト開始 ---")

    # テスト実行のためにAPIキーを取得
    test_api_key = os.getenv("OPENAI_API_KEY")

    if test_api_key:
        print("APIキーが見つかりました。記事を生成しています...\n")
        article = generate_strategy_article(mock_scraped_data, openai_api_key=test_api_key)
        print("【生成された攻略記事】\n")
        print(article)
    else:
        print("OPENAI_API_KEYが設定されていないため、実際のAPI呼び出しはスキップします。")
        print("コードのロジックは実装済みです。APIキーを設定して実行してください。")

        # APIキーがない場合のプロンプト内容確認用出力
        print("\n【生成されるプロンプトのプレビュー】")
        data_preview = json.dumps(mock_scraped_data, ensure_ascii=False, indent=2)
        print(f"構成の最初に「入手方法」を記載し、箇条書きを多用し、末尾に {mock_scraped_data['source_url']} を含める指示が出されます。")
