// The demo's words in both languages: the ones the pages say through data-say (scripts/page.ts puts them in the family's language chooser) and the ones the demo's scripts write themselves.
export type Lang = "en" | "ja";

export const pageLang = (): Lang => (document.documentElement.lang === "ja" ? "ja" : "en");
/** Runs when the language chooser changes <html lang>. */
export const onLanguage = (then: () => void): void => new MutationObserver(then).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

export const WORDS = {
  en: {
    "bg_midnight": "midnight", "bg_crimson": "crimson", "bg_royal": "royal", "bg_emerald": "emerald", "bg_pitch": "pitch", "bg_ice": "ice", "bg_hardwood": "hardwood", "bg_infield": "infield", "bg_turf": "turf", "bg_ball-panels": "ball-panels", "bg_swirl": "swirl", "bg_waves": "waves", "bg_glow": "glow", "bg_floodlights": "floodlights", "bg_confetti": "confetti", "bg_carbon": "carbon", "bg_aurora": "aurora", "bg_sunburst": "sunburst", "bg_chevrons": "chevrons", "bg_halftone": "halftone", "bg_argyle": "argyle", "bg_contour": "contour", "bg_stardust": "stardust", "bg_mesh": "mesh", "bg_spotlight": "spotlight",
    playground: "Playground", stage: "The emblem", emblem: "Emblem", style: "Style", look: "Look", background: "Background", size: "Size", tint: "Tint", engrave: "Engrave", roll: "Roll",
    metal: "Metal", line: "Line", color: "Color", lookPage: "Page", light: "Light", dark: "Dark", auto: "Auto", none: "None", own: "Own", red: "Red", blue: "Blue", green: "Green",
    backgroundLabel: "A background behind the emblem, for the preview only: the emblem the package draws stays plain",
    engraveLabel: "Text to engrave on a medal, plaque, belt, ring, banner, pennant or the plinth of a cup",
    rollLabel: "Roll about the line of sight, in degrees (balls)",
    callThat: "The call that draws it",
    puckHeading: "Print a puck",
    puckNote: "A puck with a print on its top face: pick a design, change the words, the name and number, or sign it. The print turns with the puck, and is gone when the top turns away. Drag the puck to turn it.",
    puck: "Puck", ring: "Ring", ringHint: "words round the edge", ringLabel: "Words round the edge of the puck", text: "Words", textHint: "under the picture", textLabel: "Words under the picture",
    surname: "Name", surnameHint: "MORRIS", surnameLabel: "Surname on the ring", number: "Number", signature: "Signature", gold: "Gold", black: "Black", seed: "Seed", seedLabel: "Seed of the made-up signature", printedPuck: "The printed puck",
    ballHeading: "Custom ball",
    ballNote: "A baseball, a softball or a soccer ball in your colours, with a stamp, a cursive word, a small mark and your own logo printed on its side. Everything is drawn on the ball, so it curves with it and turns with it: drag it to see the lettering on the far side of a ball that has a logo.",
    ball: "Ball", baseball: "Baseball", softball: "Softball", soccerBall: "Soccer ball", colour: "Colour", colourLabel: "Colour of the ball", scarlet: "Scarlet", navy: "Navy", forest: "Forest", ink: "Ink",
    twoTone: "Two-tone", twoToneLabel: "Two-tone: the second colour on one piece of the seam, or on half of the ball", off: "Off", seam: "Seam", half: "Half", second: "Second", secondLabel: "Second colour",
    stamp: "Stamp", on: "On", signLine: "Signature line", line1: "Line 1", line1Label: "First line of the stamp, with a star on each side", line2: "Line 2", line2Label: "Second line of the stamp",
    script: "Script", scriptLabel: "The cursive word, where a maker's mark sits", mark: "Mark", markLabel: "The small mark under the script", letter: "Letter", sample: "Sample", logo: "Logo",
    logoLabel: "A logo to print on the ball: an SVG is wrapped exactly, a picture is laid on in small pieces. It stays in your browser.", sampleLogo: "Sample logo", noLogo: "No logo", customBall: "The custom ball",
    logoSample: "Sample logo.", logoBig: "That file is over 300 kB: pick a smaller one.", logoSvg: "SVG: wrapped onto the ball exactly.", logoPicture: "Picture: laid on in small pieces.",
    morePages: "More pages", toGallery: "Every emblem in the gallery", toCompose: "Podium, award case and sprites", toBrands: "Made-up maker and team logos",
    stillNote: "The picture beside the code stays still. The code turns it by itself.",
    theCall: "The call", copyIt: "Copy it", close: "Close", showCall: "Show the call", copyCall: "Copy the call", showCallFor: "Show the call for {name}", copyCallFor: "Copy the call for {name}", copied: "Copied",
    galNote: "Every emblem in the package, in each style and turned, with its id and a button that copies it. The pictures are drawn in your browser from", galNoteList: "; the same list as text is", galNoteEnd: ".",
    find: "Find", findHint: "hockey, medal, crest:shield", groups: "Groups", japanese: "Japanese sports", count: "{shown} of {total} emblems", turned: "{name} turned", engraved: "{name} engraved", engraveShown: 'engrave: "MVP 2026"', copyId: "Copy id", copyCallShort: "Copy call",
    composeNote: "The podium, the award case, sprite sheets, data addresses and a sport's equipment, each drawn in your browser from", composeNoteEnd: ", with the call that made it and a button that copies it.",
    titlesLanguage: "Language of the titles", words: "Words", podium: "Podium", awardCase: "Award case", sprite: "Sprite sheet", uri: "Data address", equipment: "A sport's equipment", sport: "Sport",
    spriteStats: "64 drawn inline: {a} nodes, {aSize}. From one sprite sheet: {b} nodes, {bSize}.",
    uriAlt: "Hockey pictogram, from a data address", uriBackground: "Gold medal, as a CSS background", uriCanvas: "Hockey pictogram drawn on a canvas",
    draft: "Draft designs", draftNote: ": experimental and temporary, the logos will change. Twelve made-up makers of balls and gear and ten made-up teams, as SVG. Each mark stands alone; the name is optional. Every one is drawn here from", draftNoteEnd: ", with the call that made it. Nothing on this page is a real company's or club's mark.",
    nameRow: "Name", layoutLabel: "Which parts of a maker's logo to draw", markOnly: "Mark only", markAndName: "Mark and name", stacked: "Stacked", nameOnly: "Name only",
    makers: "Makers", teams: "Teams", onABall: "On a ball", onABallNote: "A maker's mark is printed on the ball and wrapped onto it, so it curves and turns with the ball. Pick a maker and a ball.", maker: "Maker",
    ownDrawing: "In your own drawing", ownDrawingNote: "The logo as a group to place inside another SVG: here a plain T-shirt shape, drawn by this page, with a maker on the chest and a team on the sleeve.",
    ballMark: "{name} on a ball", ballMarkName: "{name} with its name on a ball", justMark: "Mark", makerOnBall: "A maker on a ball", makerOnBallLabel: "the maker on a ball", shirtLabel: "A T-shirt with {maker} on the chest and {team} on the sleeve", shirtCaption: "{maker} and {team}",
    buildHeading: "Build an emblem, copy the code", buildLede: "Choose what you want and the emblem is drawn here by the package. The code under it puts the same emblem in a page.",
    gettingStarted: "Getting started", architecture: "Architecture", galleryLink: "The gallery", composeLink: "Compose",
    group: "Group", builderLook: "Look", theme: "Theme", inherit: "inherit", tintHex: "Tint (a hex colour, for the colour look)", scriptAndTag: "Script and tag", tag: "Tag",
  },
  ja: {
    "bg_midnight": "真夜中の紺", "bg_crimson": "深紅", "bg_royal": "ロイヤルブルー", "bg_emerald": "エメラルド", "bg_pitch": "サッカー場", "bg_ice": "氷", "bg_hardwood": "木の床", "bg_infield": "内野", "bg_turf": "人工芝", "bg_ball-panels": "ボールのパネル", "bg_swirl": "渦巻き", "bg_waves": "波", "bg_glow": "光", "bg_floodlights": "照明灯", "bg_confetti": "紙吹雪", "bg_carbon": "カーボン", "bg_aurora": "オーロラ", "bg_sunburst": "放射状の光", "bg_chevrons": "山形模様", "bg_halftone": "網点", "bg_argyle": "アーガイル", "bg_contour": "等高線", "bg_stardust": "星くず", "bg_mesh": "メッシュ", "bg_spotlight": "スポットライト",
    playground: "お試し", stage: "エンブレム", emblem: "エンブレム", style: "スタイル", look: "見た目", background: "背景", size: "大きさ", tint: "色", engrave: "刻印", roll: "ロール",
    metal: "金属調", line: "線画", color: "カラー", lookPage: "ページと同じ", light: "ライト", dark: "ダーク", auto: "自動", none: "なし", own: "元の色", red: "赤", blue: "青", green: "緑",
    backgroundLabel: "エンブレムの後ろに敷く背景です。プレビュー専用で、パッケージが描くエンブレムには入りません",
    engraveLabel: "メダル、盾、ベルト、指輪、垂れ幕、ペナント、カップの台座に刻む文字",
    rollLabel: "正面を向けたまま回す角度（度、ボールのみ）",
    callThat: "この絵を描くコード",
    puckHeading: "パックに印刷する",
    puckNote: "上の面に印刷したアイスホッケーのパックです。デザインを選び、文字や名前、番号を変えたり、サインを入れたりできます。印刷はパックと一緒に回り、上の面が向こうを向くと見えなくなります。ドラッグすると回ります。",
    puck: "パック", ring: "周りの文字", ringHint: "縁に沿って入る文字", ringLabel: "パックの縁に沿って入る文字", text: "下の文字", textHint: "絵の下に入る文字", textLabel: "絵の下に入る文字",
    surname: "名前", surnameHint: "山田", surnameLabel: "周りに入れる名字", number: "番号", signature: "サイン", gold: "金", black: "黒", seed: "サインの形", seedLabel: "架空のサインの形を選ぶ数字", printedPuck: "印刷したパック",
    ballHeading: "オリジナルボール",
    ballNote: "野球ボール、ソフトボール、サッカーボールを好きな色にして、スタンプ、筆記体の文字、小さなマーク、自分のロゴを印刷できます。どれもボールの表面に描くので、丸みに沿い、一緒に回ります。ロゴを入れたボールはドラッグすると、裏側の文字が見えます。",
    ball: "ボール", baseball: "野球ボール", softball: "ソフトボール", soccerBall: "サッカーボール", colour: "ボールの色", colourLabel: "ボールの色", scarlet: "緋色", navy: "紺", forest: "深緑", ink: "墨色",
    twoTone: "2色使い", twoToneLabel: "2色使い：2色目を、縫い目で区切られたパーツの1枚か、ボールの半分に使います", off: "なし", seam: "縫い目で分ける", half: "半分", second: "2色目", secondLabel: "2色目",
    stamp: "スタンプ", on: "あり", signLine: "サイン欄", line1: "1行目", line1Label: "スタンプの1行目（両側に星が付きます）", line2: "2行目", line2Label: "スタンプの2行目",
    script: "筆記体", scriptLabel: "メーカーのマークの位置に入る筆記体の文字", mark: "マーク", markLabel: "筆記体の下の小さなマーク", letter: "文字", sample: "見本", logo: "ロゴ",
    logoLabel: "ボールに印刷するロゴ。SVGは表面にそのまま巻き付け、写真などの画像は小さく分けて貼ります。画像がブラウザーの外に送信されることはありません。", sampleLogo: "見本のロゴ", noLogo: "ロゴを外す", customBall: "オリジナルボール",
    logoSample: "見本のロゴです。", logoBig: "ファイルが300 kBを超えています。小さいものを選んでください。", logoSvg: "SVG：ボールにそのまま巻き付けました。", logoPicture: "画像：小さく分けて貼りました。",
    morePages: "ほかのページ", toGallery: "エンブレム一覧", toCompose: "表彰台、トロフィーケース、スプライト", toBrands: "架空のメーカーとチームのロゴ",
    stillNote: "コードの横の絵は止まっています。このコードを入れると、自動で回ります。",
    theCall: "コード", copyIt: "コピー", close: "閉じる", showCall: "コードを表示", copyCall: "コードをコピー", showCallFor: "{name}のコードを表示", copyCallFor: "{name}のコードをコピー", copied: "コピーしました",
    galNote: "このパッケージのすべてのエンブレムを、各スタイルと回転させた向きで表示します。IDと、そのコピーボタン付きです。絵はお使いのブラウザーで、", galNoteList: "から描いています。同じ一覧のテキスト版は", galNoteEnd: "です。",
    find: "検索", findHint: "ホッケー、メダル、crest:shield", groups: "分類", japanese: "日本の競技", count: "{total}件中{shown}件のエンブレム", turned: "{name}を回した図", engraved: "刻印を入れた{name}", engraveShown: "刻印の例：「MVP 2026」", copyId: "IDをコピー", copyCallShort: "コードをコピー",
    composeNote: "表彰台、トロフィーケース、スプライトシート、データURL、競技の用具を、お使いのブラウザーで", composeNoteEnd: "から描きます。どれにも、描画に使ったコードと、そのコピーボタンが付いています。",
    titlesLanguage: "図の中の文字の言語", words: "図の言語", podium: "表彰台", awardCase: "トロフィーケース", sprite: "スプライトシート", uri: "データURL", equipment: "競技の用具", sport: "競技",
    spriteStats: "64個を直接書いた場合：要素{a}個、{aSize}。スプライトシート1枚を使った場合：要素{b}個、{bSize}。",
    uriAlt: "データURLから表示したホッケーのピクトグラム", uriBackground: "CSSの背景にした金メダル", uriCanvas: "キャンバスに描いたホッケーのピクトグラム",
    draft: "試作デザイン", draftNote: "：試験的な仮のもので、ロゴは今後変わります。架空のボール・用具メーカー12社と架空の10チームを、SVGで表示します。マークだけでも使え、名前を付けるかどうかは自由です。このページにあるのは、実在の会社やクラブのマークではありません。どれもここで", draftNoteEnd: "から描いていて、描画に使ったコードも見られます。",
    nameRow: "名前の入れ方", layoutLabel: "メーカーのロゴのどの部分を描くか", markOnly: "マークのみ", markAndName: "マークと名前", stacked: "縦並び", nameOnly: "名前のみ",
    makers: "メーカー", teams: "チーム", onABall: "ボールに印刷", onABallNote: "メーカーのマークをボールの表面に印刷します。丸みに沿い、ボールと一緒に回ります。メーカーとボールを選んでください。", maker: "メーカー",
    ownDrawing: "自分の絵の中に入れる", ownDrawingNote: "ロゴは、ほかのSVGの中に置けるグループとしても使えます。下は、このページで描いた無地のTシャツの胸にメーカー、袖にチームを入れた例です。",
    ballMark: "{name}のマークを入れたボール", ballMarkName: "{name}のマークと名前を入れたボール", justMark: "マーク", makerOnBall: "メーカーのマーク入りボール", makerOnBallLabel: "メーカーのマーク入りボール", shirtLabel: "胸に{maker}、袖に{team}を入れたTシャツ", shirtCaption: "{maker}と{team}",
    buildHeading: "エンブレムを作ってコードをコピー", buildLede: "好きなものを選ぶと、パッケージがここにエンブレムを描きます。下のコードを使うと、同じエンブレムをページに入れられます。",
    gettingStarted: "はじめに", architecture: "仕組み", galleryLink: "エンブレム一覧", composeLink: "表彰台などの作例",
    group: "分類", builderLook: "スタイル", theme: "配色", inherit: "ページと同じ", tintHex: "色（カラー表示で使う色を16進数で指定）", scriptAndTag: "スクリプトとタグ", tag: "タグ",
  },
};

export const words = () => WORDS[pageLang()];
/** A sentence with its {places} filled. */
export const fill = (text: string, values: Record<string, string | number>): string => text.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key]));

/** The names of the emblem groups (D.EMBLEM_GROUPS); in English the key is the name. */
export const GROUP_NAMES: Record<string, string> = { award: "賞", trophy: "トロフィー", medal: "メダル", crest: "紋章", ball: "ボール", puck: "パック", gear: "用具", sport: "競技", pennant: "ペナント" };
export const groupName = (key: string): string => (pageLang() === "ja" ? (GROUP_NAMES[key] ?? key) : key);
