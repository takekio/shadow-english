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

lessons.push(...[
  {
    "id": "anju-s1-01",
    "title": "S1 EP01 — The Glowing Recipe Book",
    "topic": "ANJU — The Science of Magic ｜ 光るレシピノート",
    "kind": "ai",
    "series": "anju",
    "episode": 1,
    "lines": [
      [
        "Grandma's recipe book is glowing, but there is no lamp nearby.",
        "おばあちゃんのレシピノートが光ってる。でも近くにランプはない。"
      ],
      [
        "The light gets brighter whenever I turn this page.",
        "このページをめくるたびに光が強くなる。"
      ],
      [
        "Welcome to Lumeria! Are you the baker we have been waiting for?",
        "ルメリアへようこそ！待ち望んでいたお菓子職人さん？"
      ],
      [
        "Where am I? And how can a fox talk?",
        "ここはどこ？それにどうしてキツネが話せるの？"
      ],
      [
        "Our bakery is in trouble. Even magic cannot fix our recipes.",
        "工房が大変なんだ。魔法でもレシピを直せない。"
      ],
      [
        "Before we guess the cause, let's write down what actually happens.",
        "原因を推測する前に、実際に起きることを記録しよう。"
      ],
      [
        "Can we eat the results of your experiments?",
        "実験の結果は食べられる？"
      ],
      [
        "Only when we know the food is safe. Show me the kitchen first.",
        "安全だと分かってからね。まず厨房を見せて。"
      ],
      [
        "Look at this bowl. The chocolate has been liquid all morning.",
        "このボウルを見て。朝からチョコレートが液体のままなんだ。"
      ]
    ],
    "speakers": [
      "Anju",
      "Anju",
      "Lumi",
      "Anju",
      "Leo",
      "Anju",
      "Lumi",
      "Anju",
      "Leo"
    ],
    "science": {
      "title": "観察と科学的思考",
      "explanation": "観察した事実と推測を区別し、条件を一つずつ変えると原因を調べやすくなる。光るノートと異世界は架空の設定。",
      "vocabulary": [
        [
          "observation",
          "観察"
        ],
        [
          "hypothesis",
          "仮説"
        ],
        [
          "evidence",
          "証拠"
        ],
        [
          "experiment",
          "実験"
        ],
        [
          "variable",
          "変数"
        ]
      ]
    }
  },
  {
    "id": "anju-s1-02",
    "title": "S1 EP02 — The Chocolate That Would Not Set",
    "topic": "ANJU — The Science of Magic ｜ 固まらないチョコレート",
    "kind": "ai",
    "series": "anju",
    "episode": 2,
    "lines": [
      [
        "The chocolate still looks like soup. What should we do?",
        "まだスープみたいだ。どうしよう？"
      ],
      [
        "Perhaps a wizard has cursed it.",
        "魔法使いの呪いかも。"
      ],
      [
        "Let's measure the temperature before blaming a wizard.",
        "魔法使いのせいにする前に温度を測ろう。"
      ],
      [
        "The warming stone under the bowl is still hot.",
        "ボウルの下の加熱石がまだ熱いよ。"
      ],
      [
        "That explains why it stays liquid. But cooling alone may not give us a good texture.",
        "だから液体のままなんだね。でも冷やすだけでは良い食感にならないかも。"
      ],
      [
        "Cocoa butter can form several kinds of crystals.",
        "カカオバターは何種類もの結晶を作るの。"
      ],
      [
        "Could we build a device that heats and cools it carefully?",
        "慎重に加熱と冷却ができる装置を作れるかな？"
      ],
      [
        "Yes. Let's compare tempered chocolate with a sample that simply cools.",
        "うん。テンパリングしたものと単に冷やした試料を比較しよう。"
      ],
      [
        "This one is shiny and snaps cleanly. Your Crystal Master works!",
        "これはつやがあってパキッと割れる。クリスタルマスターの成功だね！"
      ],
      [
        "Wait. Why is there a strange black mark on the warming stone?",
        "待って。加熱石に奇妙な黒い印があるよ。"
      ]
    ],
    "speakers": [
      "Leo",
      "Lumi",
      "Anju",
      "Leo",
      "Anju",
      "Anju",
      "Leo",
      "Anju",
      "Lumi",
      "Leo"
    ],
    "science": {
      "title": "油脂の結晶多形",
      "explanation": "カカオバターには複数の結晶多形がある。テンパリングで望ましいV型結晶の形成を促す。固まらない原因には室温や配合もあり、温度管理だけとは限らない。",
      "vocabulary": [
        [
          "crystal",
          "結晶"
        ],
        [
          "cocoa butter",
          "カカオバター"
        ],
        [
          "tempering",
          "テンパリング"
        ],
        [
          "temperature",
          "温度"
        ],
        [
          "solidify",
          "固まる"
        ]
      ]
    }
  },
  {
    "id": "anju-s1-03",
    "title": "S1 EP03 — The Cake That Never Rose",
    "topic": "ANJU — The Science of Magic ｜ 膨らまないケーキ",
    "kind": "ai",
    "series": "anju",
    "episode": 3,
    "lines": [
      [
        "The festival cake is as flat as a plate.",
        "祭りのケーキがお皿みたいに平らだ。"
      ],
      [
        "Did the batter contain air before it went into the oven?",
        "オーブンに入れる前、生地に空気は含まれていた？"
      ],
      [
        "I stirred it for a long time after adding the flour.",
        "粉を入れてから長い間混ぜたよ。"
      ],
      [
        "That may have broken some bubbles. Let's test two batches.",
        "気泡が壊れたかも。二つの生地で試そう。"
      ],
      [
        "I'll count the bubbles with my glowing eyes.",
        "光る目で気泡を数えるね。"
      ],
      [
        "As the batter heats up, gas expands and the cake rises.",
        "生地が温まると気体が膨張してケーキが膨らむの。"
      ],
      [
        "So the structure must become firm before the bubbles escape.",
        "気泡が逃げる前に構造が固まる必要があるんだね。"
      ],
      [
        "Our gently mixed batch is taller. Let's check the result again.",
        "優しく混ぜた方が高いね。もう一度確認しよう。"
      ],
      [
        "The festival is saved, and I volunteer to taste the cake!",
        "祭りは救われたね。味見係は任せて！"
      ]
    ],
    "speakers": [
      "Leo",
      "Anju",
      "Leo",
      "Anju",
      "Lumi",
      "Anju",
      "Leo",
      "Anju",
      "Lumi"
    ],
    "science": {
      "title": "気体の膨張・起泡性",
      "explanation": "ケーキは取り込んだ空気や発生する二酸化炭素、水蒸気の膨張で膨らみ、加熱によるタンパク質やデンプンの構造形成で形が保たれる。",
      "vocabulary": [
        [
          "bubble",
          "気泡"
        ],
        [
          "expand",
          "膨張する"
        ],
        [
          "batter",
          "生地"
        ],
        [
          "carbon dioxide",
          "二酸化炭素"
        ],
        [
          "structure",
          "構造"
        ]
      ]
    }
  },
  {
    "id": "anju-s1-04",
    "title": "S1 EP04 — The Invisible Sugar",
    "topic": "ANJU — The Science of Magic ｜ 消えた砂糖",
    "kind": "ai",
    "series": "anju",
    "episode": 4,
    "lines": [
      [
        "I put sugar in the water, and it vanished!",
        "水に砂糖を入れたら消えちゃった！"
      ],
      [
        "It dissolved. That doesn't mean it disappeared.",
        "溶けたの。なくなったわけじゃないよ。"
      ],
      [
        "How can we prove that without tasting it?",
        "味見せずにどう証明する？"
      ],
      [
        "Let's weigh the cup before and after adding the sugar.",
        "砂糖を入れる前と後でカップを量ろう。"
      ],
      [
        "The mass increased by exactly the amount of sugar.",
        "砂糖の量だけ質量が増えたよ。"
      ],
      [
        "Now compare how much sugar dissolves in warm and cool water.",
        "次は温かい水と冷たい水に溶ける砂糖の量を比較しよう。"
      ],
      [
        "The warm water can dissolve more sugar.",
        "温かい水にはもっと砂糖が溶けるね。"
      ],
      [
        "We can use that information to make a consistent syrup.",
        "その情報を使えば一定の濃さのシロップを作れるよ。"
      ],
      [
        "Then the missing sugar was never stolen at all!",
        "じゃあ消えた砂糖は盗まれたんじゃなかったんだ！"
      ]
    ],
    "speakers": [
      "Lumi",
      "Anju",
      "Leo",
      "Anju",
      "Lumi",
      "Anju",
      "Leo",
      "Anju",
      "Lumi"
    ],
    "science": {
      "title": "溶解・溶解度",
      "explanation": "砂糖が水に溶けても質量は失われない。一般にショ糖の水への溶解度は温度が高いほど大きい。溶解速度と溶解度は異なる。",
      "vocabulary": [
        [
          "dissolve",
          "溶ける"
        ],
        [
          "solubility",
          "溶解度"
        ],
        [
          "solution",
          "溶液"
        ],
        [
          "mass",
          "質量"
        ],
        [
          "saturated",
          "飽和した"
        ]
      ]
    }
  },
  {
    "id": "anju-s1-05",
    "title": "S1 EP05 — The Cookie That Turned Black",
    "topic": "ANJU — The Science of Magic ｜ 黒くなるクッキー",
    "kind": "ai",
    "series": "anju",
    "episode": 5,
    "lines": [
      [
        "My magic cookies turned black in less than five minutes.",
        "私の魔法クッキーが5分もしないうちに真っ黒になったの。"
      ],
      [
        "Were all parts of the oven equally hot?",
        "オーブンのどこも同じ温度だった？"
      ],
      [
        "The sensor near the top is much hotter than the others.",
        "上のセンサーだけずっと高温だ。"
      ],
      [
        "Browning can create wonderful flavors, but too much heat burns food.",
        "褐変は良い香りを作るけど、熱が強すぎると焦げるの。"
      ],
      [
        "Is that the same as melting sugar?",
        "砂糖を溶かすのと同じ？"
      ],
      [
        "Not exactly. The Maillard reaction involves sugars and amino compounds.",
        "違うよ。メイラード反応には糖とアミノ化合物が関わるの。"
      ],
      [
        "I'll adjust the heating elements and map the oven temperature.",
        "ヒーターを調整して温度分布を測るよ。"
      ],
      [
        "These cookies are golden instead of black. I owe you an apology.",
        "今度は黒じゃなく黄金色。謝らなくちゃね。"
      ],
      [
        "Keep the failed sample in the log, not on a customer's plate.",
        "失敗した試料は記録に残して、お客さんには出さないでね。"
      ]
    ],
    "speakers": [
      "Chloe",
      "Anju",
      "Leo",
      "Anju",
      "Chloe",
      "Anju",
      "Leo",
      "Chloe",
      "Anju"
    ],
    "science": {
      "title": "メイラード反応・熱分解",
      "explanation": "メイラード反応は還元糖とアミノ化合物の反応。カラメル化は糖の加熱変化であり、過度の加熱による焦げとは区別する。",
      "vocabulary": [
        [
          "browning",
          "褐変"
        ],
        [
          "reducing sugar",
          "還元糖"
        ],
        [
          "amino acid",
          "アミノ酸"
        ],
        [
          "heat",
          "熱"
        ],
        [
          "burn",
          "焦げる"
        ]
      ]
    }
  },
  {
    "id": "anju-s1-06",
    "title": "S1 EP06 — The Broken Cream",
    "topic": "ANJU — The Science of Magic ｜ 分離したクリーム",
    "kind": "ai",
    "series": "anju",
    "episode": 6,
    "lines": [
      [
        "The filling has split into oil and water.",
        "フィリングが油と水に分かれたよ。"
      ],
      [
        "Can I glue the two liquids together with magic?",
        "魔法で二つをくっつけられる？"
      ],
      [
        "We need an emulsion, not glue.",
        "接着剤じゃなくて乳化が必要だよ。"
      ],
      [
        "But I mixed it as fast as I could.",
        "できるだけ速く混ぜたのに。"
      ],
      [
        "Mixing creates droplets. An emulsifier can help keep them apart.",
        "混ぜると液滴ができる。乳化剤は液滴が合わさるのを防ぐ助けになるの。"
      ],
      [
        "Let's compare samples with and without an emulsifier.",
        "乳化剤ありとなしで比較しよう。"
      ],
      [
        "Use the same temperature and mixing time for both.",
        "両方とも温度と混合時間を同じにしてね。"
      ],
      [
        "The second sample stayed smooth much longer.",
        "二つ目の試料はずっと長くなめらかだった。"
      ],
      [
        "A tiny difference at the surface makes a big difference in the bowl!",
        "表面の小さな違いがボウルの中の大きな違いになるんだね！"
      ]
    ],
    "speakers": [
      "Leo",
      "Lumi",
      "Anju",
      "Chloe",
      "Anju",
      "Leo",
      "Anju",
      "Chloe",
      "Lumi"
    ],
    "science": {
      "title": "乳化・界面張力",
      "explanation": "油と水は通常分離する。乳化剤は界面に吸着し、乳化の形成や安定化を助ける。配合、混合順序、温度も影響する。",
      "vocabulary": [
        [
          "emulsion",
          "乳化液"
        ],
        [
          "oil",
          "油"
        ],
        [
          "interface",
          "界面"
        ],
        [
          "emulsifier",
          "乳化剤"
        ],
        [
          "separate",
          "分離する"
        ]
      ]
    }
  },
  {
    "id": "anju-s1-07",
    "title": "S1 EP07 — The Endless Dough",
    "topic": "ANJU — The Science of Magic ｜ 膨らみ続ける生地",
    "kind": "ai",
    "series": "anju",
    "episode": 7,
    "lines": [
      [
        "The dough is climbing out of the bowl!",
        "生地がボウルからあふれてる！"
      ],
      [
        "The baker added a second spoonful of yeast by mistake.",
        "パン職人が間違って酵母をもう一杯入れたんだ。"
      ],
      [
        "And this room is unusually warm. Both could speed up fermentation.",
        "しかも部屋が異常に暖かい。どちらも発酵を速める可能性があるね。"
      ],
      [
        "What is the yeast doing inside the dough?",
        "酵母は生地の中で何をしてるの？"
      ],
      [
        "It uses sugars and produces carbon dioxide, which makes bubbles.",
        "糖を利用して二酸化炭素を作り、気泡ができるの。"
      ],
      [
        "Let's test the yeast amount and temperature separately.",
        "酵母量と温度を別々に試そう。"
      ],
      [
        "Mark the starting height on each container.",
        "それぞれの容器に最初の高さの印をつけて。"
      ],
      [
        "Now we can build a proofing chamber with a temperature sensor.",
        "温度センサー付きの発酵室を作れるね。"
      ],
      [
        "Good. I was worried the dough would take over the whole town.",
        "よかった。生地が町全体を占領するかと思ったよ。"
      ]
    ],
    "speakers": [
      "Lumi",
      "Leo",
      "Anju",
      "Lumi",
      "Anju",
      "Leo",
      "Anju",
      "Leo",
      "Lumi"
    ],
    "science": {
      "title": "酵母・発酵",
      "explanation": "酵母は糖を代謝して二酸化炭素などを生じる。発酵速度は温度、糖濃度、酵母量などに依存し、無限に続くことはない。",
      "vocabulary": [
        [
          "yeast",
          "酵母"
        ],
        [
          "fermentation",
          "発酵"
        ],
        [
          "gas",
          "気体"
        ],
        [
          "nutrient",
          "栄養源"
        ],
        [
          "control",
          "制御"
        ]
      ]
    }
  },
  {
    "id": "anju-s1-08",
    "title": "S1 EP08 — The Fruit Without a Scent",
    "topic": "ANJU — The Science of Magic ｜ 香りを失った果実",
    "kind": "ai",
    "series": "anju",
    "episode": 8,
    "lines": [
      [
        "These moonberries used to smell wonderful. Now they smell of nothing.",
        "月のベリーは昔すばらしい香りだったのに、今は何も香らない。"
      ],
      [
        "How were they stored after harvest?",
        "収穫後はどう保存されたの？"
      ],
      [
        "They sat beside a hot ventilation pipe all night.",
        "一晩中、熱い換気管のそばに置かれていた。"
      ],
      [
        "Some aroma compounds can escape into the air more quickly when heated.",
        "香気成分の中には加熱すると空気中に逃げやすくなるものがあるの。"
      ],
      [
        "Can your machine catch the smell?",
        "機械で香りを捕まえられる？"
      ],
      [
        "We can try a gentle collection system, but first compare storage conditions.",
        "穏やかな回収装置を試せるけど、まず保存条件を比較しよう。"
      ],
      [
        "The cool, covered sample kept more of its scent.",
        "冷やして覆った試料の方が香りが残った。"
      ],
      [
        "Your Aroma Collector could help our farmers.",
        "アロマコレクターは農家の助けになりそうね。"
      ],
      [
        "But who changed the ventilation system in the first place?",
        "でもそもそも誰が換気装置を変えたんだろう？"
      ]
    ],
    "speakers": [
      "Iris",
      "Anju",
      "Leo",
      "Anju",
      "Lumi",
      "Anju",
      "Leo",
      "Iris",
      "Anju"
    ],
    "science": {
      "title": "揮発性成分・香気",
      "explanation": "香気成分は揮発性を持ち、加熱や保存で失われたり酸化したりする。香気の感じ方は温度や食品の組成にも左右される。",
      "vocabulary": [
        [
          "aroma",
          "香り"
        ],
        [
          "volatile",
          "揮発性の"
        ],
        [
          "evaporate",
          "蒸発する"
        ],
        [
          "oxidation",
          "酸化"
        ],
        [
          "retain",
          "保持する"
        ]
      ]
    }
  },
  {
    "id": "anju-s1-09",
    "title": "S1 EP09 — The Frozen Flame",
    "topic": "ANJU — The Science of Magic ｜ 凍りつく炎",
    "kind": "ai",
    "series": "anju",
    "episode": 9,
    "lines": [
      [
        "The oven flame looks blue, but the tray is freezing.",
        "オーブンの炎は青いのにトレーが凍ってる。"
      ],
      [
        "That's frost magic! It looks like fire, but it steals heat.",
        "霜の魔法だ！火に見えるけど熱を奪うんだ。"
      ],
      [
        "Then we need to measure temperature, not judge by color.",
        "それなら色で判断せず温度を測ろう。"
      ],
      [
        "The metal tray is losing heat to the cold crystal underneath.",
        "金属トレーの熱が下の冷たい結晶へ逃げている。"
      ],
      [
        "Heat moves from warmer objects to colder ones.",
        "熱は温かい物体から冷たい物体へ移動するの。"
      ],
      [
        "And melting ice takes in energy, right?",
        "氷が融けるときもエネルギーを吸収するんだよね？"
      ],
      [
        "Exactly. Let's isolate the cold crystal from the oven.",
        "その通り。冷たい結晶をオーブンから隔離しよう。"
      ],
      [
        "The insulated chamber is holding its temperature now.",
        "断熱した部屋は温度を維持できているよ。"
      ],
      [
        "That crystal has the same black mark as the warming stone.",
        "その結晶、加熱石と同じ黒い印がある。"
      ]
    ],
    "speakers": [
      "Leo",
      "Lumi",
      "Anju",
      "Leo",
      "Anju",
      "Lumi",
      "Anju",
      "Leo",
      "Anju"
    ],
    "science": {
      "title": "熱移動・相変化",
      "explanation": "熱は温度差により移動する。氷が融解するときは潜熱を吸収する。凍りつく炎は架空の魔法現象で、実際の炎が凍るという意味ではない。",
      "vocabulary": [
        [
          "heat transfer",
          "熱移動"
        ],
        [
          "melt",
          "融ける"
        ],
        [
          "freeze",
          "凍る"
        ],
        [
          "latent heat",
          "潜熱"
        ],
        [
          "insulation",
          "断熱"
        ]
      ]
    }
  },
  {
    "id": "anju-s1-10",
    "title": "S1 EP10 — The Crystal Candy",
    "topic": "ANJU — The Science of Magic ｜ 謎の砂糖結晶",
    "kind": "ai",
    "series": "anju",
    "episode": 10,
    "lines": [
      [
        "My clear candy is full of cloudy crystals.",
        "透明なキャンディーが白い結晶だらけよ。"
      ],
      [
        "Did you stir the syrup while it was cooling?",
        "シロップが冷える間に混ぜた？"
      ],
      [
        "Yes, because I thought that would keep it smooth.",
        "ええ、なめらかになると思って。"
      ],
      [
        "A concentrated solution can become supersaturated as it cools.",
        "濃い溶液は冷えると過飽和になることがあるの。"
      ],
      [
        "So a tiny crystal can give other crystals a place to grow?",
        "小さな結晶が他の結晶の成長の起点になるんだね？"
      ],
      [
        "Right. Let's compare a seeded sample and an undisturbed sample.",
        "そう。種結晶を入れたものと動かさないものを比較しよう。"
      ],
      [
        "The seeded sample has crystals growing along the string.",
        "種結晶の方は糸に沿って結晶が成長してるよ。"
      ],
      [
        "I could use that effect to make decorative crystal candy.",
        "その効果で飾り用の結晶キャンディーが作れそう。"
      ],
      [
        "A failure becomes an invention when we understand it.",
        "仕組みが分かれば失敗が発明になるね。"
      ]
    ],
    "speakers": [
      "Chloe",
      "Anju",
      "Chloe",
      "Anju",
      "Leo",
      "Anju",
      "Lumi",
      "Chloe",
      "Anju"
    ],
    "science": {
      "title": "過飽和・結晶化",
      "explanation": "高温で作った濃いショ糖溶液を冷却すると過飽和になることがある。種結晶や撹拌、冷却速度が結晶の形成に影響する。",
      "vocabulary": [
        [
          "supersaturated",
          "過飽和の"
        ],
        [
          "seed crystal",
          "種結晶"
        ],
        [
          "cooling",
          "冷却"
        ],
        [
          "nucleation",
          "核生成"
        ],
        [
          "texture",
          "食感"
        ]
      ]
    }
  },
  {
    "id": "anju-s1-11",
    "title": "S1 EP11 — The Sour Curse",
    "topic": "ANJU — The Science of Magic ｜ 酸っぱくなる呪い",
    "kind": "ai",
    "series": "anju",
    "episode": 11,
    "lines": [
      [
        "The lemon filling is much more sour than yesterday.",
        "レモンのフィリングが昨日よりずっと酸っぱいよ。"
      ],
      [
        "Don't taste any more until we know why.",
        "原因が分かるまでこれ以上味見しないで。"
      ],
      [
        "The recipe scale was set to the wrong unit.",
        "レシピのはかりが違う単位になっていた。"
      ],
      [
        "Let's make fresh samples and compare their pH.",
        "新しい試料を作ってpHを比較しよう。"
      ],
      [
        "Does a lower pH always mean the same sour taste?",
        "pHが低いといつも同じ酸味になるの？"
      ],
      [
        "No. The type and amount of acid also affect taste.",
        "違うよ。酸の種類や量も味に影響するの。"
      ],
      [
        "The baking soda reacts with this acid and releases bubbles.",
        "重曹がこの酸と反応して気泡を出してる。"
      ],
      [
        "That's carbon dioxide. We can use the reaction in baking.",
        "二酸化炭素ね。この反応は焼き菓子に利用できるよ。"
      ],
      [
        "And the old filling goes into the waste bin, not my mouth.",
        "古いフィリングは僕の口じゃなくて廃棄箱だね。"
      ]
    ],
    "speakers": [
      "Lumi",
      "Anju",
      "Leo",
      "Anju",
      "Iris",
      "Anju",
      "Leo",
      "Anju",
      "Lumi"
    ],
    "science": {
      "title": "pH・酸塩基反応",
      "explanation": "pHは水素イオン活量の指標。酸と炭酸水素塩の反応で二酸化炭素が生じる。pHだけで食品の安全性や酸味の強さを完全には判断できない。",
      "vocabulary": [
        [
          "acid",
          "酸"
        ],
        [
          "base",
          "塩基"
        ],
        [
          "pH",
          "水素イオン指数"
        ],
        [
          "neutralize",
          "中和する"
        ],
        [
          "indicator",
          "指示薬"
        ]
      ]
    }
  },
  {
    "id": "anju-s1-12",
    "title": "S1 EP12 — The Color-Changing Cake",
    "topic": "ANJU — The Science of Magic ｜ 色が変わるケーキ",
    "kind": "ai",
    "series": "anju",
    "episode": 12,
    "lines": [
      [
        "My purple icing turned pink the moment I added lemon juice.",
        "レモン汁を加えた途端、紫のアイシングがピンクになった。"
      ],
      [
        "That berry contains a pigment called anthocyanin.",
        "そのベリーにはアントシアニンという色素が含まれているの。"
      ],
      [
        "Does the acid change the pigment itself?",
        "酸が色素そのものを変えるの？"
      ],
      [
        "It changes the balance of molecular forms, so the color can change.",
        "分子の形の割合が変わるから色も変わることがあるの。"
      ],
      [
        "Let's make a rainbow of test cups!",
        "試験カップで虹を作ろう！"
      ],
      [
        "Use food-safe ingredients and record the pH of each cup.",
        "食品に使える材料で、各カップのpHを記録してね。"
      ],
      [
        "Now I can design icing that changes color at the table.",
        "これなら食卓で色が変わるアイシングを作れるわ。"
      ],
      [
        "A colorful demonstration is not a precise safety test, remember.",
        "色鮮やかな実演は正確な安全性試験ではないことを忘れずに。"
      ],
      [
        "Of course. Our customers deserve both wonder and safety.",
        "もちろん。お客さんには驚きと安全の両方を届けたいもの。"
      ]
    ],
    "speakers": [
      "Chloe",
      "Anju",
      "Leo",
      "Anju",
      "Lumi",
      "Anju",
      "Chloe",
      "Iris",
      "Anju"
    ],
    "science": {
      "title": "アントシアニン・pH",
      "explanation": "アントシアニンはpHによって分子構造や色が変わる。色は色素の種類、温度、金属イオンなどにも影響される。",
      "vocabulary": [
        [
          "pigment",
          "色素"
        ],
        [
          "anthocyanin",
          "アントシアニン"
        ],
        [
          "acidic",
          "酸性の"
        ],
        [
          "alkaline",
          "アルカリ性の"
        ],
        [
          "color change",
          "色変化"
        ]
      ]
    }
  },
  {
    "id": "anju-s1-13",
    "title": "S1 EP13 — The Impossible Meringue",
    "topic": "ANJU — The Science of Magic ｜ 泡立たないメレンゲ",
    "kind": "ai",
    "series": "anju",
    "episode": 13,
    "lines": [
      [
        "I've been whisking these egg whites, but they won't hold a peak.",
        "卵白を泡立て続けているのに角が立たない。"
      ],
      [
        "Was the bowl completely clean?",
        "ボウルは完全にきれいだった？"
      ],
      [
        "I used it for butter earlier. There might be some left.",
        "さっきバターに使ったから少し残っているかも。"
      ],
      [
        "Fat can interfere with the protein film around air bubbles.",
        "油脂は気泡の周りのタンパク質の膜を妨げることがあるの。"
      ],
      [
        "So the bubbles need a protective coat?",
        "気泡には守ってくれる服が必要なんだね？"
      ],
      [
        "That's a useful way to imagine it. Let's compare clean and oily bowls.",
        "いい例えだね。清潔なボウルと油のついたボウルを比較しよう。"
      ],
      [
        "The clean bowl gives us a much more stable foam.",
        "清潔なボウルではずっと安定した泡ができた。"
      ],
      [
        "I'll add a cleaning check to our preparation routine.",
        "準備手順に洗浄確認を加えるわ。"
      ],
      [
        "Sometimes the best invention is a better procedure.",
        "最高の発明が、より良い手順であることもあるね。"
      ]
    ],
    "speakers": [
      "Leo",
      "Anju",
      "Leo",
      "Anju",
      "Lumi",
      "Anju",
      "Leo",
      "Chloe",
      "Anju"
    ],
    "science": {
      "title": "タンパク質・泡沫",
      "explanation": "卵白タンパク質は気液界面に吸着して泡を安定化する。油脂や卵黄の混入は泡立ちを妨げることがある。",
      "vocabulary": [
        [
          "protein",
          "タンパク質"
        ],
        [
          "foam",
          "泡沫"
        ],
        [
          "egg white",
          "卵白"
        ],
        [
          "whisk",
          "泡立てる"
        ],
        [
          "stability",
          "安定性"
        ]
      ]
    }
  },
  {
    "id": "anju-s1-14",
    "title": "S1 EP14 — The Cookie That Became Soft",
    "topic": "ANJU — The Science of Magic ｜ しけったクッキー",
    "kind": "ai",
    "series": "anju",
    "episode": 14,
    "lines": [
      [
        "Yesterday's crunchy cookies are soft today.",
        "昨日のサクサクしたクッキーが今日は柔らかい。"
      ],
      [
        "Were they left in the open air?",
        "空気にさらしたままだった？"
      ],
      [
        "Yes. The humidity rose during the night.",
        "うん。夜の間に湿度が上がったよ。"
      ],
      [
        "Cookies can absorb moisture from humid air and lose their crisp texture.",
        "クッキーは湿った空気から水分を吸ってサクサク感を失うの。"
      ],
      [
        "How will you compare the packaging materials?",
        "包装材料をどう比較する？"
      ],
      [
        "We'll weigh identical cookies before and after storage and measure water activity.",
        "同じクッキーを保存前後で量り、水分活性も測るよ。"
      ],
      [
        "The sealed moisture barrier kept them much drier.",
        "密封した防湿包装の方がずっと乾いたままだ。"
      ],
      [
        "Then our little golden box needs a better inner wrapper.",
        "じゃあ金色の箱にはもっと良い内袋が必要だね。"
      ],
      [
        "Exactly. Beautiful packaging must also protect the product.",
        "その通り。美しい包装は商品を守る必要もあるね。"
      ]
    ],
    "speakers": [
      "Lumi",
      "Anju",
      "Leo",
      "Anju",
      "Iris",
      "Anju",
      "Leo",
      "Lumi",
      "Anju"
    ],
    "science": {
      "title": "水分活性・吸湿",
      "explanation": "水分活性は食品中の水の利用可能性を示す指標。湿った空気から水を吸収するとクッキーの食感が変わる。防湿包装は吸湿を抑える。",
      "vocabulary": [
        [
          "humidity",
          "湿度"
        ],
        [
          "moisture",
          "水分"
        ],
        [
          "water activity",
          "水分活性"
        ],
        [
          "absorb",
          "吸収する"
        ],
        [
          "packaging",
          "包装"
        ]
      ]
    }
  },
  {
    "id": "anju-s1-15",
    "title": "S1 EP15 — The Vanishing Flavor",
    "topic": "ANJU — The Science of Magic ｜ 消える風味",
    "kind": "ai",
    "series": "anju",
    "episode": 15,
    "lines": [
      [
        "The fruit jelly tastes sweet, but its flavor seems to be missing.",
        "フルーツゼリーは甘いのに風味がない気がする。"
      ],
      [
        "Can you smell the fruit before tasting it?",
        "食べる前に果物の香りがする？"
      ],
      [
        "Barely. The fruit was boiled for a long time.",
        "ほとんどしない。長時間煮たのよ。"
      ],
      [
        "Flavor is more than sweetness. Smell plays a major role too.",
        "風味は甘さだけじゃない。嗅覚も大きな役割を持つの。"
      ],
      [
        "Is that why food seems different when my nose is blocked?",
        "鼻が詰まると食べ物が違って感じるのはそのせい？"
      ],
      [
        "Yes. Aroma can travel from the mouth to the nose while we chew.",
        "うん。かんでいる間に香りが口から鼻に移動するの。"
      ],
      [
        "Let's compare a gently heated sample with the original recipe.",
        "穏やかに加熱した試料と元のレシピを比較しよう。"
      ],
      [
        "The new sample has a brighter fruit aroma.",
        "新しい試料の方が果物の香りが鮮やかね。"
      ],
      [
        "We still need to validate a safe process before selling it.",
        "販売する前には安全な工程か検証しなくちゃね。"
      ]
    ],
    "speakers": [
      "Chloe",
      "Anju",
      "Chloe",
      "Anju",
      "Lumi",
      "Anju",
      "Leo",
      "Chloe",
      "Anju"
    ],
    "science": {
      "title": "味覚・嗅覚",
      "explanation": "風味は味覚、嗅覚、口腔内の触覚などの統合。咀嚼中の香気は口から鼻へ移動する経路でも感じられる。",
      "vocabulary": [
        [
          "flavor",
          "風味"
        ],
        [
          "taste",
          "味覚"
        ],
        [
          "smell",
          "嗅覚"
        ],
        [
          "retronasal",
          "口から鼻へ抜ける"
        ],
        [
          "texture",
          "食感"
        ]
      ]
    }
  },
  {
    "id": "anju-s1-16",
    "title": "S1 EP16 — The Sweetest Illusion",
    "topic": "ANJU — The Science of Magic ｜ 甘味の幻",
    "kind": "ai",
    "series": "anju",
    "episode": 16,
    "lines": [
      [
        "This drink tastes sweeter, but you added no extra sugar!",
        "この飲み物は甘く感じるけど砂糖を増やしてないよ！"
      ],
      [
        "I added a little vanilla aroma. It may change perceived sweetness.",
        "バニラの香りを少し加えたの。感じる甘さが変わるかも。"
      ],
      [
        "Did the sugar concentration actually change?",
        "糖の濃度は実際に変わったの？"
      ],
      [
        "No. Both drinks have the same sugar concentration.",
        "ううん。両方とも糖濃度は同じ。"
      ],
      [
        "How can we test that without telling people which is which?",
        "どちらか知らせずにどう試験する？"
      ],
      [
        "Give each sample a random code and vary the serving order.",
        "試料に無作為な番号をつけ、提供順を変えよう。"
      ],
      [
        "Some tasters rated vanilla higher, but not everyone did.",
        "バニラの方を甘いと評価した人もいたけど全員ではないわ。"
      ],
      [
        "Then we should report the variation, not promise a universal effect.",
        "じゃあ全員に効果があると約束せず、ばらつきを報告しよう。"
      ],
      [
        "Even magic sweetness needs evidence!",
        "魔法の甘さにも証拠が必要なんだね！"
      ]
    ],
    "speakers": [
      "Lumi",
      "Anju",
      "Leo",
      "Anju",
      "Iris",
      "Anju",
      "Chloe",
      "Anju",
      "Lumi"
    ],
    "science": {
      "title": "味覚修飾・感覚相互作用",
      "explanation": "香りや温度、他の味との組み合わせは甘味の知覚に影響し得る。効果は食品や個人で異なり、糖量そのものが変化するわけではない。",
      "vocabulary": [
        [
          "sweetness",
          "甘味"
        ],
        [
          "perception",
          "知覚"
        ],
        [
          "vanilla",
          "バニラ"
        ],
        [
          "sensory test",
          "官能評価"
        ],
        [
          "blind test",
          "盲検試験"
        ]
      ]
    }
  },
  {
    "id": "anju-s1-17",
    "title": "S1 EP17 — The Perfect Oven",
    "topic": "ANJU — The Science of Magic ｜ 完璧なオーブン",
    "kind": "ai",
    "series": "anju",
    "episode": 17,
    "lines": [
      [
        "One side of the tray burns while the other side stays pale.",
        "天板の片側は焦げて、反対側は白いままだ。"
      ],
      [
        "Let's map the temperature at several points in the oven.",
        "庫内の何か所かで温度を測って分布を調べよう。"
      ],
      [
        "Heat reaches food in more than one way.",
        "熱は一つだけではなく複数の経路で食品に届くわ。"
      ],
      [
        "The tray transfers heat by conduction, moving air by convection, and hot surfaces by radiation.",
        "天板は伝導、動く空気は対流、熱い表面は放射で熱を伝えるの。"
      ],
      [
        "I'll add sensors and adjust the fan and heating elements.",
        "センサーを付けてファンとヒーターを調整するよ。"
      ],
      [
        "We should test identical cookies in different positions.",
        "同じクッキーを違う位置で焼いて試しましょう。"
      ],
      [
        "The results are more even now. Record the settings for next time.",
        "今度は均一に近づいたね。次のために設定を記録しよう。"
      ],
      [
        "The Thermo Oven is almost as clever as I am.",
        "サーモオーブンは僕と同じくらい賢いね。"
      ],
      [
        "Almost? You still tried to put a metal spoon in the fan.",
        "同じくらい？君はファンに金属のスプーンを入れようとしたじゃないか。"
      ]
    ],
    "speakers": [
      "Leo",
      "Anju",
      "Iris",
      "Anju",
      "Leo",
      "Chloe",
      "Anju",
      "Lumi",
      "Leo"
    ],
    "science": {
      "title": "伝導・対流・放射",
      "explanation": "加熱には熱伝導、対流、放射が関与する。庫内温度分布や風速、天板の材質によって焼き上がりが変わる。",
      "vocabulary": [
        [
          "conduction",
          "熱伝導"
        ],
        [
          "convection",
          "対流"
        ],
        [
          "radiation",
          "放射"
        ],
        [
          "sensor",
          "センサー"
        ],
        [
          "feedback control",
          "フィードバック制御"
        ]
      ]
    }
  },
  {
    "id": "anju-s1-18",
    "title": "S1 EP18 — The Golden Emulsion",
    "topic": "ANJU — The Science of Magic ｜ 黄金の乳化液",
    "kind": "ai",
    "series": "anju",
    "episode": 18,
    "lines": [
      [
        "The golden sauce separates before customers can finish dessert.",
        "黄金のソースがお客さんがデザートを食べ終える前に分離するの。"
      ],
      [
        "We need to examine the size of the oil droplets.",
        "油滴の大きさを調べる必要があるね。"
      ],
      [
        "The microscope shows large droplets in this batch.",
        "顕微鏡で見るとこの試料には大きな液滴がある。"
      ],
      [
        "Smaller droplets often rise more slowly, but size isn't the only factor.",
        "小さな液滴は浮上しにくいことが多いけど、大きさだけが要因じゃない。"
      ],
      [
        "What about the emulsifier and the viscosity of the water phase?",
        "乳化剤や水相の粘度はどうかしら？"
      ],
      [
        "Keep those constant while testing the mixing conditions.",
        "混合条件を試す間はそれらを一定にしよう。"
      ],
      [
        "Our Golden Mixer produces much finer droplets.",
        "ゴールデンミキサーはずっと細かい油滴を作れるよ。"
      ],
      [
        "Does that automatically make it taste better?",
        "それだけで必ずおいしくなるの？"
      ],
      [
        "Not necessarily. We need a separate sensory test to find out.",
        "必ずしもそうじゃない。別に官能評価をして確かめる必要があるね。"
      ],
      [
        "I'll help with the tasting, as long as the samples are safe!",
        "安全な試料なら味見を手伝うよ！"
      ]
    ],
    "speakers": [
      "Chloe",
      "Anju",
      "Leo",
      "Anju",
      "Iris",
      "Anju",
      "Leo",
      "Chloe",
      "Anju",
      "Lumi"
    ],
    "science": {
      "title": "乳化粒子径・乳化安定性",
      "explanation": "一般に小さな油滴は重力によるクリーミングを抑えやすいが、乳化安定性は界面、凝集、粘度などにも依存する。粒径の違いが嗜好に与える影響は実験で検証する必要がある。",
      "vocabulary": [
        [
          "droplet",
          "液滴"
        ],
        [
          "particle size",
          "粒子径"
        ],
        [
          "homogenize",
          "均質化する"
        ],
        [
          "creaming",
          "クリーミング"
        ],
        [
          "viscosity",
          "粘度"
        ]
      ]
    }
  },
  {
    "id": "anju-s1-19",
    "title": "S1 EP19 — The Midnight Experiment",
    "topic": "ANJU — The Science of Magic ｜ 真夜中の実験",
    "kind": "ai",
    "series": "anju",
    "episode": 19,
    "lines": [
      [
        "The black mark belongs to an old research laboratory.",
        "黒い印は古い研究所のものよ。"
      ],
      [
        "All the damaged devices carry it. Is someone causing these failures?",
        "壊れた装置には全部ついている。誰かが故障させているのかな？"
      ],
      [
        "A pattern is a clue, not proof of a cause.",
        "規則性は手がかりだけど、原因の証明ではないよ。"
      ],
      [
        "Then let's test the marked crystals against normal ones.",
        "じゃあ印のある結晶と普通の結晶を比較しよう。"
      ],
      [
        "We need a control group, repeated measurements, and the same conditions.",
        "対照区、繰り返し測定、同じ条件が必要ね。"
      ],
      [
        "The marked crystals produce irregular temperature changes in our test chamber.",
        "印のある結晶は試験室で不規則な温度変化を起こしている。"
      ],
      [
        "I recognize that energy signature. It may come from the northern forest.",
        "そのエネルギーの特徴に見覚えがある。北の森から来たのかもしれない。"
      ],
      [
        "We'll keep the devices isolated and share our findings with the town.",
        "装置を隔離して、結果を町の人たちに知らせよう。"
      ],
      [
        "And tomorrow we finally open our bakery, right?",
        "それで明日はついに工房を開くんだよね？"
      ]
    ],
    "speakers": [
      "Iris",
      "Leo",
      "Anju",
      "Lumi",
      "Anju",
      "Leo",
      "Iris",
      "Anju",
      "Lumi"
    ],
    "science": {
      "title": "仮説検証・実験計画",
      "explanation": "対照区を設け、条件を統制し、繰り返し測定することで偶然や交絡の影響を減らせる。相関だけで因果関係は確定しない。",
      "vocabulary": [
        [
          "control group",
          "対照区"
        ],
        [
          "replicate",
          "反復する"
        ],
        [
          "correlation",
          "相関"
        ],
        [
          "cause",
          "原因"
        ],
        [
          "data",
          "データ"
        ]
      ]
    }
  },
  {
    "id": "anju-s1-20",
    "title": "S1 EP20 — The Grand Opening",
    "topic": "ANJU — The Science of Magic ｜ 魔法工房の開店",
    "kind": "ai",
    "series": "anju",
    "episode": 20,
    "lines": [
      [
        "The first customers are already waiting outside!",
        "最初のお客さんがもう外で待っているわ！"
      ],
      [
        "The oven, mixer, and temperature sensors are ready.",
        "オーブン、ミキサー、温度センサーは準備できてる。"
      ],
      [
        "Check our ingredient labels and production records before opening.",
        "開店前に原材料表示と製造記録を確認して。"
      ],
      [
        "Your inventions are impressive, but consistent quality matters just as much.",
        "発明は見事だけど、安定した品質も同じくらい大切よ。"
      ],
      [
        "And what about the price? We can't give every cookie away.",
        "値段はどうする？全部無料で配れないよ。"
      ],
      [
        "We'll calculate our costs and listen to customers before expanding.",
        "原価を計算してお客さんの声を聞いてから事業を広げよう。"
      ],
      [
        "I used to think magic was all a baker needed. I was wrong.",
        "以前は魔法だけあればお菓子が作れると思ってた。間違っていたわ。"
      ],
      [
        "Look, Anju. A letter just arrived from the northern forest.",
        "見てアンジュ。北の森から手紙が届いたよ。"
      ],
      [
        "It says the trees are losing their fruit. They need our help.",
        "木々が実をつけなくなっているって。私たちの助けが必要なんだ。"
      ],
      [
        "Then our next adventure is about to begin!",
        "じゃあ次の冒険が始まるね！"
      ]
    ],
    "speakers": [
      "Chloe",
      "Leo",
      "Anju",
      "Iris",
      "Lumi",
      "Anju",
      "Chloe",
      "Leo",
      "Anju",
      "Lumi"
    ],
    "science": {
      "title": "科学技術の商品化",
      "explanation": "商品化には再現性、品質管理、安全性、原価、顧客の反応の確認が必要。実験で成功しただけでは販売に十分とは限らない。",
      "vocabulary": [
        [
          "quality control",
          "品質管理"
        ],
        [
          "consistency",
          "一貫性"
        ],
        [
          "cost",
          "原価"
        ],
        [
          "customer",
          "顧客"
        ],
        [
          "prototype",
          "試作品"
        ]
      ]
    }
  }
]);

lessons.push(...[
  {
    "id": "takeshi-s1-01",
    "title": "S1 EP01 — Let Me Introduce Myself",
    "topic": "TAKESHI — Science Beyond Borders ｜ 自己紹介",
    "kind": "ai",
    "series": "takeshi",
    "episode": 1,
    "lines": [
      [
        "Hi, I don't think we've met before. I'm David.",
        "こんにちは。初めてお会いしますよね。デイビッドです。"
      ],
      [
        "Nice to meet you. I'm Takeshi, from Kio University in Japan.",
        "はじめまして。日本の畿央大学のTakeshiです。"
      ],
      [
        "What is your area of research?",
        "どのような研究分野がご専門ですか？"
      ],
      [
        "My background is in food science, and my research focuses on taste physiology and food preferences.",
        "食品科学が専門で、味覚生理学と食品嗜好を中心に研究しています。"
      ],
      [
        "Are you studying a particular aspect of taste?",
        "味覚の特定の側面を研究されているのですか？"
      ],
      [
        "I'm particularly interested in how we perceive dietary fats and why we find fatty foods so appealing.",
        "特に食事由来の油脂をどう知覚し、なぜ油脂を含む食品に魅力を感じるかに関心があります。"
      ],
      [
        "Do you focus more on sensory perception or physiological mechanisms?",
        "感覚知覚と生理学的機構のどちらが中心ですか？"
      ],
      [
        "Both, actually. I'm trying to understand the physiological mechanisms underlying fat preference.",
        "実は両方です。油脂嗜好の背景にある生理学的機構を明らかにしようとしています。"
      ],
      [
        "I'd love to hear more about your work.",
        "ぜひ研究についてもっとお聞きしたいです。"
      ],
      [
        "Of course. I'd also be interested to hear about your research.",
        "もちろんです。私もあなたの研究についてお聞きしたいです。"
      ]
    ],
    "speakers": [
      "David",
      "Takeshi",
      "David",
      "Takeshi",
      "David",
      "Takeshi",
      "David",
      "Takeshi",
      "David",
      "Takeshi"
    ],
    "science": {
      "title": "自己紹介",
      "explanation": "所属と専門を自然に伝える",
      "vocabulary": [
        [
          "My background is in",
          "私の専門は～です"
        ],
        [
          "My research focuses on",
          "～を中心に研究しています"
        ],
        [
          "I'm particularly interested in",
          "特に～に関心があります"
        ],
        [
          "underlying mechanisms",
          "背景にある機構"
        ],
        [
          "Nice to meet you",
          "はじめまして"
        ]
      ]
    }
  },
  {
    "id": "takeshi-s1-02",
    "title": "S1 EP02 — What Is Your Research About?",
    "topic": "TAKESHI — Science Beyond Borders ｜ 研究分野の説明",
    "kind": "ai",
    "series": "takeshi",
    "episode": 2,
    "lines": [
      [
        "I work on food texture. What about you?",
        "私は食品の食感を研究しています。あなたは？"
      ],
      [
        "I study how the sensory properties of food influence our preferences.",
        "食品の感覚特性が嗜好にどう影響するか研究しています。"
      ],
      [
        "Could you explain that in simple terms?",
        "簡単に説明していただけますか？"
      ],
      [
        "Even foods with the same fat content can differ in texture and sensory appeal.",
        "同じ油脂含量でも食感や感覚的な魅力が異なることがあります。"
      ],
      [
        "So you're looking at the link between food structure and perception?",
        "食品構造と知覚の関係を調べているのですね？"
      ],
      [
        "Exactly. I want to understand how physical properties influence oral sensing and behavioral responses.",
        "そのとおりです。物理的性質が口腔内感知と行動応答にどう影響するか知りたいのです。"
      ],
      [
        "Could that help with food formulation?",
        "食品の配合設計にも役立ちますか？"
      ],
      [
        "That's our long-term goal. We hope to design appealing foods with less fat.",
        "それが長期的な目標です。油脂が少なくても魅力的な食品を設計したいと考えています。"
      ],
      [
        "That sounds relevant to my work as well.",
        "私の研究にも関連しそうですね。"
      ],
      [
        "I'd be happy to discuss the connection between our research areas.",
        "私たちの研究分野の関連についてぜひ議論したいです。"
      ]
    ],
    "speakers": [
      "Sarah",
      "Takeshi",
      "Sarah",
      "Takeshi",
      "Sarah",
      "Takeshi",
      "Sarah",
      "Takeshi",
      "Sarah",
      "Takeshi"
    ],
    "science": {
      "title": "研究分野の説明",
      "explanation": "専門外の相手にも研究目的を説明する",
      "vocabulary": [
        [
          "in simple terms",
          "簡単に言うと"
        ],
        [
          "sensory perception",
          "感覚知覚"
        ],
        [
          "behavioral response",
          "行動応答"
        ],
        [
          "food formulation",
          "食品の配合設計"
        ],
        [
          "the link between",
          "～の関連"
        ]
      ]
    }
  },
  {
    "id": "takeshi-s1-03",
    "title": "S1 EP03 — Why Do We Prefer Fat?",
    "topic": "TAKESHI — Science Beyond Borders ｜ 油脂嗜好の研究背景",
    "kind": "ai",
    "series": "takeshi",
    "episode": 3,
    "lines": [
      [
        "Why are fatty foods often so appealing?",
        "なぜ油脂を含む食品は魅力的なことが多いのでしょうか？"
      ],
      [
        "Fat provides energy, but its appeal isn't simply a matter of energy density.",
        "油脂はエネルギーを供給しますが、その魅力は単にエネルギー密度だけでは説明できません。"
      ],
      [
        "Are texture and aroma important as well?",
        "食感や香りも重要ですか？"
      ],
      [
        "Yes. Several sensory cues can contribute to palatability.",
        "はい。複数の感覚的な手がかりが嗜好性に寄与します。"
      ],
      [
        "How do you separate oral cues from effects that occur after ingestion?",
        "口腔内の手がかりと摂取後の影響をどう区別しますか？"
      ],
      [
        "We focus on behavioral responses during very short periods of access to a stimulus.",
        "刺激を提示した直後の短時間の行動応答に着目しています。"
      ],
      [
        "Does that completely eliminate post-ingestive influences?",
        "摂取後の影響を完全に排除できますか？"
      ],
      [
        "Not necessarily. Previous experience and physiological state can still affect behavior.",
        "必ずしもそうではありません。過去の経験や生理状態も行動に影響し得ます。"
      ],
      [
        "So interpretation requires careful experimental controls.",
        "解釈には慎重な実験条件の統制が必要ですね。"
      ],
      [
        "Exactly. We need to distinguish between several possible explanations.",
        "そのとおりです。複数の可能な説明を区別する必要があります。"
      ]
    ],
    "speakers": [
      "David",
      "Takeshi",
      "David",
      "Takeshi",
      "David",
      "Takeshi",
      "David",
      "Takeshi",
      "David",
      "Takeshi"
    ],
    "science": {
      "title": "油脂嗜好の研究背景",
      "explanation": "口腔感覚と摂取後の影響を区別する",
      "vocabulary": [
        [
          "energy density",
          "エネルギー密度"
        ],
        [
          "palatability",
          "嗜好性"
        ],
        [
          "oral cues",
          "口腔内の手がかり"
        ],
        [
          "post-ingestive effects",
          "摂取後の影響"
        ],
        [
          "distinguish between",
          "～を区別する"
        ]
      ]
    }
  },
  {
    "id": "takeshi-s1-04",
    "title": "S1 EP04 — How Taste Works",
    "topic": "TAKESHI — Science Beyond Borders ｜ 味覚の受容機構",
    "kind": "ai",
    "series": "takeshi",
    "episode": 4,
    "lines": [
      [
        "What happens when fat enters the oral cavity?",
        "油脂が口腔内に入ると何が起こりますか？"
      ],
      [
        "One proposed mechanism involves the release and detection of free fatty acids.",
        "提唱されている機構の一つは遊離脂肪酸の遊離と感知です。"
      ],
      [
        "Is lingual lipase involved in that process?",
        "その過程には舌リパーゼが関与しますか？"
      ],
      [
        "It may contribute to lipid hydrolysis, depending on the species and experimental conditions.",
        "動物種や実験条件によって脂質の加水分解に寄与する可能性があります。"
      ],
      [
        "Which receptors are you interested in?",
        "どの受容体に関心がありますか？"
      ],
      [
        "I'm interested in fatty acid sensing pathways, including GPR one twenty and GPR forty.",
        "GPR120やGPR40などを含む脂肪酸感知経路に関心があります。"
      ],
      [
        "Can receptor activation explain the entire preference response?",
        "受容体の活性化だけで嗜好反応全体を説明できますか？"
      ],
      [
        "Probably not. Texture, aroma, learning, and other physiological factors may also contribute.",
        "おそらくできません。食感、香り、学習、その他の生理的要因も寄与する可能性があります。"
      ],
      [
        "How would you test the contribution of a specific pathway?",
        "特定の経路の寄与をどう検証しますか？"
      ],
      [
        "We would need targeted experiments and appropriate controls before drawing a causal conclusion.",
        "因果関係を結論づける前に標的を絞った実験と適切な対照が必要です。"
      ]
    ],
    "speakers": [
      "Sarah",
      "Takeshi",
      "Sarah",
      "Takeshi",
      "Sarah",
      "Takeshi",
      "Sarah",
      "Takeshi",
      "Sarah",
      "Takeshi"
    ],
    "science": {
      "title": "味覚の受容機構",
      "explanation": "脂肪酸感知の仮説を慎重に述べる",
      "vocabulary": [
        [
          "taste receptor",
          "味覚受容体"
        ],
        [
          "free fatty acid",
          "遊離脂肪酸"
        ],
        [
          "lingual lipase",
          "舌リパーゼ"
        ],
        [
          "signal transduction",
          "情報伝達"
        ],
        [
          "may contribute to",
          "～に寄与する可能性がある"
        ]
      ]
    }
  },
  {
    "id": "takeshi-s1-05",
    "title": "S1 EP05 — The Role of Emulsification",
    "topic": "TAKESHI — Science Beyond Borders ｜ 乳化状態と油脂嗜好",
    "kind": "ai",
    "series": "takeshi",
    "episode": 5,
    "lines": [
      [
        "What are you currently working on?",
        "現在はどのような研究に取り組んでいますか？"
      ],
      [
        "I'm investigating how the physical properties of emulsions influence fat preference.",
        "乳化液の物理的性質が油脂嗜好にどう影響するか研究しています。"
      ],
      [
        "Are you referring to the size of the oil droplets?",
        "油滴の大きさのことですか？"
      ],
      [
        "Exactly. Our hypothesis is that droplet size may affect the availability of fatty acids in the oral cavity.",
        "そのとおりです。油滴径が口腔内での脂肪酸の利用可能性に影響するのではないかと考えています。"
      ],
      [
        "Through the action of lingual lipase?",
        "舌リパーゼの作用を介してですか？"
      ],
      [
        "That's one possibility. We're interested in whether droplet size influences lipid hydrolysis and subsequent fatty acid sensing.",
        "それは一つの可能性です。油滴径が脂質の加水分解とその後の脂肪酸感知に影響するかに関心があります。"
      ],
      [
        "How do you assess the behavioral responses?",
        "行動応答はどう評価しますか？"
      ],
      [
        "We use brief-access licking tests in mice to assess immediate responses to lipid emulsions.",
        "マウスの短時間リック試験を用いて乳化油脂への即時的な応答を評価しています。"
      ],
      [
        "What is the ultimate goal of your research?",
        "研究の最終的な目標は何ですか？"
      ],
      [
        "Ultimately, we hope to develop foods that maintain their sensory appeal while reducing their fat content.",
        "最終的には油脂含量を低減しても感覚的な魅力を維持できる食品の開発を目指しています。"
      ]
    ],
    "speakers": [
      "David",
      "Takeshi",
      "David",
      "Takeshi",
      "David",
      "Takeshi",
      "David",
      "Takeshi",
      "David",
      "Takeshi"
    ],
    "science": {
      "title": "乳化状態と油脂嗜好",
      "explanation": "油滴径と短時間リック試験を説明する",
      "vocabulary": [
        [
          "oil droplet size",
          "油滴径"
        ],
        [
          "oral cavity",
          "口腔内"
        ],
        [
          "lipid hydrolysis",
          "脂質の加水分解"
        ],
        [
          "brief-access licking test",
          "短時間リック試験"
        ],
        [
          "Our hypothesis is that",
          "私たちの仮説は～です"
        ]
      ]
    }
  },
  {
    "id": "takeshi-s1-06",
    "title": "S1 EP06 — What Are You Working on Now?",
    "topic": "TAKESHI — Science Beyond Borders ｜ 現在の研究",
    "kind": "ai",
    "series": "takeshi",
    "episode": 6,
    "lines": [
      [
        "How is your current project going?",
        "現在の研究はどのように進んでいますか？"
      ],
      [
        "At this stage, we're working on controlling oil droplet size in oil-in-water emulsions.",
        "現段階では水中油滴型乳化液の油滴径の制御に取り組んでいます。"
      ],
      [
        "What size range are you aiming for?",
        "どの程度の粒径を目指していますか？"
      ],
      [
        "Our target is roughly one tenth of a micrometer to one micrometer.",
        "目標はおよそ0.1から1マイクロメートルです。"
      ],
      [
        "Is it difficult to prepare stable samples in that range?",
        "その範囲で安定した試料を調製するのは難しいですか？"
      ],
      [
        "Yes. We need to optimize the preparation conditions and screen candidate emulsifiers.",
        "はい。調製条件を最適化し候補乳化剤を選別する必要があります。"
      ],
      [
        "Could the emulsifier itself affect preference?",
        "乳化剤自体が嗜好に影響する可能性はありますか？"
      ],
      [
        "Absolutely. That's why we want to evaluate the behavioral effects of the emulsifier itself.",
        "もちろんです。そのため乳化剤自体の行動への影響を評価したいのです。"
      ],
      [
        "What comes next once you have suitable samples?",
        "適切な試料が得られた後は何をしますか？"
      ],
      [
        "We'll compare behavioral responses while keeping other relevant conditions as constant as possible.",
        "他の関連条件を可能な限り一定にして行動応答を比較する予定です。"
      ]
    ],
    "speakers": [
      "Sarah",
      "Takeshi",
      "Sarah",
      "Takeshi",
      "Sarah",
      "Takeshi",
      "Sarah",
      "Takeshi",
      "Sarah",
      "Takeshi"
    ],
    "science": {
      "title": "現在の研究",
      "explanation": "進行中の実験と課題を説明する",
      "vocabulary": [
        [
          "at this stage",
          "現段階では"
        ],
        [
          "particle size distribution",
          "粒子径分布"
        ],
        [
          "keep constant",
          "一定に保つ"
        ],
        [
          "screen candidate emulsifiers",
          "候補乳化剤を選別する"
        ],
        [
          "preliminary work",
          "予備的検討"
        ]
      ]
    }
  },
  {
    "id": "takeshi-s1-07",
    "title": "S1 EP07 — Have You Read This Paper?",
    "topic": "TAKESHI — Science Beyond Borders ｜ 先行研究の議論",
    "kind": "ai",
    "series": "takeshi",
    "episode": 7,
    "lines": [
      [
        "Have you come across any interesting papers on emulsion structure recently?",
        "最近、乳化構造に関する興味深い論文を見かけましたか？"
      ],
      [
        "I've been looking for studies that relate droplet size to oral processing and preference.",
        "油滴径と口腔内処理や嗜好の関係を調べる研究を探しています。"
      ],
      [
        "Some studies focus on digestion rather than immediate sensory responses.",
        "消化に重点を置き即時的な感覚応答を扱わない研究もありますね。"
      ],
      [
        "That's an important distinction. The time scale is quite different.",
        "重要な違いですね。時間スケールがかなり異なります。"
      ],
      [
        "Would you expect smaller droplets to be more appealing?",
        "小さな油滴の方が魅力的だと予想しますか？"
      ],
      [
        "It's a possibility, but I wouldn't assume that without a direct comparison.",
        "可能性はありますが直接比較せずにそう仮定することはしません。"
      ],
      [
        "You would also have to account for differences in viscosity.",
        "粘度の違いも考慮する必要がありますね。"
      ],
      [
        "Exactly. We need to characterize the samples carefully before interpreting preference data.",
        "そのとおりです。嗜好データを解釈する前に試料の特性を慎重に評価する必要があります。"
      ],
      [
        "I'll send you a paper that might be relevant.",
        "関連しそうな論文を送りますね。"
      ],
      [
        "Thank you. I'd really appreciate that.",
        "ありがとうございます。大変助かります。"
      ]
    ],
    "speakers": [
      "David",
      "Takeshi",
      "David",
      "Takeshi",
      "David",
      "Takeshi",
      "David",
      "Takeshi",
      "David",
      "Takeshi"
    ],
    "science": {
      "title": "先行研究の議論",
      "explanation": "文献と仮説を区別する",
      "vocabulary": [
        [
          "Have you come across",
          "～を見たことがありますか"
        ],
        [
          "consistent with",
          "～と整合する"
        ],
        [
          "rule out",
          "除外する"
        ],
        [
          "direct comparison",
          "直接比較"
        ],
        [
          "follow up on",
          "～をさらに検討する"
        ]
      ]
    }
  },
  {
    "id": "takeshi-s1-08",
    "title": "S1 EP08 — During the Coffee Break",
    "topic": "TAKESHI — Science Beyond Borders ｜ 休憩時間の雑談",
    "kind": "ai",
    "series": "takeshi",
    "episode": 8,
    "lines": [
      [
        "Hi, Takeshi. How are you finding the conference so far?",
        "こんにちは、Takeshi。これまでの学会はいかがですか？"
      ],
      [
        "Very interesting. I've heard several talks that are relevant to my research.",
        "とても興味深いです。自分の研究に関連する講演をいくつか聞きました。"
      ],
      [
        "Is this your first time at this conference?",
        "この学会は初めてですか？"
      ],
      [
        "Yes. It's a great opportunity to meet people from different fields.",
        "はい。異なる分野の人と出会う良い機会ですね。"
      ],
      [
        "Do you also teach at your university?",
        "大学では教育も担当していますか？"
      ],
      [
        "Yes, I teach food science and related subjects. I enjoy discussing science with students.",
        "はい、食品科学や関連科目を教えています。学生と科学について議論するのが好きです。"
      ],
      [
        "How do you make time for both teaching and research?",
        "教育と研究の両方の時間をどう確保していますか？"
      ],
      [
        "It's not always easy, but I try to plan experiments around my teaching schedule.",
        "いつも簡単ではありませんが授業日程に合わせて実験を計画しています。"
      ],
      [
        "Well, I should get to the next session. It was lovely talking to you.",
        "そろそろ次のセッションに行かなくては。お話できてよかったです。"
      ],
      [
        "Likewise. Enjoy the rest of the conference!",
        "私もです。残りの学会も楽しんでください！"
      ]
    ],
    "speakers": [
      "Sarah",
      "Takeshi",
      "Sarah",
      "Takeshi",
      "Sarah",
      "Takeshi",
      "Sarah",
      "Takeshi",
      "Sarah",
      "Takeshi"
    ],
    "science": {
      "title": "休憩時間の雑談",
      "explanation": "自然な会話の開始と終了",
      "vocabulary": [
        [
          "How are you finding",
          "～はいかがですか"
        ],
        [
          "Is this your first time",
          "初めてですか"
        ],
        [
          "make time for",
          "～の時間を作る"
        ],
        [
          "around my schedule",
          "予定に合わせて"
        ],
        [
          "Enjoy the rest of",
          "残りの～も楽しんでください"
        ]
      ]
    }
  },
  {
    "id": "takeshi-s1-09",
    "title": "S1 EP09 — We Have Similar Interests",
    "topic": "TAKESHI — Science Beyond Borders ｜ 共通する研究テーマ",
    "kind": "ai",
    "series": "takeshi",
    "episode": 9,
    "lines": [
      [
        "Our lab specializes in emulsion characterization, but we don't have a behavioral testing system.",
        "私たちの研究室は乳化液の特性評価が専門ですが行動試験のシステムはありません。"
      ],
      [
        "That sounds complementary to our work. We have experience with licking behavior in mice.",
        "私たちの研究を補完しそうですね。マウスのリック行動を評価する経験があります。"
      ],
      [
        "Could we compare emulsions with different droplet sizes using your approach?",
        "あなたの手法で異なる油滴径の乳化液を比較できますか？"
      ],
      [
        "Potentially, yes. We'd need to agree on the sample composition and experimental conditions first.",
        "可能性はあります。まず試料の組成と実験条件について合意する必要があります。"
      ],
      [
        "We could provide detailed information on droplet size and stability.",
        "油滴径と安定性について詳しい情報を提供できます。"
      ],
      [
        "That would be very useful. We'd also need to discuss the relevant ethical approvals.",
        "大変役立ちますね。関連する倫理審査の承認についても話し合う必要があります。"
      ],
      [
        "Perhaps we could start with a small feasibility study.",
        "小規模な実現可能性の検討から始められるかもしれません。"
      ],
      [
        "I agree. We can explore the possibility without committing to a full project yet.",
        "賛成です。本格的な研究をまだ確約せず可能性を探れます。"
      ],
      [
        "Would you be available for an online meeting after the conference?",
        "学会後にオンライン会議はいかがですか？"
      ],
      [
        "Certainly. Let's exchange contact details and find a suitable time.",
        "もちろんです。連絡先を交換し都合の良い時間を探しましょう。"
      ]
    ],
    "speakers": [
      "David",
      "Takeshi",
      "David",
      "Takeshi",
      "David",
      "Takeshi",
      "David",
      "Takeshi",
      "David",
      "Takeshi"
    ],
    "science": {
      "title": "共通する研究テーマ",
      "explanation": "共同研究の可能性を探る",
      "vocabulary": [
        [
          "complementary expertise",
          "相補的な専門性"
        ],
        [
          "feasibility study",
          "実現可能性の検討"
        ],
        [
          "ethical approval",
          "倫理審査の承認"
        ],
        [
          "explore the possibility",
          "可能性を探る"
        ],
        [
          "without committing to",
          "～を確約せずに"
        ]
      ]
    }
  },
  {
    "id": "takeshi-s1-10",
    "title": "S1 EP10 — Let's Keep in Touch",
    "topic": "TAKESHI — Science Beyond Borders ｜ 連絡先交換・今後の交流",
    "kind": "ai",
    "series": "takeshi",
    "episode": 10,
    "lines": [
      [
        "I've really enjoyed our discussion about food preference.",
        "食品嗜好についての議論はとても楽しかったです。"
      ],
      [
        "So have I. Your perspective on food texture was especially helpful.",
        "私もです。食品の食感についての視点が特に参考になりました。"
      ],
      [
        "Would you mind sharing your contact information?",
        "連絡先を教えていただけますか？"
      ],
      [
        "Not at all. Here's my business card.",
        "もちろんです。こちらが名刺です。"
      ],
      [
        "May I send you a follow-up email next week?",
        "来週フォローアップのメールを送ってもよいですか？"
      ],
      [
        "Please do. I can also share a brief summary of our research interests.",
        "ぜひ。私たちの研究関心について簡単な概要も共有できます。"
      ],
      [
        "That would help us identify potential areas of collaboration.",
        "共同研究の可能性がある分野を見つけるのに役立ちそうです。"
      ],
      [
        "I agree. We can take it from there and see what might be feasible.",
        "賛成です。そこから何が実現可能か検討しましょう。"
      ],
      [
        "It was a pleasure meeting you. Let's keep in touch.",
        "お会いできてよかったです。連絡を取り合いましょう。"
      ],
      [
        "Likewise. I look forward to continuing our discussion.",
        "私もです。今後も議論を続けることを楽しみにしています。"
      ]
    ],
    "speakers": [
      "Sarah",
      "Takeshi",
      "Sarah",
      "Takeshi",
      "Sarah",
      "Takeshi",
      "Sarah",
      "Takeshi",
      "Sarah",
      "Takeshi"
    ],
    "science": {
      "title": "連絡先交換・今後の交流",
      "explanation": "丁寧に締めくくり次の連絡につなげる",
      "vocabulary": [
        [
          "Would you mind",
          "～していただけますか"
        ],
        [
          "follow-up email",
          "フォローアップメール"
        ],
        [
          "share a brief summary",
          "簡単な概要を共有する"
        ],
        [
          "keep in touch",
          "連絡を取り合う"
        ],
        [
          "I look forward to",
          "～を楽しみにしています"
        ]
      ]
    }
  }
]);

lessons.push(...[
  {
    "id": "takeshi-s1-11",
    "title": "S1 EP11 — Planning the First Meeting",
    "topic": "TAKESHI — Science Beyond Borders ｜ 共同研究の初回会議",
    "kind": "ai",
    "series": "takeshi",
    "episode": 11,
    "lines": [
      [
        "Thanks for making time to meet today.",
        "今日はお時間をいただきありがとうございます。"
      ],
      [
        "My pleasure. Shall we start by defining our research question?",
        "こちらこそ。まず研究課題を明確にしましょうか。"
      ],
      [
        "I'd like to focus on how droplet size affects fat preference.",
        "油滴径が油脂嗜好にどう影響するかに焦点を当てたいです。"
      ],
      [
        "That sounds manageable. Which variables should we control?",
        "実施できそうですね。どの変数を制御すべきでしょうか。"
      ],
      [
        "We should keep the oil concentration and emulsifier concentration constant.",
        "油脂濃度と乳化剤濃度を一定にすべきです。"
      ],
      [
        "Agreed. We can also measure viscosity before testing.",
        "賛成です。試験前に粘度も測定できます。"
      ],
      [
        "Let's draft a protocol and discuss it next week.",
        "実験計画書の草案を作り、来週議論しましょう。"
      ],
      [
        "Perfect. I'll send you my notes tomorrow.",
        "いいですね。明日メモを送ります。"
      ]
    ],
    "speakers": [
      "David",
      "Takeshi",
      "David",
      "Takeshi",
      "David",
      "Takeshi",
      "David",
      "Takeshi"
    ],
    "science": {
      "title": "共同研究の初回会議",
      "explanation": "共同研究で使う実践的な英語表現",
      "vocabulary": [
        [
          "define our research question",
          "研究課題を明確にする"
        ],
        [
          "keep constant",
          "一定に保つ"
        ],
        [
          "draft a protocol",
          "実験計画書の草案を作る"
        ]
      ]
    }
  },
  {
    "id": "takeshi-s1-12",
    "title": "S1 EP12 — Choosing an Emulsifier",
    "topic": "TAKESHI — Science Beyond Borders ｜ 乳化剤の選定",
    "kind": "ai",
    "series": "takeshi",
    "episode": 12,
    "lines": [
      [
        "How do you plan to choose an emulsifier?",
        "乳化剤はどのように選ぶ予定ですか？"
      ],
      [
        "First, we need to find one that has little effect on preference.",
        "まず嗜好への影響が小さいものを見つける必要があります。"
      ],
      [
        "Could you test the emulsifier in water without oil?",
        "油脂を含まない水溶液で乳化剤を試験できますか？"
      ],
      [
        "Yes. We'd compare several concentrations with a water control.",
        "はい。複数の濃度を水対照と比較します。"
      ],
      [
        "What if the mice avoid the highest concentration?",
        "最高濃度をマウスが避けた場合はどうしますか？"
      ],
      [
        "Then we'd consider a lower concentration or a different emulsifier.",
        "その場合は低濃度または別の乳化剤を検討します。"
      ],
      [
        "That should help reduce potential confounding effects.",
        "交絡の可能性を減らすのに役立ちそうですね。"
      ],
      [
        "Exactly. We want to isolate the effect of droplet size.",
        "そのとおりです。油滴径の影響を切り分けたいのです。"
      ]
    ],
    "speakers": [
      "Sarah",
      "Takeshi",
      "Sarah",
      "Takeshi",
      "Sarah",
      "Takeshi",
      "Sarah",
      "Takeshi"
    ],
    "science": {
      "title": "乳化剤の選定",
      "explanation": "共同研究で使う実践的な英語表現",
      "vocabulary": [
        [
          "water control",
          "水対照"
        ],
        [
          "confounding effects",
          "交絡の影響"
        ],
        [
          "isolate the effect",
          "影響を切り分ける"
        ]
      ]
    }
  },
  {
    "id": "takeshi-s1-13",
    "title": "S1 EP13 — Measuring Droplet Size",
    "topic": "TAKESHI — Science Beyond Borders ｜ 油滴径の測定",
    "kind": "ai",
    "series": "takeshi",
    "episode": 13,
    "lines": [
      [
        "Have you managed to reduce the droplet size yet?",
        "油滴径を小さくすることはできましたか？"
      ],
      [
        "Not quite. We're still optimizing the preparation conditions.",
        "まだ十分ではありません。調製条件を最適化しているところです。"
      ],
      [
        "What size range are you aiming for?",
        "どの粒径範囲を目指していますか？"
      ],
      [
        "Ideally, between a tenth of a micrometer and one micrometer.",
        "理想的には0.1から1マイクロメートルです。"
      ],
      [
        "Will you report the average size or the full distribution?",
        "平均粒径と粒径分布のどちらを報告しますか？"
      ],
      [
        "Both. The average alone might hide larger droplets.",
        "両方です。平均だけでは大きな油滴を見落とす可能性があります。"
      ],
      [
        "Good point. We should also check stability over time.",
        "良い指摘ですね。経時的な安定性も確認すべきです。"
      ],
      [
        "Absolutely. Especially under the conditions used for behavioral testing.",
        "もちろんです。特に行動試験で用いる条件下で確認します。"
      ]
    ],
    "speakers": [
      "David",
      "Takeshi",
      "David",
      "Takeshi",
      "David",
      "Takeshi",
      "David",
      "Takeshi"
    ],
    "science": {
      "title": "油滴径の測定",
      "explanation": "共同研究で使う実践的な英語表現",
      "vocabulary": [
        [
          "size range",
          "粒径範囲"
        ],
        [
          "full distribution",
          "分布全体"
        ],
        [
          "stability over time",
          "経時的な安定性"
        ]
      ]
    }
  },
  {
    "id": "takeshi-s1-14",
    "title": "S1 EP14 — Why Brief-Access Tests?",
    "topic": "TAKESHI — Science Beyond Borders ｜ 短時間リック試験の意義",
    "kind": "ai",
    "series": "takeshi",
    "episode": 14,
    "lines": [
      [
        "Why do you use brief-access licking tests?",
        "なぜ短時間リック試験を用いるのですか？"
      ],
      [
        "We're interested in the immediate oral response to fat.",
        "油脂に対する口腔内の即時応答に関心があるからです。"
      ],
      [
        "How long does each trial usually last?",
        "各試行は通常どのくらい続きますか？"
      ],
      [
        "We use short trials to limit the influence of postingestive feedback.",
        "摂取後のフィードバックの影響を抑えるため短い試行を用います。"
      ],
      [
        "Do you look at the total number of licks?",
        "総リック数を調べますか？"
      ],
      [
        "Yes, but we also examine changes in licking over time.",
        "はい。ただしリック行動の時間的変化も調べます。"
      ],
      [
        "That might reveal differences in the initial response.",
        "初期応答の違いが明らかになるかもしれませんね。"
      ],
      [
        "Exactly. That's what we'd like to investigate in more detail.",
        "そのとおりです。それをさらに詳しく調べたいのです。"
      ]
    ],
    "speakers": [
      "Sarah",
      "Takeshi",
      "Sarah",
      "Takeshi",
      "Sarah",
      "Takeshi",
      "Sarah",
      "Takeshi"
    ],
    "science": {
      "title": "短時間リック試験の意義",
      "explanation": "共同研究で使う実践的な英語表現",
      "vocabulary": [
        [
          "immediate oral response",
          "口腔内の即時応答"
        ],
        [
          "postingestive feedback",
          "摂取後のフィードバック"
        ],
        [
          "initial response",
          "初期応答"
        ]
      ]
    }
  },
  {
    "id": "takeshi-s1-15",
    "title": "S1 EP15 — Interpreting an Unexpected Result",
    "topic": "TAKESHI — Science Beyond Borders ｜ 予想外の結果の解釈",
    "kind": "ai",
    "series": "takeshi",
    "episode": 15,
    "lines": [
      [
        "What if smaller droplets don't increase fat preference?",
        "小さな油滴が油脂嗜好を高めなかったらどうしますか？"
      ],
      [
        "That would be interesting, even if it contradicts our hypothesis.",
        "仮説に反していても興味深い結果です。"
      ],
      [
        "Could other physical properties explain the result?",
        "他の物理的特性で結果を説明できるでしょうか？"
      ],
      [
        "Possibly. We'd need to consider viscosity and emulsion stability.",
        "可能性はあります。粘度と乳化安定性を考慮する必要があります。"
      ],
      [
        "Would you repeat the experiment with a different formulation?",
        "別の配合で実験を繰り返しますか？"
      ],
      [
        "Yes, if we can control the relevant variables more carefully.",
        "関連変数をより慎重に制御できるなら、そうします。"
      ],
      [
        "So you wouldn't draw a conclusion from one experiment?",
        "つまり一つの実験だけで結論を出さないのですね？"
      ],
      [
        "Exactly. We need more evidence before making a strong claim.",
        "そのとおりです。強い主張をするにはさらに証拠が必要です。"
      ]
    ],
    "speakers": [
      "David",
      "Takeshi",
      "David",
      "Takeshi",
      "David",
      "Takeshi",
      "David",
      "Takeshi"
    ],
    "science": {
      "title": "予想外の結果の解釈",
      "explanation": "共同研究で使う実践的な英語表現",
      "vocabulary": [
        [
          "contradict our hypothesis",
          "仮説に反する"
        ],
        [
          "draw a conclusion",
          "結論を出す"
        ],
        [
          "make a strong claim",
          "強い主張をする"
        ]
      ]
    }
  }
]);

lessons.push(...[
  {
    "id": "takeshi-s1-16",
    "title": "S1 EP16 — Explaining a Research Poster",
    "topic": "TAKESHI — Science Beyond Borders ｜ ポスター発表",
    "kind": "ai",
    "series": "takeshi",
    "episode": 16,
    "lines": [
      [
        "Could you walk me through your poster?",
        "ポスターの内容を説明していただけますか？"
      ],
      [
        "Of course. We're investigating how emulsion structure influences fat preference.",
        "もちろんです。乳化構造が油脂嗜好にどう影響するかを調べています。"
      ],
      [
        "What's the main question you're trying to answer?",
        "明らかにしたい主な疑問は何ですか？"
      ],
      [
        "We want to know whether droplet size affects oral perception.",
        "油滴径が口腔内での知覚に影響するかを知りたいのです。"
      ],
      [
        "Which figure should I look at first?",
        "最初にどの図を見るべきですか？"
      ],
      [
        "This one shows how we plan to compare the different emulsions.",
        "この図は異なる乳化液をどのように比較する予定かを示しています。"
      ],
      [
        "I see. That makes the approach much clearer.",
        "なるほど。研究のアプローチがよく分かりました。"
      ],
      [
        "Please let me know if anything needs clarification.",
        "不明な点があれば、ぜひお知らせください。"
      ]
    ],
    "speakers": [
      "Sarah",
      "Takeshi",
      "Sarah",
      "Takeshi",
      "Sarah",
      "Takeshi",
      "Sarah",
      "Takeshi"
    ],
    "science": {
      "title": "ポスター発表",
      "explanation": "国際学会と共同研究で使う実践的な英語表現",
      "vocabulary": [
        [
          "walk me through",
          "順を追って説明する"
        ],
        [
          "the main question",
          "主な研究課題"
        ],
        [
          "need clarification",
          "説明が必要である"
        ]
      ]
    }
  },
  {
    "id": "takeshi-s1-17",
    "title": "S1 EP17 — Handling a Challenging Question",
    "topic": "TAKESHI — Science Beyond Borders ｜ 難しい質問への対応",
    "kind": "ai",
    "series": "takeshi",
    "episode": 17,
    "lines": [
      [
        "How can you rule out differences in texture?",
        "食感の違いによる影響をどう除外できますか？"
      ],
      [
        "That's a very important point. We can't rule them out yet.",
        "非常に重要な点です。現時点では除外できていません。"
      ],
      [
        "Would measuring viscosity help address that concern?",
        "粘度測定はその懸念に対応するのに役立ちますか？"
      ],
      [
        "Yes. We also need to consider other physical properties.",
        "はい。他の物理的特性も考慮する必要があります。"
      ],
      [
        "So the findings are still preliminary?",
        "つまり結果はまだ予備的なものなのですね？"
      ],
      [
        "Exactly. We should be cautious about interpreting them at this stage.",
        "そのとおりです。この段階では慎重に解釈すべきです。"
      ],
      [
        "I appreciate your honest answer to my question.",
        "率直に答えてくださりありがとうございます。"
      ],
      [
        "Thank you. Your question helps us improve our experimental design.",
        "ありがとうございます。その質問は実験計画の改善に役立ちます。"
      ]
    ],
    "speakers": [
      "David",
      "Takeshi",
      "David",
      "Takeshi",
      "David",
      "Takeshi",
      "David",
      "Takeshi"
    ],
    "science": {
      "title": "難しい質問への対応",
      "explanation": "国際学会と共同研究で使う実践的な英語表現",
      "vocabulary": [
        [
          "rule out",
          "可能性を除外する"
        ],
        [
          "address a concern",
          "懸念に対応する"
        ],
        [
          "at this stage",
          "現段階では"
        ]
      ]
    }
  },
  {
    "id": "takeshi-s1-18",
    "title": "S1 EP18 — Describing the Mechanism",
    "topic": "TAKESHI — Science Beyond Borders ｜ 味覚受容の機構を説明",
    "kind": "ai",
    "series": "takeshi",
    "episode": 18,
    "lines": [
      [
        "What mechanism might explain the preference for fat?",
        "油脂嗜好はどのような機構で説明できるでしょうか？"
      ],
      [
        "One possibility is that fatty acids activate receptors in the mouth.",
        "一つの可能性は、脂肪酸が口腔内の受容体を活性化することです。"
      ],
      [
        "How might the size of oil droplets matter?",
        "油滴径はどのように関係するのでしょうか？"
      ],
      [
        "It may affect how readily lipase can access the oil.",
        "リパーゼが油にどれだけ容易に接触できるかに影響するかもしれません。"
      ],
      [
        "Have you confirmed that mechanism in your own experiments?",
        "ご自身の実験でその機構を確認しましたか？"
      ],
      [
        "Not yet. It's a hypothesis we're hoping to test.",
        "まだです。今後検証したい仮説です。"
      ],
      [
        "That sounds like an interesting direction for future research.",
        "今後の研究として興味深い方向性ですね。"
      ],
      [
        "I agree. There's still a lot we need to learn.",
        "そうですね。まだ解明すべきことがたくさんあります。"
      ]
    ],
    "speakers": [
      "Sarah",
      "Takeshi",
      "Sarah",
      "Takeshi",
      "Sarah",
      "Takeshi",
      "Sarah",
      "Takeshi"
    ],
    "science": {
      "title": "味覚受容の機構を説明",
      "explanation": "国際学会と共同研究で使う実践的な英語表現",
      "vocabulary": [
        [
          "one possibility is that",
          "一つの可能性は〜である"
        ],
        [
          "how readily",
          "どれだけ容易に"
        ],
        [
          "a hypothesis to test",
          "検証すべき仮説"
        ]
      ]
    }
  },
  {
    "id": "takeshi-s1-19",
    "title": "S1 EP19 — Discussing Statistical Results",
    "topic": "TAKESHI — Science Beyond Borders ｜ 統計結果の議論",
    "kind": "ai",
    "series": "takeshi",
    "episode": 19,
    "lines": [
      [
        "What if the difference isn't statistically significant?",
        "差が統計的に有意でなかったらどうしますか？"
      ],
      [
        "That doesn't necessarily mean there's no effect at all.",
        "必ずしも効果が全くないことを意味しません。"
      ],
      [
        "What else would you examine before interpreting the result?",
        "結果を解釈する前に、他に何を確認しますか？"
      ],
      [
        "I'd look at the effect size and confidence interval together.",
        "効果量と信頼区間を合わせて確認します。"
      ],
      [
        "Would increasing the sample size help reduce uncertainty?",
        "サンプルサイズを増やせば不確実性を減らせますか？"
      ],
      [
        "Potentially, but we'd need to justify the sample size carefully.",
        "可能性はありますが、サンプルサイズの根拠を慎重に検討する必要があります。"
      ],
      [
        "That makes sense. Thanks for explaining your approach.",
        "納得しました。考え方を説明してくださりありがとうございます。"
      ],
      [
        "You're welcome. It's an important part of the analysis.",
        "どういたしまして。分析の重要な部分です。"
      ]
    ],
    "speakers": [
      "David",
      "Takeshi",
      "David",
      "Takeshi",
      "David",
      "Takeshi",
      "David",
      "Takeshi"
    ],
    "science": {
      "title": "統計結果の議論",
      "explanation": "国際学会と共同研究で使う実践的な英語表現",
      "vocabulary": [
        [
          "statistically significant",
          "統計的に有意な"
        ],
        [
          "effect size",
          "効果量"
        ],
        [
          "confidence interval",
          "信頼区間"
        ]
      ]
    }
  },
  {
    "id": "takeshi-s1-20",
    "title": "S1 EP20 — Proposing a Collaboration",
    "topic": "TAKESHI — Science Beyond Borders ｜ 共同研究の提案",
    "kind": "ai",
    "series": "takeshi",
    "episode": 20,
    "lines": [
      [
        "Would you be interested in working together on this project?",
        "この研究で共同研究をすることに興味はありますか？"
      ],
      [
        "Absolutely. I think our areas of expertise complement each other.",
        "ぜひ。私たちの専門分野は互いに補完できると思います。"
      ],
      [
        "What would be a good starting point for us?",
        "何から始めるのがよいでしょうか？"
      ],
      [
        "Perhaps we could design a small pilot study together.",
        "まず小規模な予備研究を一緒に計画できるかもしれません。"
      ],
      [
        "Could you send me an outline of your proposed experiment?",
        "実験計画の概要を送っていただけますか？"
      ],
      [
        "Certainly. I'll include the research question and proposed methods.",
        "もちろんです。研究課題と予定している方法を記載します。"
      ],
      [
        "Great. Then we can discuss the details online.",
        "いいですね。その後、オンラインで詳細を話し合いましょう。"
      ],
      [
        "I'm looking forward to working with you on this.",
        "一緒に研究できることを楽しみにしています。"
      ]
    ],
    "speakers": [
      "Sarah",
      "Takeshi",
      "Sarah",
      "Takeshi",
      "Sarah",
      "Takeshi",
      "Sarah",
      "Takeshi"
    ],
    "science": {
      "title": "共同研究の提案",
      "explanation": "国際学会と共同研究で使う実践的な英語表現",
      "vocabulary": [
        [
          "areas of expertise",
          "専門分野"
        ],
        [
          "complement each other",
          "互いに補完する"
        ],
        [
          "pilot study",
          "予備研究"
        ]
      ]
    }
  }
]);
