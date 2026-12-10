const originalLessons=[
['My Morning Routine','朝の習慣',[['I usually wake up at around seven.','普段7時ごろに起きます。'],['The first thing I do is make a cup of coffee.','最初にコーヒーを入れます。'],['Then, I take a few minutes to plan my day.','それから数分かけて一日の予定を立てます。'],['It helps me start the day with a clear mind.','すっきりした気持ちで一日を始められます。']]],
['At a Coffee Shop','カフェで注文',[['Could I get a small latte, please?','小さいラテをお願いします。'],['Would you like it hot or iced?','ホットとアイスのどちらにしますか？'],['Iced, please, and could you make it less sweet?','アイスで、甘さ控えめにできますか？'],['Sure, your drink will be ready in a minute.','もちろんです。すぐにご用意します。']]],
['Making Plans','友人との予定',[['Are you doing anything this weekend?','今週末は何か予定がありますか？'],['I was thinking about going to the park.','公園に行こうと思っていました。'],['That sounds great. What time should we meet?','いいですね。何時に会いましょうか？'],['How about ten in the morning?','午前10時はどうですか？']]],
['A Tennis Match','テニス',[['I felt a little nervous before the match.','試合前は少し緊張しました。'],['My coach told me to focus on the next point.','コーチは次のポイントに集中するように言いました。'],['I tried to move my feet and stay calm.','足を動かし、落ち着くようにしました。'],['By the end, I was really enjoying the game.','最後には試合を心から楽しんでいました。']]],
['Finding Your Way','道案内',[['Excuse me, is there a station near here?','すみません、この近くに駅はありますか？'],['Go straight until you reach the traffic lights.','信号までまっすぐ進んでください。'],['Turn left and you will see it on your right.','左に曲がると右手に見えます。'],['Thank you so much for your help.','助けていただきありがとうございます。']]],
['Learning Something New','新しい学び',[['Learning a new skill takes time and patience.','新しい技能を学ぶには時間と忍耐が必要です。'],['You do not have to get everything right at first.','最初からすべて正しくできる必要はありません。'],['Try to practice a little bit every day.','毎日少しずつ練習してみましょう。'],['Small improvements can make a big difference.','小さな進歩が大きな違いを生みます。']]],
['At the Airport','空港',[['Could you tell me where the check-in counter is?','チェックインカウンターはどこですか？'],['It is just past the entrance on the left.','入口を過ぎた左側です。'],['Do I need to show my passport here?','ここでパスポートを見せる必要がありますか？'],['Yes, please have it ready along with your ticket.','はい、航空券と一緒にご用意ください。']]]];

originalLessons.push(
['A Change of Plans','予定の変更',[['I was going to meet a friend after work, but something came up.','仕事の後に友人と会う予定でしたが、急用が入りました。'],['I sent her a quick message to let her know.','すぐにメッセージで知らせました。'],['She said we could meet tomorrow instead.','代わりに明日会えると言ってくれました。'],['That worked out better for both of us.','結局、二人にとってその方が都合がよかったです。']]],
['A Better Practice Session','練習の工夫',[['I used to practice the same thing over and over.','以前は同じことを何度も練習していました。'],['Now I set a small goal before each session.','今は練習前に小さな目標を立てます。'],['When something goes wrong, I try to figure out why.','うまくいかないときは理由を考えます。'],['It makes my practice much more effective.','そうすると練習の効果がずっと高まります。']]],
['Why Food Smells Good','食べ物の香り',[['Have you ever noticed how different food tastes when you have a cold?','風邪をひくと食べ物の味が違うことに気づいたことはありますか？'],['A lot of what we call flavor actually comes from our sense of smell.','風味と呼ぶものの多くは実際には嗅覚に由来します。'],['As we chew, aroma molecules travel toward the nose.','かむと香りの分子が鼻の方へ移動します。'],['That is one reason why smell plays such an important role in enjoying food.','それが食事を楽しむうえで香りが重要な理由の一つです。']]],
['Asking for Help','助けを求める',[['Sorry to bother you, but could you give me a hand?','お邪魔してすみませんが、手を貸してもらえますか？'],['I am trying to connect my phone to the Wi-Fi.','スマホをWi-Fiにつなごうとしています。'],['I can see the network, but I cannot seem to get online.','ネットワークは見えますが、接続できないようです。'],['Would you mind showing me how to do it?','やり方を教えていただけますか？']]],
['Taking a Break','休憩の大切さ',[['I had been working for hours without taking a break.','何時間も休まず仕事をしていました。'],['At some point, I realized I was reading the same sentence again and again.','ある時、同じ文を何度も読んでいると気づきました。'],['So I went outside for a short walk.','そこで外に出て少し散歩しました。'],['When I got back, it was much easier to concentrate.','戻るとずっと集中しやすくなりました。']]],
['At a Restaurant','レストラン',[['Have you had a chance to look at the menu?','メニューはご覧になりましたか？'],['Yes, but I am having trouble deciding what to order.','はい、でも何を注文するか迷っています。'],['If you like something spicy, I would recommend the chicken.','辛いものがお好きならチキンがおすすめです。'],['That sounds good. I will give it a try.','おいしそうですね。それにします。']]],
['A Small Discovery','小さな発見',[['I recently started listening to English on my way to work.','最近、通勤中に英語を聞き始めました。'],['At first, I could only pick out a few words.','最初は数語しか聞き取れませんでした。'],['After listening to the same recording several times, I began to notice patterns.','同じ録音を何度か聞くと、パターンに気づき始めました。'],['Now I can understand much more without looking at the script.','今は原稿を見なくてもずっと理解できます。']]]);
const lessons=originalLessons.map((l,i)=>({id:'ai-'+i,title:l[0],topic:l[1],lines:l[2],kind:'ai'}));
lessons.push({id:'voa-1',kind:'human',title:'Welcome!',topic:'初対面の会話 · VOA',source:'https://learningenglish.voanews.com/a/lets-learn-english-lesson-one/3111026.html',audio:'https://voa-audio.voanews.eu/vle/2016/02/08/49485bf8-4277-47f6-9abe-617ee2473f8c.mp3?download=1',lines:[['Pete: Hi! Are you Anna?','こんにちは！アンナですか？'],['Anna: Yes! Hi there! Are you Pete?','はい！こんにちは！ピートですか？'],['Pete: I am Pete.','ピートです。'],['Anna: Nice to meet you.','はじめまして。']]},{id:'voa-2',kind:'human',title:'Hello, I’m Anna!',topic:'自己紹介 · VOA',source:'https://learningenglish.voanews.com/a/lets-learn-english-lesson-2-hello/3113733.html',audio:'https://voa-audio.voanews.eu/vle/2016/02/10/56246d7b-5fa4-42d2-90b0-d403e6b46227.mp3?download=1',lines:[['Jonathan: Hey, Pete! Who’s your friend?','やあピート！お友達は誰？'],['Pete: She is Anna. She is new to D.C.','アンナです。ワシントンに来たばかりです。'],['Jonathan: Where are you from?','どちらの出身ですか？'],['Anna: I am from a small town.','小さな町の出身です。']]});

lessons.push(...[
  {
    "id": "miki-s1-01",
    "title": "S1 EP01 — The Match Point",
    "topic": "Beyond the Baseline ｜ あと1ポイント",
    "kind": "ai",
    "series": "miki",
    "episode": 1,
    "lines": [
      [
        "I had a match point, and I still lost.",
        "マッチポイントがあったのに、負けちゃった。"
      ],
      [
        "What were you thinking before your last serve?",
        "最後のサーブの前、何を考えていた？"
      ],
      [
        "I was trying not to make a mistake.",
        "ミスをしないようにしていた。"
      ],
      [
        "Next time, choose a target and trust your swing.",
        "次は狙う場所を決めて、自分のスイングを信じよう。"
      ],
      [
        "Do you think I can become a professional player?",
        "私、プロになれると思う？"
      ],
      [
        "Nobody knows yet. But we can work on it together.",
        "まだ誰にも分からない。でも一緒に取り組めるよ。"
      ],
      [
        "Then I'll see you at practice tomorrow.",
        "じゃあ、明日の練習でね。"
      ]
    ],
    "speakers": [
      "Miki",
      "Ken",
      "Miki",
      "Ken",
      "Miki",
      "Ken",
      "Miki"
    ]
  },
  {
    "id": "miki-s1-02",
    "title": "S1 EP02 — What Went Wrong?",
    "topic": "Beyond the Baseline ｜ 敗戦の分析",
    "kind": "ai",
    "series": "miki",
    "episode": 2,
    "lines": [
      [
        "Let's watch the last game again.",
        "最後のゲームをもう一度見よう。"
      ],
      [
        "I kept hitting the ball down the middle.",
        "ずっと真ん中に打っていたね。"
      ],
      [
        "Where was your opponent standing?",
        "相手はどこに立っていた？"
      ],
      [
        "Inside the baseline. She had plenty of time.",
        "ベースラインの内側。時間に余裕があった。"
      ],
      [
        "Exactly. A deeper ball could have pushed her back.",
        "その通り。深いボールなら相手を下げられたかもしれない。"
      ],
      [
        "So tomorrow, I'll work on depth, not power.",
        "じゃあ明日は強さより深さを練習する。"
      ]
    ],
    "speakers": [
      "Ken",
      "Miki",
      "Ken",
      "Miki",
      "Ken",
      "Miki"
    ]
  },
  {
    "id": "miki-s1-03",
    "title": "S1 EP03 — A Bigger Dream",
    "topic": "Beyond the Baseline ｜ 大きな夢",
    "kind": "ai",
    "series": "miki",
    "episode": 3,
    "lines": [
      [
        "Dad, I want to play tennis for a living someday.",
        "お父さん、いつかテニスを仕事にしたい。"
      ],
      [
        "That's a big decision. What makes you want it?",
        "大きな決断だね。どうしてそう思うの？"
      ],
      [
        "I love competing, even when things get difficult.",
        "苦しいときでも、試合をするのが好きなの。"
      ],
      [
        "Then let's make a plan that includes school and rest.",
        "なら学校と休養も含めた計画を立てよう。"
      ],
      [
        "You mean you're not going to say no?",
        "反対しないってこと？"
      ],
      [
        "I mean we'll take it one step at a time.",
        "一歩ずつ進もうということだよ。"
      ]
    ],
    "speakers": [
      "Miki",
      "Father",
      "Miki",
      "Father",
      "Miki",
      "Father"
    ]
  },
  {
    "id": "miki-s1-04",
    "title": "S1 EP04 — Before Sunrise",
    "topic": "Beyond the Baseline ｜ 朝のコート",
    "kind": "ai",
    "series": "miki",
    "episode": 4,
    "lines": [
      [
        "It's still dark outside. Are we really practicing now?",
        "まだ外は暗いよ。本当に今から練習するの？"
      ],
      [
        "Only after you've had enough sleep. How do you feel?",
        "十分に眠れたならね。体調はどう？"
      ],
      [
        "Pretty good. I want to get better at returning serves.",
        "いい感じ。リターンが上手になりたい。"
      ],
      [
        "Watch my racket before you move.",
        "動く前に僕のラケットを見て。"
      ],
      [
        "That gives me more time to react.",
        "その方が反応する時間が増えるね。"
      ],
      [
        "Good. Quality matters more than the number of balls.",
        "いいね。球数より質が大切だよ。"
      ]
    ],
    "speakers": [
      "Miki",
      "Ken",
      "Miki",
      "Ken",
      "Miki",
      "Ken"
    ]
  },
  {
    "id": "miki-s1-05",
    "title": "S1 EP05 — The New Coach",
    "topic": "Beyond the Baseline ｜ 新しいコーチ",
    "kind": "ai",
    "series": "miki",
    "episode": 5,
    "lines": [
      [
        "Hi, Miki. Ken told me about your game.",
        "こんにちは、ミキ。ケンから君のプレーの話を聞いたよ。"
      ],
      [
        "Nice to meet you. Sorry, my English isn't very good.",
        "はじめまして。英語があまり得意じゃなくて。"
      ],
      [
        "That's fine. Ask me whenever you don't understand.",
        "大丈夫。分からないときはいつでも聞いて。"
      ],
      [
        "What should I work on first?",
        "最初に何を練習すればいいですか？"
      ],
      [
        "Let's start with your footwork and recovery position.",
        "フットワークと戻る位置から始めよう。"
      ],
      [
        "Could you show me what you mean?",
        "どういうことか見せてもらえますか？"
      ]
    ],
    "speakers": [
      "Daniel",
      "Miki",
      "Daniel",
      "Miki",
      "Daniel",
      "Miki"
    ]
  },
  {
    "id": "miki-s1-06",
    "title": "S1 EP06 — One More Ball",
    "topic": "Beyond the Baseline ｜ もう1球",
    "kind": "ai",
    "series": "miki",
    "episode": 6,
    "lines": [
      [
        "Try to keep the rally going for ten shots.",
        "ラリーを10球続けてみよう。"
      ],
      [
        "But I can hit a winner from here.",
        "でもここからならウィナーを打てるよ。"
      ],
      [
        "You can, but is it the right moment?",
        "打てるね。でも今が適切なタイミングかな？"
      ],
      [
        "Maybe I should wait for a shorter ball.",
        "もう少し短いボールを待つべきかな。"
      ],
      [
        "Exactly. Build the point before you finish it.",
        "その通り。決める前にポイントを組み立てよう。"
      ],
      [
        "Okay. One more ball, then I'll look for my chance.",
        "分かった。もう1球つないでチャンスを探すね。"
      ]
    ],
    "speakers": [
      "Daniel",
      "Miki",
      "Daniel",
      "Miki",
      "Daniel",
      "Miki"
    ]
  },
  {
    "id": "miki-s1-07",
    "title": "S1 EP07 — The Perfect Serve",
    "topic": "Beyond the Baseline ｜ サーブの改造",
    "kind": "ai",
    "series": "miki",
    "episode": 7,
    "lines": [
      [
        "My new serve feels strange.",
        "新しいサーブは変な感じがする。"
      ],
      [
        "That's normal when you change a movement.",
        "動きを変えるときは普通のことだよ。"
      ],
      [
        "What if I lose matches because of it?",
        "そのせいで試合に負けたらどうしよう？"
      ],
      [
        "We'll introduce the change gradually.",
        "少しずつ新しい動きを取り入れよう。"
      ],
      [
        "Should I try to hit harder today?",
        "今日はもっと強く打つべき？"
      ],
      [
        "No. Focus on balance and a consistent toss.",
        "いや、バランスと安定したトスに集中しよう。"
      ]
    ],
    "speakers": [
      "Miki",
      "Ken",
      "Miki",
      "Ken",
      "Miki",
      "Ken"
    ]
  },
  {
    "id": "miki-s1-08",
    "title": "S1 EP08 — Under Pressure",
    "topic": "Beyond the Baseline ｜ プレッシャー",
    "kind": "ai",
    "series": "miki",
    "episode": 8,
    "lines": [
      [
        "Imagine the score is five games all.",
        "ゲームカウント5対5だと想像して。"
      ],
      [
        "My heart starts beating faster just thinking about it.",
        "考えるだけで心臓が速くなるよ。"
      ],
      [
        "Take your time between points. What's your plan?",
        "ポイント間は落ち着いて。作戦は？"
      ],
      [
        "Serve wide and look for a forehand.",
        "ワイドにサーブしてフォアハンドを狙う。"
      ],
      [
        "Good. You don't need to control the result.",
        "いいね。結果をコントロールする必要はない。"
      ],
      [
        "I just need to commit to the next shot.",
        "次のショットに集中すればいいんだね。"
      ]
    ],
    "speakers": [
      "Daniel",
      "Miki",
      "Daniel",
      "Miki",
      "Daniel",
      "Miki"
    ]
  },
  {
    "id": "miki-s1-09",
    "title": "S1 EP09 — A Different Game",
    "topic": "Beyond the Baseline ｜ 違うテニス",
    "kind": "ai",
    "series": "miki",
    "episode": 9,
    "lines": [
      [
        "She hits with so much topspin. I can't find my rhythm.",
        "相手のトップスピンが強くてリズムがつかめない。"
      ],
      [
        "What happens when you take the ball earlier?",
        "早いタイミングで打つとどうなる？"
      ],
      [
        "The ball doesn't bounce above my shoulder.",
        "ボールが肩より高く跳ねない。"
      ],
      [
        "Try it, and give yourself room when you need it.",
        "試してみよう。必要なときは距離も取ってね。"
      ],
      [
        "So I can change my position depending on the ball.",
        "ボールによって立ち位置を変えられるんだね。"
      ],
      [
        "That's right. There isn't just one way to play.",
        "その通り。戦い方は一つではないよ。"
      ]
    ],
    "speakers": [
      "Miki",
      "Ken",
      "Miki",
      "Ken",
      "Miki",
      "Ken"
    ]
  },
  {
    "id": "miki-s1-10",
    "title": "S1 EP10 — The Invitation",
    "topic": "Beyond the Baseline ｜ 招待状",
    "kind": "ai",
    "series": "miki",
    "episode": 10,
    "lines": [
      [
        "Miki, there's an email from an international tennis camp.",
        "ミキ、国際テニスキャンプからメールが来たよ。"
      ],
      [
        "Really? Did they accept my application?",
        "本当？申し込みが受理されたの？"
      ],
      [
        "Yes. We need to check the dates and the cost.",
        "うん。日程と費用を確認しないとね。"
      ],
      [
        "Will there be players from other countries?",
        "ほかの国の選手もいるの？"
      ],
      [
        "That's what the invitation says.",
        "招待状にはそう書いてあるよ。"
      ],
      [
        "I'd better start practicing my English.",
        "英語の練習を始めた方がよさそうね。"
      ]
    ],
    "speakers": [
      "Father",
      "Miki",
      "Father",
      "Miki",
      "Father",
      "Miki"
    ]
  },
  {
    "id": "miki-s1-11",
    "title": "S1 EP11 — My First Flight",
    "topic": "Beyond the Baseline ｜ 初めての海外遠征",
    "kind": "ai",
    "series": "miki",
    "episode": 11,
    "lines": [
      [
        "Do you have your passport and boarding pass?",
        "パスポートと搭乗券は持っている？"
      ],
      [
        "Yes. But I'm worried about my racket bag.",
        "うん。でもラケットバッグが心配なの。"
      ],
      [
        "Let's ask the airline staff about it.",
        "航空会社のスタッフに聞いてみましょう。"
      ],
      [
        "Excuse me, where should I check in this bag?",
        "すみません、このバッグはどこで預ければいいですか？"
      ],
      [
        "Right here. I'll check the size for you.",
        "こちらです。サイズを確認しますね。"
      ],
      [
        "Thank you. That was easier than I expected.",
        "ありがとうございます。思ったより簡単だった。"
      ]
    ],
    "speakers": [
      "Mother",
      "Miki",
      "Mother",
      "Miki",
      "Staff",
      "Miki"
    ]
  },
  {
    "id": "miki-s1-12",
    "title": "S1 EP12 — I Don't Understand",
    "topic": "Beyond the Baseline ｜ 英語の壁",
    "kind": "ai",
    "series": "miki",
    "episode": 12,
    "lines": [
      [
        "Meet at court four after the warm-up.",
        "ウォームアップ後に4番コートに集合して。"
      ],
      [
        "Sorry, could you say that a little more slowly?",
        "すみません、もう少しゆっくり言ってもらえますか？"
      ],
      [
        "Of course. Court four, after the warm-up.",
        "もちろん。ウォームアップの後、4番コートだよ。"
      ],
      [
        "Got it. Thank you for repeating that.",
        "分かりました。繰り返してくれてありがとう。"
      ],
      [
        "Never be afraid to ask for clarification.",
        "分からないことを確認するのを怖がらなくていいよ。"
      ],
      [
        "I think I'll need that phrase a lot this week.",
        "今週はその表現をたくさん使いそう。"
      ]
    ],
    "speakers": [
      "Daniel",
      "Miki",
      "Daniel",
      "Miki",
      "Daniel",
      "Miki"
    ]
  },
  {
    "id": "miki-s1-13",
    "title": "S1 EP13 — Meet Emma",
    "topic": "Beyond the Baseline ｜ ライバル",
    "kind": "ai",
    "series": "miki",
    "episode": 13,
    "lines": [
      [
        "Hey, are you the player from Japan?",
        "ねえ、日本から来た選手？"
      ],
      [
        "Yes, I'm Miki. What's your name?",
        "うん、ミキです。名前は？"
      ],
      [
        "I'm Emma. Want to hit a few balls before practice?",
        "エマだよ。練習前に少し打たない？"
      ],
      [
        "Sure. Your forehand looks really strong.",
        "もちろん。フォアハンドがすごく強そうね。"
      ],
      [
        "Thanks. Your backhand is pretty solid, too.",
        "ありがとう。あなたのバックハンドも安定してるね。"
      ],
      [
        "Let's see how long we can keep the rally going.",
        "どれだけラリーが続くかやってみよう。"
      ]
    ],
    "speakers": [
      "Emma",
      "Miki",
      "Emma",
      "Miki",
      "Emma",
      "Miki"
    ]
  },
  {
    "id": "miki-s1-14",
    "title": "S1 EP14 — Tennis Is a Language",
    "topic": "Beyond the Baseline ｜ テニスという言語",
    "kind": "ai",
    "series": "miki",
    "episode": 14,
    "lines": [
      [
        "Do you want to play crosscourt first?",
        "最初はクロスで打ち合う？"
      ],
      [
        "Crosscourt? Oh, from corner to corner?",
        "クロス？ああ、斜めに打つってこと？"
      ],
      [
        "Exactly. Then we can switch to down the line.",
        "そう。次にストレートに変えよう。"
      ],
      [
        "I know those shots. I just didn't know the English words.",
        "そのショットは知ってる。英語の名前を知らなかっただけ。"
      ],
      [
        "We'll figure it out together.",
        "一緒に分かるようになろう。"
      ],
      [
        "Tennis makes it easier to talk, doesn't it?",
        "テニスがあると話しやすくなるね。"
      ]
    ],
    "speakers": [
      "Emma",
      "Miki",
      "Emma",
      "Miki",
      "Emma",
      "Miki"
    ]
  },
  {
    "id": "miki-s1-15",
    "title": "S1 EP15 — A Friend on the Other Side",
    "topic": "Beyond the Baseline ｜ 新しい友達",
    "kind": "ai",
    "series": "miki",
    "episode": 15,
    "lines": [
      [
        "Is anyone sitting here?",
        "ここ、誰か座ってる？"
      ],
      [
        "No. You can sit with me.",
        "ううん。一緒に座っていいよ。"
      ],
      [
        "I'm Sophie, from France. Is this your first camp?",
        "フランスから来たソフィーよ。初めてのキャンプ？"
      ],
      [
        "Yes. I miss my friends back home a little.",
        "うん。日本の友達が少し恋しいの。"
      ],
      [
        "Me too. Want to have lunch together tomorrow?",
        "私も。明日一緒にお昼を食べない？"
      ],
      [
        "I'd love to. See you after practice.",
        "ぜひ。練習の後でね。"
      ]
    ],
    "speakers": [
      "Sophie",
      "Miki",
      "Sophie",
      "Miki",
      "Sophie",
      "Miki"
    ]
  },
  {
    "id": "miki-s1-16",
    "title": "S1 EP16 — The Toughest Practice",
    "topic": "Beyond the Baseline ｜ 厳しい練習",
    "kind": "ai",
    "series": "miki",
    "episode": 16,
    "lines": [
      [
        "My legs feel heavy today.",
        "今日は脚が重いな。"
      ],
      [
        "Did you sleep well last night?",
        "昨夜はよく眠れた？"
      ],
      [
        "Not really. I kept waking up.",
        "あまり。何度も目が覚めたの。"
      ],
      [
        "Let's reduce the intensity and focus on technique.",
        "強度を落として技術に集中しよう。"
      ],
      [
        "But everyone else is training hard.",
        "でもみんなは厳しい練習をしてるよ。"
      ],
      [
        "Learning to recover is part of becoming an athlete.",
        "回復する方法を学ぶのも選手になるための一部だよ。"
      ]
    ],
    "speakers": [
      "Miki",
      "Daniel",
      "Miki",
      "Daniel",
      "Miki",
      "Daniel"
    ]
  },
  {
    "id": "miki-s1-17",
    "title": "S1 EP17 — Missing Home",
    "topic": "Beyond the Baseline ｜ ホームシック",
    "kind": "ai",
    "series": "miki",
    "episode": 17,
    "lines": [
      [
        "Mom, I wish you were here.",
        "お母さん、ここにいてくれたらなあ。"
      ],
      [
        "Are you having a difficult day?",
        "今日は大変だったの？"
      ],
      [
        "I feel like everyone is better than me.",
        "みんな私より上手な気がする。"
      ],
      [
        "You don't have to prove everything this week.",
        "今週だけですべてを証明しなくていいのよ。"
      ],
      [
        "I did make a new friend, though.",
        "でも新しい友達ができたよ。"
      ],
      [
        "That's wonderful. Tell me about her.",
        "すてきね。その子の話を聞かせて。"
      ]
    ],
    "speakers": [
      "Miki",
      "Mother",
      "Miki",
      "Mother",
      "Miki",
      "Mother"
    ]
  },
  {
    "id": "miki-s1-18",
    "title": "S1 EP18 — Believe in Yourself",
    "topic": "Beyond the Baseline ｜ 自分を信じる",
    "kind": "ai",
    "series": "miki",
    "episode": 18,
    "lines": [
      [
        "You look worried. What's up?",
        "心配そうね。どうしたの？"
      ],
      [
        "I'm playing Emma tomorrow. She beat me in practice.",
        "明日エマと試合なの。練習では負けたんだ。"
      ],
      [
        "Practice isn't the same as a match.",
        "練習と試合は同じじゃないよ。"
      ],
      [
        "I know, but she's really good.",
        "分かってる。でも本当に強いの。"
      ],
      [
        "So are you. Make her play your game.",
        "あなたも強いよ。自分のテニスで戦って。"
      ],
      [
        "Thanks. I'll try to stay patient and be brave.",
        "ありがとう。粘り強く、勇気を持ってやってみる。"
      ]
    ],
    "speakers": [
      "Sophie",
      "Miki",
      "Sophie",
      "Miki",
      "Sophie",
      "Miki"
    ]
  },
  {
    "id": "miki-s1-19",
    "title": "S1 EP19 — The Final Set",
    "topic": "Beyond the Baseline ｜ 最終セット",
    "kind": "ai",
    "series": "miki",
    "episode": 19,
    "lines": [
      [
        "Great shot, Miki. I thought I had that point.",
        "ナイスショット。取れたと思ったよ。"
      ],
      [
        "Thanks. You're making me work for every point.",
        "ありがとう。どのポイントも簡単には取れないね。"
      ],
      [
        "That's what makes it fun.",
        "だから楽しいんだよ。"
      ],
      [
        "I lost the first set, but I'm still in this match.",
        "第1セットは落としたけど、まだ試合は終わってない。"
      ],
      [
        "Let's see who can finish stronger.",
        "最後まで強く戦えるのはどっちかな。"
      ],
      [
        "Whatever happens, I'm going to keep swinging.",
        "何があっても、振り切って戦うよ。"
      ]
    ],
    "speakers": [
      "Emma",
      "Miki",
      "Emma",
      "Miki",
      "Emma",
      "Miki"
    ]
  },
  {
    "id": "miki-s1-20",
    "title": "S1 EP20 — This Is Just the Beginning",
    "topic": "Beyond the Baseline ｜ 新たな始まり",
    "kind": "ai",
    "series": "miki",
    "episode": 20,
    "lines": [
      [
        "I heard you took Emma to a final-set tiebreak.",
        "エマと最終セットのタイブレークまで戦ったそうだね。"
      ],
      [
        "I lost, but this time I wasn't afraid to attack.",
        "負けたけど、今回は攻めるのが怖くなかった。"
      ],
      [
        "What will you take home from the camp?",
        "キャンプで何を学んで帰る？"
      ],
      [
        "New friends, better English, and a lot of things to work on.",
        "新しい友達、上達した英語、それからたくさんの課題。"
      ],
      [
        "Sounds like you're ready for the next chapter.",
        "次の章に進む準備ができたようだね。"
      ],
      [
        "I'm only twelve. This is just the beginning.",
        "まだ12歳。これは始まりにすぎない。"
      ]
    ],
    "speakers": [
      "Ken",
      "Miki",
      "Ken",
      "Miki",
      "Ken",
      "Miki"
    ]
  }
]);
