(()=>{"use strict";const g=["zh-CN","zh-TW","en","ja"],f="tidalbloom.v1.locale",b=new URL(location.href).searchParams.get("lang");function y(){for(const t of navigator.languages?.length?navigator.languages:[navigator.language]){if(/^zh(?:-|$)/i.test(t))return/(?:^|-)(Hant|TW|HK|MO)(?:-|$)/i.test(t)?"zh-TW":"zh-CN";if(/^ja(?:-|$)/i.test(t))return"ja";if(/^en(?:-|$)/i.test(t))return"en"}return"zh-CN"}let v;try{v=localStorage.getItem(f)}catch{}const k=[b,v].find(t=>g.includes(t)),d=window.localeCode=k||y(),c=g.indexOf(d);document.documentElement.lang=d;const i=t=>document.querySelector(t),e=(...t)=>t[c],h=i("#lang");if(h){h.value=d;const t=["简体中文","繁體中文","English","日本語"],s=document.createElement("span");if(s.textContent=h.selectedOptions[0].textContent,s.setAttribute("aria-hidden","true"),h.before(s),[...h.options].forEach((r,n)=>{r.lang=g[n],r.textContent=t[n],r.title=t[n],r.setAttribute("aria-label",t[n])}),k){const r=e("跟随系统","跟隨系統","Use system language","システム設定に合わせる");h.add(new Option(r,"auto"))}else window.addEventListener("languagechange",()=>{y()!==d&&location.reload()});h.addEventListener("change",()=>{const r=h.value;if(r==="auto"){try{localStorage.removeItem(f)}catch{}const l=new URL(location.href);l.searchParams.delete("lang"),l.href===location.href?location.reload():location.replace(l.href);return}if(!g.includes(r)||r===d)return;let n=!1;try{localStorage.setItem(f,r),n=localStorage.getItem(f)===r}catch{}if(!n||b!==null){const l=new URL(location.href);l.searchParams.set("lang",r),location.replace(l.href)}else location.reload()}),window.addEventListener("pageshow",()=>{h.value=d})}function a(t,s,r,n){const l=i(t);if(!l||!c)return;const p=[s,r,n][c-1],u=[...l.childNodes].find(C=>C.nodeType===Node.TEXT_NODE&&C.data.trim());u&&(u.data=u.data.replace(u.data.trim(),()=>p))}function m(t,s,r,n,l){c&&i(t)?.setAttribute(s,[r,n,l][c-1])}const o=(t,...s)=>m(t,"aria-label",...s);if(a("title","潮汐花室 Tidal Bloom — 水下花園與花束選購","Tidal Bloom — Underwater Garden & Flower Shop","Tidal Bloom — 水中庭園と花束のお店"),m('meta[name="description"]',"content","漫步潮汐花室的水下花園，挑選手綁花束，寫一張心意卡，預約配送或到店自取。","Wander through our underwater garden, choose a hand-tied bouquet, add a personal note and plan your delivery or pickup.","水中庭園を散歩しながら、手仕事の花束を選ぶ。メッセージを添えて、お届けや店頭受け取りのご予約も。"),a(".skip","跳至花束選購","Skip to bouquets","花束の一覧へ"),o("#lang","語言","Language","言語"),o("#nav nav","主要導覽","Main navigation","メインメニュー"),o(".hamburger","開啟選單","Open menu","メニューを開く"),a('.navlinks [href="#garden"]',"花園","Garden","庭園"),a('.navlinks [href="#catalog"]',"選購花束","Shop","花束"),a('.navlinks [data-act="finder"]',"幫我選花","Find a bouquet","花選び"),a('.navlinks [href="#atelier"]',"花室","Atelier","アトリエ"),a(".brand","潮汐花室","Tidal Bloom","潮汐花室"),o(".brand","潮汐花室首頁","Tidal Bloom home","潮汐花室 ホーム"),o("#music","花園原聲","Garden soundtrack","庭園の音楽"),a(".soundtext","原聲","Sound","音楽"),o(".fav-action","我的收藏","Favorites","お気に入り"),o(".bag-action","打開花袋","Open bag","カートを開く"),a(".bag-label","花袋","Bag","カート"),o(".full","切換全螢幕","Toggle fullscreen","全画面表示を切り替え"),o("#player","花園音樂播放器","Garden music player","庭園の音楽プレーヤー"),a(".player-top span","01 / 01　花園原聲","01 / 01　Garden soundtrack","01 / 01　庭園の音楽"),o(".player-top button","關閉播放器","Close player","プレーヤーを閉じる"),a("#player p","慢潮　/　水波與鋼琴","Piano over rippling water","水のゆらぎとピアノ"),o("#seek","播放位置","Playback position","再生位置"),o("#play","播放或暫停","Play or pause","再生・一時停止"),o("#garden","水下花園","Underwater garden","水中庭園"),d==="en")i(".chapter p").textContent="A bouquet for this moment.";else{const[t,s,r,n,l]=e(["慢一点","花会开","时令花束","此刻花开","想起谁，就送给谁。"],["慢一點","花會開","時令花束","此刻花開","想起誰，就送給誰。"],null,["ゆっくり","花ひらく","季節の花束","花ざかり","大切な人に、とっておきの一束を。"]),p=i(".hero-copy h1");p.lang=d,p.querySelector("span").textContent=t,p.querySelector("em").textContent=s,p.setAttribute("aria-label",t+(d==="ja"?"、":"，")+s),i(".chapter>span").textContent=r,i(".chapter h2").textContent=n,i(".chapter p").textContent=l,i(".section-heading h2 em")?.remove(),i("#help h2 em")?.remove();const u=i(".letter-title>span");u.lang=d,u.textContent=e("致你","致你",null,"心をこめて"),i(".section-heading .eyebrow").lastChild.textContent=" 潮汐花室",i(".letterhead").lastChild.textContent=e("花艺师来信","花藝師來信",null,"花屋からの手紙")}a(".flank.left span","水下花園","Underwater garden","水中庭園"),a("#weather","晨光　01 / 03","Dawn　01 / 03","朝の光　01 / 03"),a(".hero-actions .go","挑選花束","Shop bouquets","花束を選ぶ"),a(".hint span:first-child","輕點浮花，遇見一束花","Tap a flower to see its bouquet","花をタップして花束を見る"),a(".hint span:last-child","拖曳後放開，看它隨水上浮","Drag and release to let it rise","ドラッグして離すと、ふわりと浮かびます"),o(".moods","切換花園光景","Change garden light","庭園の光を切り替え"),o(".moods .prev","上一個景色","Previous scene","前の風景"),o("#mood","切換花園光景","Change garden light","庭園の光を切り替え"),o(".moods button:last-child","下一個景色","Next scene","次の風景"),a("#moodName","晨光花園","Daybreak","朝の庭"),a(".section-heading h2","花束選購","Shop","花束一覧"),a(".section-heading .find","不知道送什麼？幫我選花","Find the right bouquet","ぴったりの花束を探す"),o("#query","搜尋花名或花材","Search bouquets and stems","花束名・花材で検索"),m("#query","placeholder","搜尋花名或花材","Search flowers","花の名前で検索"),o("#order","排序方式","Sort by","並べ替え"),a("#order option[value=featured]","花藝師精選","Our picks","おすすめ順"),a("#order option[value=asc]","價格由低至高","Price: low to high","価格の安い順"),a("#order option[value=desc]","價格由高至低","Price: high to low","価格の高い順"),m(".studio-photo img","alt","白色花瓣紙信封花盒裡盛著淺粉玫瑰、白色雛菊和藍色小花，盒前繫著細粉緞帶","Blush roses, white daisies and blue flowers in an envelope box of petal-flecked white paper with a fine pink satin bow","花びらを漉き込んだ白い封筒形のボックスに淡いピンクのバラ、白いデイジー、青い小花を詰め、細いピンクのサテンリボンを結んだアレンジメント"),a(".letterhead span","潮汐花室","Tidal Bloom","潮汐花室"),a(".studio-copy h2","見花如面","Until we meet","花に想いを"),a(".studio-copy p:first-of-type","我們在每束花裡，留幾朵還沒開的花苞。","We tuck a few unopened buds into every bouquet.","花束には、小さなつぼみをいくつか残します。"),a(".studio-copy p:last-of-type","這樣，拆開緞帶的第二天，還有花在等你。","So the day after you untie the ribbon, there’s still a flower waiting for you.","リボンをほどいた翌日も、花が開く楽しみを。"),a(".studio-copy [data-act=finder]","為我選一束","Find my bouquet","花束を探す"),a("#help h2","訂花須知","Ordering","ご利用案内");const w=[["什麼時候可以收花？","When can I receive my flowers?","いつ受け取れますか？"],["明天起 30 天內皆可預約，每天有三個時段。建議提前幾天訂花，讓花藝師有充裕的時間準備花材。","Choose one of three time slots each day, from tomorrow through the next 30 days. A few days’ notice helps us source your flowers.","明日から30日先まで、毎日3つの時間帯からお選びいただけます。花材の仕入れに余裕を持てるよう、数日前のご予約がおすすめです。"],["如何配送或自取？","Do you offer delivery and pickup?","配送と店頭受け取りについて"],["同城配送每筆訂單收取人民幣 18 元，到店自取免費。目前為本機預覽，配送範圍、取花地址和接單時間將於上線時公布。","Local delivery costs CN¥18 per order. Pickup is free. This is a local preview. Delivery areas, pickup address and opening hours will be confirmed at launch.","近隣への配送料は1件につき18元、店頭受け取りは無料です。現在はプレビューのため、配送エリア、店舗の住所、受付時間は正式公開時にご案内します。"],["花束會和照片一樣嗎？","Will my bouquet look like the photo?","写真と同じ花束が届きますか？"],["每朵花的姿態各有不同，配花也會隨季節調整。照片僅供參考，主花和色系由花藝師與您確認。","No two stems grow alike. The photos show the style of each bouquet. Accent flowers may change with the season, and our florist will confirm the main flowers and palette.","花の咲き方は一輪ずつ異なり、添え花も季節により変わります。写真は仕上がりのイメージです。メインの花と色合いは花職人が確認します。"],["收到花後，該怎麼照顧？","How do I care for my bouquet?","花を長く楽しむには？"],["拆下保水袋，以乾淨的花剪將莖底斜剪約 2 公分。摘掉水面以下的葉片，插入乾淨的花瓶。勤換水，避開陽光直射和冷氣出風口。","Remove the water pouch and trim about 2 cm from the stems at an angle with clean scissors. Remove leaves below the waterline. Use a clean vase, refresh the water often and keep flowers away from direct sun and drafts.","保水袋を外し、清潔な花ばさみで茎の先を2cmほど斜めに切ります。水につかる葉を取り、清潔な花瓶へ。こまめに水を替え、直射日光や冷暖房の風を避けてください。"]];document.querySelectorAll("#help details").forEach((t,s)=>{c&&w[s*2+1]&&(t.querySelector("summary").textContent=w[s*2][c-1],t.querySelector("p").textContent=w[s*2+1][c-1])}),a('footer [href="#catalog"]',"花束選購","Shop bouquets","花束一覧"),a("footer [data-act=saved]","我的收藏","Favorites","お気に入り"),a('footer [href="#help"]',"訂花須知","Ordering notes","ご利用案内"),a("footer [data-act=orders]","預約紀錄","Reservations","予約履歴"),a("footer>a:last-child","回到花園 ↑","Back to garden ↑","庭園へ ↑"),o("#drawer","花室服務","Florist services","花のお店");const q=e(null,[["桃霧圓舞曲","粉白小玫瑰","粉白小玫瑰一朵挨著一朵，鋪成飽滿的圓形大花面。淺粉薄紗在外緣疊成蓬鬆裙襬，正面繫一枚寬大的粉色蝴蝶結。"],["拾貝藍灣","冰藍玫瑰 · 白百合 · 繡球","從海洋油畫裡取一抹藍，襯著冰藍玫瑰和繡球。白百合從花間探出，幾枚小貝殼留給收花的人慢慢找。"],["紫霧輕羽","紫白蝴蝶蘭 · 鐵線蓮","紫白蝴蝶蘭沿著鐵線蓮舒展，淡紫非洲菊和白玫瑰藏在羽毛草裡。選用有細微紋理的白紙，以薰衣草色緞帶收尾。"],["珍珠誓言","白百合","純白百合與透明百褶花紙相互映襯，垂落的珍珠鏈隨著腳步輕輕搖動。適合婚禮捧花或結婚紀念日。"],["蕾絲情書","粉百合 · 白蝴蝶蘭 · 粉玫瑰","淺粉百合與粉玫瑰之間，穿插舒展的白蝴蝶蘭。白蕾絲沿花束邊緣鋪開，一只大大的白蝴蝶結繫在手握處。"],["檸檬糖霜","奶黃鬱金香 · 小雛菊","奶油黃鬱金香與小雛菊之間點著淺紫小花。可可色圓點花紙配格紋緞帶，像一份剛包好的午後甜點。"],["可可手札","粉色多頭玫瑰 · 白蝴蝶蘭","用可可棕牛皮紙包起淡粉多頭玫瑰，只在花面上留兩朵白蝴蝶蘭。適合配上一張親手寫的卡片。"],["粉晶星河","粉色重瓣百合","重瓣百合層層打開，幾顆水鑽在花瓣間閃光。粉色歐根紗輕輕托住花面，轉動花束時，能看到紗面上流動的光澤。"],["芭蕾花裙","粉色小玫瑰 · 粉色非洲菊 · 白鬱金香","粉色小玫瑰與非洲菊間，幾枝白鬱金香輕輕探出。粉紅花紙折成一圈巨大的花瓣裙襬，點綴著一枚枚小緞帶蝴蝶結。"],["冰川初雪","冰藍百合 · 白玫瑰","冰川藍的百合帶著鑽石般的細閃，白玫瑰之間點綴銀枝與雪花。霧銀花紙鑲著柔軟的白色絨邊，繫上冰藍色細緞帶。"],["莓果箋","奶粉色多頭玫瑰 · 紫鐵線蓮","幾枝紫鐵線蓮從柔和的奶粉色玫瑰間伸出。手撕白紙留下細細的毛邊，再繫一枚粉色蝴蝶結。"],["藍調花園","粉色庭園玫瑰 · 飛燕草 · 蝴蝶蘭","飽滿的圓形粉玫瑰襯著霧藍飛燕草和白蝴蝶蘭。以深色葉片打底，外裹灰色斑點手工紙，收一個黑色蝴蝶結。"]],[[null,"Blush & white roses","A generous dome of tiny pink and white roses sits in a skirt of layered blush tulle, finished with an oversized pink bow."],[null,"Ice blue roses, lilies & hydrangeas","A painterly seascape wraps around ice blue roses, hydrangeas and white lilies. Look between the blooms for a few little seashells."],[null,"Moth orchids & clematis","Purple and white orchids trail through clematis, lilac gerberas, white roses and feather grass. Textured white paper and a lavender ribbon finish the bouquet."],[null,"White lilies","Sheer pleats frame white lilies. Strands of pearls sway as you walk down the aisle or step out for an anniversary dinner."],[null,"Pink lilies, orchids & roses","White moth orchids open between pale pink lilies and roses. Lace trims the edges, with a generous white bow where your hands meet the stems."],[null,"Yellow tulips & daisies","Lilac blossoms mingle with butter-yellow tulips and tiny daisies. Cocoa polka dots and gingham ribbon recall a parcel from a favorite bakery."],[null,"Spray roses & moth orchids","Two white orchids rest on a bed of blush spray roses wrapped in cocoa-brown kraft paper. A lovely match for a handwritten note."],[null,"Pink double lilies","Tiny crystals glint between layers of pink lily petals. Turn the bouquet and watch the light travel across the organza."],[null,"Pink roses, gerberas & white tulips","White tulips peek out between pink spray roses and gerberas. Wide folds of pink paper form a skirt of petals, dotted with little ribbon bows."],[null,"Ice blue lilies & white roses","Sparkling blue lilies and white roses nestle among silver twigs and snowflakes. A soft white trim edges the matte silver wrap, tied with ice blue ribbon."],[null,"Blush spray roses & purple clematis","A few stems of purple clematis reach beyond the milky blush roses. Soft, torn edges give the handmade white paper a delicate texture beneath the pink bow."],[null,"Garden roses, delphiniums & orchids","Full pink garden roses meet mist-blue delphiniums and white orchids against dark foliage. Speckled gray paper and a black bow frame the flowers."]],[["桃色のワルツ","ピンクと白のミニバラ","小さなバラをぎっしりと重ね、大きな丸い花束に。淡いピンクのチュールでスカートのように包み、大きなリボンを結びました。"],["貝殻の入り江","水色のバラ・白ユリ・アジサイ","海の絵をあしらった紙で、水色のバラとアジサイ、白いユリを包みました。花の間に隠した小さな貝殻を探してみてください。"],["藤色の羽","コチョウラン・クレマチス","紫と白の胡蝶蘭にクレマチスを絡め、淡紫のガーベラや白いバラ、羽のようなグラスを添えて。白い紙にラベンダー色のリボンを結びました。"],["真珠の誓い","白ユリ","透けるプリーツの中に、真っ白なユリを束ねました。歩くたびにパールの飾りがそっと揺れます。挙式や結婚記念日に。"],["レースの恋文","ピンクのユリ・胡蝶蘭・バラ","淡いピンクのユリとバラの間から白い胡蝶蘭がのぞきます。縁には白いレース、手元には大きな白いリボンを。"],["レモンシュガー","黄色のチューリップ・デイジー","クリーム色のチューリップとデイジーに、薄紫の小花を少し。ココア色の水玉模様の紙と格子柄のリボンで、お菓子のように包みました。"],["ココア色の手紙","スプレーバラ・白い胡蝶蘭","淡いピンクのスプレーバラに、白い胡蝶蘭をふた輪だけ。ココア色のクラフト紙で包んで、手書きのカードを添えて。"],["桃色の星空","ピンクの八重咲きユリ","八重咲きのユリの花びらの間で、小さなラインストーンがきらめきます。花束を傾けると、オーガンジーの上を光がすべります。"],["花のバレリーナ","ミニバラ・ガーベラ・白いチューリップ","ピンクのミニバラとガーベラの隙間から、白いチューリップが顔を出します。大きな花びらのように広がるピンクの包み紙には、小さなリボンをいくつも結びました。"],["氷河の初雪","水色のユリ・白バラ","輝くアイスブルーのユリと白いバラに、銀の枝と雪の結晶をあしらいました。つや消しの銀色の紙を白いファーで縁取り、水色の細いリボンで仕上げました。"],["ベリー色の便り","スプレーバラ・クレマチス","ミルクを溶かしたような淡いピンクのバラに、紫のクレマチスを数本。手でちぎった白い手すき紙に、ピンクのリボンを添えました。"],["青の花園","バラ・デルフィニウム・胡蝶蘭","丸く咲いたピンクのバラに、くすんだ水色のデルフィニウムと白い胡蝶蘭を添えて。深い緑の葉を背景に、斑点のあるグレーの紙と黒いリボンで引き締めました。"]]),S={categories:e("全部花束|爱意|生日|感谢|庆祝|日常|婚礼","全部花束|愛意|生日|感謝|慶祝|日常|婚禮","All|Love|Birthday|Thanks|Celebrate|Everyday|Wedding","すべて|愛を贈る|誕生日|感謝|お祝い|日常|結婚式").split("|"),sizes:e("经典束|丰盈束","經典束|豐盈束","Classic|Deluxe","クラシック|デラックス").split("|"),occasions:e("送给心爱的人|庆祝生日|说一声谢谢|祝贺新的开始|给日常添一束花|准备婚礼捧花","送給心愛的人|慶祝生日|說一聲謝謝|祝賀新的開始|給日常添一束花|挑選婚禮捧花","Someone I love|A birthday|A thank-you gift|A new beginning|A little everyday joy|A bridal bouquet","大切な人へ|誕生日に|ありがとうを伝える|門出を祝う|暮らしに花を|ウェディングブーケ").split("|"),wishes:e("愿你每一天，都有花开的小事。|春天很远，想你的这一刻很近。|愿新的旅程，有花、有光、有你喜欢的风景。|谢谢你，把平凡的一天照得很亮。","願你每一天，都有花開的小事。|春天很遠，想你的這一刻很近。|願新的旅程，有花、有光、有你喜歡的風景。|謝謝你，把平凡的一天照得很亮。","May something lovely bloom for you every day.|Spring may be far away, but I’m thinking of you right now.|Here’s to new places, bright mornings and flowers along the way.|Thank you for making an ordinary day so bright.","毎日に、小さな花が咲きますように。|春はまだ先だけど、今、あなたを想っています。|新しい旅路に、たくさんの花とやさしい光があふれますように。|何気ない一日を明るくしてくれて、ありがとう。").split("|"),currency:e("¥","CN¥","CN¥","CN¥"),openBag:e("打开花袋","打開花袋","Open bag","カートを開く"),save:e("收藏","收藏","Save","お気に入りに追加"),unsave:e("取消收藏","取消收藏","Unsave","お気に入りから外す"),edition:e("高定","高訂","Couture","特別仕立て"),quick:e("加入花袋","加入花袋","Add to bag","カートに追加"),filter:e("花束系列与送花场景","花束系列與送花場合","Occasions","贈るシーン"),clear:e("清空筛选","清除篩選","Clear filters","絞り込みを解除"),noMatch:e("暂时没有匹配的花束","暫時沒有符合的花束","No bouquets match your selection","条件に合う花束が見つかりません"),browse:e("浏览全部花束","瀏覽全部花束","Browse all bouquets","すべての花束を見る"),back:e("返回","返回","Back","戻る"),close:e("关闭面板","關閉視窗","Close panel","閉じる"),less:e("减少一束","減少一束","Remove one","1点減らす"),more:e("增加一束","增加一束","Add one","1点増やす"),lily:e("百合对猫有毒，有猫的家庭请换选其他花材。","百合對貓有毒，家中有貓請選擇其他花材。","Lilies are toxic to cats. Choose a different bouquet for homes with cats.","ユリは猫にとって有毒です。猫のいるご家庭には別の花材をお選びください。"),pet:e("养猫家庭须知","養貓家庭須知","Cat safety","猫とユリについて"),about:e("手绑花束含包装与心意卡，花材依当季供应微调。","手綁花束含包裝與心意卡，花材依當季供應微調。","Each bouquet is hand-tied and comes with wrapping and a card. Flowers may vary by season.","ラッピングとカードを含む手結びの花束です。季節によって花材が変わる場合があります。"),limit:e("同款同规格最多可选 20 束","同款同規格最多可選 20 束","Up to 20 of the same bouquet and size.","同じ種類とサイズは20点までです。"),added:e("已加入花袋","已加入花袋","added to your bag","をカートに追加しました"),trio:e("三束套装已加入花袋","三束組合已加入花袋","All three bouquets are in your bag","3点セットをカートに追加しました"),temporary:e("已加入花袋，仅本次浏览可用","已加入花袋，僅本次瀏覽可用","Added for this visit only","今回の閲覧中のみカートに保存されます"),shop:e("挑选花束","挑選花束","Shop bouquets","花束を選ぶ"),favorites:e("我的收藏","我的收藏","Favorites","お気に入り"),noFavorites:e("还没有收藏的花束","還沒有收藏的花束","No favorites yet","お気に入りはまだありません"),remove:e("移除","移除","Remove","削除"),bag:e("我的花袋","我的花袋","Your bag","カート"),orders:e("预约记录","預約紀錄","Reservations","予約履歴"),next:e("心意卡及配送方式在下一步填写","下一步填寫心意卡並選擇配送方式","Add a card and choose delivery or pickup next.","次の画面でカードと受け取り方法を選べます。"),subtotal:e("小计","小計","Subtotal","小計"),reserve:e("预约花礼","預約花禮","Reserve","予約へ"),emptyBag:e("花袋里还是空的","花袋裡還是空的","Your bag is empty","カートは空です"),preview:e("本地预览，请使用模拟信息。仅在本机保存，不会送达花店或扣款。","本機預覽，請使用模擬資料。只儲存在本機，不會送至花店或扣款。","Local preview. Use sample details only. Your reservation stays on this device. No order is sent and no payment is taken.","プレビュー用の仮予約です。テスト用の情報をお使いください。この端末にのみ保存され、お店への送信や決済は行われません。"),delivery:e("同城配送","同城配送","Delivery","近隣配送"),pickup:e("到店自取","到店自取","Pickup","店頭受取"),recipient:e("收花人","收花人","Recipient","受取人"),name:e("姓名","姓名","Full name","お名前"),tel:e("联系电话","聯絡電話","Phone","電話番号"),phone:e("手机或座机","手機或市話","Phone number","連絡先"),address:e("配送地址","配送地址","Delivery address","お届け先"),street:e("街道、楼栋和门牌号","路名、門牌號碼及樓層","Street, building and apartment","住所・番地・建物名・部屋番号"),date:e("收花日期","收花日期","Date","受取日"),slot:e("收花时段","收花時段","Time slot","時間帯"),note:e("心意卡","心意卡","Gift card","メッセージカード"),optional:e("选填","選填","Optional","任意"),write:e("写下想随花送出的话…","寫下想隨花送出的話…","A few words to go with the flowers…","花に添えるメッセージをどうぞ…"),suggest:e("换一句祝福","換一句祝福","Suggest a message","メッセージ例を選ぶ"),details:e("花束明细","花束明細","Bouquets","花束の内訳"),submit:e("保存本地预约","儲存本機預約","Save preview","仮予約を保存"),deliveryTotal:e("合计（含配送 ¥18）","合計（含配送 CN¥18）","Total incl. CN¥18 delivery","合計（配送料18元込）"),pickupTotal:e("合计（免运费）","合計（免運費）","Total · Free pickup","合計（送料無料）"),badName:e("请填写收花人姓名","請填寫收花人姓名","Enter the recipient’s name.","受取人のお名前をご入力ください。"),badTel:e("请填写有效的联系电话，至少 6 位数字","請填寫有效聯絡電話，至少 6 位數字","Enter a phone number with at least six digits.","電話番号は6桁以上でご入力ください。"),badAddress:e("请填写配送地址","請填寫配送地址","Enter a delivery address.","お届け先をご入力ください。"),badDate:e("请选择从明天起 30 天内的有效日期","請選擇明天起 30 天內的有效日期","Choose a date in the next 30 days, starting tomorrow.","明日から30日以内の日付をお選びください。"),saving:e("保存中…","儲存中…","Saving…","保存中…"),error:e("本机服务未能保存这份预约，请核对预约信息。","本機無法儲存預約，請核對填寫資料。","Couldn’t save this preview. Check your reservation details.","保存できませんでした。入力内容をご確認ください。"),storage:e("无法保存预约，请允许浏览器使用本地存储","無法儲存預約，請允許瀏覽器使用本機儲存空間。","Allow local storage in your browser to save this preview.","保存するには、ブラウザのローカルストレージを許可してください。"),recorded:e("已存至本机","已儲存至本機","Preview saved","端末に保存しました"),simulated:e("仅保存了模拟预约，未提交给花店，未支付。","僅儲存模擬預約，未送至花店，也未付款。","This is a preview only. Nothing was sent to the florist and you haven’t been charged.","仮予約を端末に保存しました。店舗への送信や決済は行われていません。"),noRecords:e("当前浏览器无法保留历史记录。","目前的瀏覽器無法保留歷史紀錄。","This browser cannot keep a local history.","このブラウザには履歴を保存できません。"),seeRecords:e("查看预约记录","查看預約紀錄","View reservations","予約履歴を見る"),offline:e("暂时无法连接本机服务。填写的内容已保留，请稍后再试。","暫時無法連線至本機服務。已保留填寫內容，請稍後再試。","The local service is unavailable. Your details are still here. Please try again later.","端末のサービスに接続できません。入力内容は残っています。しばらくしてからお試しください。"),local:e("本地预览","本機預覽","Local preview","プレビュー"),finder:e("帮我选花","幫我選花","Bouquet finder","花選び"),who:e("想送给谁？","想送給誰？","What’s the occasion?","どんな日に贈りますか？"),reason:e("选一个送花的理由","選一個送花的理由","Choose an occasion","贈るシーンを選んでください"),budget:e("预算是多少？","預算是多少？","Your budget","ご予算は？"),classic:e("按经典束价格挑选","依經典束價格挑選","Classic size prices","クラシックサイズの価格"),any:e("不限预算","不限預算","Any budget","指定なし"),picks:e("为你挑选","為你挑選","Our picks","おすすめの花束"),again:e("重新挑选","重新挑選","Start over","選び直す"),emptyPick:e("暂时没有合适的花束，试试其他预算吧。","目前沒有合適的花束，試試其他預算吧。","No match this time. Try a different budget.","条件に合う花束がありません。ご予算を変えてみませんか？"),changeBudget:e("调整预算","調整預算","Change budget","予算を変える"),home:e("潮汐花室","潮汐花室","Tidal Bloom","潮汐花室"),garden:e("花园","花園","Garden","庭園"),studio:e("关于花室","關於花室","Our atelier","アトリエについて"),faq:e("订花须知","訂花須知","Ordering notes","ご利用案内"),liked:e("已加入收藏","已加入收藏","Saved to favorites","お気に入りに追加しました"),unliked:e("已取消收藏","已取消收藏","Removed from favorites","お気に入りから外しました"),clearNote:e("请先清空现有留言，再选用祝福语","請先清空留言，再選用祝福語","Clear your note first to see suggestions.","例文を使うには、入力したメッセージを消してください。"),history:e("仅显示此浏览器的模拟预约。未送达花店，未支付。","僅顯示此瀏覽器的模擬預約。未送至花店，未付款。","Only previews saved in this browser appear here. No orders were sent or paid for.","このブラウザに保存した仮予約です。店舗への送信や決済は行われていません。"),emptyHistory:e("本机还没有预约记录","本機尚無預約紀錄","No reservations on this device","この端末に予約履歴はありません"),qty:t=>e(t+" 束",t+" 束",t+(t===1?" bouquet":" bouquets"),t+"点"),total:t=>e("共 "+t+" 款花束","共 "+t+" 款花束",t+(t===1?" bouquet":" bouquets"),"全"+t+"種類"),within:t=>e("¥"+t+" 以内","CN¥"+t+" 以內","Up to CN¥"+t,t+"元以内"),width:t=>e("约 "+t+" cm 宽","寬約 "+t+" cm",t+" cm wide","幅 約"+t+" cm"),items:q};window.tidalShopText=S})();

;
window.tidalSun={uniforms:{solarTime:{value:1},solarAspect:{value:1},solarFrame:{value:new Float32Array([0,0,1,1])},solarMeadow:{value:new Float32Array([0,0,1,1])},solarLens:{value:new Float32Array([0,0,1,1])}},glsl:`
    uniform float solarTime,solarAspect;
    uniform vec4 solarFrame,solarMeadow,solarLens;
    vec2 viewUV(vec4 clip){
      return .5+vec2(.5,-.5)*clip.xy/clip.w;
    }
    vec2 lensUV(vec4 clip){
      return solarLens.xy+viewUV(clip)*solarLens.zw;
    }
    // A fixed source above the garden. Soft apertures vary in brightness
    // with the swell; the whole scene never translates with the water.
    float sunPath(vec2 pos){
      float t=solarTime*.61;
      float a=atan((pos.x+.055)*clamp(solarAspect,.78,2.12),pos.y+.33);
      float u=a+.007*sin(6.*a+t)+.003*sin(21.*a-.6*t);
      float wide=.5+.5*cos(20.*u+.22*sin(7.*a+t));
      float fine=.5+.5*cos(47.*u+1.4*sin(12.*u+.27*cos(t)));
      float veil=.5+.5*cos(73.*u+.54*sin(24.*u+t));
      float focus=.71+.17*cos(12.*a+t)+.12*sin(23.*a-t*.76);
      return smoothstep(.02,.42,a)*(.14+focus*(.53*wide+.49*fine*fine+.22*veil*veil));
    }
    vec3 daylight(vec3 color,vec2 pos){
      float light=sunPath(pos);
      return color*(.955+.178*light)+vec3(.044,.046,.026)*light;
    }
  `},window.createWaterline=function(){"use strict";const l=document.createElement("canvas"),n=window.THREE,d=n&&l.getContext("webgl2",{alpha:!0,antialias:!1,depth:!1,powerPreference:"low-power"});let o=0,s=0,i=-1;const m=window.tidalSun;if(!d){let f=function(t,a){o===t&&s===a||(o=l.width=t,s=l.height=a,i=-1)},r=function(t){if(!(!e||t>=i&&t-i<.034)){e.clearRect(0,0,o,s),i=t,e.save(),e.scale(o,s),e.transform(1,0,.75,1,0,0);for(let a=0;a<5;a++){const c=e.createRadialGradient(0,0,0,0,0,.1);c.addColorStop(0,"#f1ffff40"),c.addColorStop(1,"#e0ffff00"),e.save(),e.translate(.05+a*.15,.18),e.scale(.82,5.6),e.fillStyle=c,e.globalAlpha=.6+.24*Math.sin(t*.59+a*1.3),e.fillRect(-.1,-.1,.2,.2),e.restore()}e.restore(),e.save(),e.beginPath(),e.rect(0,s*.26,o,s*.5),e.clip();for(let a=0;a<4;a++){const c=o*(.15+.235*a),M=s*(.45+.061*a+.014*Math.sin(t*.64+a)),h=e.createLinearGradient(c-.23*o,0,c+.23*o,0);h.addColorStop(0,"#ffffff00"),h.addColorStop(.48,"#ffffff"),h.addColorStop(1,"#ffffff00"),e.strokeStyle=h,e.beginPath(),e.ellipse(c,M,o*.21,s*(.053+.011*Math.cos(t*.46+2*a)),.055*Math.sin(t*.28+a),0,2*Math.PI);for(const q of[1,.55,.21])e.lineWidth=Math.max(1,s*.021*q),e.globalAlpha=.028+.011*Math.cos(t*.79+3*a),e.stroke()}e.restore()}};const e=l.getContext("2d");return{canvas:l,draw:r,resize:f}}const u=new n.WebGLRenderer({canvas:l,context:d,alpha:!0}),p={...m.uniforms,aspect:{value:1},pale:{value:0},cursor:{value:new n.Vector3}},g=new n.ShaderMaterial({uniforms:p,transparent:!0,depthWrite:!1,depthTest:!1,vertexShader:`
    varying vec2 st;
    void main(){st=vec2(uv.x,1.-uv.y);gl_Position=vec4(position.xy,0.,1.);}
   `,fragmentShader:`
    ${window.tidalSun.glsl}
    varying vec2 st;
    uniform float aspect,pale;
    uniform vec3 cursor;
    // Broken, softly focused wave fronts suspended at mid-depth. Each arc
    // swells in place; shifting highlights travel along it instead of panning.
    float arc(vec2 p,vec2 span,float t,float phase){
      vec2 q=p/span;
      float d=length(q)-1.+.057*sin(q.x*4.7+q.y*1.8+t+phase)
                   +.034*cos(q.x*8.1-q.y*2.7-t*.72)+.065*sin(t*.86+phase);
      float glint=.48+.29*cos(q.x*5.2+q.y*2.3+t*1.12+phase)+.23*sin(q.x*7.4-q.y*3.3-t);
      float front=exp(-d*d*115.)+.46*exp(-d*d*17.);
      float behind=d+.22+.043*sin(phase+t+q.x*5.);
      float wake=exp(-behind*behind*260.);
      return glint*(front+.46*wake+.42*glint*exp(-d*d*1070.));
    }
    float middle(vec2 p,float t){
      vec2 m=(p-cursor.xy)*vec2(aspect,1.);
      p.y+=.008*cursor.z*exp(-dot(m,m)*54.)*sin(30.*length(m)-t*2.);
      p.x+=.023*sin(8.*p.y+t*.62)+.012*sin(11.*p.x+6.*p.y-t*.58);
      p.y+=.022*sin(7.*p.x+t*.55)+.007*cos(22.*p.x-3.*p.y-t*.81);
      return .72*arc(p-vec2(.32,.48),vec2(.30,.164),t,.32)
            +.86*arc(p-vec2(.685,.52),vec2(.247,.174),t,2.37)
            +.94*arc(p-vec2(.42,.64),vec2(.35,.078),t,4.57);
    }
    void main(){
      float depth=st.y;
      float light=sunPath(st);
      float trans=exp(-1.47*depth)*(1.-smoothstep(.42,.85,depth));
      float sun=(.19+.29*smoothstep(.01,.21,depth))*trans*light;
      float shimmer=0.;
      if(depth>.26&&depth<.77){
        float mask=smoothstep(.26,.39,depth)*(1.-smoothstep(.665,.77,depth));
        shimmer=.176*mask*middle(st,solarTime*.62);
      }
      float shadow=pale*.13*(1.-smoothstep(.08,.96,light))*trans;
      float glow=min(.49,sun+shimmer);
      vec3 tint=mix(vec3(.84,.969,1.),vec3(1.,.985,.976),smoothstep(.29,.63,depth));
      float alpha=shadow*(1.-glow)+glow;
      gl_FragColor=vec4((vec3(.14,.43,.68)*shadow*(1.-glow)+tint*glow)/max(.0001,alpha),alpha);
    }`}),v=new n.Scene,x=new n.Camera,w=new n.Mesh(new n.PlaneGeometry(2,2),g);w.frustumCulled=!1,v.add(w);function y(e,f){const r=l.ownerDocument.querySelector(".scene");if(p.aspect.value=e/f,p.pale.value=l.closest(".bot-shore")?1:0,o===r.clientWidth&&s===r.clientHeight)return;o=r.clientWidth,s=r.clientHeight,i=-1;const t=Math.min(1.6,Math.max(1.1,devicePixelRatio),Math.sqrt(188e4/(o*s)));u.setSize(Math.ceil(o*t),Math.ceil(s*t),!1)}function S(e,f,r,t){e!==i&&(i=e,p.cursor.value.set(f,r,t),u.render(v,x))}return{canvas:l,draw:S,resize:y}};

;
(()=>{"use strict";const F=[605,610,616,631,650,668,681,694,704,707,715,728,736,746,744,737,727,709,697,694,692,685,671,650,632,616,600,593],J=n=>Math.max(0,Math.min(n,1)),{PI:R,sin:m,cos:j}=Math;window.meadowWind=(n,d,p=.1,c=0)=>{const P=8.3*d+4.7*p-1.74*n+.64*m(d*5.6-p*5.2-.84*n),u=15.3*d-7.5*p-2.58*n+.91*m(d*3.7+p*6.5-n),s=3.38*d+2.1*p-.9*n,r=m(33*d-13*p-4.8*n+c*.84);return .26+.84*(.61*m(P)+.31*m(u)+.28*m(s))+.08*r};function K(n){const d=J(n)*(F.length-1),p=Math.min(F.length-2,Math.floor(d));return(F[p]+(F[p+1]-F[p])*(d-p))/941}const U=window.tidalSun.glsl+`
uniform float clock,aspect,stretch;
uniform vec3 cursor;
attribute vec4 base;  // world x/y, distance down the slope, length
attribute vec4 shape; // width, lateral curl, phase, light
varying vec3 col;
const float TAU=6.283185;
vec3 breeze(vec2 point,float z,float seed){
  float x=point.x, t=clock;
  float a=8.3*x+4.7*z-1.74*t+.64*sin(x*5.6-z*5.2-.84*t);
  float b=15.3*x-7.5*z-2.58*t+.91*sin(x*3.7+z*6.5-t);
  float c=3.38*x+2.1*z-.9*t;
  float swell=.61*sin(a)+.31*sin(b)+.28*sin(c);
  float crest=pow(.5+.5*cos(a-.5),3.);
  float ripple=sin(33.*x-13.*z-4.8*t+seed*.84);
  vec2 dist=point-cursor.xy;
  float touch=cursor.z*exp(-dot(dist,dist)*61.)*clamp(12.*dist.x,-1.,1.);
  return vec3(.26+.84*swell+.08*ripple+touch,.09*cos(b)+.08*sin(a+1.)+.04*ripple,crest+.34*cos(b-.5)+.11*ripple);
}
vec4 project(vec2 point,float z){
  return vec4(point.x*2./aspect-1.,(1.-point.y)*(2./.46)-1.,.97-1.93*z,1.);
}
vec3 litPlant(vec3 color,vec2 pos){
  vec2 ray=vec2(pos.x/aspect,pos.y);
  #ifdef SHORE
    ray=solarMeadow.xy+vec2(ray.x,(ray.y-.54)/.46)*solarMeadow.zw;
  #endif
  return daylight(color,ray);
}
vec2 along(float s,float lean,float gust,float pitch){
  float bend=lean+.86*gust;
  // A bent stem shortens in projection. The root never moves.
  float angle=clamp(s*bend,-1.16,1.16);
  return vec2(s*(.17*lean+angle*(.93-.16*angle*angle)), -s*(1.-.41*angle*angle+s*pitch));
}
`,N=U+`
void main(){
  float z=base.z, h=base.w, s=position.y, seed=shape.z;
  vec3 w=breeze(base.xy,z,seed);
  float sway=clamp(w.x*(.76+.24*z+.13*cos(21.*seed)),-.94,1.1);
  float lean=shape.y;
  vec2 pos=base.xy+h*along(s,lean,sway,w.y);
  pos.x+=shape.x*position.x*(1.-s*s);
  float edge=position.x*(.095+.078*sin(seed*14.));
  float sun=shape.w+.37*w.z+.12*sway+.19*s+edge;
  #ifdef SHORE
    // A strip of sunlight rolls along the slope with the leading gust.
    float band=sin(8.3*base.x+4.7*z-1.74*clock+.71*cos(z*17.+base.x*4.-clock));
    float shimmer=cos(base.x*51.+z*33.-clock*3.3)+cos(base.x*32.-z*16.+clock*2.);
    float glint=smoothstep(.63,1.14,band+.16*shimmer)*s*s;
    sun+=.33*glint-.08*(1.-s);
  #endif
  vec3 shadow=vec3(.022,.166,.121);
  vec3 leaf=mix(vec3(.068,.313,.167),vec3(.51,.696,.188),smoothstep(.04,.95,sun));
  col=mix(shadow,leaf,clamp(.21+.88*s+.18*sun,0.,1.));
  col=mix(col,vec3(.94,.948,.39),smoothstep(.84,1.48,sun)*(.58+.41*s));
  col+=vec3(.18,.15,.23)*smoothstep(1.07,1.62,sun)*s;
  col+=vec3(.34,.26,.32)*exp(-z*7.2);
  #ifdef SHORE
    col+=glint*vec3(.165,.154,.088);
  #endif
  col*=1.-.42*smoothstep(.70,1.,z);
  col=litPlant(col,pos);
  gl_Position=project(pos,z);
}`,Q=U+`
attribute vec3 pigment;
attribute float shade;
attribute float lift;
void main(){
 float z=base.z, seed=shape.z;
 vec3 w=breeze(base.xy,z,seed);
 float sway=clamp(.44*w.x+.055*sin(2.92*clock+seed*19.),-.57,.68);
 float s=position.z;
 if(shade<0.&&shade>-.5)s+=.052*cos(seed*68.+8.*s);
 vec2 center=base.xy+base.w*along(s,shape.y,sway,.37*w.y);
 center.x+=base.w*.084*sin(s*4.7)*cos(seed*61.);
 float angle=.29*sin(seed*11.)+.73*sway+.53*shape.y;
 // Preserve a round flower in a shallow bank. Cap the whole bloom's
 // diameter relative to the stem, never just its vertical dimension.
 vec2 unit=vec2(1.,stretch)*min(1.,1.55/stretch);
 vec2 p=position.xy;
 float depth=z+.0005;
 if(shade<-.5) {
   float girth=clamp(shape.x*.055,.00043,.00124);
   center.x+=p.x*girth*(1.16-.34*s);
   col=mix(vec3(.031,.164,.068),vec3(.54,.72,.18),.20*s+.18*w.z+.16*shape.w-.19*p.x);
 } else if(shade<0.) {
   // Curl each leaf around a lit midrib in the local stem frame.
   p.x*=seed>.5?1.:-1.;
   p.x*=.76+.25*cos(61.*seed+s*16.);
   p.y*=.82+.29*sin(37.*seed+s*5.);
   float a=.86*(shape.y+sway)*s+.10*sin(12.*seed+clock*2.)+.21*cos(s*37.+seed*28.);
   center+=unit*shape.x*(mat2(cos(a),sin(a),-sin(a),cos(a))*p);
   col=mix(vec3(.02,.17,.078),vec3(.72,.85,.22),-shade*1.6+.14*w.z+.11*shape.w-.08*p.y);
 } else {
   // Project the cupped surface and its raised centre as the head nods.
   float incline=.89+.26*sin(seed*22.)+.36*w.y+.07*cos(2.3*clock+seed*29.);
   float az=seed*TAU;
   p=mat2(cos(az),sin(az),-sin(az),cos(az))*p;
   depth+=.002+.009*(p.y*cos(incline)+lift*sin(incline));
   p.y=p.y*sin(incline)-lift*cos(incline);
   center+=unit*shape.x*(mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*p);
   float light=clamp(.14*w.z-.19*p.y-.076*p.x+.11*shape.w,-.22,.43);
   col=pigment*(shade+light*.52);
   col=mix(col,vec3(1.,.976,.98),smoothstep(.81,1.55,shade+light)*.83);
   col+=vec3(.043,.012,.15)*(1.-smoothstep(.4,.98,shade));
   if(shade>1.5){
     float gold=clamp(shade-2.-.85*p.y-.39*p.x+.06*w.z,0.,1.);
     col=mix(vec3(.71,.245,.022),vec3(1.,.83,.12),smoothstep(.01,.62,gold));
     col=mix(col,vec3(1.,.975,.56),smoothstep(.63,1.,gold));
   }
 }
 col=litPlant(col,center);
 gl_Position=project(center,depth);
}`,X="varying vec3 col; void main(){ gl_FragColor=vec4(col,1.); }";function Y(n,d){const p=[],c=[],P=[],u=[];function s(f,v,l,S,a=0){return p.push(f,v,l),c.push(S),P.push(a),c.length-1}function r(f,v){u.push(f,f+1,v,v,f+1,v+1)}const b=n?d?10:5:3;for(let f=0;f<=b;f++){const v=n?0:f/b,l=n?f/b:0,S=s(-1,v,l,-1);s(1,v,l,-1),f&&r(S-2,S)}if(n){if(d)for(let t=0;t<3;t++){const o=t===1?1:-1,h=t===2?.72:1;for(let i=0;i<=6;i++){const e=i/6,M=.2+t*.205,g=.132*m(R*e)*h,w=h*(.55*e+.47*e*e),y=h*(-1.46*e+.46*e*e),z=s(o*(w-g),y-g,M,-.355);s(o*w,y-.035,M,-.185),s(o*(w+g),y+g,M,-.056),i&&(r(z-3,z),r(z-2,z+1))}}const f=n>10,v=d?9:4,l=d?6:2;for(let t=0;t<n;t++){const o=2*R*t/n+.033*j(t*23),h=j(o),i=m(o),e=(f?.265:.455)+.143*m(t*4.15)+.064*(t%2);for(let M=0;M<=v;M++){const g=M/v,w=(.066+.92*g)*(1+.068*m(t*4.7)),y=(.027+Math.pow(Math.max(0,m(R*Math.pow(g,1.43))),f?.51:.37))*(f?2.45:2.83)/n;for(let z=0;z<=l;z++){const k=2*z/l-1,x=k*k,A=k*y,C=w-.076*g*x+(f?0:.027*j(R*k*3)*g*g),O=e*g*g+.19*m(R*g)+.42*y*x+.07*A*m(t*12),B=.46+.57*g+.071*j(t*7.2)+.14*x+.035*k-.055*j(3*R*k)*m(R*g),E=s(h*C-i*A,i*C+h*A,1,B,O);M&&z&&r(E-l-2,E-1)}}}const S=s(0,0,1,2.83,.295),a=d?20:10;for(let t=1;t<=(d?3:1);t++)for(let o=0;o<=a;o++){const h=2*R*o/a,i=d?t/3:1,e=(f?.241:.199)*i,M=s(e*j(h),e*m(h),1,2.84-.74*i*i+.13*m(o*11+t),.295-.147*i*i+.012*j(13*o));o&&(t===1?u.push(S,M-1,M):r(M-a-2,M-1))}}return{vertices:p,values:c,elevations:P,idx:u}}function Z(n,d,p){const c=n/d,P=n<761?Math.max(c,1.01):n<=1020?Math.max(c,1.3):c;let u=78125;const s=()=>(u=Math.imul(u,1664525)+1013904223>>>0)/4294967296,r=[[],[],[],[],[]],b=Math.min(1.36,Math.max(.76,c/1.68)),f=Math.round(p?1500*c:Math.min(82e3,c*28600)),v=[[1,.29,.58],[.32,.52,1],[1,.986,.96],[1,.77,.16]],l=(a,t,o,h=1,i=-1)=>{const e=(a-c*.5)/P+.5,M=K(e),g=M+t*(1.035-M)+.012*m(t*8+e*26)*m(t*R),w=.47+.27*j(t*19+m(e*24)*1.7+2*e)+.13*j(38*e-t*27)+.54*Math.exp(-t*12)-.4*t,y=s(),z=(s()-.5)*(o?.54:.92),k=(o?.034+.046*t:.011+.032*t)*(.66+.71*s())*h*b,x=o?(.005+.011*t)*(.65+.64*s())*h*b:(48e-5+98e-5*t)*(.56+.84*s())*b,A=w+s()*.46-.23,C=o===2||o===4?2:i>=0?i:s()<.43?3:s()<.55?0:1;o?r[o].push([a,g,t,k,x,z,y,A,...v[C]]):r[0].push([a,g,t,k,x,z,y,A])};for(let a=0;a<f;a++){const t=s()*(c+.12)-.06,o=s();l(t,o,0,s()<.04?1.54:1)}for(let a=0;a<c*93;a++){const t=s()*c,o=.055+s()*.68,h=1+Math.floor(4*s());for(let i=0;i<h;i++)l(t+.052*(s()-.5),o+.065*(s()-.5),s()<.66?2:1,.23+s()*.42)}const S=n<761?[[.175,0,.09,.02],[.723,2,.096,.025],[.866,1,.055,.012]]:[[.153,2,.054,.011],[.245,0,.103,.024],[.294,3,.052,.011],[.412,1,.059,.014],[.595,0,.064,.012],[.657,2,.06,.013],[.765,3,.068,.011],[.804,2,.103,.027],[.916,0,.055,.013]];for(const[a,t,o,h]of S){const i=t===2?4:3;l(a*c,.064+s()*.063,i,1,t);const e=r[i].at(-1);e[3]=Math.min(o*b,e[1]-.546-h*b),e[4]=h*b,e[5]*=.68}for(let a=0;a<Math.ceil(c*10);a++){const t=(a+.25+.51*s())/Math.ceil(c*10)*c;Math.abs(t/c-.5)<(n<761?.258:.105)||l(t,.29+.45*s(),a%3===2?4:3,1.32+.58*s(),a%2)}return p&&r.forEach(a=>a.sort((t,o)=>t[2]-o[2])),r}function $(n,d,p,c,P){const u=[0,8,13,8,13][p],s=new n.InstancedBufferGeometry,r=Y(u,p>=3);s.setAttribute("position",new n.Float32BufferAttribute(r.vertices,3)),s.setIndex(r.idx);const b=(l,S,a)=>{const t=new Float32Array(d.length*a);for(let o=0;o<d.length;o++)for(let h=0;h<a;h++)t[o*a+h]=d[o][h+S];s.setAttribute(l,new n.InstancedBufferAttribute(t,a))};b("base",0,4),b("shape",4,4),u&&(b("pigment",8,3),s.setAttribute("shade",new n.Float32BufferAttribute(r.values,1)),s.setAttribute("lift",new n.Float32BufferAttribute(r.elevations,1))),s.instanceCount=d.length;const f=new n.ShaderMaterial({uniforms:c,defines:P?{SHORE:1}:{},vertexShader:u?Q:N,fragmentShader:X,side:n.DoubleSide}),v=new n.Mesh(s,f);return v.frustumCulled=!1,v}window.createMeadow=(n,d,p=!1)=>{const c=document.createElement("canvas");c.id=p?"bot-grass":"meadow",c.setAttribute("aria-hidden","true"),n.append(c);let P=0,u=0,s=0,r=1,b=1,f,v=-1,l;const S=window.THREE;if(d)try{l=new S.WebGLRenderer({canvas:c,alpha:!0,antialias:!0,powerPreference:"low-power"})}catch{}const a=l?new S.Scene:null,t=l?new S.Camera:null,o=l&&p?window.createRipples?.(S,a,!0):null;let h=[];const i=l?{...window.tidalSun.uniforms,stretch:{value:1},clock:{value:0},cursor:{value:new S.Vector3},aspect:{value:1}}:null,e=l?null:c.getContext("2d");function M(w,y,z=y){b=y/Math.max(1,z),l&&(i.stretch.value=b);const k=Math.min(2.75,Math.max(devicePixelRatio||1,Math.min(1.5,2880/w)),Math.sqrt(43e5/(w*y*.46)));if(!(P===w&&u===y&&r===k))if(P=w,u=y,s=P/u,r=k,v=-1,f=Z(P,u,!l),l){l.setPixelRatio(r),l.setSize(P,Math.ceil(u*.46),!1),i.aspect.value=s;for(const x of h)x.geometry.dispose(),x.material.dispose(),a.remove(x);h=f.map((x,A)=>$(S,x,A,i,p)),a.add(...h),f=null}else e&&(c.width=P*r,c.height=u*.46*r,e.setTransform(u*r,0,0,u*r,0,-u*.54*r))}function g(w,y,z,k){if(l)i.clock.value=w,i.cursor.value.set(y*s,z,k),o?.draw(P,u*.46,w,0,!1),l.render(a,t);else if(e&&(w-v>1/32||w<v)){v=w,e.clearRect(0,.54,s,.46);for(let x=0;x<f.length;x++)for(const[A,C,O,B,E,ee,T,te,se,oe,ne]of f[x]){const D=window.meadowWind(w,A,O,T),H=ee+(x?.44:.7)*D,W=A+B*H,q=C-B*(1-.36*H*H);if(x){e.beginPath(),e.moveTo(A,C),e.quadraticCurveTo(A,C-B*.56,W,q),e.lineWidth=Math.max(7e-4,E*.086),e.strokeStyle="#506d26",e.stroke();const L=E*Math.min(1,1.55/b);e.save(),e.translate(W,q),e.scale(L,L*b),e.rotate(H*.64),e.scale(1,.73+.12*m(T*22));const G=x>=3?x===4?12:8:5;for(let I=0;I<G;I++){const V=I*R*2/G+T*5,_=.84+.16*j(I*5.2);e.fillStyle="rgb("+se*255*_+","+oe*255*_+","+ne*255*_+")",e.beginPath(),e.ellipse(.54*j(V),.54*m(V)-.2,.48,1.88/G,V,0,2*R),e.fill()}e.beginPath(),e.arc(0,-.15,.234,0,2*R),e.fillStyle="#ffcb49",e.fill(),e.restore();continue}e.beginPath(),e.moveTo(A-E*.36,C),e.quadraticCurveTo(A,C-B*.6,W,q),e.lineTo(A+E*.36,C),e.fillStyle=te+.31*D>.63?"#c6dd5fb3":"#387537b3",e.fill()}}}return{resize:M,draw:g,canvas:c,splash:(w,y,z)=>o?.splash(w,y,z)}}})();

;
(()=>{"use strict";const v=`
uniform vec2 viewport;
uniform float edge;
uniform float shore;
uniform vec2 center;
varying vec2 p;
varying float depth;
void main(){
  p=position.xy;
  vec2 clip;
  if(edge==0.){
    float size=clamp(viewport.x*.0014,.62,1.);
    clip=vec2(2.,-2.)*center/viewport+vec2(-1.,1.)+p*size*vec2(354.,126.)/viewport;
  }else{
    p=vec2(position.x*viewport.x/viewport.y,uv.y);
    clip=vec2(position.x,edge*(1.-uv.y*mix(.30,.96,shore)));
  }
  depth=mix(.5-.5*clip.y,1.,shore);
  gl_Position=vec4(clip,0.,1.);
}`,p=`
uniform float time,edge,progress,shore;
varying vec2 p;
void main(){
  // A swell with shorter, oblique wave trains riding on it. Compress the
  // wavelengths towards the horizon and break up long crests as they travel.
  float t=time*.58;
  vec2 q=vec2(p.x*(1.-.46*shore)+edge*2.7,p.y*(1.+.82*p.y));
  q.y+=.072*sin(q.x*3.3+t)+.024*sin(q.x*8.2+q.y*3.2-t*1.4);
  q.x+=.06*cos(q.y*3.7-t*.8);
  vec4 phase=q.x*vec4(4.3,-7.1,11.,-13.4)+q.y*vec4(12.,19.,27.,42.)+t*vec4(2.,2.7,-3.15,4.2);
  vec4 swell=sin(phase);
  float slope=dot(swell,vec4(.48,.34,.23,.12));
  vec4 tips=cos(phase.zywx*2.18+swell.yzwx*1.56-t*1.08);
  slope+=dot(tips,vec4(.12,.08,.062,.043));
  float crest=smoothstep(.41,1.13,slope);
  float trough=smoothstep(.06,.99,-slope);
  float falloff=(1.-smoothstep(.05,1.,p.y))*(.56-progress*.32);
  vec3 water=mix(vec3(.045,.21,.36),vec3(.63,.90,1.),crest);
  water=mix(water,vec3(.86,1.,.83),shore*crest*.54);
  gl_FragColor=vec4(water,falloff*((.19+.184*shore)*crest+.106*trough));
}`,f=`
uniform float age;
varying vec2 p;
varying float depth;
void main(){
  vec2 uv=p;
  uv.y+=.034*sin(uv.x*8.-age*4.)+.011*sin(uv.x*18.+uv.y*5.+age*7.);
  float radius=length(uv);
  float front=1.-(1.-age)*(1.-age);
  float d=(radius-front)/(.037+.079*front);
  // Dispersive wave packet. Reflections are strongest on the slopes facing
  // the viewer. A receding wake dissolves faster than its leading crest.
  float bias=uv.y/(radius+.02);
  float a=cos(3.7*d-.35*d*d+age*4.)*exp(-d*d*.6)*bias;
  a*=smoothstep(0.,.095,age)*(1.-smoothstep(.08,1.,age));
  vec3 color=a>0.?vec3(.86,.98,1.):vec3(.28,.49,.78);
  float alpha=max(0.,a)*.46+max(0.,-a)*.18;
  gl_FragColor=vec4(color,alpha*smoothstep(.26,.37,depth)*(1.-smoothstep(.86,1.,radius)));
}`;window.createRipples=(a,u,h=!1)=>{const d=new a.PlaneGeometry(2,2),r={viewport:{value:new a.Vector2},time:{value:0},progress:{value:0},shore:{value:+h}};function i(t){const s={...r,edge:{value:t},age:{value:0},center:{value:new a.Vector2}},o=new a.ShaderMaterial({uniforms:s,vertexShader:v,fragmentShader:t?p:f,transparent:!0,depthTest:!1,depthWrite:!1}),e=new a.Mesh(d,o);return e.frustumCulled=!1,e.renderOrder=-300,e.visible=!!t,u.add(e),{mesh:e,uniforms:s,start:-10}}i(-1);const l=[i(0),i(0),i(0)];let g=0;function m(t,s,o){const e=l[g++%l.length];e.start=o,e.uniforms.center.value.set(t,s)}function w(t,s,o,e,y){r.viewport.value.set(t,s),r.time.value=o,r.progress.value=e;for(const n of l){const c=(o-n.start)/1.32;n.mesh.visible=!y&&c<1,n.uniforms.age.value=c}}return{draw:w,splash:m}}})();

;
(()=>{"use strict";const{sin:U,cos:Y,PI:te,hypot:fe}=Math,ne=f=>Math.max(0,Math.min(1,f)),ue=f=>ne(f)**2*(3-2*ne(f));function se(f){return()=>(f=Math.imul(1664525,f)+1013904223>>>0)/4294967296}let oe;function ie(f){if(oe)return oe;const p=document.createElement("canvas"),o=p.getContext("2d"),n=se(513);p.width=p.height=512;for(let g=0;g<4;g++){let q=function(e,a,w,I,E,C){const s=w-e,i=I-a,l=n()*.19-.095,c=new Path2D;if(c.moveTo(e,a),c.quadraticCurveTo((e+w)/2-i*l,(a+I)/2+s*l,w,I),o.save(),o.translate(1.1,2.8),o.strokeStyle=C?"#26000099":"#3000004f",o.lineWidth=E*1.35,o.stroke(c),o.restore(),o.strokeStyle=C>1?"#ffff00":C?"#ffff00ca":"#ffff008c",o.lineWidth=E,o.stroke(c),!!C)for(let r=1;r<=5;r++){const u=r*.15+n()*.06,m=u*(1-u)*2*l,S=e+s*u-i*m,M=a+i*u+s*m,O=(r%2?1:-1)*(.33-u*.18);q(S,M,S+s*.24-i*O,M+i*.24+s*O,E*.56,C-1)}};o.save(),o.translate(128+256*(g%2),50+256*Math.floor(g/2));const b=new Path2D,F=n()*21-10;for(const e of[1,-1])if(b.moveTo(0,0),g<2)b.bezierCurveTo(23*e,-29,63*e,-20,95*e,-36+n()*20),b.bezierCurveTo(83*e,-9,79*e,8,71*e,24),b.bezierCurveTo(89*e,35,88*e,56,117*e,88+n()*16),b.bezierCurveTo(79*e,84,63*e,g?109:76,43*e,94+n()*13),b.bezierCurveTo(36*e,133,14*e,151,F,198);else{const a=g===2?1:.78;b.bezierCurveTo(37*e,-48,98*e*a,-20,97*e*a,38),b.bezierCurveTo(105*e*a,114,20*e,131,F,198)}o.fillStyle="#b20000",o.fill(b),o.save(),o.clip(b);const j=o.createLinearGradient(-78,-7,91,50);["#ce0000","#670000","#c20000","#eb0000","#990000"].forEach((e,a)=>j.addColorStop(a/4,e)),o.fillStyle=j,o.fillRect(-126,-48,252,251);for(let e=0;e<2e3;e++){o.fillStyle=n()>.46?"#f003":"#0002";const a=n()**3*5+.6;o.beginPath(),o.ellipse(n()*202-101,n()*187-21,a,a*.6,n()*te,0,2*te),o.fill()}for(const e of[1,-1])q(0,0,103*e,-26,2.7,1),q(0,0,116*e,90,3.3,2),q(0,0,82*e,33,1.1,1);q(0,0,F,198,4,2),o.restore(),o.lineWidth=3.2,o.strokeStyle="#ff00ffda",o.stroke(b),o.restore()}const z=new f.CanvasTexture(p);return z.flipY=!1,oe=z,z}const de=[[89,574,114,783,266,932,226,1113,122,8,1],[119,715,236,876,354,732,437,927,107,6,0],[108,390,283,588,327,435,390,663,119,6,-1],[219,265,450,392,351,517,568,483,124,6,0],[308,178,573,282,732,514,849,394,112,8,1],[540,116,738,203,874,124,1080,286,127,7,0],[195,107,304,198,528,97,619,312,141,5,-1]];function re(f,p){const o=se(5523+1847*p),n=(s,i)=>s+(i-s)*o(),z=[],g=[],b=[],F=[],j=[],q=[];let e;function a(s,i,l,c,r){z.push(...s),g.push(...e),b.push(...i),F.push(...l),j.push(c,r)}function w(s,i,l){const c=z.length/3;for(let r=0;r<=i;r++)for(let u=0;u<=s;u++){if(l(u/s,r/i),u===0||r===0)continue;const m=c+r*(s+1)+u;q.push(m-s-2,m-s-1,m-1,m-1,m-s-1,m)}}function I(s,i,l,c){const r=Math.floor(o()*4),u=o()>.5?1:-1,m=n(.69,1.04)*u,S=n(-1.15,1.13),M=n(.29,.81),O=Y(i),W=U(i),R=n(-.6,.74),P=n(-.3,.33),A=n(-.64,.59),L=n(0,6.28),t=ne(.81*c+n(-.2,.32)),h=n(.77,1.18),v=[.122+.44*t,.3+.41*t,.142+.056*t].map(k=>k*h);w(8,9,(k,H)=>{const y=(H*252-48)/198,B=(k-.5)*1.27*m,G=S+A*y,V=M*Math.abs(B)*(1.2-.84*Math.abs(B))+P*y*y+.031*U(11*y+5*B+L)*Math.abs(B)+.013*Y(16*B+5*y),_=(B*Y(G)-V*U(G))*l,N=y*Y(R)*l,X=(V*Y(G)+B*U(G)+y*U(R))*l;a(s,[O*N-W*_,W*N+O*_,X,L],v,(r%2+(k*252+2)/256)*.5,(Math.floor(r/2)+(H*252+2)/256)*.5)})}function E(s,i,l,c,r,u){w(1,i,(m,S)=>{const M=s(S),O=s(S-.003),W=s(S+.003),R=W[0]-O[0],P=W[1]-O[1],A=(m-.5)*(l+(c-l)*S)/Math.max(.001,fe(R,P));e=r(S),a([M[0]-P*A,M[1]+R*A,M[2]],[0,0,0,0],u,-1,m)})}de.forEach((s,i)=>{const[l,c,r,u,m,S,M,O,W,R,P]=s,A=M+n(-68,52)-(i===5?64:0),L=O+n(-67,59),t=r+n(-92,74),h=u+n(-65,85),v=n(0,6.28),k=i*46,H=d=>{const x=1-d,T=x*x*x,D=3*x*x*d,J=3*x*d*d,K=d*d*d;return[T*l+D*t+J*m+K*A,T*c+D*h+J*S+K*L,k+U(d*4)*17]},y=n(.84,1.29),B=n(30,61),G=n(22,49),V=d=>[v,d*y,B*d*d,G*d*d],_=[.33,.4,.14];E(H,28,6.25,2.7,V,_);const N=d=>{const x=H(d-.003),T=H(d+.003);return Math.atan2(T[1]-x[1],T[0]-x[0])},X=[];let le=n(-1,1)>0?1:-1;for(let d=0;d<=R;d++){const x=.079+(.85*d+n(-.184,.184))/R,T=H(x),D=W*(1-.66*x)*n(.74,1.13),J=N(x)+le*n(.71,1.73),K=n(.18,.41)*D,Q=Y(J)*K,$=U(J)*K,Z=ee=>[T[0]+ee*Q,T[1]+$*ee+U(ee*te)*K*.11,T[2]+ee*K*.4];E(Z,5,3.7-x*1.45,1.9,()=>V(x),_),X.push([x,Z(1),J+n(-.36,.47),D]),le*=-1}if(!!P!=(p%2===1&&i!==0)){const d=H(1),x=N(1),T=n(19,41),D=(P||1)*(p%2?-1:1),J=n(5.25,9.81);E(Q=>{const $=x+D*J*Q,Z=T*(1-.77*Q);return[d[0]+D*(Z*U($)-T*U(x)),d[1]-D*(Z*Y($)-T*Y(x)),d[2]+Q*20]},35,2.9,1.1,Q=>V(1+.068*Q),[.43,.56,.18])}else X.push([1,H(1),N(1)+.23,n(29,46)]),X.push([1,H(1),N(1)-.85,n(21,30)]);for(const[d,x,T,D]of X)e=V(d),I(x,T,D,d)});const C=new f.BufferGeometry;for(const[s,i,l]of[["position",3,z],["joint",4,g],["offset",4,b],["pigment",3,F],["uv",2,j]])C.setAttribute(s,new f.Float32BufferAttribute(l,i));return C.setIndex(q),C}const ae=window.tidalSun.glsl+`
uniform float clock;
uniform vec2 screenSize;
uniform vec2 pointer;
uniform vec2 root;
uniform vec2 unit;
#ifdef SHORE
uniform vec2 origin, flip;
uniform float scrollOffset;
varying float wash;
#endif
attribute vec4 joint, offset;
attribute vec3 pigment;
varying vec3 vColor, vSurface;
varying vec2 vUv;
mat2 rotate2(float a){
  float c=cos(a),s=sin(a);
  return mat2(c,s,-s,c);
}
void main(){
  vec2 anchor=root+position.xy*unit;
  vec2 dist=(anchor-pointer)/screenSize.y;
  float brush=exp(-dot(dist,dist)*55.);
  float phase=clock*1.69-joint.y*1.24;
  float wave=phase-8.25*anchor.x/screenSize.x;
  #ifdef SHORE
    // Wave fronts cross the whole page, even when a corner is mirrored.
    // Anchor wind to the paper rather than to the scrolling viewport.
    vec2 garden=origin-vec2(0.,scrollOffset)+anchor*flip;
    wave=phase-.0051*garden.x-.0023*garden.y;
  #endif
  float breeze=.79*sin(wave)+.32*sin(phase*1.62-joint.x)+.19*sin(.56*phase+joint.x);
  float flutter=sin(phase*2.17+offset.w)*.10+sin(phase*.73+joint.x)*.16;
  vec3 local=offset.xyz;
  local.xz=rotate2(.32*breeze+flutter)*local.xz;
  local.yz=rotate2(.19*sin(wave+offset.w)+.14*breeze)*local.yz;
  local.xy=rotate2(flutter+.12*breeze)*local.xy;
  vec2 sway=joint.zw*vec2(breeze*sign(unit.x),.67*cos(wave+joint.x)+.28*sin(phase*1.32));
  #ifdef SHORE
    sway*=flip;
    // The joint is shared by twig and petiole. Twist the blade away from
    // the pointer without moving its base relative to the stem.
    local.xy=rotate2(brush*.34*sin(offset.w+phase*.49))*local.xy;
  #endif
  sway+=joint.zw*brush*dist*sign(unit)*10.;
  vec2 xy=anchor+(sway+local.xy)*unit;
  #ifdef SHORE
    vec2 q=(garden+(xy-anchor)*flip)*.013;
    float ripple=sin(q.x+.71*q.y-clock*1.26+.52*sin(q.y*1.8+clock*.65));
    wash=.94+.146*ripple+.066*cos(2.3*q.x-.92*q.y-clock*1.68)+.11*brush;
  #endif
  vSurface=vec3(xy,(position.z+local.z)*abs(unit.x));
  #ifdef SHORE
    vec2 point=(origin+xy*flip)*vec2(1.,-1.);
    vColor=daylight(pigment,solarFrame.xy+point*solarFrame.zw);
  #else
    vColor=daylight(pigment,vec2(xy.x/screenSize.x,1.-xy.y/screenSize.y));
  #endif
  vUv=uv;
  gl_Position=vec4(xy/screenSize*2.-1.,0.,1.);
}`,ce=`
uniform sampler2D foliage;
#ifdef SHORE
varying float wash;
uniform vec2 flip;
#endif
varying vec2 vUv;
varying vec3 vColor,vSurface;
void main(){
  vec3 n=normalize(cross(dFdx(vSurface),dFdy(vSurface)));
  if(vUv.x<0.){
    float a=vUv.y;
    float l=.73+.58*sin(3.14*a)+.39*exp(-60.*(a-.30)*(a-.30));
    #ifdef SHORE
      l*=wash;
    #endif
    gl_FragColor=vec4(vColor*l,1.);
    return;
  }
  vec4 tex=texture2D(foliage,vUv);
  if(tex.a<.06)discard;
  vec3 sun=normalize(vec3(-.25,.73,.72));
  #ifdef SHORE
    sun.xy*=flip;
  #endif
  float diffuse=dot(n,sun);
  float trans=.16*max(-diffuse,0.);
  float gloss=pow(max(dot(n,normalize(sun+vec3(.0,.0,1.))),0.),16.);
  float rim=pow(1.-abs(n.z),3.);
  float veins=tex.g;
  vec3 hue=vColor*(.68+.5*diffuse)*(.33+1.06*tex.r);
  hue+=vec3(.66,.79,.26)*(trans+rim*.22);
  hue+=vec3(.72,.93,1.)*gloss*(.19+.21*tex.r);
  hue=mix(hue,vec3(.82,.9,.63),min(.75,veins*.78+tex.b*.52));
  #ifdef SHORE
    hue*=wash;
  #endif
  gl_FragColor=vec4(hue,tex.a);
}`;window.createIvy=f=>{const p=window.THREE,o=Array.from(f.querySelectorAll(".vine")),n=document.createElement("canvas");n.className="ivy-fronds",n.setAttribute("aria-hidden","true");const z={resize(){},draw(){}};if(!p||o.length!==4)return z;let g;try{g=new p.WebGLRenderer({canvas:n,alpha:!0,antialias:!0,depth:!1,powerPreference:"low-power"})}catch{return z}const b=new p.Scene,F=new p.Camera,j={...window.tidalSun.uniforms,clock:{value:0},screenSize:{value:new p.Vector2},pointer:{value:new p.Vector2},foliage:{value:ie(p)}},q=o.map((s,i)=>{const l=new p.Vector2,c=new p.Vector2,r=new p.ShaderMaterial({uniforms:{...j,root:{value:l},unit:{value:c}},vertexShader:ae,fragmentShader:ce,extensions:{derivatives:!0},side:p.DoubleSide,transparent:!0,depthWrite:!1,depthTest:!1});r.forceSinglePass=!0;const u=new p.Mesh(re(p,i),r);return u.frustumCulled=!1,b.add(u),{root:l,unit:c,photo:s,mesh:u,dx:i===0||i===2?1:-1,dy:i===0||i===3?1:-1}});o[3].after(n),f.classList.add("ivy-live");let e,a,w=-1,I=-1;function E(s,i){e=s,a=i,I=-1;const l=Math.min(Math.max(1.42,devicePixelRatio),2.6,Math.sqrt(47e5/(e*a)));g.setSize(Math.round(e*l),Math.round(a*l),!1),j.screenSize.value.set(e,a);for(const c of q){const r=getComputedStyle(c.photo);c.base=parseFloat(r.width)/1080/(parseFloat(r.getPropertyValue("--ivy-density"))||1),c.root.set(c.dx===1?parseFloat(r.left):e-parseFloat(r.right),c.dy===1?parseFloat(r.bottom):a-parseFloat(r.top))}}function C(s,i,l,c,r){if(!e||!a)return;const u=r?0:s;if(I===c&&(r&&w===0||!r&&u-w<1/64&&u>=w))return;w=u,I=c,j.clock.value=u,j.pointer.value.set(r?-e:i*e,r?-a:(1-l)*a);const m=ue((c-.12)/.88),S=[1+m*.52,.76+m*.59,1.14*m,1.23*m];q.forEach(({base:M,unit:O,mesh:W,dx:R,dy:P},A)=>{const L=M*S[A];W.visible=L>.009,O.set(R*L,P*L)}),g.render(b,F)}return{resize:E,draw:C}},window.startShoreIvy=()=>{const f=window.THREE;if(!f||!window.IntersectionObserver||document.querySelector(".shore-fronds"))return;const p=[...document.querySelectorAll(".s-tendril,.bot-ivy")];if(!p.length)return;const o=matchMedia("(prefers-reduced-motion: reduce)"),n=window.OffscreenCanvas&&OffscreenCanvas.prototype.transferToImageBitmap;if(!n&&!window.createImageBitmap)return;const z=n?new OffscreenCanvas(1,1):document.createElement("canvas"),g=new Set,b=new Map,F=[],j=new f.Scene,q=new f.Camera,e=new f.Vector2(-5e3,-5e3),a=e.clone(),w={...window.tidalSun.uniforms,clock:{value:0},scrollOffset:{value:0},foliage:{value:null}};for(const t of["root","unit","pointer","screenSize","origin","flip"])w[t]={value:new f.Vector2};const I=document.getElementById("drawer");let E,C,s=0,i=0,l=-1/0,c=!0,r=!1;function u(){const t={alpha:!0,antialias:!0,depth:!1,powerPreference:"low-power"},h=z.getContext("webgl2",t)||z.getContext("webgl",t);if(!h)return!1;try{E=new f.WebGLRenderer({canvas:z,context:h,...t})}catch{return!1}m(),w.foliage.value=ie(f);const v=new f.ShaderMaterial({defines:{SHORE:1},uniforms:w,vertexShader:ae,fragmentShader:ce,extensions:{derivatives:!0},side:f.DoubleSide,transparent:!0,depthWrite:!1,depthTest:!1});return v.forceSinglePass=!0,F[0]=re(f,4),C=new f.Mesh(F[0],v),C.frustumCulled=!1,j.add(C),!0}function m(){if(!E)return;const t=Math.min(2.6,Math.max(1.6,devicePixelRatio||1)),h=Math.min(896,Math.ceil(innerWidth*(innerWidth<=760?.59:.34)*t));z.width!==h&&E.setSize(h,h,!1)}function S(){!s&&g.size&&!document.hidden&&!I?.open&&(s=requestAnimationFrame(O))}function M(t,h){t.pending=!1,t.canvas.width!==h.width&&(t.canvas.width=t.canvas.height=h.width),t.ctx.transferFromImageBitmap(h)}function O(t){if(s=0,!g.size||document.hidden||I?.open)return;const h=o.matches;h||S();const v=t-l<90;if(!h&&t-i<(v?64:31))return;if(c||r&&!v)for(const y of g)W(y);if(c=!1,r=v,!E&&!u()){P.disconnect(),g.clear();return}const k=Math.min(85,t-i);e.lerp(a,1-Math.exp(-.014*k)),i=t,h||(w.clock.value+=k*.001);const H=w.scrollOffset.value=scrollY;for(const y of g){if(y.pending||!y.size)continue;const{fx:B,fy:G,index:V}=y,_=w.origin.value.set(y.x,y.y+H);w.flip.value.set(B,G),w.screenSize.value.setScalar(y.size),w.unit.value.setScalar(y.size/1250),h?w.pointer.value.set(-5e3,-5e3):w.pointer.value.set((e.x-_.x)*B,(-e.y-_.y)*G),C.geometry=F[V]||(F[V]=re(f,4+V)),E.render(j,q),n?M(y,z.transferToImageBitmap()):(y.pending=!0,createImageBitmap(z).then(N=>M(y,N),()=>{y.pending=!1}))}}function W(t){const h=getComputedStyle(t.host),v=t.canvas.getBoundingClientRect();t.fx=Number(h.getPropertyValue("--flip-x"))||1,t.fy=Number(h.getPropertyValue("--flip-y"))||1,t.x=t.fx<0?v.right:v.left,t.y=(t.fy<0?-v.top:-v.bottom)-scrollY,t.size=v.width}function R(){c=!0,S()}const P=new IntersectionObserver(t=>{for(const{target:h,isIntersecting:v}of t){const k=b.get(h);v?g.add(k):g.delete(k)}R()}),A=window.ResizeObserver&&new ResizeObserver(R);A?.observe(document.body),p.forEach((t,h)=>{const v=document.createElement("canvas"),k=v.getContext("bitmaprenderer");k&&(v.className="shore-fronds",v.setAttribute("aria-hidden","true"),v.style.cssText="position:absolute;left:0;bottom:0;display:block;width:113%;height:113%;pointer-events:none;z-index:1",v.width=v.height=1,t.append(v),b.set(t,{host:t,canvas:v,ctx:k,index:h%4}),P.observe(t),A?.observe(t))});function L(){a.set(-5e3,-5e3),e.copy(a)}window.addEventListener("pointermove",t=>{a.set(t.clientX,t.clientY),e.x<-1e3&&e.copy(a)},{passive:!0}),window.addEventListener("pointerout",t=>{t.relatedTarget||L()}),window.addEventListener("pointerup",t=>{t.pointerType!=="mouse"&&L()}),window.addEventListener("blur",L),window.addEventListener("scroll",()=>{l=performance.now()},{passive:!0}),window.addEventListener("resize",()=>{m(),R()}),document.addEventListener("visibilitychange",S),document.addEventListener("close",S,!0),o.addEventListener("change",S)}})();

;
(()=>{"use strict";const ht=`
attribute vec4 ink;
attribute vec2 deflection;
uniform vec4 frame, touch;
uniform float phase, clock, pixel, pitch, radius, extent, sharp;
varying vec4 colour;
varying float pearl;
void main(){
 // Mirror the hole in the live type. Don't rasterize the rest of a settled title.
 float local=touch.z*(1.-smoothstep(.22,1.,length(position.xy-touch.xy)/touch.w));
 float dust=mix(1.,local,sharp);
 if(dust<.001){
   gl_Position=vec4(2.,2.,0.,1.);gl_PointSize=1.;
   colour=vec4(0.);pearl=0.;return;
 }
 vec3 r=ink.yzw;
 float fromLeft=clamp(.5+position.x/(extent*2.),0.,1.);
 float delay=.21*r.y+.095*fromLeft+.055*step(0.,position.y);
 float gathered=smoothstep(delay,delay+.495+.147*r.z,phase);
 float free=pow(1.-gathered,1.38);
 float a=r.x*6.2831853;
 float tide=clock*.53+a+position.x*.004;
 // Paths arch across the current and turn gently before settling.
 float curl=free*(.75+r.z*.8)*sin(a*3.+r.y)+.17*free*sin(tide);
 vec2 dir=vec2(cos(a+curl),sin(a+curl));
 vec2 drift=dir*vec2(1.42,.9)*sqrt(r.z)*radius;
 drift+=vec2(.17*sin(tide*1.6),.13*cos(tide*1.3))*radius;
 drift.x+=sin(position.y*.018+clock*.4+r.z*2.)*radius*.25;
 // The first and last few particles travel in loose, looping currents.
 float lane=floor(fract(r.y*9.71)*4.);
 float wave=(position.x+drift.x)/extent;
 float ribbon=sin(wave*3.35+lane*1.65+clock*.57)*.34+(lane-1.5)*.18;
 float spray=(.075+.76*pow(r.z,3.))*sin(11.*a);
 drift.y=mix(drift.y,(ribbon+spray)*radius-position.y,smoothstep(.16,.97,free));
 vec2 xy=position.xy+free*drift+deflection;
 float disturbance=min(length(deflection)*.04,1.);
 float shine=pow(.5+.5*sin(clock*(1.6+.93*r.y)+a*11.),4.);
 // A small number of pearls glimmer just beyond the strokes.
 pearl=step(.979,r.z);
 float loose=smoothstep(.986,1.,r.y)*(1.-sharp);
 xy+=loose*(1.-free)*vec2(cos(tide),sin(1.27*tide))*pitch*(3.+9.*r.x);
 xy=frame.xy+xy*frame.z;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(xy.x,-xy.y,0.,1.);
 float size=mix(2.02+.39*r.y, .87+r.y*.92, max(free,disturbance*.7));
 size+=pearl*(.76+1.35*shine)+.36*shine;
 gl_PointSize=max(1.4,pitch*pixel*size*frame.z);
 vec3 frost=mix(vec3(.796,.940,1.),vec3(1.,.866,.793),r.x);
 vec3 tint=mix(frost,vec3(1.),.62+.32*shine-.36*free);
 float alpha=mix(.75+.24*r.x,.07+.49*r.z,free);
 alpha*=1.-loose*.55;
 colour=vec4(tint,dust*frame.w*min(1.,(alpha+pearl*.23+shine*.1)*ink.x));
}`,pt=`
varying vec4 colour;
varying float pearl;
void main(){
 float d=length(gl_PointCoord-.5);
 float point=1.-smoothstep(.235,.50,d);
 float glow=.76*exp(-d*d*29.)+.24*exp(-d*d*9.);
 gl_FragColor=vec4(colour.rgb,colour.a*mix(point,glow,pearl));
}`,F=(e,p=0,C=1)=>Math.max(p,Math.min(C,e)),I=(e,p,C)=>{const u=F((C-e)/(p-e));return u*u*(3-2*u)};function mt(){let e=325775;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}function tt(e){const p=getComputedStyle(e);return p.fontStyle+" "+p.fontWeight+" "+p.fontSize+" "+p.fontFamily}function vt(e,p){const C=parseFloat(getComputedStyle(e).fontSize),u=F(C/135,.71,2.15),m=2/u,Y=e.offsetWidth+C*.85,U=e.offsetHeight+C*.54,d=document.createElement("canvas");d.width=2*Math.ceil(Y/u),d.height=2*Math.ceil(U/u);const a=d.getContext("2d",{willReadFrequently:!0});a.scale(m,m),a.translate(d.width/m/2,d.height/m/2),a.fillStyle="#fff";const M=i=>{a.font=tt(i),"letterSpacing"in a&&(a.letterSpacing=getComputedStyle(i).letterSpacing)};function S(i){const s=document.createElement("b");s.style.cssText="display:inline-block;width:0;height:0;vertical-align:baseline",i.append(s);const l=s.offsetTop-e.offsetTop-e.offsetHeight/2;return s.remove(),l}if(e.matches(":lang(zh),:lang(ja)")){const i=e.getBoundingClientRect(),s=i.width/e.offsetWidth,l=document.createRange();for(const y of p?[e]:e.children){const L=y.firstChild,et=S(y);a.font=tt(y);let _=0;for(const N of L.data){l.setStart(L,_),_+=N.length,l.setEnd(L,_);const it=(l.getBoundingClientRect().left-i.left-i.width/2)/s;a.fillText(N,it,et)}}}else if(p){const i=e.querySelector("i"),s=e.firstChild.textContent;M(e);const l=S(e),y=a.measureText(s).width+parseFloat(getComputedStyle(i).marginLeft);M(i);const L=-(y+a.measureText(i.textContent).width)/2;a.fillText(i.textContent,L+y,l),M(e),a.fillText(s,L,l)}else for(const i of e.children){M(i);const s=-a.measureText(i.textContent).width*.5;a.fillText(i.textContent,s,S(i))}const q=mt(),z=d.width,A=d.height,E=a.getImageData(0,0,z,A).data,H=[],R=[];for(let i=0;i<A;i+=2)for(let s=0;s<z;s+=2){const l=(i*z+s)*4+3,y=(E[l]+E[l+4]+E[l+z*4]+E[l+z*4+4])/1020;if(y<.06)continue;const L=()=>.62*(q()-.5);H.push(((s+1-z/2)/2+L())*u,((i+1-A/2)/2+L())*u,0),R.push(Math.pow(y,.68),q(),q(),q())}if(H.length<90)throw Error("No letter outlines");return{pitch:u,xyz:new Float32Array(H),ink:new Float32Array(R)}}window.createLettering=function(e,p,C,u){if(new URLSearchParams(location.search).get("title")==="classic")return null;const m=window.THREE,Y=e.querySelector(".hero-copy h1"),U=e.querySelector(".chapter h2"),d={x:0,y:0,down:!1};let a=[],M=0,S=0,q=!1,z=null,A=null,E=!1,H=!1;const R=()=>{d.down=!1},i=t=>{t.isPrimary!==!1&&(d.x=t.clientX,d.y=t.clientY,d.down=!0)};window.addEventListener("pointermove",i,{passive:!0}),window.addEventListener("pointerdown",i,{passive:!0}),window.addEventListener("pointerup",t=>{t.pointerType!=="mouse"&&R()},{passive:!0}),window.addEventListener("pointercancel",R),window.addEventListener("blur",R),window.addEventListener("scroll",R,{passive:!0}),document.documentElement.addEventListener("pointerleave",R);function s(){a.forEach(({points:t,element:r})=>{p.remove(t),t.geometry.dispose(),t.material.dispose(),r.style.opacity="",r.style.maskImage="",r.style.paddingInline="",r.style.marginInline=""}),a=[],E=!1}function l(t,r){const{pitch:v,xyz:T,ink:x}=vt(t,r),g=new m.BufferAttribute(new Float32Array(T.length/3*2),2).setUsage(m.DynamicDrawUsage),c=new m.BufferGeometry;c.setAttribute("position",new m.BufferAttribute(T,3)),c.setAttribute("ink",new m.BufferAttribute(x,4)),c.setAttribute("deflection",g);const w=F(Math.min(M,S)*.042,16,40),P={frame:{value:new m.Vector4},phase:{value:0},clock:{value:0},touch:{value:new m.Vector4(0,0,0,w)},sharp:{value:0},pixel:{value:C.getPixelRatio()},pitch:{value:v},radius:{value:Math.min(S*.37,M*.34)},extent:{value:t.offsetWidth/2}},f=new m.ShaderMaterial({uniforms:P,vertexShader:ht,fragmentShader:pt,transparent:!0,depthWrite:!1,depthTest:!1}),n=new m.Points(c,f);n.renderOrder=r?-299:-300,n.frustumCulled=!1,n.visible=!1,p.add(n);const o=t.parentElement;a.push({element:t,points:n,u:P,xyz:T,ink:x,offset:g,v:new Float32Array(g.array.length),active:!1,center:o.offsetTop-S/2,dy:t.offsetTop+t.offsetHeight/2-o.offsetHeight/2,box:o.offsetHeight,range:w,width:t.offsetWidth,height:t.offsetHeight}),t.style.paddingInline="48px",t.style.marginInline="-48px"}function y(){if(!(!q||M<1||S<1)){if(s(),u.matches){e.classList.remove("ink-dust");return}try{e.classList.add("ink-dust"),l(Y,!1),l(U,!0),E=!0}catch(t){s(),e.classList.remove("ink-dust"),console.warn("Text fallback",t)}}}function L(t,r){M===t&&S===r&&a[0]?.u.pixel.value===C.getPixelRatio()||(M=t,S=r,y())}function et(t,r,v,T,x,g){const{xyz:c,ink:w,offset:P,v:f,range:n}=t,o=t.u.touch.value,h=(d.x-M/2-v)/x,b=(d.y-S/2-T)/x,B=g&&d.down&&Math.abs(b)<t.height*.5+n&&Math.abs(h)<t.width*.5+n;if(B&&h===t.lastX&&b===t.lastY){if(t.rest>1.25)return;t.rest+=r}else t.lastX=B?h:null,t.lastY=b,t.rest=0;if(!B&&!t.active&&!o.z)return;const W=P.array,$=n,lt=$*$,O=F(r,.001,.053);let ot=!1,at=lt;for(let G=0,j=0,J=0;G<c.length;G+=3,j+=2,J+=4){const K=c[G]-h,Q=c[G+1]-b,nt=K*K+Q*Q,Z=B&&nt<lt;if(!Z&&!W[j]&&!W[j+1])continue;let ct=0,ft=0;if(Z){at=Math.min(at,nt);const k=Math.max(.001,Math.sqrt(nt)),D=1-I(.05,1,k/$),V=n*(.06+.17*w[J+1])*D/Math.max(k,n*.18),X=(w[J+2]-.39)*D*.71;ct=(K-Q*X)*V,ft=(Q+K*X)*V}const rt=(Z?25:10)+w[J+3]*5,ut=Math.exp(-rt*O);for(let k=j;k<j+2;k++){const D=k===j?ct:ft,V=W[k]-D,X=f[k]+rt*V,dt=D+(V+X*O)*ut;f[k]=(f[k]-rt*X*O)*ut,W[k]=!Z&&Math.abs(dt)<.013&&Math.abs(f[k])<.2?0:dt,W[k]&&(ot=!0)}}const st=1-I(2,n*.46,Math.sqrt(at));st>0&&(o.x=h,o.y=b),o.z+=(st-o.z)*(1-Math.exp(-O*(st>o.z?22:12))),o.z<.002&&(o.z=0),o.z>.998&&(o.z=1),(ot||t.active)&&(P.needsUpdate=!0),t.active=ot}function _(t,r,v,T,x,g,c,w){const{points:P,u:f,element:n}=t,o=f.touch.value,h=I(.87,.995,w);if(f.sharp.value!==h&&(f.sharp.value=h,n.style.opacity=String(h)),f.phase.value=w,c<.002){P.visible=!1,o.z=0,t.lastX=null,t.mask&&(n.style.maskImage="",t.mask=null),t.active&&(t.active=!1,t.offset.array.fill(0),t.v.fill(0),t.offset.needsUpdate=!0);return}if(et(t,v,T,x,g,h>0),h&&o.z){const b=`radial-gradient(circle ${o.w}px at calc(50% + ${o.x}px) calc(50% + ${o.y}px),rgba(0,0,0,${1-o.z}) 22%,rgba(0,0,0,${1-o.z*.5}) 61%,black)`;t.mask!==b&&(n.style.maskImage=b,t.mask=b)}else t.mask&&(n.style.maskImage="",t.mask=null);P.visible=h<1||o.z>0,f.frame.value.set(T,x,g,c),f.clock.value=r}function N(t,r,v){if(u.matches&&E){s(),e.classList.remove("ink-dust");return}if(!E)return;z===null&&(z=t),v>.95&&(H=!0),H&&v<.58&&(z=t-425,H=!1);const T=(t-z)*.001,[x,g]=a,c=I(.25,.86,v),w=Number(e.style.getPropertyValue("--dive"))||0,P=F(T/3.14),f=Math.min(P,1-.65*I(.14,.75,v)),n=Math.cos(T*.45)*x.box*.012*(1-I(.56,.87,f));_(x,t*.001,r,0,x.center+x.dy+n-x.box*v*.68,1,1-I(.06,.62,v),f),v>.27&&A===null&&(A=t),v<.16&&(A=null);const o=F((t-(A??t))/2520),h=.85+c*.15,b=1+w*.17,B=h*b,W=g.width*(h-1)*.5*b,$=g.center+g.box*(.5-(.23+.27*c)*b)+g.dy*B;_(g,t*.001,r,W,$,B,c*F(1-1.7*w),Math.min(o,.68+.32*c,1-.76*w))}u.matches||e.classList.add("ink-dust");const it=setTimeout(()=>{E||e.classList.remove("ink-dust")},2200),xt=[...Y.children,U,...U.children];return Promise.all(xt.map(t=>document.fonts.load(tt(t),t.textContent))).then(()=>{clearTimeout(it),q=!0,y()}).catch(()=>e.classList.remove("ink-dust")),u.addEventListener("change",()=>{z=A=null,y()}),{resize:L,draw:N}}})();

;
(()=>{"use strict";const s=a=>document.querySelector(a),E=s(".scene"),Fe=s("#garden"),I=s("#stage"),ne=s("#water"),oe=ne.getContext("2d"),He=s("#hit"),F=s("#petals"),Z=s("#player"),x=s("#track"),he=s("#play"),K=s("#seek"),A=matchMedia("(prefers-reduced-motion: reduce)");let l=0,c=0,z=1,H=.5,V=.52,fe=.5,me=.52,P=!1,b=0,Y=0,G,N,D,f=0,$e=0,ie=0,g=null,W=null,re=!0;const T=2*Math.PI,y=Math.sin,X=Math.cos,R=(a,e=0,n=1)=>Math.min(n,Math.max(e,a)),B=(a,e,n)=>{const t=R((n-a)/(e-a));return t*t*(3-2*t)},Ye=[[.178,.438,.119,.018,-.31,0,15,"紫雾轻羽"],[.795,.635,.084,.022,.24,1,14,"拾贝蓝湾"],[.876,.316,.094,.014,.48,2,13,"桃雾圆舞曲"],[.106,.238,.051,.015,-.11,3,16,"珍珠誓言"],[.734,.922,.102,.023,-.38,4,20,"粉晶星河"],[.342,1.095,.05,.018,.34,5,18,"柠檬糖霜"],[.147,1.23,.09,.022,.32,2,17,"蕾丝情书"],[.61,1.34,.063,.021,-.14,3,19,"可可手札"]],ge=[["#cf89e5","#8054b5","#ffb4be","#ffebdb"],["#759de6","#354da8","#b6ddff","#e8faff"],["#f59ac7","#ab528c","#ffcb9a","#ffefe0"],["#95edec","#53a3c7","#ffe2ca","#fffbd8"],["#fa7593","#bc4871","#ffb78b","#fff0c2"],["#ffce74","#e68866","#ffdf75","#fff4bb"]],$={"zh-TW":[["晨光","晨光花園"],["暮色","暮色花園"],["月夜","月夜花園"]],en:[["Dawn","Morning"],["Dusk","Twilight"],["Night","Moonlight"]],ja:[["朝","朝の庭"],["夕暮れ","夕暮れの庭"],["月夜","月夜の庭"]]}[window.localeCode]||[["晨光","晨光花园"],["暮色","暮色花园"],["月夜","月夜花园"]],U=Ye.map(([a,e,n,t,o,d,u,h],i)=>{const r=document.createElement("button");return r.setAttribute("aria-label","查看"+h+"花束"),r.innerHTML="<span>"+h+" ↗</span>",r.tabIndex=i<4?0:-1,He.append(r),{x:a,y:e,d:n,rate:t,tilt:o,c:d,id:u,label:h,button:r,i,swim:0,boost:0,phase:i*1.311-.86,spin:0,vx:0,vy:0,rx:0,ry:0,k:0,tiltX:0,tiltZ:0}}),We=window.tidalSun.glsl+`
uniform float breath;
uniform float seed;
uniform float count;
uniform float ripple;
varying vec3 vNormal;
varying vec3 vLocal;
varying vec2 vUv;
varying float sunlit;
#define PI 3.14159265
vec3 surface(float u,float v) {
  float b=breath+.095*sin(seed*13.2+v*2.7-ripple*1.28);
  float a=(u-.5)*2.;
  float off=sin(seed*23.1)*.055;
  float l=(1.39-.38*b)*(1.+off);
  float s=sin(1.5708*v);
  float y=.58-l*(.22*v+.78*(1.-cos(v*1.570796)));
  float r=.047+.675*sin(v*2.49)+.048*v+b*(.46*v-.098*sin(v*PI));
  r+=.036*sin(seed*36.)*s+.043*sin(v*4.+seed)*s;
  float w=pow(max(0.,sin(PI*pow(v,1.08))),.33);
  float width=(.414+.136*b)*(6./count)*w+.043*(1.-v);
  float fold=a*a*(.145-.08*b)*sin(v*PI);
  float dx=a*width;
  r+=-.68*fold+.012*sin(a*6.+seed)*w+.036*pow(1.-abs(a),2.)*w;
  r+=.025*cos(v*9.-ripple+seed)*s+.055*sin(3.9*v-ripple*1.14+seed*.57)*v*v;
  y+=a*a*.076*w+(b*.09+.037*sin(seed*1.7-ripple*1.34+a*2.8))*pow(v,4.);
  y+=.018*sin(a*3.+v*5.-ripple+seed)*v*w;
  y+=.006*sin(4.*a+v*3.+seed*3.)*w;
  float az=seed*PI*2./count+.22*v+.1*v*v*sin(seed*5.);
  vec3 p=vec3(r*sin(az)+dx*cos(az),y,r*cos(az)-dx*sin(az));
  p.x+=.076*sin(ripple*1.07-v*2.2)*v;
  p.z+=.083*cos(ripple*.81-v*2.2+seed*.26)*v;
  return p;
}
void main(){
  vUv=uv;
  vec3 p=surface(uv.x,uv.y);
  // Take the tangent just inside the tip, where the petal still has a width.
  float v=min(.998,uv.y);
  vec3 du=surface(min(1.,uv.x+.003),v)-surface(max(0.,uv.x-.003),v);
  vec3 dv=surface(uv.x,min(1.,uv.y+.003))-surface(uv.x,max(0.,uv.y-.003));
  vNormal=normalize(normalMatrix*cross(dv,du));
  vLocal=p;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
  sunlit=.976+.086*sunPath(viewUV(gl_Position));
}`,je=`
uniform vec3 c1,c2,c3,c4;
uniform float seed,ripple;
varying vec3 vNormal,vLocal;
varying vec2 vUv;
varying float sunlit;
float hash(vec2 p){return fract(sin(dot(p,vec2(71.33,37.42)))*5631.33);}
void main(){
 vec3 n=normalize(vNormal);
 n*=n.z<0.?-1.:1.;
 float v=vUv.y, side=abs(vUv.x*2.-1.);
 float edge=1.-smoothstep(0.,.042,min(1.-side,2.*(1.-v)));
 float fres=pow(1.-abs(n.z),2.4);
 float lamp=.76+.24*sin(1.84*ripple-.57);
 vec3 pearl=mix(vec3(.69,.96,1.),c4,.47);
 vec3 sun=normalize(vec3(-.64,.81,.46));
 float sunward=clamp(dot(n,sun)*.65+.43,0.,1.);
 vec3 base=mix(c2*.85,c1,.16+.69*sunward);
 float sheen=pow(max(0.,dot(n,normalize(vec3(-.42,.42,.8)))),24.);
 float ridge=pow(1.-side,4.);
 float lobe=sin(v*3.14159);
 float light=exp(-8.*pow(abs(v-.55),2.))*(.5+.52*ridge);
 vec3 rgb=mix(base,c3,.23*light+.21*lobe*side*side);
 rgb=mix(rgb,pearl,.38*smoothstep(.48,1.,v));
 rgb+=pearl*(.125*lamp*light+.19*fres+.19*sheen);
 rgb+=vec3(.75,.92,1.)*(.07+.055*lamp)*ridge;
 // Narrow moving caustic under the crown and a rim around each rounded lobe.
 float band=v+.055*sin(6.28*vUv.x+.85*ripple+seed);
 float caustic=exp(-600.*pow(abs(band-.39-.042*sin(ripple*2.)),2.));
 rgb+=pearl*(.12*caustic+.29*edge+.17*pow(v,10.));
 rgb+=c4*(.07*pow(1.-side,24.)+.16*smoothstep(.86,1.,side))*lobe;
 vec2 tile=vUv*vec2(23.,41.);
 float speck=hash(floor(tile)+seed);
 float glow=(1.-smoothstep(.035,.35,length(fract(tile)-.5)))*step(.938,speck);
 rgb+=glow*pearl*(.26+.25*sin(ripple*2.+65.*speck));
 // Compress highlights before compositing. Keep the petal colour even against
 // a white headline or when several translucent lobes overlap.
 rgb*=sunlit;
 vec3 bright=max(vec3(0.),rgb-.76);
 rgb=min(rgb,vec3(.76))+.217*(1.-exp(-bright*4.6));
 float alpha=.95-.69*smoothstep(.32,1.,v)+.17*edge+.16*fres-.035*light;
 gl_FragColor=vec4(rgb,clamp(alpha,0.,1.));
}`,Ie=`
uniform float ripple,breath;
attribute vec2 thread;
varying float life, bead;
void main(){
 float f=thread.x;
 float v=position.y;
 float a=f*2.39996;
 float len=.70+.27*sin(7.7*f)+.15*cos(f*4.6);
 float u=v*v;
 float radius=(.06+breath*.05)+.11*v;
 vec3 p=vec3(radius*sin(a),.23-(.54+len*.75-breath*.19)*v,radius*cos(a));
 p.x+=.083*sin(3.*v-1.03*ripple+a)*v+.14*u*sin(ripple*.92-v*2.);
 p.z+=.095*v*cos(3.4*v-ripple*.79-a);
 bead=thread.y;
 life=.36+.28*cos(4.*a-ripple*1.5)+.24*v;
 vec4 mv=modelViewMatrix*vec4(p,1.);
 float size=length(modelViewMatrix[0].xyz);
 if(bead>.5)mv.xy+=vec2(position.x,position.z)*size*(.008+.012*life);
 else mv.x+=position.x*max(.32,size*(.0057-.0025*v));
 gl_Position=projectionMatrix*mv;
}`,Ve=`
varying float life, bead;
void main(){gl_FragColor=vec4(mix(vec3(.85,.95,1.),vec3(1.,.97,.83),bead),.22+life*.50+bead*.32);}`,Ge=`
uniform float breath;
varying vec2 coord;
void main(){
 coord=uv-.5;
 vec4 mv=modelViewMatrix*vec4(0.,.01+breath*.09,0.,1.);
 mv.xy+=position.xy*length(modelViewMatrix[0].xyz)*2.65;
 gl_Position=projectionMatrix*mv;
}`,Ne=`
uniform vec3 tint;
uniform float ripple, breath;
varying vec2 coord;
void main(){
 float pulse=.74+.125*sin(ripple*1.84-.47)+.085*breath;
 vec2 p=coord*vec2(1.,1.24);
 float r=dot(p,p);
 float rays=pow(.5+.5*cos(5.*atan(p.y,p.x)+ripple*.43),3.);
 float outer=exp(-r*18.)*(1.-smoothstep(.30,.49,length(p)));
 float inner=exp(-r*103.)*(.57+.33*rays);
 float light=.50*exp(-r*420.)+.43*inner+.09*outer;
 vec3 color=mix(tint,vec3(1.,.96,.86),.17+inner*.37);
 gl_FragColor=vec4(color,min(.61,pulse*light));
}`;function De(a){const e=[],n=[],t=[],o=(u,h,i,r,p)=>(e.push(u,h,i),n.push(r,p),e.length/3-1);for(let u=0;u<7;u++){for(let i=0;i<=24;i++){const r=o(-1,i/24,0,u,0);o(1,i/24,0,u,0),i&&t.push(r-2,r-1,r,r,r-1,r+1)}const h=o(0,1,0,u,1);for(let i=0;i<=10;i++)o(X(T*i/10),1,y(T*i/10),u,1),i&&t.push(h,h+i,h+i+1)}const d=new a.BufferGeometry;return d.setAttribute("position",new a.Float32BufferAttribute(e,3)),d.setAttribute("thread",new a.Float32BufferAttribute(n,2)),d.setIndex(t),d}function Ue(){if(!window.THREE)return!1;const a=F.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power"})||F.getContext("webgl",{alpha:!0,antialias:!0});if(!a)return!1;const e=THREE;G=new e.WebGLRenderer({canvas:F,context:a,alpha:!0,antialias:!0}),N=new e.Scene,D=new e.OrthographicCamera(-1,1,1,-1,.1,3e3),D.position.z=1400;const n=new e.PlaneGeometry(1,1,34,44),t=new e.SphereGeometry(.032,10,8),o=De(e),d=new e.PlaneGeometry(1,1),u=new e.MeshBasicMaterial({color:13107183}),h=new e.MeshBasicMaterial({color:16768934});return U.forEach(i=>{const r=i.mesh=new e.Group;N.add(r);const p=i.c==3?5:i.c==0?7:6,v=ge[i.c].map(m=>new e.Color(m).convertLinearToSRGB());i.breath={value:0},i.ripple={value:0};for(let m=0;m<p;m++){const S=new e.ShaderMaterial({side:e.DoubleSide,uniforms:{...window.tidalSun.uniforms,seed:{value:m},breath:i.breath,ripple:i.ripple,count:{value:p},c1:{value:v[0]},c2:{value:v[1]},c3:{value:v[2]},c4:{value:v[3]}},vertexShader:We,fragmentShader:je});S.transparent=!0,S.depthWrite=!1,S.forceSinglePass=!1;const C=new e.Mesh(n,S);C.frustumCulled=!1,r.add(C)}i.petals=r.children.slice();const k=v[0].clone().lerp(v[3],.62),M={breath:i.breath,ripple:i.ripple,tint:{value:k}},L=new e.Mesh(o,new e.ShaderMaterial({vertexShader:Ie,fragmentShader:Ve,uniforms:M,side:e.DoubleSide,transparent:!0,depthWrite:!1}));L.material.forceSinglePass=!0,L.renderOrder=i.i*100-3,L.frustumCulled=!1,r.add(L);const w=new e.Mesh(d,new e.ShaderMaterial({vertexShader:Ge,fragmentShader:Ne,uniforms:M,transparent:!0,depthWrite:!1,blending:e.NormalBlending}));w.renderOrder=i.i*100+40,w.frustumCulled=!1,r.add(w);for(let m=0;m<9;m++){const S=new e.Mesh(t,m%4?u:h),C=T*m/9;S.position.set(X(C)*.062,.59+y(m*13)*.016,y(C)*.062),S.scale.set(.39,1.28,.43),S.rotation.z=-X(C)*.76,S.rotation.x=y(C)*.76,r.add(S)}}),!0}let q=!1;try{q=Ue()}catch(a){console.warn("轻量花园",a)}const j=q?null:F.getContext("2d"),xe=window.createMeadow(s(".land"),q),be=q?window.createRipples?.(THREE,N):null,ye=q?window.createIvy?.(E):null,we=q?window.createLettering?.(E,N,G,A):null;let Me=-30;function _e(a,e,n,t){if(!j)return;const o=j,[d,u,h,i]=ge[a.c];o.save(),o.translate(a.cx,a.cy),o.rotate(-n),o.scale(t,t);for(let p=0;p<7;p++){const v=T*p/7+.16*f,k=X(v),M=y(v)*(.49+.5*e),L=.75-.52*e+k*.18,w=new Path2D;w.moveTo(.03,-.6),w.bezierCurveTo(M*.85+.36,-.54,M+.52,L-.3,M,L),w.bezierCurveTo(M-.43,L+.12,M-.18,-.42,0,-.6);const m=o.createLinearGradient(.03,-.6,0,L);m.addColorStop(0,u),m.addColorStop(.32,d+"bc"),m.addColorStop(.7,(k>0?h:d)+"70"),m.addColorStop(1,i+"33"),o.fillStyle=m,o.strokeStyle=i+"80",o.lineWidth=.009,o.fill(w),o.stroke(w)}const r=o.createRadialGradient(0,0,.01,0,0,.7);r.addColorStop(0,i+"85"),r.addColorStop(.27,d+"47"),r.addColorStop(1,"#def8ff00"),o.fillStyle=r,o.fillRect(-.7,-.7,1.4,1.4),o.restore()}function J(){l=E.clientWidth,c=E.clientHeight,z=Math.min(devicePixelRatio||1,2.5,Math.sqrt(85e5/(l*c))),P=l<761,se=-1,xe.resize(l,c),ye?.resize(l,c),ne.width=l*z,ne.height=c*z,oe.setTransform(z,0,0,z,0,0),q?(G.setPixelRatio(Math.max(z,Math.min(1.4,2560/l))),G.setSize(l,c,!1),Object.assign(D,{left:-l/2,right:l/2,top:c/2,bottom:-c/2}),D.updateProjectionMatrix(),we?.resize(l,c)):j&&(F.width=l*z,F.height=c*z,j.setTransform(z,0,0,z,0,0));const a=s("#nav nav").clientHeight,e=P?10:17,n=P?13:19,t=l-e,o=c-e,d=P?26:24,u=s(".brand").getBoundingClientRect(),h=P?8:15,i=P?Math.min(l/2-58,Math.max(l/2-85,l-s(".actions").getBoundingClientRect().left+4)):Math.min(l/2-69,Math.max(s(".navlinks").getBoundingClientRect().right+19,l-s(".actions").getBoundingClientRect().left+16)),r=(l-Math.min(s(".moods").offsetWidth+(P?25:60),l-74))/2,p=P?10:16,v=Math.min(18,(o-(c-58))/2),k=c-(c<=600?48:58),M=Math.min(i+p,u.left-h);s("#outline").setAttribute("d","M"+(u.left-h)+" "+d+" H"+M+" q-"+p+" 0 -"+p+" "+p+" V"+(a-p)+" q0 "+p+" -"+p+" "+p+" H"+(e+n)+" q-"+n+" 0 -"+n+" "+n+" V"+(o-n)+" q0 "+n+" "+n+" "+n+" H"+(r-v)+" q"+v+" 0 "+v+" -"+v+" V"+(k+v)+" q0 -"+v+" "+v+" -"+v+" H"+(l-r-v)+" q"+v+" 0 "+v+" "+v+" V"+(o-v)+" q0 "+v+" "+v+" "+v+" H"+(t-n)+" q"+n+" 0 "+n+" -"+n+" V"+(a+n)+" q0 -"+n+" -"+n+" -"+n+" H"+(l-i+p)+" q-"+p+" 0 -"+p+" -"+p+" V"+(d+p)+" q0 -"+p+" -"+p+" -"+p+" H"+Math.min(l-i-p,u.right+h)),Ee()}const Se=Array.from({length:105},(a,e)=>({x:Math.random(),y:Math.random(),r:e%8?Math.random()*1.6+.35:Math.random()*6+3,b:e%8==0,v:Math.random()*.015+.008})),Q=[];function le(a,e,n=12){if(!A.matches){be?.splash(a,e,f);for(let t=0;t<n;t++){const o=T*Math.random(),d=30+Math.random()*116;Q.push({x:a,y:e,dx:X(o)*d,dy:y(o)*d-42,u:0,r:Math.random()*4+1})}}}function Ce(a,e,n,t){const o=oe;o.globalAlpha=t,o.beginPath(),o.arc(a,e,n,0,T),o.lineWidth=.9,o.strokeStyle="#fff9",o.stroke(),o.beginPath(),o.arc(a,e,n*.79,3.8,4.88),o.strokeStyle="#fffcff",o.lineWidth=1.3,o.stroke(),o.beginPath(),o.arc(a,e,n*.9,.42,1.85),o.strokeStyle="#99eaff",o.stroke()}function Oe(a){const e=oe;e.clearRect(0,0,l,c),be?.draw(l,c,f,b,A.matches),ye?.draw(f,H,V,ce,A.matches),xe.draw(f,H,V,A.matches?0:1-B(.12,1.26,f-Me));for(let n=0;n<Se.length;n++){const t=Se[n],o=(t.x+y(t.y*4+f*.45)*.022)*l+(H-.5)*t.r*4,d=((t.y-f*t.v)%1.1+1.1)%1.1*c,u=.27+.31*(1+y(n+f*1.33));t.b?Ce(o,d,t.r,u*.55):(e.globalAlpha=u,e.fillStyle=n%4?"#fff9ef":"#fff4bb",e.beginPath(),e.arc(o,d,t.r,0,T),e.fill())}for(let n=Q.length-1;n>=0;n--){const t=Q[n];if(t.u+=a*.68,t.u>1){Q.splice(n,1);continue}t.dy-=a*54,t.dx*=Math.exp(-a*2.4),t.y+=a*t.dy,t.x+=a*t.dx,Ce(t.x,t.y,t.r,.92*(1-t.u))}e.globalAlpha=1}let _=0,se=-1,ce=0;function Ee(){const a=Math.max(0,-Fe.getBoundingClientRect().top),e=s("#catalog").getBoundingClientRect().top;_=R(a/(.86*c||1)),re=e>0,(!re||A.matches)&&(b=_);const n=e<c*.31;E.inert!==n&&(E.inert=n),s("#nav").classList.toggle("paper",s("#collection").getBoundingClientRect().top<=s("#nav").clientHeight+18),s("#nav").classList.toggle("in-shop",n);const t=s("#atelier").getBoundingClientRect().top<c*.49?"#atelier":n?"#catalog":"#garden";document.querySelectorAll(".navlinks a").forEach(o=>o.classList.toggle("active",o.getAttribute("href")===t))}function Ze(a){if(b+=(_-b)*(1-Math.exp(-a*13)),Math.abs(b-_)<2e-4&&(b=_),se===b)return;se=b;const e=1-B(.06,.62,b),n=B(.25,.86,b);E.style.setProperty("--prog",b.toFixed(4)),E.style.setProperty("--vanish",e.toFixed(4)),E.style.setProperty("--next",n.toFixed(4)),ce=b*(P?R(.47*c/l,.48,1):1),E.style.setProperty("--branch",B(.12,1,ce).toFixed(4))}function ke(a){requestAnimationFrame(ke);const e=ie?R((a-ie)*.001,0,.07):0;if(ie=a,!re||document.hidden||document.querySelector("dialog[open]"))return;const n=A.matches;Ze(e),we?.draw(a,e,b),n||(f+=e),H+=(fe-H)*(1-Math.exp(-e*5)),V+=(me-V)*(1-Math.exp(-e*5)),Oe(e),j&&j.clearRect(0,0,l,c),U.forEach(t=>{const{i:o,phase:d,button:u}=t,h=P&&l<c,i=.79*y(d+(1.41+.043*o)*f+o*.3)+.21*y(.74*f+o);!n&&g?.f!==t&&!t.hot&&(t.swim+=t.rate*e*(.84+.54*i));const r=h?[.208,.164,.158,.103,.188,.108,.175,.13][o]*l:t.d*Math.min(l,1.97*c,1820),p=h?[.131,.86,.82,.19,.75,.36,.13,.646][o]:t.x;let k=(h?[.335,.615,.236,.211,.823,1.03,1.24,1.38][o]:t.y)-t.swim;k<-.16&&(t.swim-=1.37,k+=1.37),n||(k+=.014*y(1.41*f+d)+.007*X(f*.84+o));const M=b*(p<.5?-1:1)*(h?.023:o%2?.082:.063),L=b*(o<4?.17:.26),w=(k-L)*c+(V-.5)*r*.126,m=w/c,S=B(h?.17:.06,h?.336:.21,m)*(1-B(.54,.72,m)),C=p+M+(n?0:.026*y(f*.53+d))+(H-.5)*r*.21/l,Pe=h?.065:.234-.45*r/l,Ke=p<.5?Math.min(Pe,C):Math.max(1-Pe,C),Re=(C+(Ke-C)*S*(h?1:B(.05,.085,t.d)))*l;if(g?.f===t)t.rx=g.x-Re,t.ry=g.y-w,t.tiltZ+=(R(g.dx*.015,-.65,.65)-t.tiltZ)*(1-Math.exp(-e*7)),t.tiltX+=(R(g.dy*.013,-.45,.45)-t.tiltX)*(1-Math.exp(-e*7)),g.dx*=.83,g.dy*=.83;else{const O=Math.exp(-e*2.15);t.vx=(t.vx-e*t.rx*12)*Math.exp(-e*5.2),t.vy=(t.vy-e*t.ry*11)*Math.exp(-e*4.45),t.rx+=t.vx*e,t.ry+=t.vy*e,t.tiltX*=O,t.tiltZ*=O}t.cx=Re+t.rx,t.cy=w+t.ry,t.k+=((t.hot||g?.f===t?1:0)-t.k)*(1-Math.exp(-e*6));const qe=R(.52-.4*i+.22*t.k,.08,1),Te=t.tilt+.18*y(f*.68+d)+.09*X(f*.98+d)+t.tiltZ,Xe=r*.51*(1+.045*t.k),Ae=t.cy>-r&&t.cy<c+r;t.mesh&&(t.mesh.visible=Ae);const te=g?.f===t||t.cy>65&&t.cy<c-45;if(t.clickable!==te&&(t.clickable=te,u.tabIndex=te?0:-1,u.hidden=!te),!!Ae)if(t.size!==r&&(t.size=r,u.style.width=Math.max(44,r*.93)+"px",u.style.height=Math.max(39,r*.66)+"px"),u.style.transform="translate3d("+t.cx+"px,"+t.cy+"px,0) translate(-50%,-50%)",q){t.mesh.position.set(t.cx-l/2,c/2-t.cy,10*r/l),t.mesh.scale.setScalar(Xe),t.mesh.rotation.order="ZXY";const O=d+.225*f+.13*y(.79*f+d);t.mesh.rotation.set(-.38+.23*y(f*.83+d)+t.tiltX,O,Te);const Be=t.petals.length;for(let ae=0;ae<Be;ae++)t.petals[ae].renderOrder=o*100+Math.round(36*X(O+ae*T/Be+.24));t.breath.value=qe,t.ripple.value=f*1.4}else _e(t,qe,Te,Xe)}),q&&G.render(N,D)}function Le(a){Y=(Y+a+3)%3,E.dataset.sky=Y,s("#weather").innerHTML=$[Y][0]+" &nbsp; 0"+(Y+1)+" / 03",s("#moodName").textContent=$[Y][1],le(l*.5,c*.73,23);for(const e of U)e.vy-=100}window.addEventListener("pointermove",a=>{if(a.clientY<=c&&(fe=a.clientX/l,me=a.clientY/c,Me=f),!g||g.pointer!==a.pointerId)return;const e=g;e.dx=a.clientX-e.lastX,e.dy=a.clientY-e.lastY,e.lastX=a.clientX,e.lastY=a.clientY,e.x=R(e.x+e.dx,18,l-18),e.y=R(e.y+e.dy,25,c-20),!e.moved&&Math.hypot(a.clientX-e.ox,a.clientY-e.oy)>6&&(e.moved=!0)},{passive:!0});for(const a of U){let n=function(t){if(!g||g.pointer!==t.pointerId)return;const o=g;g=null,a.hot=!1,a.wasDrag=o.moved||t.type!=="pointerup",o.moved&&(a.vx=o.dx*7,a.vy=-Math.min(200,c*.26)),t.type==="pointerup"&&le(o.x,o.y,18)};const e=a.button;e.addEventListener("pointerenter",t=>{t.pointerType==="mouse"&&(a.hot=!0)}),e.addEventListener("pointerleave",()=>a.hot=!1),e.addEventListener("pointerdown",t=>{t.button!==0||g||(t.stopPropagation(),a.wasDrag=!1,e.setPointerCapture(t.pointerId),g={f:a,pointer:t.pointerId,lastX:t.clientX,lastY:t.clientY,ox:t.clientX,oy:t.clientY,x:a.cx,y:a.cy,dx:0,dy:0,moved:!1},a.vx=0,a.vy=0)}),e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n),e.addEventListener("lostpointercapture",n),e.addEventListener("click",t=>{(!t.detail||!a.wasDrag)&&window.showFlower?.(a.id)})}I.addEventListener("pointerdown",a=>{a.target===I&&(W={x:a.clientX,y:a.clientY})}),I.addEventListener("pointerup",a=>{if(W&&a.target===I){let e=a.clientX-W.x,n=a.clientY-W.y;Math.abs(e)>64&&Math.abs(e)>2*Math.abs(n)?Le(e<0?1:-1):Math.abs(n)<6&&le(a.clientX,a.clientY)}W=null}),I.addEventListener("pointercancel",()=>W=null);const ze=[22,26,36,48,28,26,46,62,83,88,50,49,33,37,39,41,30,25,21,21,23,37,64,69,78,71,82,54,48,73,38,41,36,37,30,28,30,66,40,68,47,57,42,55,71,47,45,41,62,74,44,38,52,63,83,60,96,81,52,38,41,50,40,46,40,55,71,55,58,51,63,71,43,44,70,67,56,38,39,31].map(a=>{const e=document.createElement("i");return e.style.height=a+"%",s("#wave").append(e),e}),de=s("#music");x.volume=.45;const pe=a=>Math.floor(a/60)+":"+String(Math.floor(a%60)).padStart(2,"0");function ee(){const a=x.duration||42,e=x.currentTime/a;s("#time").textContent=pe(x.currentTime),s("#duration").textContent=pe(a),K.value=Math.round(1e3*e),K.setAttribute("aria-valuetext",pe(x.currentTime)),ze.forEach((n,t)=>n.classList.toggle("lit",t<ze.length*e))}function ue(){[de,he].forEach(e=>e.classList.toggle("playing",!x.paused));const a={"zh-TW":["播放","暫停"],en:["Play","Pause"],ja:["再生","一時停止"]}[window.localeCode]||["播放","暂停"];he.setAttribute("aria-label",a[x.paused?0:1])}x.addEventListener("timeupdate",ee),x.addEventListener("loadedmetadata",ee),x.addEventListener("play",ue),x.addEventListener("pause",ue),K.addEventListener("input",()=>{x.duration&&(x.currentTime=K.value*x.duration/1e3),ee()}),ee(),ue();function ve(a){Z.hidden=!a,de.setAttribute("aria-expanded",String(a))}document.fullscreenEnabled||(document.querySelector(".full").style.display="none"),document.addEventListener("fullscreenchange",()=>{s(".full use").setAttribute("href",document.fullscreenElement?"#exit":"#fullscreen"),J()}),document.addEventListener("keydown",a=>{a.key==="Escape"&&!Z.hidden&&(ve(!1),de.focus())}),document.addEventListener("click",a=>{const e=a.target.closest("[data-act]")?.dataset.act;if(e==="audio"){ve(Z.hidden);return}Z.contains(a.target)||ve(!1),(e==="next"||e==="prev")&&Le(e==="next"?1:-1),e==="play"&&(x.paused?x.play().catch(()=>{s("#player p").textContent={en:"Please reload to play.",ja:"再読み込みしてください。","zh-TW":"暫時無法播放，請重新整理。"}[window.localeCode]||"暂时无法播放，请刷新。"}):x.pause()),e==="full"&&(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{s(".full").style.display="none"})}),document.addEventListener("DOMContentLoaded",()=>{U.forEach(a=>{const e=window.flowerCatalog?.find(n=>n.id===a.id);e&&(a.button.setAttribute("aria-label",e.title+" · "+e.flowers),a.button.firstElementChild.textContent=e.title+" ↗")}),s("#weather").textContent=$[0][0]+"  01 / 03",s("#moodName").textContent=$[0][1]}),window.addEventListener("resize",J,{passive:!0}),window.addEventListener("scroll",Ee,{passive:!0}),document.fonts.ready.then(J),J(),requestAnimationFrame(ke)})();

;
(()=>{"use strict";const i=(e,a=document)=>a.querySelector(e),c=i("#drawer"),O=i("#panel"),k=i("#toast"),t=window.tidalShopText,{categories:D,sizes:F,wishes:S}=t,K=e=>t.currency+e,me=[0,6,1,2,3,4,5],X=["10:00–13:00","14:00–17:00","18:00–20:00"],_=[["桃雾圆舞曲","Rose Waltz","粉白小玫瑰",528,"1246","粉白小玫瑰一朵挨着一朵，铺成饱满的大圆花面。浅粉薄纱在外缘叠成蓬松裙摆，正面系一枚宽大的粉色蝴蝶结。"],["拾贝蓝湾","Blue Bay","冰蓝玫瑰 · 白百合 · 绣球",428,"1234","从海洋油画里取一抹蓝，衬着冰蓝玫瑰和绣球。白百合从花间探出，几枚小贝壳，留给收花的人慢慢找。"],["紫雾轻羽","Lilac Feather","紫白蝴蝶兰 · 铁线莲",458,"234","紫白蝴蝶兰沿着铁线莲舒展，淡紫非洲菊和白玫瑰藏在羽毛草里。选用有细微凹凸纹理的白纸，以薰衣草色丝带收尾。"],["珍珠誓言","Pearl Vow","白百合",488,"146","纯白百合与透明百褶花纸相互映衬。垂落的珍珠链会随着脚步轻轻摇动，适合婚礼捧花或结婚纪念日。"],["蕾丝情书","First Blush","粉百合 · 白蝴蝶兰 · 粉玫瑰",468,"1246","浅粉百合与粉玫瑰之间，穿插舒展的白蝴蝶兰。白蕾丝沿花束边缘铺开，一只大大的白蝴蝶结系在手握处。"],["柠檬糖霜","Lemon Glaze","奶黄郁金香 · 小雏菊",388,"2345","奶油黄郁金香与小雏菊之间点着浅紫小花。可可色圆点花纸配格纹丝带，像一份刚刚包好的午后甜点。"],["可可手札","Cocoa Letter","粉色多头玫瑰 · 白蝴蝶兰",358,"1235","用可可棕牛皮纸包起淡粉多头玫瑰，只在花面上留两朵白蝴蝶兰。适合配上一张亲手写的卡片。"],["粉晶星河","Rose Quartz","粉色重瓣百合",398,"124","重瓣百合层层打开，几颗水钻在花瓣间闪光。粉色欧根纱轻轻托住花面，转动花束时，能看到纱面上流动的光泽。"],["芭蕾花裙","Pink Ballet","粉色小玫瑰 · 非洲菊 · 白郁金香",438,"1246","粉色小玫瑰与非洲菊间，白郁金香轻轻探出。粉红花纸折成一圈巨大的花瓣裙边，点缀着一枚枚小丝带蝴蝶结。"],["冰川初雪","Glacier Snow","冰蓝钻石百合 · 白玫瑰",498,"1246","冰川蓝的百合带着钻石般的细闪，白玫瑰之间点缀银枝与雪花。哑光银灰花纸镶着柔软的白绒边，系上冰蓝色细丝带。"],["莓果笺","Berry Letter","奶粉色多头玫瑰 · 紫铁线莲",368,"1235","几枝紫铁线莲从柔和的奶粉色玫瑰间伸出。手撕白纸留下细细的毛边，再系一枚粉色蝴蝶结。"],["蓝调花园","Blue Garden","粉色花园玫瑰 · 飞燕草 · 蝴蝶兰",348,"12345","圆润饱满的粉色花园玫瑰衬着雾蓝飞燕草和白蝴蝶兰。用深色叶片打底，外裹灰色斑点肌理手工纸，收一个黑色蝴蝶结。"]].map(([e,a,r,s,n,f],o)=>{const w=o+13,[d,q,M]=t.items?.[o]||[e,r,f];return{id:w,title:d||a,en:a,flowers:q,price:s,tags:n,description:M,couture:!0,lily:r.includes("百合"),image:"assets/p"+w+".webp"}}),U=window.flowerCatalog=_,ve=new Map(_.map(e=>[e.id,e])),m=e=>ve.get(e),y=e=>m(e.id).price+e.size*100,l=e=>`<svg aria-hidden="true"><use href="#${e}"/></svg>`,C=e=>String(e).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),Z=e=>"tidalbloom.v2."+e;function R(e){try{const a=JSON.parse(localStorage.getItem(Z(e)));return Array.isArray(a)?a:[]}catch{return[]}}function x(e,a){try{return localStorage.setItem(Z(e),JSON.stringify(a)),!0}catch{return!1}}const H=e=>e&&Number.isInteger(e.id)&&m(e.id)&&[0,1].includes(e.size)&&Number.isInteger(e.qty)&&e.qty>0&&e.qty<=20;let b=R("cart").filter(H),$=new Set(R("saved").filter(e=>Number.isInteger(e)&&m(e)));window.favoriteIds=()=>new Set($);let T=R("records").filter(e=>e&&Array.isArray(e.items)&&e.items.every(H));const j=()=>b.reduce((e,a)=>e+y(a)*a.qty,0),E=()=>b.reduce((e,a)=>e+a.qty,0);let g=0,p,ee="",N=0,v=!1,te;const u={method:"delivery",name:"",phone:"",address:"",date:"",slot:X[0],card:""};window.say=e=>{clearTimeout(te),(c.open?c:document.body).append(k),k.textContent=e,k.classList.add("shown"),te=setTimeout(()=>k.classList.remove("shown"),2450)};function L(){i("#count").textContent=E(),i(".bag-action").setAttribute("aria-label",t.openBag+" · "+t.qty(E())),i(".fav-action").classList.toggle("has-favorites",$.size>0)}function ae(e){return`<button class="b-heart" data-act="like" data-id="${e.id}" aria-pressed="${$.has(e.id)}" aria-label="${$.has(e.id)?t.unsave+" ":t.save+" "}${e.title}">${l("heart")}</button>`}const he=e=>e.couture?`<span class="b-edition">${l("spark")} ${t.edition}</span>`:"";function V(e){return`<article class="b-card" data-id="${e.id}"><button class="b-view" data-act="detail" data-id="${e.id}">
      <span class="b-photo"><img alt="${e.title} · ${e.flowers}" loading="lazy" width="508" height="508" src="${e.image.replace("assets/p","assets/b")}"><span aria-hidden="true" class="b-no">Nº ${String(e.id-12).padStart(2,"0")}</span></span>
      <span class="b-info"><b>${e.title}</b><span>${t.currency}${e.price}</span></span><span class="b-material">${e.flowers}</span>
      </button>${ae(e)}<button class="b-quick" data-act="quick" data-id="${e.id}" aria-label="${t.quick} · ${e.title} · ${F[0]}">${l("plus")}</button></article>`}const I=i(".categories");I.setAttribute("aria-label",t.filter),I.innerHTML=me.map(e=>`<button data-act="category" data-id="${e}">${D[e]}</button>`).join("");const re=e=>e.normalize("NFKC").toLowerCase().replace(/lilies/g,"lily").replaceAll("胡蝶蘭","コチョウラン"),ye=matchMedia("(prefers-reduced-motion: reduce)"),A=typeof IntersectionObserver=="function"&&new IntersectionObserver(e=>{let a=0;for(const{target:r,isIntersecting:s}of e){if(!s||(A.unobserve(r),r.classList.add("arrived"),ye.matches||!r.animate||!r.isConnected))continue;const n=r.id==="atelier"?r.querySelectorAll(".letterhead,.letter-title,.letter-body,.letter-link"):[r];for(const f of n)f.animate([{opacity:0,translate:"0 16px"},{opacity:1,translate:"0 0"}],{duration:650,delay:Math.min(4,a++)*68,easing:"cubic-bezier(.21,.67,.2,1)",fill:"backwards"})}},{rootMargin:"0px 0px 30px"});function se(e){A?A.observe(e):e.classList.add("arrived")}document.querySelectorAll("#collection .section-heading,#atelier,#help h2,#help details,footer .footname").forEach(se);function z(){const e=re(i("#query").value.trim()),a=i("#order").value,r=U.filter(s=>(!g||s.tags.includes(g))&&re([s.title,s.flowers,s.en,s.description,t.edition].join(" ")).includes(e));a!=="featured"&&r.sort((s,n)=>(s.price-n.price)*(a==="asc"?1:-1));for(const s of I.children)s.setAttribute("aria-pressed",Number(s.dataset.id)===g);if(i("#results").innerHTML=`<span>${t.total(r.length)}</span>${e||g||a!=="featured"?'<button data-act="reset">'+t.clear+"</button>":""}`,A)for(const s of i("#products").children)A.unobserve(s);i("#products").innerHTML=r.length?r.map(V).join(""):`<div class="b-empty">${l("flower")}<h3>${t.noMatch}</h3><button data-act="reset" class="b-text">${t.browse} ${l("arr")}</button></div>`;for(const s of i("#products").children)se(s)}i("#query").addEventListener("input",z),i("#order").addEventListener("change",z);function ne(){v||c.close()}c.addEventListener("click",e=>{e.target===c&&e.clientX<c.getBoundingClientRect().left&&ne()}),c.addEventListener("cancel",e=>{v&&e.preventDefault()}),c.addEventListener("close",()=>{document.body.append(k)});function h(e,a,r,s,n){v||(c.dataset.page=e,c.setAttribute("aria-label",a),O.innerHTML=`<div class="b-top"><button class="b-text" data-act="${n||"close-shop"}">${n?l("arr")+" "+t.back:l("flower")+" TIDAL BLOOM"}</button><button data-act="close-shop" aria-label="${t.close}">${l("close")}</button></div>
      <div class="b-heading"><h2>${a}</h2>${window.localeCode==="en"?"":`<em>${r}</em>`}</div>${s}`,c.open||c.showModal(),c.scrollTop=0,i(".b-top button:last-child",O).focus({preventScroll:!0}))}function ie(e){return`<div class="b-list">${e}</div>`}function P(e,a=-1){const r=a===-1?'data-act="units"':`data-act="adjust" data-index="${a}"`;return`<div class="b-qty"><button ${r} data-diff="-1" aria-label="${t.less}" ${e.qty===1?"disabled":""}>${l("minus")}</button><span>${e.qty}</span><button ${r} data-diff="1" aria-label="${t.more}" ${e.qty===20?"disabled":""}>${l("plus")}</button></div>`}function ge(){const e=m(p.id),a=[13,21].includes(e.id)?["50–55","60–65"]:e.couture?["40–45","50–55"]:["30–35","40–45"];h("detail",e.title,e.en,`<div class="b-feature"><img src="${e.image}" alt="${e.title} · ${e.flowers}">${he(e)}${ae(e)}</div>
      <div class="b-detail-title"><h3>${e.flowers}</h3><span id="unit-price">${t.currency}${y(p)}</span></div>
      <p class="b-description">${e.description}${e.lily?" "+t.lily+' <a href="https://www.fda.gov/animal-veterinary/animal-health-literacy/lovely-lilies-and-curious-cats-dangerous-combination" target="_blank" rel="noopener noreferrer"><u>'+t.pet+" ↗</u></a>":""}</p>
      <div class="b-sizes">${F.map((r,s)=>`<button data-act="size" data-id="${s}" aria-pressed="${s===p.size}">${r}<small>${t.width(a[s])}</small></button>`).join("")}</div>
      <p class="b-subtle">${t.about}</p>
      <div class="b-bar"><div id="b-amount">${P(p)}</div><button class="primary" data-act="add">${t.quick} <span id="item-total">${t.currency}${y(p)*p.qty}</span></button></div>`,ee)}window.showFlower=e=>{e=Number(e),!(!m(e)||v)&&(ee=c.open?{cart:"cart",saved:"saved",matches:"matches"}[c.dataset.page]:"",p={id:e,size:0,qty:1},ge())};function oe(){i("#b-amount").innerHTML=P(p),i("#unit-price").textContent=t.currency+y(p),i("#item-total").textContent=t.currency+y(p)*p.qty,O.querySelectorAll('[data-act="size"]').forEach((e,a)=>e.setAttribute("aria-pressed",p.size===a))}function le(e,a=!1){if(v||!e.length||!e.every(H))return!1;const r=b.map(n=>({...n}));for(const n of e){const f=r.find(o=>o.id===n.id&&o.size===n.size);if(f&&f.qty+n.qty>20)return say(t.limit),!1;f?f.qty+=n.qty:r.push({...n})}b=r;const s=x("cart",b);return L(),(a||c.open&&c.dataset.page==="cart")&&B(),say(s?e.length===3?t.trio:m(e[0].id).title+" "+t.added:t.temporary),!0}const ce=e=>({id:Number(e),size:0,qty:1}),G=(e,a=!1)=>le([e],a);window.addBouquet=e=>G(ce(e)),window.addTrio=e=>Array.isArray(e)&&e.length===3&&le(e.map(ce));function J(e){return`<div class="b-empty">${l("flower")}<h3>${e}</h3><a href="#collection" data-act="close-shop" class="primary">${t.shop} ${l("arr")}</a></div>`}function de(){h("saved",t.favorites,"Favorites",$.size?ie([...$].reverse().map(e=>V(m(e))).join("")):J(t.noFavorites))}function Q(e,a=!1){return e.map((r,s)=>{const n=m(r.id);return`<div class="b-line"><img alt="${n.title}" src="${n.image}"><div>
        ${a?`<button class="b-item-name" data-act="detail" data-id="${r.id}">${n.title}</button>`:n.title}
        <small>${F[r.size]} ${a?"":" × "+r.qty}</small>${a?P(r,s):""}</div>
        <div>${t.currency}${y(r)*r.qty}${a?`<button class="b-remove" data-act="remove" data-index="${s}">${t.remove}</button>`:""}</div></div>`}).join("")}function B(e=!1){const a=c.scrollTop;h("cart",t.bag,"Flower bag",b.length?`
      ${Q(b,!0)}<div class="b-cart-note"><button data-act="orders" class="b-text">${t.orders} ${l("arr")}</button><p>${t.next}</p></div>
      <div class="b-bar b-cart-total"><div><small>${t.subtotal} · ${E()}</small>${t.currency}${j()}</div><button class="primary" data-act="checkout">${t.reserve} ${l("arr")}</button></div>`:J(t.emptyBag)+'<button class="b-text" data-act="orders">'+t.orders+" "+l("arr")+"</button>"),e&&(c.scrollTop=a)}function W(e){const a=new Date;return a.setDate(a.getDate()+e),[a.getFullYear(),String(a.getMonth()+1).padStart(2,"0"),String(a.getDate()).padStart(2,"0")].join("-")}function we(){if(!b.length)return B();h("checkout",t.reserve,"Reservation",`<form id="book">
      <p class="b-preview">${t.preview}</p>
      <div class="b-tabs"><label><input type="radio" name="method" value="delivery">${t.delivery} +${K(18)}</label><label><input type="radio" name="method" value="pickup">${t.pickup}</label></div>
      <div class="b-two"><label>${t.recipient}<input type="text" name="name" maxlength="60" autocomplete="off" required placeholder="${t.name}"></label>
        <label>${t.tel}<input type="tel" name="phone" autocomplete="off" maxlength="20" placeholder="${t.phone}" required></label></div>
      <label id="b-address">${t.address}<input name="address" maxlength="300" placeholder="${t.street}" autocomplete="off"></label>
      <div class="b-two"><label>${t.date}<input type="date" required name="date" min="${W(1)}" max="${W(30)}"></label>
        <label>${t.slot}<select name="slot">${X.map(s=>"<option>"+s+"</option>").join("")}</select></label></div>
      <label>${t.note} <small>${t.optional}</small><textarea name="card" rows="3" maxlength="500" placeholder="${t.write}"></textarea></label>
      <div class="b-cart-note"><button class="b-text" type="button" data-act="wish">${l("spark")} ${t.suggest}</button><span id="b-letter"></span></div>
      <details class="b-overview"><summary>${t.details} · ${E()} <span>${t.currency}${j()}</span></summary>${Q(b)}</details>
      <p id="booking-error" role="alert"></p>
      <div class="b-bar b-cart-total"><div><small id="b-cost"></small><span id="b-total"></span></div><button class="primary" type="submit">${t.submit} ${l("arr")}</button></div>
    </form>`,"cart");const e=i("#book"),a=e.elements;Object.entries(u).forEach(([s,n])=>{a.namedItem(s).value=n}),(!a.date.value||!a.date.validity.valid)&&(a.date.value=W(1));const r=()=>{for(const n in u)u[n]=a.namedItem(n).value;const s=u.method==="delivery";i("#b-address").hidden=!s,a.address.required=s,i("#b-letter").textContent=u.card.length+" / 500",i("#b-cost").textContent=s?t.deliveryTotal:t.pickupTotal,i("#b-total").textContent=t.currency+(j()+(s?18:0))};r(),e.addEventListener("input",r),e.addEventListener("change",r),e.addEventListener("submit",async s=>{if(s.preventDefault(),v)return;r();const n=i("#booking-error"),f=i("[type=submit]",e);function o(d){n.textContent=d,n.scrollIntoView({block:"center"})}if(!u.name.trim())return o(t.badName);if(!/^[0-9+ ()-]{6,20}$/.test(u.phone.trim())||u.phone.replace(/\D/g,"").length<6)return o(t.badTel);if(u.method==="delivery"&&!u.address.trim())return o(t.badAddress);const w={...u,phone:u.phone.trim(),address:u.method==="delivery"?u.address:"",items:b};n.textContent="",v=!0;for(const d of a)d.disabled=!0;f.textContent=t.saving;try{let d;d={id:"TB"+Date.now(),total:j()+(u.method==="delivery"?18:0)};const q={id:d.id,method:u.method,items:b,date:u.date,slot:u.slot,total:d.total},M=[q,...T].slice(0,80),$e=x("records",M);if(!$e)throw new Error(t.storage);T=M,b=[],x("cart",b),L(),Object.assign(u,{name:"",address:"",phone:"",card:"",date:""}),v=!1,h("reserved",t.recorded,"Preview",`<p class="b-preview">${t.simulated} ${$e?"":t.noRecords}</p>${ue(q)}<button class="primary" data-act="orders">${t.seeRecords} ${l("arr")}</button>`)}catch(d){v=!1;for(const q of a)q.disabled=!1;f.textContent=t.submit,o(d.name==="Error"?d.message:t.offline)}})}function ue(e){return`<article class="b-receipt"><small>${t.local} / ${C(e.id)}</small><h3>${C(e.date)} &nbsp; ${C(e.slot)}</h3>
      ${Q(e.items)}<div class="b-info">${e.method==="pickup"?t.pickup:t.delivery+" +"+K(18)}<strong>${t.currency}${C(e.total)}</strong></div></article>`}function qe(){h("finder",t.who,"Flower finder",`<p class="b-subtle">01 / 02　${t.reason}</p><div class="b-options">${t.occasions.map((e,a)=>`<button data-act="occasion" data-id="${a+1}">${e}${l("arr")}</button>`).join("")}</div>`)}let Y;const be=e=>e===999?t.any:t.within(e);function pe(){h("budget",t.budget,"Your budget",`<p class="b-subtle">02 / 02　${D[N]}　/　${t.classic}</p><div class="b-options">${[380,430,480,999].map(e=>`<button data-act="budget" data-id="${e}">${be(e)}${l("arr")}</button>`).join("")}</div>`,"finder")}function fe(){const e=U.filter(r=>r.tags.includes(N)&&r.price<=Y),a=e.length?ie(e.map(V).join("")):`<div class="b-empty">${l("flower")}<h3>${t.emptyPick}</h3><button class="primary" data-act="back-budget">${t.changeBudget} ${l("arr")}</button></div>`;h("matches",t.picks,"Our picks",`<p class="b-subtle">${D[N]}　/　${be(Y)}　/　${t.total(e.length)}</p>${a}<button class="b-text" data-act="finder">${t.again} ${l("arr")}</button>`,"back-budget")}function ke(){const e=[[t.garden,"#garden"],[t.shop,"#catalog"],[t.finder,"finder"],[t.favorites,"saved"],[t.bag,"cart"],[t.orders,"orders"],[t.studio,"#atelier"],[t.faq,"#help"]];h("menu",t.home,"Tidal Bloom",`<div class="b-options">${e.map(([a,r])=>r.startsWith("#")?`<a href="${r}" data-act="close-shop">${a}${l("arr")}</a>`:`<button data-act="${r}">${a}${l("arr")}</button>`).join("")}</div>`)}document.addEventListener("click",e=>{const a=e.target.closest("[data-act]");if(!a||v)return;const{act:r,id:s,index:n,diff:f}=a.dataset,o=Number(s),w=Number(n);switch(r){case"menu":return ke();case"close-shop":return ne();case"category":return g=o,z();case"reset":return g=0,I.scrollLeft=0,i("#query").value="",i("#order").value="featured",z();case"finder":return qe();case"occasion":return N=o,pe();case"back-budget":return pe();case"budget":return Y=o,fe();case"matches":return fe();case"saved":return de();case"like":return m(o)?($.has(o)?$.delete(o):$.add(o),x("saved",[...$]),L(),document.querySelectorAll(`[data-act="like"][data-id="${o}"]`).forEach(d=>{d.setAttribute("aria-pressed",$.has(o)),d.setAttribute("aria-label",($.has(o)?t.unsave+" ":t.save+" ")+m(o).title)}),c.open&&c.dataset.page==="saved"&&de(),say($.has(o)?t.liked:t.unliked)):void 0;case"detail":return showFlower(o);case"size":return p.size=o,oe();case"units":return p.qty+=Number(f),oe();case"quick":return G({id:o,size:0,qty:1});case"add":return G(p,!0);case"cart":return B();case"adjust":case"remove":return r==="remove"?b.splice(w,1):b[w].qty+=Number(f),x("cart",b),L(),B(!0);case"checkout":return we();case"wish":{const d=i("#book textarea");return d.value&&!S.includes(d.value)?say(t.clearNote):(d.value=S[(S.indexOf(d.value)+1)%S.length],d.dispatchEvent(new Event("input",{bubbles:!0})))}case"orders":return h("orders",t.orders,"Reservations",T.length?`<p class="b-preview">${t.history}</p>${T.map(ue).join("")}`:J(t.emptyHistory))}}),L(),z()})();

;
window.createClimbingGarden=async function(D){const N=()=>new Promise(t=>requestAnimationFrame(t));let G=performance.now();const v=window.THREE;if(!v)return null;const O=D.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"})||D.getContext("webgl",{alpha:!0,antialias:!0});if(!O)return null;const L=new v.WebGLRenderer({canvas:D,context:O,alpha:!0,antialias:!0});await N();const U=new v.Scene,q=new v.PerspectiveCamera(36,1,.1,60),P=new v.Group;q.position.z=12,U.add(P);const{sin:x,cos:h,PI:z}=Math,y=v.Vector3;let X=59183;const s=()=>(X=X*16807%2147483647)/2147483647,E=t=>-.565*h(t*z/2.23)+.084*t,I=t=>new y(E(t),t,.22+.126*x(t*1.85)),V=[],Y=[],Z=[],J=[],Q=[];function T(t,n,o,c,l,e,r){V.push(t.x,t.y,t.z),Y.push(n,o),J.push((c>>16)/255,(c>>8&255)/255,(c&255)/255),Q.push(l,e,r)}function W(t,n,o){for(let c=0;c<n;c++)for(let l=0;l<o;l++){const e=t+c*(o+1)+l,r=e+o+1;Z.push(e,r,e+1,r,r+1,e+1)}}const $=[4487225,6591537,9677890,4751423,7118921,3109964,10140228],at=[5601326,7703867,10005065,7899450];function R(t,n,o,c,l,e=10){const r=V.length/3,i=n>.024?7:4,w=at[Math.floor(s()*4)],f=new v.CatmullRomCurve3(t);f.arcLengthDivisions=Math.max(e*2,16);const{normals:a,binormals:u}=f.computeFrenetFrames(e,!1);for(let d=0;d<=e;d++){const p=d/e,b=f.getPointAt(p),g=n+(o-n)*p;for(let k=0;k<=i;k++){const M=2*z*k/i,m=b.clone().addScaledVector(a[d],h(M)*g).addScaledVector(u[d],x(M)*g);T(m,p,k/i,w,0,c+(l-c)*p,.68+.34*h(M))}}return W(r,e,i),f}function ct(t,n,o,c,l,e,r=!1){const f=V.length/3,a=s()*6.28,u=$[Math.floor(s()*$.length)],d=new y(h(n),x(n),l),p=new y(-x(n),h(n),s()*1.4-.7),b=.16+.21*s(),g=s()-.5,k=(r?1:.74)+s()*.19;for(let M=0;M<=9;M++){const m=M/9,F=x(m*z),B=c*Math.pow(F,.78)*(1.35-.68*m),H=t.clone().addScaledVector(d,m*o).addScaledVector(p,.26*g*o*F);H.z+=o*(b*F-.087*m*m),H.y-=o*.19*m*m;for(let K=0;K<=6;K++){const S=K/6*2-1,ot=H.clone().addScaledVector(p,(1+.06*x(17*m+S+a))*B*S);ot.z+=B*(.34*Math.abs(S)+S*(m-.5)*.62+.16*S*S*x(8*m+a)),T(ot,m,S,u,1,e+m*m*.48,k)}}W(f,9,6)}function tt(t,n,o,c){const l=V.length/3;for(let e=0;e<=4;e++)for(let r=0;r<=6;r++){const i=e*z/4,w=r*z/3,f=new y(x(i)*h(w),h(i)*1.24,x(i)*x(w));T(f.multiplyScalar(n).add(t),e/4,r/6,o,3,c,.83+.28*h(i))}W(l,4,6)}function st(t,n,o,c){const l=s()*6,e=s()-.5,r=s()-.5;if(s()<.26){tt(t,n*.4,c,o);return}for(let i=0;i<5;i++){const w=l+i*z*.4,f=h(w),a=x(w),u=V.length/3,d=n*(.89+.2*s());for(let p=0;p<=4;p++)for(let b=-1;b<=1;b++){const g=p/4,k=d*g,M=d*b*.4*Math.pow(x(z*g),.68),m=k*f-M*a,F=k*a+M*f,B=t.clone().add(new y(m,F,e*m+r*F+.13*k+.14*d*x(z*g)+.17*Math.abs(M)));T(B,g,b,c,2,o,.993+.12*a)}W(u,4,2)}tt(t,.235*n,16763977,o)}for(let t=0;t<4;t++){const n=[];for(let o=0;o<=63;o++){const c=-6+o*.156,l=I(c),e=c*3+t*z*.49;l.x+=.092*h(e),l.z+=.092*x(e),n.push(l)}R(n,.055,.011,0,.24,150)}for(let t=0;t<40;t++){performance.now()-G>4&&(await N(),G=performance.now());const n=-4.6+t*.201,o=I(n),c=t%2?1:-1,l=.76+.51*s()+.45*(t%5===0),e=.25+.62*s(),r=(f,a,u)=>new y(f*c*l,a*l,u*l).add(o),i=s()*.57-.21,w=R([o,r(.21,e*.65,i),r(.63,e,i+.07),r(.98,e*.74,i+.12),r(1.05,e*.54,i+.02)],.022,.003,.07,1,15);for(let f=1;f<=11;f++){const a=f/11,u=w.getPointAt(a),d=(f%2?1:-1)*(.48+.78*s())+e-a*1.23,p=(.397+.334*s())*(1.13-.77*a*a);ct(u,c===1?d:z-d,p,p*(.167+.165*s()),.18+.58*s(),.07+.93*a,a>.53)}if(t%3===0){const f=[];for(let a=0;a<=26;a++){const u=a*.275-.66,d=.273*(1-a/29);f.push(r(1.05+.273*x(.66)+x(u)*d,e*.54-.273*h(.66)+h(u)*d,i+.02+.047*a/26))}R(f,.006,.001,1,1.45,28)}}for(let t=0;t<26;t++){performance.now()-G>4&&(await N(),G=performance.now());const n=-3.97+.297*t,o=I(n),c=t%2===0?1:-1,l=.8+.86*s(),e=.34+.72*s(),r=.42+.46*s(),i=(a,u,d)=>new y(a*c*l,u*e,d*r).add(o),w=R([o,i(.36,.45,.65),i(.73,.68,.79),i(.91,1,1)],.015,.004,.07,.94,12),f=[16775913,16772043,16762798,15134207][t%4];for(let a=0;a<9;a++){const u=.36+.64*a/8,d=w.getPointAt(u),p=d.clone().add(new y(c*(s()-.3)*.35,.09+.29*s(),.22*s())),b=.07+.87*u,g=b+.23;R([d,d.clone().lerp(p,.64).add(new y(.025,-.029,0)),p],.006,.003,b,g,4),st(p,(.057+.066*s())*(1.27-.6*u),g,f)}}await N();const _=new v.BufferGeometry;for(const[t,n]of Object.entries({position:V,uv:Y,tint:J,params:Q}))_.setAttribute(t,new v.Float32BufferAttribute(n,t==="uv"?2:3));_.setIndex(Z),await N(),_.computeVertexNormals();const et={value:0},rt=new v.ShaderMaterial({side:v.DoubleSide,uniforms:{...window.tidalSun.uniforms,clock:et},vertexShader:window.tidalSun.glsl+`
     uniform float clock;
     attribute vec3 tint,params;
     varying vec2 st;
     varying vec3 tone,N;
     varying float kind,occlusion;
     void main(){
       vec3 q=position;
       float w=sin(clock*1.62-q.y*.52-q.x*.82)+.33*sin(clock*2.63-q.y*.85-q.x*1.48);
       float flex=params.y;
       q+=flex*vec3(.119*w,.052*w+.015*sin(clock*2.7-q.x),-.064*w);
       N=normalMatrix*vec3(normal.x+.17*normal.z*w*flex,normal.y,normal.z);
       st=uv;tone=tint*params.z;kind=params.x;
       float spine=-.565*cos(q.y*1.4088)+.084*q.y;
       occlusion=.48+.49*smoothstep(.06,1.21,abs(q.x-spine)+q.z*.21+.14*q.y*q.y*.08);
       gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);
       tone=daylight(tone,lensUV(gl_Position));
     }`,fragmentShader:`
     varying vec2 st;
     varying vec3 tone,N;
     varying float kind,occlusion;
     void main(){
       vec3 n=normalize(N);
       if(n.z<0.) n=-n;
       vec3 L=normalize(vec3(-.57,.84,.63));
       float s=dot(n,L),u=st.x,v=abs(st.y);
       vec3 c=tone*(.78+.29*s);
       if(kind>.5&&kind<1.5){
         float venation=abs(fract(8.*u-1.47*v+.52*v*v+.16*sin(4.*u))-.5);
         float veins=1.-smoothstep(.0,.091,venation);
         float spec=pow(max(.0,dot(n,normalize(vec3(-.55,.72,1.2)))),26.);
         c=tone*(.61+.29*s+.15*u+.084*veins+.29*max(.0,-s));
         c+=vec3(.02,.06,.06)+vec3(.16,.21,.076)*(.69*exp(-v*49.)+smoothstep(.89,1.,v)*.42+veins*.15);
         c+=vec3(.24,.31,.21)*spec+vec3(.09,.11,.02)*pow(max(0.,1.-n.z),3.);
       }else if(kind>1.5){
         c=tone*(.84+.18*s+.09*u);
       }
       c*=mix(vec3(.74,.84,.96),vec3(1.),occlusion)*occlusion;
       gl_FragColor=vec4(c,1.);
     }`});P.add(new v.Mesh(_,rt));let C=0,j=0;function it(t,n){C===t&&j===n||(C=t,j=n,L.setPixelRatio(Math.min(2,Math.max(1.24,devicePixelRatio||1),Math.sqrt(175e4/(C*j)))),L.setSize(C,j,!1),q.aspect=C/j,q.updateProjectionMatrix())}const A=new y,nt=new y;function lt({pan:t,yaw:n,pitch:o,zoom:c,lift:l,x:e,focus:r},i){return et.value=i,P.rotation.set(o,n,-.086+.036*x(n*2),"YXZ"),P.position.set(e,l,0),A.set(E(t)*r,t,0).applyEuler(P.rotation),P.position.sub(A),q.zoom=c,q.updateProjectionMatrix(),L.render(U,q),[2.23,0,-2.23].map(w=>(A.set(E(w),w,1.47).applyMatrix4(P.matrixWorld).project(q),nt.set(E(w),w+1,1.47).applyMatrix4(P.matrixWorld).project(q),{x:C/2*(1+A.x),y:j/2*(1-A.y),unit:j/2*(nt.y-A.y)}))}return{resize:it,render:lt,rig:P,core:I,prepare:()=>L.compileAsync(U,q)}};

;
window.createLivingBlooms=function(Ht,Pt){"use strict";const w=window.THREE,S=w.Vector3,it=w.Quaternion,ft=w.Matrix4,{sin:z,cos:I,PI:lt}=Math,Q=2*lt,kt=new S(0,0,1),Yt=new S(0,1,0),ut=e=>Math.max(0,Math.min(1,e)),X=e=>{const s=ut(e);return s*s*(3-2*s)},Tt={value:0},Lt=new w.ShaderMaterial({side:w.DoubleSide,uniforms:{...window.tidalSun.uniforms,clock:Tt},vertexShader:window.tidalSun.glsl+`
    uniform float clock;
    attribute vec4 form,curve,pigment;
    attribute vec4 motion;
    varying vec3 tone,n,p;
    varying vec2 st;
    varying float shade,leaf,kind;
    void main(){
      float u=uv.y,v=uv.x*2.-1.;
      // The outer whorl uncurls first as light reaches the sepal.
      float order=abs(curve.w-1.)<.1?curve.x-.56:.31*(form.y-.9);
      float spread=motion.x+sin(3.14159*motion.x)*(.22*order-.088*cos(curve.z));
      float a=form.x;
      float f=5.*v+4.*u+curve.z,g=9.*v-3.*u+curve.z;
      float ruffle=sin(f),ripple=sin(g);
      float flex=.57*sin(clock*2.76+curve.z)+motion.y*(.92+.27*cos(a));
      float wave=sin(3.5*u+curve.z)*.09;
      float arch=sin(3.14159*u);
      vec3 normalAt,pt;
      if(abs(curve.w-1.)<.1){
        // The two sides of a rolled rose blade tuck under adjacent whorls.
        // Differentiate in polar coordinates to light the curl smoothly.
        float outer=curve.x;
        float curl=spread*(.88+.12*outer);
        float t=u*2.43+.21;
        float extent=pow(sin(t),.7);
        float azimuth=a+form.z*v*extent+(1.-u)*.74+.063*flex*u;
        float lip=u*u*u*u,lipD=4.*u*u*u;
        float archD=3.14159*cos(3.14159*u);
        float bulge=outer*pow(max(.0001,u),.71)*(.28+.72*curl);
        float slope=outer*(.13*v+.043*flex-.09*v*v);
        float rim=outer*(.108+.046*ruffle+.029*flex-.13*motion.w);
        float radius=bulge+outer*arch*(.08+.07*v)+slope*u+lip*rim;
        float high=curve.y*(1.+.51*(1.-spread)*outer);
        float frill=.027*ripple+.047*ruffle-.167*v*v+.042*flex*outer;
        float z=u*high+.17*arch+lip*frill+.064*u*wave+.058*v*arch;
        float c=cos(azimuth),s=sin(azimuth);
        pt=vec3(radius*c,radius*s,z);
        vec3 du=vec3(.71*bulge/max(.001,u)+outer*archD*(.08+.07*v)+slope+lipD*rim+.184*lip*outer*cos(f),
          radius*(-.74+.063*flex+form.z*v*1.701*extent*cos(t)/sin(t)),
          high+(.17+.058*v)*archD+lipD*frill+lip*(.188*cos(f)-.081*cos(g)));
        vec3 dv=vec3(outer*(.07*arch+(.13-.18*v)*u+.23*lip*cos(f)),max(.001,radius)*form.z*extent,
          lip*(.243*cos(g)+.235*cos(f)-.334*v)+.058*arch);
        vec3 r=normalize(cross(du,dv));
        normalAt=vec3(c*r.x-s*r.y,s*r.x+c*r.y,r.z);
      }else{
        float polar=curve.x*spread+.073+(1.-spread)*.11+flex*.081-.19*motion.w;
        float bend=mix(.17,curve.y,spread)+flex*.21;
        float halfArc=u*bend*.5;
        float lengthAt=u*form.y*(1.-.21*motion.w)*(1.-.158*halfArc*halfArc);
        float phi=polar+halfArc,tip=phi+halfArc;
        float bladeWidth=pow(max(.001,arch),form.w);
        float width=bladeWidth*(.67+.53*u)*form.z*(.36+.64*spread);
        float across=width*(v+wave)+.073*flex*u*u;
        float groove=sin(curve.z+2.2*u);
        float rib=(.24*v*v-.035*exp(-32.*v*v)+ruffle*.053+ripple*.021)*width;
        rib+=u*u*(.024*ruffle+.019*ripple+.026*flex)*v*v+.062*u*v*groove*bladeWidth;
        float radius=sin(phi)*lengthAt-cos(tip)*rib;
        float z=cos(phi)*lengthAt+sin(tip)*rib;
        float c=cos(a),s=sin(a);
        pt=vec3(c*radius-s*across,s*radius+c*across,z);
        float fold=.48*v+2.24*v*exp(-32.*v*v)+.265*cos(f)+.189*cos(g)+.105*u*groove;
        normalAt=normalize(vec3(-cos(tip)*c+s*fold,-cos(tip)*s-c*fold,sin(tip)));
      }
      vec4 q=instanceMatrix*vec4(pt,1.);
      vec4 pos=modelViewMatrix*q;
      p=pos.xyz;
      n=normalMatrix*mat3(instanceMatrix)*normalAt;
      st=vec2(u,v);tone=pigment.rgb;
      kind=curve.w;leaf=1.-step(.1,abs(kind-5.));
      shade=pigment.a*(.24+.76*smoothstep(.01,1.38,q.z))*(1.-motion.z*mix(.58,1.,u));
      gl_Position=projectionMatrix*pos;
      shade*=.957+.145*sunPath(lensUV(gl_Position));
    }`,fragmentShader:`
    varying vec3 tone,n,p;
    varying vec2 st;
    varying float shade,leaf,kind;
    void main(){
      vec3 N=normalize(n),V=normalize(-p);
      if(dot(N,V)<0.)N=-N;
      vec3 sun=normalize(vec3(-.52,.85,.73));
      float d=dot(N,sun);
      float edge=clamp(1.-dot(N,V),0.,1.);
      float highlight=max(0.,dot(N,normalize(sun+V)));
      float u=st.x,v=abs(st.y);
      float rim=smoothstep(.91,1.,v)+smoothstep(.94,1.,u);
      float rib=exp(-v*v*460.);
      float striae=v*(1.+.23*sin(u*3.))-.23*u;
      float veins=sin(39.*striae)+.5*sin(91.*striae)+.33*sin(160.*striae);
      vec3 c;
      if(leaf>.5){
        float venule=pow(abs(sin(22.*u-5.*v)),14.);
        c=tone*(.50+.48*d+.18*u+.05*venule)+vec3(.052,.094,.047);
        c+=vec3(.14,.19,.068)*(.7*rim+rib+.28*venule+pow(highlight,24.));
      }else{
        // Soft transmission into the back of a petal and warm pollen
        // bounce in the throat. Thin margins transmit more daylight.
        float back=max(-d,0.);
        float light=.686+.398*max(d,0.)+.126*N.y+.161*back;
        float tip=smoothstep(.42,1.,u);
        float heart=1.-smoothstep(.02,.63,u);
        vec3 base=mix(tone,vec3(1.,.94,.915),tip*.233);
        if(abs(kind-1.)<.1){
          light=.853+.231*d+.049*N.y+.062*back;
          base=mix(base*vec3(1.01,.92,.96),vec3(1.,.943,.884),.25*tip);
        }
        base*=mix(vec3(1.),vec3(.87,.55,.54),heart);
        if(kind<.5){
          base=mix(base,vec3(.92,.81,.31),heart*(1.-v)*.76);
          float spot=sin(35.*u+10.*v)*cos(28.*v-16.*u);
          base*=1.-.23*smoothstep(.7,.91,spot)*heart;
        }
        c=base*light*(1.+veins*.019+rib*.077);
        c+=vec3(.98,.86,.79)*(.08*pow(highlight,15.)+.19*pow(edge,3.)+.115*rim);
        c+=tone*back*.109;
        c+=vec3(.078,.061,.038)*tip*pow(max(.0,-N.x),2.);
        c*=1.-.091*pow(1.-v,4.)*(1.-tip);
        c*=.67+.33*smoothstep(.0,.55,u);
      }
      c*=shade;
      c=mix(c,1.-.19*exp(-max(c-.81,vec3(0.))*5.26),step(vec3(.81),c));
      gl_FragColor=vec4(c,1.);
    }`}),Wt=e=>new w.ShaderMaterial({side:w.DoubleSide,vertexShader:`
    attribute vec3 pigment;
    varying vec3 tone,n;
    varying float depth;
    void main(){
      vec3 q,nn;
      ${e?`
       vec3 base=instanceMatrix[0].xyz,bow=instanceMatrix[1].xyz,end=instanceMatrix[2].xyz;
       float t=uv.y;
       vec3 a=mix(base,bow,t),b=mix(bow,end,t);
       vec3 axis=normalize(b-a);
       vec3 side=normalize(cross(vec3(0.,1.,0.),axis));
       nn=side*cos(6.2831853*uv.x)+cross(axis,side)*sin(6.2831853*uv.x);
       q=mix(a,b,t)+nn*(.023-.011*t)*instanceMatrix[3].w;
      `:`
       q=(instanceMatrix*vec4(position,1.)).xyz;
       mat3 m=mat3(instanceMatrix);
       nn=m*(normal/vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2])));
      `}
      n=normalMatrix*nn;depth=q.z;tone=pigment;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);
    }`,fragmentShader:`
    varying vec3 tone,n;
    varying float depth;
    void main(){
      vec3 N=normalize(n);
      float d=dot(N,normalize(vec3(-.5,.9,.6)));
      vec3 c=tone*(.75+.34*d)+.18*pow(max(0.,N.z*.82+N.y*.56),6.);
      gl_FragColor=vec4(c*(.15+.85*smoothstep(.0,1.,depth)),1.);
    }`}),Ot=Wt(!0),Xt=Wt(!1);function dt(e,s,n,r){const h=new w.InstancedMesh(e,s,n);for(const[m,c]of Object.entries(r))e.setAttribute(m,new w.InstancedBufferAttribute(new Float32Array(n*c),c));return h.instanceMatrix.setUsage(w.DynamicDrawUsage),h.frustumCulled=!1,h.count=0,Ht.add(h),h}function _t(e,s,n){const r=dt(new w.PlaneGeometry(1,1,e,s),Lt,n,{form:4,curve:4,pigment:4,motion:4});return r.geometry.attributes.motion.setUsage(w.DynamicDrawUsage),r}const mt=_t(9,12,2070),pt=_t(6,7,2040),ht=dt(new w.PlaneGeometry(1,1,6,9),Ot,160,{pigment:3}),St=dt(new w.SphereGeometry(1,6,4),Xt,1750,{pigment:3}),At=dt(new w.CylinderGeometry(.68,1,1,5,1,!0),Xt,1220,{pigment:3}),xt=[mt,pt,ht,St,At];for(const e of xt)e.offsets=[0,0,0];const Ct=e=>[(e>>16)/255,(e>>8&255)/255,(e&255)/255],Vt=[];let U,O;function qt(e,s){const n=U.get(e).pigment;return n.push(...Ct(s)),n.length/3-1}function tt(e,s,n,r,h,m,c,f,t,u){const l=U.get(O);return l.form.push(e,s,n,r),l.curve.push(h,m,c,f),l.pigment.push(...Ct(t),u),l.form.length/4-1}const N=0,d=1,P=2,Y=3,Nt=4,Rt=5,vt=6,Z=7,Gt=[[17,[d,16738170],[d,16749478],[d,16746355],[d,16762811]],[19,[P,7447295],[N,16775138],[P,5474788],[d,8960767],[P,11653631]],[17,[Nt,13146863],[Z,14927615],[Nt,9987793],[Z,16774143]],[14,[N,16776165],[N,16775130],[N,16317439]],[15,[N,16750724],[d,16763317],[Z,16776173]],[19,[Y,16764196],[vt,16772495],[Y,16774348],[Y,16760098]],[17,[d,16426889],[Z,16776170],[d,16765354]],[14,[N,16732810],[N,16747944],[N,16758741]],[19,[Y,16750254],[d,16617373],[vt,16775410],[Y,16761803],[d,16760507]],[16,[N,14282751],[N,16448767],[d,15726591]],[18,[d,16758937],[Nt,12157415],[d,16772568]],[18,[d,16221086],[P,8829439],[Z,16644607],[d,16756421]]],et=[];let Dt=[],bt;function a(){return bt=bt*16807%2147483647,bt/2147483647}function $t(e,s){const[n,...r]=Gt[e],h=e%3,m=s-n,c=m>=0,f=m>=9,t=m-9,u=Math.floor(t/3),l=t%3,[o,p]=r[(f?u+e:s)%r.length],M=z(.61+u*1.53+l*4.12+e*1.91),g=f?u*2.39996+e*1.63+(l-1)*.167+.089*M:c?m*Q/9+e*1.28+.29*(a()-.5):s*2.39996+e*2.1+(a()-.5)*.27,A=f?.99+.076*l+.147*I(2.6*u+e)+.128*M:c?.757+.262*a():.927*Math.sqrt((s+.18)/n),k=(1-h)*2.23,D=Pt(k),y=a()*Q,T=[.24,-.38,.411][h],F=A*I(g)*1.245,W=A*z(g)*.982+T*F,C=f?1.21+.21*z(1.83*u+e)-.051*l-.161*M:c?1.179+a()*.39:1.19+.61*(1-A*A*1.04)+.219*(a()-.5),st=[e===1?.381:.453,.367,.346,.36,.402,0,.38,.39][o]*(.852+.257*a())*(f?.466-.068*l-.068*M:c?.594:s===0?1.2:1.069-.197*A),$=Pt(k+.47*W-.24-a()*.29);O=c?pt:mt;const wt=qt(ht,a()>.45?8627269:5015611),at=[];for(let i=0;i<(f?0:c?1:2);i++){const b=g+(i===0?.57:-.84)+.47*(a()-.5),q=tt(0,1,.14+a()*.135,.84,1.43,1.07,a()*Q,Rt,[6789431,4622395,8694823,4757819][(s+i)%4],.84+.16*a());at.push({id:q,a:b,u:.451+.081*i+.055*a(),size:.39+.275*a()})}const nt=U.get(O).form.length/4;function x(i,b,q,J,rt,B,jt,Ft){for(let K=0;K<i;K++){const ct=Q*K/i+y+jt+.12*(a()-.5);tt(ct,b*(.91+.17*a()),q*(.89+.17*a()),J,rt+(o===d?.04:.16)*(a()-.5),B+(o===d?.091:.24)*(a()-.5),a()*Q,o,p,Ft*(.94+.12*a()))}}if(o===N)x(3,1.19,.305,.95,.64,1.98,0,1),x(3,1.15,.36,.87,.48,1.76,1.04,1.07),e===7&&!f&&(x(3,.97,.318,.86,.325,1.79,.201,1.02),x(3,.84,.346,.78,.196,1.58,1.22,1.029));else if(o===d)x(6,1,.746,.45,1.04,.243,0,1.02),c||x(6,.92,.752,.41,.839,.542,.52,1.02),x(5,.88,.9,.41,.684,.673,1.04,1),c||x(5,.81,.828,.42,.499,.734,1.76,.978),x(4,.74,1.02,.48,.349,.756,2.15,.946),c||x(3,.71,1.34,.52,.219,.761,2.95,.893),x(3,.68,1.48,.61,.098,.737,3.63,.846),c||x(2,.665,1.96,.59,.041,.709,4.16,.77);else if(o===Y)x(f?10:14,1,f?.244:.19,.51,1.34,.72,0,.99),f||x(11,.84,.194,.52,1.05,.52,.25,1.04);else if(o===P)x(4,1.008,.548,.54,1.1,.792,0,1.04);else if(o===vt)x(3,1.14,.511,.57,1.2,-.96,0,.989),x(3,1.066,.492,.58,1.04,-.743,1.047,1.036);else if(o===Z){const i=.21*z(y);for(let b=0;b<3;b++)tt(i+lt/2+Q*b/3,.957,.374,.65,1.26,.61,y+b,o,p,.94);for(const b of[.18,lt-.18])tt(i+b,1.059,.62,.55,.97,.88,y+b,o,p,1.04);tt(i-lt/2,.546,.232,.68,.129,1.627,y,o,15230104,1.09)}else x(4,1.06,.39,.8,1.14,1.04,0,1.02),x(4,.99,.38,.66,.78,1.14,.78,1.04);const zt=U.get(O).form.length/4,L=[];function v(i,b,q,J=1,rt=1){const B=new ft().makeScale(b*J,b,b*rt).setPosition(i);L.push({mesh:St,id:qt(St,q),m:B})}const j=o===Y?.255:o===P?.118:.15;o!==d&&v(new S(0,0,.035),j,16756237,1,.75);const G=o===d?0:f?3:o===Y?14:o===P?5:o===N?6:o===Z?2:8;for(let i=0;i<G;i++){const b=Q*i/G+y;if(o===Y){const K=i*2.4,ct=.212*Math.sqrt(i/G);v(new S(ct*I(K),ct*z(K),.225-ct*.38),.041,a()<.4?16768339:14121490);continue}const q=o===N,J=(q?.215:o===P?.093:.172)*(.84+.39*a()),rt=(q?.647:o===P?.221:.373)*(.78+.3*a()),B=new S(I(b)*J,z(b)*J,rt),jt=new it().setFromUnitVectors(Yt,B.clone().normalize()),Ft=new ft().compose(B.clone().multiplyScalar(.5),jt,new S(.014,B.length(),.014));L.push({mesh:At,id:qt(At,16772269),m:Ft}),v(B,q?.029:.028,q?11295758:i%2?16767829:16757268,q?1.67:1,1.21)}const Mt=.016+.112*a()+.081*ut(.52-.353*W)+.072*A+(f?.043*l:0),Ut=U.get(O),Et=[];for(let i=nt;i<zt;i++){const b=Ut.form[i*4],q=o===d?Ut.curve[i*4]:Ut.form[i*4+1]*.76;Et.push(new S(I(b)*q,z(b)*q,0))}U.heads.push({probes:Et,stem:wt,root:$,baseY:k,port:h,begin:nt,end:zt,leaves:at,parts:L,x:F,y:W,z:C,scale:st,phase:y,ox:D.x,blades:O,center:new S,rotation:new it,cup:o===d?.427:o===vt?.46:.129,delay:Mt,leanX:F*(f?.67:.789)+.58*(a()-.5),leanY:W*.831+.552*(a()-.5)+.06,dx:0,dy:0})}function Jt(e){if(Vt[e])return Vt[e];U=new Map;for(const n of xt)U.set(n,n===mt||n===pt?{form:[],curve:[],pigment:[]}:{pigment:[]});U.heads=[],bt=9731+437*e;for(let n=0;n<Gt[e][0]+30;n++)$t(e,n);const s=U.heads;for(let n=0;n<6;n++)for(let r=0;r<s.length;r++)for(let h=r+1;h<s.length;h++){const m=s[r],c=s[h],f=m.x-c.x,t=m.y-c.y,u=m.z-c.z,l=f*f+t*t+1.85*u*u,o=(m.scale+c.scale)*.914;if(l>=o*o)continue;const p=.321*(o/Math.max(.001,Math.sqrt(l))-1);m.x+=p*f,c.x-=p*f,m.y+=p*t,c.y-=p*t,m.z+=.94*p*u,c.z-=.94*p*u}return Vt[e]=U}function Kt(e){et.length=0;for(const s of xt)s.count=0;for(let s=0;s<3;s++){const n=Jt(e[s]*3+s);for(const r of n.heads)e[s]!==Dt[s]&&(r.dx=r.dy=0),et.push(r);for(const[r,h]of n){r.offsets[s]=r.count;const m=r.geometry.attributes;for(const c of Object.keys(h)){const f=m[c];f.array.set(h[c],r.count*f.itemSize),f.needsUpdate=!0}r.count+=h.pigment.length/m.pigment.itemSize}}Dt=e.slice()}const E=new S,_=new S,gt=new S,Bt=new S,ot=new S,It=new it,H=new it,yt=new ft,R=new ft,te=[],Qt=new S(-.52,.81,.87).normalize();let Zt=0;function ee(e,s,n,r,h,m){s.some((t,u)=>t!==Dt[u])&&Kt(s);const c=Math.min(.09,Math.max(0,e-Zt));Zt=e,Tt.value=e;const f=h?.map(({x:t,y:u,unit:l})=>{if(!r||l<=0)return null;const o=(r.x-t)/l,p=(u-r.y)/l;return o*o+p*p<2.98?{x:o,y:p}:null});for(const t of et){const{x:u,y:l,z:o,baseY:p,phase:M,root:g,ox:A}=t,k=ut((n[t.port]-t.delay)/(1-t.delay)),D=X(k*1.485),y=X((k-.165)/.835)*(.877+.123*m[t.port]),T=t.blades,F=T.offsets[t.port],W=T.geometry.attributes.motion,C=e*1.62-(l+p)*.52-u*.82,V=z(C)+.33*z(e*2.63-(l+p)*.85-u*1.48),st=V*(.144+.03*I(M))+.019*z(e*3.2+M),$=f?.[t.port];let wt=0,at=0;if($){const v=u-$.x,j=l-$.y,G=Math.hypot(v,j),Mt=.666*X(1-G/.989)/Math.max(.045,G);wt=v*Mt,at=j*Mt}const nt=e===0?1:1-Math.exp(-c*($?8.6:5.3));t.dx+=(wt-t.dx)*nt,t.dy+=(at-t.dy)*nt;const x=A+u+st+t.dx,zt=l+.044*V+.038*z(e*2.4+M)+t.dy;_.set(x,p+zt,o-.074*V-.18*(t.dx*t.dx+t.dy*t.dy)),E.set(A+.38*u+.19*I(M),p-.27+.36*l+.13*z(M),o*.57),_.lerp(E,1-D),E.lerp(g,1-D),_.lerp(E,1-D),_.z+=.004,E.z+=.002,R.makeBasis(g,E,_),R.elements[15]=Math.min(1,t.scale*3.25)*X(k*8),ht.setMatrixAt(ht.offsets[t.port]+t.stem,R);for(const v of t.leaves){const j=v.u;Bt.copy(g).multiplyScalar((1-j)*(1-j)).addScaledVector(E,2*j*(1-j)).addScaledVector(_,j*j);const G=v.a+.15*V;H.setFromAxisAngle(kt,G),H.multiply(It.setFromAxisAngle(Yt,.023+.134*z(M+e*1.52))),R.compose(Bt,H,ot.setScalar(.001+v.size*X((k-.114)*1.84))),T.setMatrixAt(F+v.id,R),W.setXYZW(F+v.id,D,V,0,0)}gt.set(t.leanX+.24*V+1.24*t.dx,t.leanY+.16*z(2.03*e+M)+1.32*t.dy,1).normalize(),H.setFromUnitVectors(kt,gt),H.multiply(It.setFromAxisAngle(kt,.117*V+.071*z(e*1.8+M)));const L=.001+t.scale*(.97+.03*m[t.port])*X((k-.079)*1.19);t.center.copy(_).addScaledVector(gt,L*t.cup),t.rotation.copy(H),t.radius=L,t.open=y,t.wind=V,yt.compose(_,H,ot.setScalar(L));for(let v=t.begin;v<t.end;v++)T.setMatrixAt(F+v,yt);yt.scale(ot.setScalar(.36+y*.64));for(const v of t.parts)v.mesh.setMatrixAt(v.mesh.offsets[t.port]+v.id,R.multiplyMatrices(yt,v.m))}for(const t of et){const u=t.blades.offsets[t.port],{motion:l}=t.blades.geometry.attributes,o=te;let p=0;if(t.radius>.032)for(const g of et){if(t===g||g.radius<.031)continue;const A=ot.subVectors(g.center,t.center),k=A.lengthSq(),D=t.radius+g.radius+.19;if(k>2.83)continue;const y=A.dot(Qt);y<-.121-t.radius||k-y*y>D*D||(o[p++]=g)}const M=t.probes;for(let g=t.begin;g<t.end;g++){const A=gt.copy(M[g-t.begin]).applyQuaternion(t.rotation).multiplyScalar(t.radius).add(t.center);let k=0,D=0;for(let y=0;y<p;y++){const T=o[y],F=ot.subVectors(T.center,A),W=F.lengthSq(),C=T.radius,V=F.dot(Qt),st=W-V*V;k+=Math.max(0,1-st/(C*C*1.28+.045))*X((V+.09)*3.8)*ut(1.37-V*.9),D=Math.max(D,X(1-W/(C*C+.018)))}l.setXYZW(u+g,t.open,t.wind,Math.min(.42,k*.32),D)}}for(const t of xt)t.instanceMatrix.needsUpdate=!0;for(const t of[mt,pt])t.geometry.attributes.motion.needsUpdate=!0}return{update:ee}};

;
window.createFlatVine=function(ne){"use strict";const Y=document.createElement("canvas"),e=Y.getContext("2d");Y.setAttribute("aria-hidden","true"),ne.append(Y);const{sin:b,cos:k,PI:Z}=Math,B=o=>(o=Math.min(1,Math.max(0,o)),o*o*(3-2*o)),ee=["rprprrprpr","hblhbhlhbl","vowvowvovo","lwlwllwlll","rofpofrofr","dtgdtdgtgd","prporprpor","ffpffpffff","raqparpqap","iiwiwiwiwi","pvpprvppvr","hbporhpbor"],K=[[-1.13,-.29,.072],[-.98,-.18,.098],[-.91,.01,.125],[-.7,.49,.085],[-.49,.61,.129],[-.25,.81,.083],[.14,.57,.112],[.59,.47,.104],[.9,.16,.092],[1.06,-.56,.08],[.86,-.5,.129],[.55,-.82,.107],[.28,-.69,.173],[-.27,-.76,.113],[-.55,-.53,.159],[-.74,-.2,.174],[-.29,-.4,.235],[.044,-.46,.227],[.49,-.34,.295],[.65,.04,.23],[-.51,.159,.26],[.26,.26,.285],[-.175,.354,.249],[-.072,-.052,.353]],te=[];for(let o=0;o<7;o++)for(let r=0;r<3;r++){const n=o*2.39996+.82+r*.159,i=.855+.112*r+.102*k(2.47*o);te.push([1.052*k(n)*i,.794*b(n)*i,.143-r*.021])}K.unshift(...te),K.splice(-2,0,[.41,.06,.163],[-.21,-.224,.146],[.055,.562,.155],[-.429,.409,.173]);const oe={a:["daisy","#af4669","#ff9db1","#ffefed"],q:["tulip","#be9e75","#fff5eb","#ffffff"],g:["daisy","#b46b18","#ffcb31","#fff3b3"],r:["rose","#ae475f","#f695ad","#ffe6e6"],p:["rose","#b76274","#f5bdc6","#fff4e9"],b:["rose","#41588f","#91baf4","#e1f6ff"],w:["rose","#a59985","#f3ebe1","#fffef6"],l:["lily","#a39965","#f4edd1","#ffffff"],i:["lily","#6389af","#bce4fc","#ffffff"],f:["double","#b23f67","#f48ca7","#fff3ee"],o:["orchid","#ad7192","#fff2fa","#ffffff"],v:["star","#5c3476","#b28ade","#eee5ff"],h:["star","#3c6494","#8cbfdf","#e4f4ff"],t:["tulip","#ba823a","#ffe095","#fff8da"],d:["daisy","#bd9664","#fff3dc","#ffffff"]},_={};function ie(o){if(_[o])return _[o];const[r,n,i,T]=oe[o],v=[];function l(){const s=document.createElement("canvas"),f=s.getContext("2d");return s.width=s.height=232,f.translate(116,116),f.scale(103,103),v.push(s),f}let t=l();const w=t.createRadialGradient(0,.09,.3,0,.09,1.03);w.addColorStop(0,"#210e2480"),w.addColorStop(1,"#18082700"),t.fillStyle=w,t.fillRect(-1.1,-1.1,2.2,2.2);const A=r==="rose",x=["lily","double","star"].includes(r);({rose:[8,7,6,5,4],lily:[6],double:[6,5],orchid:[5],star:[5],tulip:[3],daisy:[15,11]})[r].forEach((s,f)=>{f===1&&(t=l());const c=A?1-f*.19:1-f*.29;for(let a=0;a<s;a++){t.save(),t.rotate(a*Z*2/s+f*.64+.043*b(a*7.1));const u=c*(.94+.058*b(5*a+3*f));t.scale(u*(r==="daisy"?.36:x?.73:1),u);const y=t.createLinearGradient(.08,0,-.22,-.99);y.addColorStop(0,n),y.addColorStop(.58,i),y.addColorStop(1,T),t.beginPath(),t.moveTo(0,.03),t.bezierCurveTo(-.32,-.17,-.8,x?-.56:-.97,0,-1),t.bezierCurveTo(.55,x?-.61:-1.05,.61,-.31,0,.03),t.fillStyle=y,t.fill(),t.strokeStyle="#fffdf86b",t.lineWidth=.013,t.stroke(),t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(.13,-.5,0,-.96),t.quadraticCurveTo(-.12,-.42,0,0),t.fillStyle="#fffdf52e",t.fill(),t.restore()}}),v.length<2&&(t=l()),t.scale(A?.34:1,A?.34:1);for(let s=0;s<13;s++){const f=s*2.4,c=(x?.29:.19)*Math.sqrt(s/13),a=c*k(f),u=c*b(f);t.beginPath(),t.moveTo(0,0),t.lineTo(a,u),t.strokeStyle="#fff1b6",t.lineWidth=.018,t.stroke(),t.beginPath(),t.ellipse(a,u,.043,.061,f,0,Z*2),t.fillStyle=s%2?"#c77a28":"#ffe69b",t.fill()}return _[o]=v}function fe(o,r,n,i){const[T,v]=ie(o),l=r*(.32+.68*n),t=r*(.26+.74*B(n*.99));e.drawImage(T,-l,-l,2*l,2*l),e.rotate(.4*(1-n)-.096*i),e.drawImage(v,-t,-t,2*t,2*t)}const le=["#2b674a","#49773e","#5e9144","#87a94f"],Q=(o,r,n)=>b(o*1.62+n*.52-r*.82)+.33*b(o*2.63+n*.85-r*1.48);function D(o,r,n,i,T){i<.01||(e.save(),e.translate(o,r),e.rotate(n),e.scale(i,i),e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(-.29,-.26,-.14,-.63,.16,-1),e.bezierCurveTo(.11,-.77,.43,-.28,0,0),e.fillStyle=le[T],e.fill(),e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(.028,-.6,.16,-1),e.bezierCurveTo(.11,-.77,.43,-.28,0,0),e.fillStyle="#173e324d",e.fill(),e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(.028,-.6,.16,-1),e.lineWidth=.019,e.strokeStyle="#d8e89094",e.stroke(),e.restore())}function ae(o,r,n,i){e.save(),e.translate(o,r),e.rotate(n),e.beginPath(),e.ellipse(0,-.041,.034,.064,0,0,2*Z),e.fillStyle=i,e.fill(),D(-.012,.014,-.54,.085,1),D(.008,.016,.26,.075,2),e.restore()}function ce(o,r,n,i,T){const{x:v,y:l,unit:t}=r[1];e.save(),e.translate(v,l),e.scale(t,t);const[w,A,x]=r.map(a=>[(a.x-v)/t,(a.y-l+.09*a.unit)/t]),F=Q(o,0,-3.5),s=[[x[0]-.52,Math.max(x[1]+2.5,(n-l)/t+.3),-.48,-1.17],[...x,.6,-.88],[...A,-.48,-.88],[...w,.46,-.82],[w[0]-.72+.115*F,w[1]-1.26+.046*F,-.38,.13]];for(let a=0;a<s.length-1;a++){const[u,y,j,H]=s[a],[P,M,p,q]=s[a+1],L=.049*Q(o,(u+P)/2,(y+M)/2),G=u+j+L,h=y+H,N=P-p+L,J=M-q;e.beginPath(),e.moveTo(u,y),e.bezierCurveTo(G,h,N,J,P,M),e.lineWidth=.062-.013*a,e.strokeStyle="#244f36",e.stroke(),e.lineWidth*=.57,e.strokeStyle="#739142",e.stroke();for(let d=0;d<12;d++){const g=.082+d*.075+.026*b(a*4+d*7.1),W=1-g,O=(C,S,R,I)=>W*W*W*C+3*W*W*g*S+3*W*g*g*R+g*g*g*I,X=O(u,G,N,P),m=O(y,h,J,M),E=Q(o,X,m),V=(d+a)%2?1:-1,U=.47+.18*b(d*3.7+a);if(D(X,m,V*(1.03+.57*k(d*6.8+a))+.18*E,U,(d+a)%4),d%3===2){const C=X+V*(.51+.17*b(a+d))+.07*E,S=m-.28+.115*k(a*5+d);e.beginPath(),e.moveTo(X,m),e.quadraticCurveTo(C,m+.15,C,S),e.strokeStyle="#648741",e.lineWidth=.012,e.stroke(),D((X+3*C)/4,(m*3+S+.3)/4,V*1.21+.13*E,.22,2);const R=Math.max(0,2-a),I=ee[i[R]*3+R][d%10];D(C,S,-V*.62+.2*E,.16,3);const z=B((T[R]-.164-.019*d)*1.62);z<.78&&ae(C,S,.38*E,"#b1c26b"),d!==2&&z>0&&(e.save(),e.translate(C,S),fe(I,.139*z,z,E),e.restore())}}}const[f,c]=s[s.length-1];e.beginPath(),e.moveTo(f,c),e.bezierCurveTo(f-.43,c+.15,f-.13,c+.51,f-.025,c+.31),e.bezierCurveTo(f+.04,c+.17,f-.17,c+.18,f-.112,c+.267),e.lineWidth=.012,e.strokeStyle="#82a348",e.stroke(),e.restore()}const de=Array.from({length:K.length*3},()=>({x:0,y:0}));let $=0;function he(o,r,n,i,T,v,l){if(!(v>0&&l>0))return;const t=Math.min(devicePixelRatio||1,2,Math.sqrt(2e6/(v*l))),w=Math.round(v*t),A=Math.round(l*t);if((Y.width!==w||Y.height!==A)&&(Y.width=w,Y.height=A),e.setTransform(t,0,0,t,0,0),e.clearRect(0,0,v,l),!T[1]?.unit)return;e.lineCap="round",ce(o,T,l,r,n);const x=o>$?1-Math.exp(-9*(o-$)):1;$=o,T.forEach(({x:F,y:s,unit:f},c)=>{if(f<=0||s+1.4*f<0||s-1.4*f>l)return;e.save(),e.translate(F,s),e.scale(f*1.23,f*1.23);const a=[],u=r[c]*3+c,y=.28*b(u*2.7+.5),j=c===1?-1:1;K.forEach(([H,P,M],p)=>{const q=2.4*p+.71*u,L=.142+.073*k(q)+.092*P+(p<21?.112:.018),G=(n[c]-L)/(1-L),h=B(G*1.467),N=B((G-.166)*1.2);if(h<1e-4)return;const J=j*(H*k(y)-P*b(y))+.043*k(q),d=P*k(y)+H*b(y)+.051*b(q),g=Q(o,J+(F-T[1].x)/f,d+(c-1)*2.23),W=i?J-(i.x-F)/(f*1.23):0,O=i?d-(i.y-s)/(f*1.23):0,X=i?.52*B(1-Math.hypot(W,O)/.74):0,m=de[c*K.length+p];m.x+=(W*X-m.x)*x,m.y+=(O*X-m.y)*x;const E=J+(.118-.23*M)*g+m.x,V=d+.036*g+m.y,U=E*.5+.19*b(q),C=.09+(V-.09)*.5+.15,S=h*U,R=.09+(C-.09)*h,I=(1-h)*S+h*((1-h)*U+h*E),z=(1-h)*R+h*((1-h)*C+h*V);e.beginPath(),e.moveTo(0,.09),e.quadraticCurveTo(S,R,I,z),e.strokeStyle=p%2?"#638944":"#436932",e.lineWidth=.009+.029*M,e.stroke();const re=Math.atan2(I,.09-z)+.15*g,se=ee[u][(p+6)%10];D(.42*S+.49*I,.0081+.42*R+.49*z,re+(p%2?.77:-.72),h*(.31+.096*k(q)),p%4),p%4===0&&h>.1&&N<.45&&ae(I,z,re,oe[se][1]),a.push({X:I,Y:z,rot:.62*b(q)+.18*g,s:1.393*M*B((G-.08)*1.22),key:se,wind:g,open:N})});for(const{X:H,Y:P,rot:M,s:p,key:q,wind:L,open:G}of a)p>.001&&(e.save(),e.translate(H,P),e.rotate(M),e.scale(1,.93),fe(q,p,G,L),e.restore());e.restore()})}return{update:he}};

;
(()=>{"use strict";const $=document.querySelector("#showcase"),ft=window.localeCode||"zh-CN",z=window.flowerCatalog;if(!$||!z?.length)return;const l=t=>$.querySelector(t),F=z.length,v=matchMedia("(prefers-reduced-motion: reduce)"),f=(t,e,s,a)=>({"zh-CN":t,"zh-TW":e,en:s,ja:a})[ft]||t,Z=f("花束展廊","花束展廊","Showcase","花のギャラリー"),At=f("全部花束","全部花束","All bouquets","すべての花束"),St=f("组合花礼","組合花禮","Build a trio","3束セット"),pt=f("查看花束","查看花束","Details","花束を見る"),qt=f("加入花袋","加入花袋","Add to bag","バッグに追加"),It=f("自动轮播","自動輪播","Autoplay","自動再生"),Pt=f("暂停轮播","暫停輪播","Pause","一時停止"),Nt=f("上一束","上一束","Previous bouquet","前の花束"),Tt=f("下一束","下一束","Next bouquet","次の花束"),ht=f("收藏","收藏","Save","お気に入り"),A=t=>'<svg aria-hidden="true"><use href="#'+t+'"/></svg>',Yt=t=>(ft==="zh-CN"?"¥":"CN¥")+t.price,tt=t=>String(t).padStart(2,"0"),Bt=t=>(t%F+F)%F;let p=0,W=!v.matches,o=null,et=!1,st=!1;const mt=3460;let at=mt;const jt=f("今日花信","今日花信","In season","今日の花便り"),Ft=f("全景","全景","Overview","全体"),vt=f("特写","特寫","Close-up","拡大");$.innerHTML=`
 <div class="s-lock"><div class="s-world" role="region" aria-label="${Z}">
  <div class="s-sky" aria-hidden="true"></div>
  <div class="s-air" aria-hidden="true">${Array.from({length:40},(t,e)=>`<i style="left:${e*47%101}%;top:${e*e*11%100}%;animation-delay:-${e*1.53}s"></i>`).join("")}</div>
  <div class="s-track"><canvas aria-hidden="true"></canvas>
   ${z.map((t,e)=>`<button class="s-flower" aria-label="${t.title}" data-pos="${e}"></button>`).join("")}
  </div>
  <div class="s-bank" aria-hidden="true"></div>
  <div class="s-tendril" aria-hidden="true"></div>
  <nav class="s-nav" aria-label="${Z}"><a href="#catalog" aria-current="true">${Z}</a><a href="#collection">${At}</a><a href="#trio">${St}</a></nav>
  <div class="s-caption">
   <div class="s-kicker">${A("flower")} ${jt} <i></i> <span></span></div>
   <div class="s-name"><h2 class="s-title"><button class="s-see"></button></h2>
    <p class="s-stems"></p>
    <p class="s-copy"></p>
   </div>
   <div class="s-order"><button class="s-add">${A("bag")} ${qt} <b></b></button>
    <button class="s-save s-round" data-act="like" aria-label="${ht}">${A("heart")}</button>
    <button class="s-details">${pt} ${A("arr")}</button>
   </div>
   <div class="s-rail">
    <button class="s-prev s-round" aria-label="${Nt}">${A("arr")}</button>
    <button class="s-next s-round" aria-label="${Tt}">${A("arr")}</button>
    <div class="s-index"><strong>01</strong><div class="s-dots">${z.map((t,e)=>`<button data-dot="${e}" aria-label="${t.title}"></button>`).join("")}</div><small>${tt(F)}</small></div>
    <button class="s-play"><i></i></button>
   </div>
  </div>
  <button class="s-mode">${A("fullscreen")}<span></span></button>
 </div></div>`;const b=l(".s-world"),w=l(".s-track"),R=[...w.querySelectorAll(".s-flower")],Xt=[...l(".s-dots").children],k=l(".s-play"),Dt=document.querySelector(".scene"),c={name:l(".s-see"),num:l(".s-index strong"),save:l(".s-save"),body:l(".s-copy"),flowers:l(".s-stems"),price:l(".s-add b"),tag:l(".s-kicker span")},H=t=>Math.min(1,Math.max(0,t)),G=(t,e,s)=>{const a=H((s-t)/(e-t));return a*a*(3-2*a)};let M,h,m,nt=0,P=0,L=null,N=0,bt=0,O=0,d,V,X,_=null,wt=!1,T=!1,gt=!1,it=!0;const Y=[0,0,0],y=[.56,.52,.475];let ot=0,rt=0,J=0,lt=0;const yt=l("canvas"),xt=document.querySelector("#drawer"),Mt=(t,e)=>({pan:e?(1-t%3)*2.23:0,focus:e?1:0,zoom:e?1.648:.858,yaw:e?[-.34,.38,-.41][t%3]:-.26,pitch:e?[-.115,.055,.135][t%3]:-.123,x:e?.726:.713,lift:e?-.21:-.41,light:[0,1,2].map(s=>+(s===t%3))});let C=Mt(0,!1);function $t(){M=b.clientHeight,h=w.clientWidth,m=w.clientHeight;const t=b.clientWidth;window.tidalSun.uniforms.solarLens.value.set([w.offsetLeft/t,w.offsetTop/M,h/t,m/M]),d&&d.resize(h,m),zt(),g()}function kt(t){const e=z[t],s=!c.name.textContent;if(c.name.textContent=e.title,c.name.setAttribute("aria-label",pt+" · "+e.title),c.num.textContent=tt(t+1),c.tag.textContent="Nº "+tt(t+1),c.body.textContent=e.description,c.flowers.textContent=e.flowers,c.save.dataset.id=e.id,c.save.setAttribute("aria-pressed",String(window.favoriteIds().has(e.id))),c.save.setAttribute("aria-label",ht+" "+e.title),c.price.textContent=Yt(e),Xt.forEach((a,i)=>a.setAttribute("aria-current",String(t===i))),R.forEach((a,i)=>{a.setAttribute("aria-current",String(t===i)),a.tabIndex=t===i?0:-1}),!(s||v.matches))for(const[a,i]of[c.tag,c.num,c.price,c.name,c.flowers,c.body].entries())i.getAnimations().forEach(x=>x.cancel()),i.animate([{opacity:.04,transform:"translateY(12px)"},{opacity:1,transform:"translateY(0)"}],{duration:455,delay:25*a,easing:"cubic-bezier(.2,.68,.17,1)",fill:"backwards"})}function Wt(t){R.forEach((e,s)=>e.hidden=Math.floor(s/3)!==t)}function B(t,e=!0,s=!0){const a=Bt(t);it=!1,a!==p&&(at=!e&&!s?4520:mt,N=0,p=a,kt(a)),gt=s,l(".s-mode span").textContent=s?Ft:vt,l(".s-mode use").setAttribute("href",s?"#exit":"#fullscreen");const i=Math.floor(a/3),x=Y.some(u=>u!==i);L={start:O,from:C,to:Mt(a,s),dest:i,change:x,buds:y.slice(),sets:Y.slice(),lead:a%3,duration:v.matches?0:x?e?1.82:2.08:e?.93:1.31},g()}function Rt(){if(v.matches&&y.fill(1),!L)return;const{start:t,from:e,to:s,dest:a,duration:i,change:x,buds:u,sets:K,lead:D}=L,q=i&&!v.matches?H((O-t)/i):1,j=.5-.5*Math.cos(q*Math.PI),Q=(n,I)=>n+(I-n)*j,r={};for(const n of["yaw","pitch","pan","zoom","lift","x","focus"])r[n]=Q(e[n],s[n]);r.light=e.light.map((n,I)=>Q(n,s.light[I]));const E=4*j*(1-j);if(x){r.yaw+=((e.yaw>0?1:-1)*1.13-r.yaw)*E,r.pitch-=.105*E,r.zoom+=(1.03-r.zoom)*E,r.pan*=1-.47*E,r.lift-=E*.11,r.focus*=1-.54*E;for(let n=0;n<3;n++){const I=H((q-.174*((n+3-D)%3))/.652);if(K[n]===a){y[n]=u[n]+(1-u[n])*j;continue}const U=.28*u[n];I<U?y[n]=u[n]*(1-G(0,U,I)):(Y[n]=a,y[n]=H((I-U)/(1-U)))}}else r.zoom-=.17*E*Math.abs(s.pan-e.pan)/2.23,r.pitch+=.052*E;C=r,q===1&&(L=null,C=s,x&&y.fill(1))}async function ct(){if(!wt){wt=!0;try{d=await window.createClimbingGarden(yt),d&&(d.resize(h,m),V=window.createLivingBlooms(d.rig,d.core),await d.prepare())}catch(t){console.warn("Switching to 2D flowers",t),d=null}d||Lt(),P=0,b.classList.add("s-ready"),g()}}function Ht(t){const e=1-Math.exp(-5*t);J+=(ot-J)*e,lt+=(rt-lt)*e;const s=v.matches?0:O,a={...C};v.matches||(a.yaw+=.093*Math.sin(.95*s)+.145*J+(o?.pan?o.dx/h*.65:0),a.pitch+=.029*Math.sin(.77*s)+.06*lt,a.zoom*=1+.032*Math.sin(1.24*s)),m<M*.85?(a.zoom*=Math.min(.81,1.122*h/m),a.lift-=.572,a.x=.033-.11*J-Math.sin(a.yaw)*1.31):(a.zoom*=Math.min(1,.82*h/m),a.x=(a.x-.6)*1.25*h/(m*a.zoom/7.798)-1.21*Math.sin(a.yaw));const x=v.matches||o?.pan||!et?null:_;d?(V.update(s,Y,y,x,X,a.light),X=d.render(a,s)):(X=Gt(a),V.update(s,Y,y,x,X,h,m));for(let u=0;u<3;u++){const K=3*Y[u]+u,D=R[K],q=X[u],j=a.light[u];if(D.hidden)for(let r=u;r<F;r+=3)R[r].hidden=r!==K;const Q=q.unit*2.16/580;D.style.transform="translate3d("+q.x+"px,"+q.y+"px,0) rotate("+(-2-2*Math.sin(a.yaw))+"deg) scale("+Q+")",D.style.zIndex=j>.5?3:1}}function Lt(){d=null,b.classList.add("s-flat"),V=window.createFlatVine(w)}function Gt(t){const e=m*t.zoom/7.06,s=i=>-.565*Math.cos(i*Math.PI/2.23)+.084*i,a=h*.5+(m<M*.85?0:1.25*h*(C.x-.6));return[2.23,0,-2.23].map(i=>({x:a+e*(s(i)-t.focus*s(t.pan)),y:m*.5+e*(t.pan-t.lift-i),unit:e}))}function Ot(t){nt=0;const e=P?Math.min(.055,Math.max(0,(t-P)*.001)):0;if(P=t,!(!T||document.hidden||xt.open)){if(!b.classList.contains("s-ready")){ct();return}if(O+=e,!L?.change)for(let s=0;s<3;s++)y[s]=Math.min(1,y[s]+e/1.55);if(Ct()&&(N+=e*1e3,k.style.setProperty("--elapsed",Math.min(1,N/at)),it&&!L&&N>(p?1960:1210)&&B(p,!1),!L&&N>=at)){const s=(p+1)%3===0;B(p+1,!1,!s),it=s}Rt(),Ht(e),(L||Ct()||!v.matches)&&g()}}function Ct(){return W&&et&&!st&&!o&&Math.abs($.getBoundingClientRect().top)<3}function g(){nt||(nt=requestAnimationFrame(Ot))}function S(t){W=t,N=0,k.setAttribute("aria-pressed",String(t)),k.title=t?Pt:It,k.setAttribute("aria-label",k.title),l(".s-title").setAttribute("aria-live",t?"off":"polite"),k.style.setProperty("--elapsed",0),t&&g()}function dt(t){S(!1),B(t)}$.addEventListener("click",t=>{const e=t.target.closest("button");if(e){if(e===k){S(!W);return}if(!(e.matches("[data-pos]")&&performance.now()<bt)){if(e.matches(".s-prev,.s-next"))return dt(p+(e.matches(".s-next")?1:-1));if(e.matches("[data-dot]"))return dt(+e.dataset.dot);if(S(!1),e.matches(".s-mode"))return B(p,!0,!gt);if(e.matches("[data-pos]")&&+e.dataset.pos!==p)return B(+e.dataset.pos);e.matches(".s-add")&&window.addBouquet(z[p].id)&&!v.matches&&e.animate([{scale:"1"},{scale:".96"},{scale:"1"}],320),e.matches(".s-see,.s-details,[data-pos]")&&window.showFlower(z[p].id)}}}),$.addEventListener("keydown",t=>{(t.key==="ArrowLeft"||t.key==="ArrowRight")&&(t.preventDefault(),dt(p+(t.key==="ArrowLeft"?-1:1)))});const Et=l(".s-caption");Et.addEventListener("pointerenter",t=>{t.pointerType==="mouse"&&t.target.matches(".s-order,.s-see")&&(st=!0)},!0),Et.addEventListener("pointerleave",t=>{t.target.matches(".s-order,.s-see")&&(st=!1,g())},!0),$.addEventListener("focusin",t=>{t.target.matches(":focus-visible")&&t.target!==k&&S(!1)}),b.addEventListener("pointermove",t=>{if(t.pointerType==="mouse"){if(t.target.closest(".s-track")){const e=w.getBoundingClientRect();_={x:(t.clientX-e.left)*h/e.width,y:(t.clientY-e.top)*m/e.height}}else _=null;ot=t.clientX/innerWidth*2-1,rt=t.clientY/M*2-1}}),b.addEventListener("pointerleave",()=>{ot=rt=0,_=null}),w.addEventListener("pointerdown",t=>{t.button!==0||o||(o={x:t.clientX,y:t.clientY,id:t.pointerId,dx:0})}),w.addEventListener("pointermove",t=>{!o||o.id!==t.pointerId||(o.dx=t.clientX-o.x,!o.pan&&Math.abs(o.dx)>Math.max(7,Math.abs(t.clientY-o.y))&&(w.setPointerCapture(t.pointerId),S(!1),o.pan=!0))});function Vt(t){if(t.type==="lostpointercapture"&&t.target!==w||!o||t.pointerId!==o.id)return;const e=o;o=null,e.pan?(bt=performance.now()+180,C={...C,yaw:C.yaw+e.dx/h*.65},B(p+(Math.abs(e.dx)>32&&t.type==="pointerup"?-Math.sign(e.dx):0))):g()}["pointerup","pointercancel","lostpointercapture"].forEach(t=>w.addEventListener(t,Vt));function zt(){const t=$.getBoundingClientRect(),e=Math.max(0,t.top);et=e<.1*M&&t.bottom>M*.7;const s=G(.04,.61,.61-e/M);T=s>0&&t.bottom>0,b.style.opacity=s,b.style.visibility=T?"visible":"hidden",b.inert=s<.5||!T,Dt.style.setProperty("--dive",G(0,.62,s)),b.style.setProperty("--entry",G(.26,.98,s)),b.classList.toggle("on-stage",T),T&&g()}let ut=0;window.addEventListener("resize",$t,{passive:!0}),window.addEventListener("scroll",()=>{ut||(ut=requestAnimationFrame(()=>{ut=0,zt()}))},{passive:!0}),v.addEventListener("change",()=>{v.matches&&S(!1),g()}),document.addEventListener("visibilitychange",()=>{P=performance.now(),g()}),yt.addEventListener("webglcontextlost",t=>{t.preventDefault(),d&&Lt(),g()}),xt.addEventListener("close",()=>{P=performance.now(),g()}),l(".s-mode span").textContent=vt,Wt(0),kt(0),$t(),S(W),"requestIdleCallback"in window?requestIdleCallback(ct,{timeout:600}):setTimeout(ct,240)})();

;
(()=>{"use strict";const c=document.querySelector("#trio");if(!c)return;const E={"zh-CN":{title:"自由组花",prompt:"任选三款花束，再点一次即可移除。",full:"已选三款，点选其他花束可依次替换。",shuffle:"换一组",clear:"清空",add:"加入花袋",done:"已加入花袋",remove:"移除",choose:"选择花束",more:e=>"再选 "+e+" 束",total:"合计",set:"已选花束",failed:"未能加入，请检查花袋后重试。"},"zh-TW":{title:"自由組花",prompt:"任選三款花束，再點一次即可移除。",full:"已選三款，點選其他花束可依序替換。",shuffle:"換一組",clear:"清空",add:"加入花袋",done:"已加入花袋",remove:"移除",choose:"選擇花束",more:e=>"再選 "+e+" 束",total:"合計",set:"已選花束",failed:"尚未加入，請檢查花袋後重試。"},en:{title:"Create a",prompt:"Choose three bouquets. Tap again to remove one.",full:"Your trio is ready. Pick another bouquet to swap one.",shuffle:"Shuffle",clear:"Clear",add:"Add to bag",done:"Added to bag",remove:"Remove",choose:"Choose a bouquet",more:e=>"Pick "+e+" more",total:"Total",set:"Selected bouquets",failed:"Please check your bag and try again."},ja:{title:"花束を選ぶ",prompt:"お好きな花束を3つ選び、もう一度押すと外せます。",full:"別の花束を選ぶと順番に入れ替わります。",shuffle:"おまかせ",clear:"クリア",add:"カートに追加",done:"追加しました",remove:"外す",choose:"花束を選ぶ",more:e=>"あと"+e+"束選ぶ",total:"合計",set:"選んだ花束",failed:"カートの中身を確認して再度お試しください。"}},C=e=>'<svg aria-hidden="true"><use href="#'+e+'"/></svg>',N=e=>"assets/b"+e+".webp",n=e=>c.querySelector(".tr-"+e),z=matchMedia("(prefers-reduced-motion: reduce)");let h,x,v,o,k,y=!1,a=[13,14,15],u=0;const L="tidalbloom.v2.trio";try{const e=JSON.parse(sessionStorage.getItem(L)),t=e?.slots;Array.isArray(t)&&t.length===3&&t.every(r=>r===null||Number.isInteger(r)&&r>=13&&r<=24)&&new Set(t.filter(Boolean)).size===t.filter(Boolean).length&&[0,1,2].includes(e.cursor)&&(!t.includes(null)||t[e.cursor]===null)&&(a=t,u=e.cursor)}catch{}const S=e=>(v==="zh-CN"?"¥":"CN¥")+e.toLocaleString("en-US");c.setAttribute("aria-labelledby","tr-heading"),c.innerHTML=`
    <div class="tr-wrap">
      <div class="tr-intro">
        <h2 id="tr-heading"><span class="tr-title"></span> <em lang="en">Trio</em></h2>
        <p class="tr-prompt"></p>
      </div>
      <div class="tr-preview" role="group">
        ${[0,1,2].map(e=>`<button type="button" class="tr-slot tr-s${e}" data-place="${e}">
          <span class="tr-float"></span>
          <span class="tr-label">
            <span class="tr-number" aria-hidden="true">0${e+1}</span>
            <span class="tr-name"></span>
            <span class="tr-cross">${C("close")}</span>
          </span>
        </button>`).join("")}
      </div>
      <div class="tr-selector">
        <div class="tr-grid" role="group"></div>
        <div class="tr-controls">
          <span class="tr-meter" aria-live="polite"></span>
          <button type="button" class="tr-shuffle"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h2.7c5.8 0 6.9 12 12.5 12H21m-3-3 3 3-3 3M3 18h2.7c1.6 0 2.7-1.3 4-3.1M14 9c1.4-2 2.6-3 4.2-3H21m-3-3 3 3-3 3"/></svg><span class="tr-shuffletext"></span></button>
          <button type="button" class="tr-clear"></button>
        </div>
        <div class="tr-checkout">
          <div aria-live="polite" aria-atomic="true"><span class="tr-total"></span> <strong class="tr-price"></strong></div>
          <button type="button" class="tr-add">${C("bag")}<span class="tr-action"></span></button>
        </div>
        <span class="tr-note" role="status"></span>
      </div>
    </div>`;const A=Array.from(c.querySelectorAll(".tr-slot")),b=n("grid"),M=new WeakMap;function O(e,t,r){const s=e.querySelector(".tr-float"),l=s.lastElementChild,d=t?String(t.id):"";if(e.dataset.photo===d)return;e.dataset.photo=d;const i=l&&!z.matches&&s.animate,m=document.createElement("span");m.className="tr-print",M.set(s,m);const T=()=>{if(M.get(s)!==m)return;s.append(m);const p=m.animate([{opacity:0,transform:"scale(1.045)"},{opacity:1,transform:"scale(1)"}],{duration:610,delay:r,fill:"backwards",easing:"cubic-bezier(.22,.68,.25,1)"});p.onfinish=p.oncancel=()=>l.remove()};if(t){const p=document.createElement("img");p.alt="",p.draggable=!1,p.loading=i?"eager":"lazy",i&&(p.onload=p.onerror=T),p.src=t.image,m.append(p)}else m.innerHTML=C("close");i?t||T():s.replaceChildren(m)}const f=(e=0)=>{try{sessionStorage.setItem(L,JSON.stringify({slots:a,cursor:u}))}catch{}const t=a.filter(Boolean),r=t.length;n("prompt").textContent=r===3?o.full:o.prompt,n("price").textContent=S(t.reduce((s,l)=>s+x.get(l).price,0)),n("meter").textContent=o.set+"   "+r+" / 3",n("clear").disabled=!r,n("action").textContent=y?o.done:r===3?o.add:o.more(3-r),n("add").disabled=r<3,[...b.children].forEach((s,l)=>{const d=h[l].id,i=a.includes(d);s.setAttribute("aria-pressed",String(i)),s.querySelector(".tr-tick").textContent=i?a.indexOf(d)+1:""}),a.forEach((s,l)=>{const d=A[l],i=x.get(s);d.classList.toggle("tr-empty",!i),d.classList.toggle("tr-next",u===l&&!i),d.setAttribute("aria-label",i?o.remove+" "+i.title:o.choose+" "+(l+1)),d.querySelector(".tr-name").textContent=i?i.title:o.choose,O(d,i,l*e)})};function w(){if(h=(window.flowerCatalog||[]).filter(e=>e.id>=13&&e.id<=24),h.length!==12){c.hidden=!0;return}c.hidden=!1,x=new Map(h.map(e=>[e.id,e])),v=window.localeCode||document.documentElement.lang,o=E[v]||E["zh-CN"],c.dataset.lang=v;for(const e of["title","total","clear"])n(e).textContent=o[e];n("shuffletext").textContent=o.shuffle,n("preview").setAttribute("aria-label",o.set),b.setAttribute("aria-label",o.choose),b.replaceChildren(...h.map(e=>{const t=document.createElement("button");return t.type="button",t.dataset.bloom=e.id,t.title=e.title+" · "+S(e.price),t.setAttribute("aria-label",t.title),t.innerHTML=`<span class="tr-tile"><img loading="lazy" alt="" draggable="false" src="${N(e.id)}">
        <span class="tr-tick" aria-hidden="true"></span></span>
        <span class="tr-unit">${S(e.price)}</span>`,t})),y=!1,n("note").textContent="",f()}function g(){clearTimeout(k),y=!1,n("note").textContent=""}function q(e){g(),a[e]=null,u=e,f()}b.addEventListener("click",e=>{const t=e.target.closest("[data-bloom]");if(!t)return;const r=Number(t.dataset.bloom),s=a.indexOf(r);if(s!==-1)return q(s);g();const l=u;a[l]=r,u=a.includes(null)?a.indexOf(null):(l+1)%3,f()}),A.forEach((e,t)=>e.addEventListener("click",()=>{if(a[t])return q(t);u=t,f(),b.querySelector("[aria-pressed=false]")?.focus()})),n("clear").addEventListener("click",()=>{g(),a=[null,null,null],u=0,f()}),n("shuffle").addEventListener("click",()=>{g();const e=h.map(t=>t.id).filter(t=>!a.includes(t));a=a.map(()=>e.splice(Math.floor(Math.random()*e.length),1)[0]),u=0,f(80)}),n("add").addEventListener("click",()=>{if(a.every(Boolean)){if(window.addTrio?.([...a])!==!0){n("note").textContent=o.failed;return}a=[null,null,null],u=0,y=!0,n("note").textContent="",f(60),k=setTimeout(()=>{g(),f()},1800)}}),w(),"IntersectionObserver"in window?new IntersectionObserver(([t])=>c.classList.toggle("tr-visible",t.isIntersecting)).observe(c):c.classList.add("tr-visible"),new MutationObserver(w).observe(document.documentElement,{attributes:!0,attributeFilter:["lang"]}),window.addEventListener("localechange",w),c.hidden&&window.addEventListener("load",w,{once:!0})})();

;
(()=>{"use strict";const{sin:l,cos:F,atan2:te,hypot:oe,PI:X}=Math,Z=2*X,se={650:[656,389,.43,1.16,648,335,689,347,681,387,642,426,596,379,618,361],849:[850,429,.21,.56,768,348,798,261,824,305,918,231,943,291,873,367],885:[892,414,.49,.95,870,374,909,363,934,408,916,454,885,457,838,429],1021:[1038,424,.51,.85,977,317,1046,339,1105,331,1133,400,1111,466,1026,508,913,482,918,393],172:[160,454,.36,.67,90,466,120,412,188,390,257,424,266,519,192,555],68:[69,546,.42,1.23,13,518,49,487,80,489,134,530,97,560,24,558],325:[329,454,.42,1.21,266,440,296,394,320,405,346,391,377,400,397,440,375,458,353,475,296,477],497:[495,482,.57,.86,390,420,453,388,487,382,544,387,592,413,535,512,445,531,362,509],1091:[1102,623,.43,.66,1049,550,1111,538,1179,588,1189,653,1143,732,1089,717,1004,678,1012,604],145:[143,741,.5,.92,54,663,100,604,156,638,218,617,279,738,249,793,147,809,90,842,47,755],340:[337,649,.24,.58,15],1010:[1012,807,.41,.7,10],856:[853,860,.5,.91,793,820,816,783,879,788,930,781,951,837,900,935,813,954,776,905],916:[912,695,.58,.91,842,634,908,593,952,597,1001,666,973,742,942,764,846,721],542:[542,616,.45,.7,9],477:[488,763,.54,.82,385,701,432,624,506,644,543,702,583,793,532,849,468,850,400,811],748:[750,808,.51,1.27,705,779,769,771,799,810,773,851,711,833],701:[700,624,.44,.84,547,482,713,438,862,547,829,633,699,760,602,540],831:[831,732,.41,1.31,781,671,810,652,843,661,881,676,901,703,900,741,893,770,869,794,839,810,811,804,773,782,754,742,759,699],372:[371,798,.45,1.32,12],416:[405,635,.42,1.06,354,644,374,597,402,551,454,545,476,612,442,646,391,675],988:[1006,581,.49,1.05,939,541,977,478,1011,525,1053,551,1036,624,975,625]};function ne(s){const[z,m,r,d,...i]=se[s.cx]||[s.cx,s.cy,.27,.62,8],p=[];if(i.length===1){const n=Math.min(s.texture.width,s.texture.height)*.42;for(let h=0;h<i[0];h++)p.push([Z*h/i[0],n])}else{for(let n=0;n<i.length;n+=2){const h=i[n]-z,x=i[n+1]-m;p.push([te(x,h),oe(h,x)])}p.sort((n,h)=>n[0]-h[0])}return{cx:z,cy:m,depth:r,flex:d,rim:p}}function ae(s){let m=8,r=8,d=0;for(const n of s){const{width:h,height:x}=n.texture;m+h+8>2048&&(r+=d+16,d=0,m=8),n.u=m,n.v=r,m+=h+16,d=Math.max(x,d)}const i=document.createElement("canvas");i.width=2048,i.height=r+d+8;const p=i.getContext("2d");for(const n of s)p.drawImage(n.texture,n.u,n.v);return i}const N=`
 vec4 project(vec2 xy){
   return vec4((xy-627.)*vec2(1.,-1.)/689.7,0.,1.);
 }
`;function re(s,z,m,r){const d=ae(z),i=new s.CanvasTexture(d);i.flipY=!1,i.premultiplyAlpha=!0;const p=[],n=[],h=[],x=[],I=[];function U(e,a,t,c,M,y,g,j,C,u){const f=p.length/3;return p.push(a,t,c),n.push((e.u+Math.max(-1,Math.min(e.texture.width+1,a-e.x)))/d.width,(e.v+Math.max(-1,Math.min(e.texture.height+1,t-e.y)))/d.height),h.push(g,j,C,u),x.push(M,y,e.slot,e.reach||0),f}function _(e,a){I.push(e-a-1,e-a,e,e-a-1,e,e-1)}for(const e of z){if(!e.reach){const u=e.side?22:1;for(let f=0;f<=u;f++)for(let o=0;o<=u;o++){const b=e.x+e.texture.width*o/u,S=e.y+e.texture.height*f/u,P=Math.min(1,Math.abs(b-425)/165),G=U(e,b,S,e.side?26*l(X*P):0,425,984,P,(S-984)/80,e.side||0,0);o&&f&&_(G,u+1)}continue}const{cx:a,cy:t,depth:c,flex:M,rim:y}=ne(e),g=y.length,j=16,C=10;for(let u=0;u<g;u++){const[f,o]=y[u],b=y[(u+g-1)%g],S=y[(u+1)%g],P=(f-b[0]+Z)%Z,G=(S[0]-f+Z)%Z;for(let q=0;q<=C;q++){const A=q*2/C-1,O=f+.5*A*(A<0?P:G),Y=o+.5*A*A*((A<0?b:S)[1]-o),W=F(O),k=l(O),L=(W>0?e.x+e.texture.width+2-a:e.x-2-a)/W,R=(k>0?e.y+e.texture.height+2-t:e.y-2-t)/k,H=Math.min(Math.abs(W)<1e-6?1/0:L,Math.abs(k)<1e-6?1/0:R),V=2.4*u+e.phase;for(let D=0;D<=j;D++){const B=D/j*H,E=Math.min(1.08,B/Y),J=Y*(c*E*(.6+.4*E)+.11*l(X*E)+.105*A*A*E*E),K=U(e,a+B*W,t+B*k,J,a,t,E,A,V,M);D&&q&&_(K,j+1)}}}}const v=new s.BufferGeometry;for(const[e,a,t]of[["position",p,3],["uv",n,2],["rib",h,4],["center",x,4]])v.setAttribute(e,new s.Float32BufferAttribute(a,t));v.setIndex(I);const w=new s.ShaderMaterial({uniforms:{clock:m,wind:r,atlas:{value:i}},transparent:!0,premultipliedAlpha:!0,side:s.DoubleSide,depthWrite:!1,depthTest:!1,vertexShader:N+`
     attribute vec4 rib,center;
     uniform float clock;
     uniform vec4 wind[32];
     varying vec2 st;
     varying float light;
     void main(){
       st=uv;light=1.;
       float u=rib.x,v=rib.y,p=rib.z;
       vec4 air=wind[int(center.z)];
       vec3 pos=position-vec3(center.xy,0.);
       if(center.w>0.){
         // Cup and twist each petal around the local radial and transverse
         // axes. Only the free ends respond to the higher-frequency eddies.
         float freeEdge=u*u*(1.-v*v);
         float f=clock*(7.8+1.7*cos(p))-2.65*u+p;
         float tremor=air.w*(.72*sin(f)+.28*sin(1.72*f+.6*p));
         float len=max(.001,length(pos.xy));
         vec2 ray=pos.xy/len;
         vec2 across=vec2(-ray.y,ray.x);
         float open=freeEdge*rib.w*(.036*air.x*ray.x+.05*air.z+.074*tremor);
         float twist=freeEdge*rib.w*(.042*tremor+.018*air.x*across.x+.022*cos(f));
         float r=len*cos(open)-pos.z*sin(open);
         float z=len*sin(open)+pos.z*cos(open);
         pos=vec3(ray*r+across*(z*sin(twist)),z*cos(twist));
         // The flower nods about its receptacle, slightly behind the centre.
         // A long branch bends most at the top and stays rooted below.
         float tall=smoothstep(13.,21.,center.w);
         float lever=mix(1.,smoothstep(-75.,110.,-pos.y),tall);
         float yaw=air.x*(.046+.0025*center.w)*(.65+.35*lever);
         float pitch=.055*air.z;
         pos.z+=center.w*(.72+.86*tall)*lever;
         pos.xz=mat2(cos(yaw),-sin(yaw),sin(yaw),cos(yaw))*pos.xz;
         pos.yz=mat2(cos(pitch),-sin(pitch),sin(pitch),cos(pitch))*pos.yz;
         float lean=air.y*(.018+.052*tall)*lever;
         pos.xy=mat2(cos(lean),sin(lean),-sin(lean),cos(lean))*pos.xy;
         // Retain the photographed albedo. Relight areas where the petal
         // normal turns towards the soft light on the upper left.
         light+=u*(.047*yaw-.084*pitch)+.30*open*dot(ray,vec2(.6,.8))+.24*twist;
       }else if(p!=0.){
         float wave=.68*air.x+.32*air.y;
         float fold=sin(3.4*clock-3.1*u+1.6*p);
         float tilt=.28*wave+.14*fold;
         pos.x+=u*(5.*wave+pos.z*tilt);
         pos.y+=u*(6.*p*wave+3.6*fold)+pos.z*.09*air.z;
         light+=u*(.078*tilt+.026*sin(5.*u+clock*3.+2.*v));
       }
       gl_Position=project(center.xy+pos.xy);
     }`,fragmentShader:`
     uniform sampler2D atlas;
     varying vec2 st;
     varying float light;
     void main(){
       vec4 c=texture2D(atlas,st);
       gl_FragColor=vec4(c.rgb*light,c.a);
     }`});return w.forceSinglePass=!0,new s.Mesh(v,w)}function ie(s){const r=new s.BufferGeometry,d=[],i=260*15,p=new s.BufferAttribute(new Float32Array(i*3),3).setUsage(s.DynamicDrawUsage),n=new s.BufferAttribute(new Float32Array(i*4),4).setUsage(s.DynamicDrawUsage),h=new s.BufferAttribute(new Float32Array(i*3),3);for(let v=0,w=0;v<4;v++)for(let e=0;e<=64;e++)for(let a=0;a<=14;a++,w++)h.setXYZ(w,e/64,a*2/14-1,v<2?0:1),a&&e&&d.push(w-14-2,w-14-1,w,w-14-2,w,w-1);r.setIndex(d),r.setAttribute("position",p),r.setAttribute("sheen",n),r.setAttribute("stitch",h);const x=new s.ShaderMaterial({vertexShader:N+`
     attribute vec4 sheen;
     attribute vec3 stitch;
     varying vec3 thread;
     varying vec4 gleam;
     void main(){
       thread=stitch;
       gleam=sheen;
       gl_Position=project(position.xy);
     }`,fragmentShader:`
     varying vec3 thread;
     varying vec4 gleam;
     void main(){
       float u=thread.x,v=thread.y,cord=thread.z;
       float end=1.-(1.-cord)*.049*(v+1.);
       float coverage=smoothstep(.026,.092,u)*(1.-smoothstep(end-.005,end,u));
       // A broad pearly reflection rolls over the transverse folds. The
       // narrow selvage and the weft catch light at different angles.
       float wrap=gleam.x;
       float shine=pow(max(0.,gleam.y),13.);
       float yarn=sin(72.*v+sin(24.*u))+sin(61.*v-7.*u);
       float weave=.007*sin(u*733.+v*9.)+.006*yarn+.015*sin(9.*v+u*7.);
       float hem=smoothstep(.8,.9,abs(v));
       float back=gleam.z;
       vec3 satin=mix(vec3(.685,.415,.45),vec3(.978,.852,.865),wrap);
       satin+=vec3(.067,.105,.10)*shine+weave+.061*hem;
       satin-=vec3(.05,.086,.079)*back;
       satin+=.047*exp(-pow(abs(abs(v)-.845)*22.,2.));
       vec3 pearl=mix(vec3(.775,.657,.63),vec3(1.,.991,.94),.78*wrap+.23*shine);
       vec3 color=mix(satin,pearl,cord);
       color*=mix(.86,1.,smoothstep(.05,.23,u));
       gl_FragColor=vec4(color,coverage);
     }`,transparent:!0,side:s.DoubleSide,depthWrite:!1,depthTest:!1});x.forceSinglePass=!0;const I=new s.Mesh(r,x),U=new s.Mesh(r,new s.ShaderMaterial({vertexShader:N+`
     attribute vec3 stitch;
     attribute vec4 sheen;
     varying float ink;
     void main(){
       vec2 xy=position.xy;
       float height=max(2.,position.z);
       xy+=vec2(2.,3.)+height*vec2(.1,.18)+vec2(sqrt(max(0.,1.-sheen.w*sheen.w)),sheen.w)*stitch.y*6.;
       ink=.19*(1.-.42*stitch.z)*(1.-smoothstep(0.,1.,abs(stitch.y)));
       ink*=smoothstep(.1,.32,stitch.x)*(1.-smoothstep(1160.,1194.,xy.y));
       gl_Position=project(xy);
     }`,fragmentShader:"varying float ink;void main(){gl_FragColor=vec4(.33,.15,.11,ink);}",transparent:!0,side:s.DoubleSide,depthWrite:!1,depthTest:!1}));U.material.forceSinglePass=!0;function _(v,w){let e=0;for(let a=0;a<4;a++){const t=a%2===1,c=a>=2,M=t?1:-1,y=(c?t?199:249:t?322:237)/64,g=(t?.065:0)+(c?0:.045);let j=425,C=984,u=c?24:18;for(let f=0;f<=64;f++){const o=f/64,b=w(v-g-o*(c?.27:.38)),S=5.9*o-3.6*v+M*.93,P=l(S+.6*l(v*1.64-2.8*o)),G=l(10.9*o-5.2*v+.56*M+b),A=(c?t?1.04-1.37*o:-.65+1.6*o*o:t?1.39-1.11*l(1.98*o):-.83+1.49*l(1.88*o))+(.09+.5*o)*b+.43*o*P+.19*o*o*G+.16*l(8.3*o+M)*l(X*o),O=.34*F(5.7*o-.9)+o*(.22*P+.19*l(S-.9)+.17*b),Y=.24*M+.83*l(7.9*o-1.91*v+M)+.5*o*G+.25*b,W=F(A),k=l(A),L=F(O),R=l(O);f&&(j+=y*k*L,C+=y*W*L,u+=y*R);const H=c?3.1:17.6*(.31+.69*Math.min(1,4*o));for(let V=0;V<=14;V++,e++){const D=2*V/14-1,B=c?1.42*D:Y+.245*D+.13*l(X*D+o*4),E=F(B),J=l(B),K=c?H*D:H*D*F((B+Y)*.5),Q=c?0:H*D*l((B+Y)*.5);p.setXYZ(e,j+W*K-k*R*Q,C-k*K-W*R*Q,u+L*Q);const T=-W*J-k*R*E,ee=k*J-W*R*E,$=L*E,ce=.44+.55*(.83*$-.37*T-.42*ee),le=$*.927-.355*T-.126*ee;n.setXYZW(e,ce,le,.5-.5*$,-k)}}}p.needsUpdate=n.needsUpdate=!0}return{mesh:I,shade:U,update:_}}window.createPetalScene=(s,z,m)=>{const r=window.THREE;if(!r||!window.WebGL2RenderingContext)return;const d=document.createElement("canvas"),i=d.getContext("webgl2",{alpha:!0,antialias:!0,depth:!1,preserveDrawingBuffer:!0,powerPreference:"low-power"});if(!i)return;const p=new r.WebGLRenderer({canvas:d,context:i,alpha:!0}),n=new r.Scene,h=new r.Camera,x=Array.from({length:32},()=>new r.Vector4),I={value:0},U={value:x},_=z.length,v=[{x:0,y:0,slot:0,texture:s}];z.forEach((t,c)=>{t.slot=c,v.push(t)});for(const[t,c]of[[m.left,-1],[m.right,1],[m.knot,0]])v.push({...t,slot:_,side:c});const w=re(r,v,I,U),e=ie(r);for(const t of[w,e.shade,e.mesh])t.frustumCulled=!1,t.renderOrder=n.children.length,n.add(t);function a(t,c){I.value=t;for(let g=0;g<z.length;g++){const{cx:j,phase:C,reach:u}=z[g],f=c(j),o=.11-u*.003+.033*F(C),b=window.meadowWind(t-o,f),S=window.meadowWind(t-o-.17,f),P=1.6*(b-S)+.32*l(2.7*t+C);x[g].set(b,S,P,.31+.74*Math.abs(b)+.25*Math.abs(P))}const M=c(425),y=g=>window.meadowWind(g,M);x[_].set(y(t),y(t-.15),l(2.7*t),0),e.update(t,y),p.render(n,h)}return{canvas:d,draw:a,resize:t=>p.setSize(t,t,!1)}}})();

;
(()=>{"use strict";const{sin:c,cos:y,PI:B}=Math,O=1254;function P(t,i){const e=document.createElement("canvas");return e.width=t,e.height=i,e.getContext("2d")}function S(t,i,e,n,L,a,o=0){const r=P(n,L),d=new Path2D(a);return r.translate(-i,-e),o&&"filter"in r?(r.filter="blur("+o+"px)",r.fill(d),r.filter="none",r.globalCompositeOperation="source-in"):r.clip(d),r.drawImage(t,0,0),{x:i,y:e,path:d,texture:r.canvas}}function G(t){const i=[];function e(L,a,o,r,d,b,w,C){const k=S(t,r,d,b,w,C,a<400?.7:1.65);i.push({...k,cx:L,cy:a,reach:o,phase:i.length*2.4})}e(307,389,10,184,327,220,120,"M190 390L260 328L322 348L330 366Q354 345 375 366Q389 371 393 397L379 415L306 439L252 419Z"),e(650,384,20,590,325,139,135,"M635 363Q631 331 649 332Q663 332 668 357Q684 336 692 345Q700 364 682 391L696 397L708 409L692 407L664 405L672 445L667 448L655 420Q617 440 625 394Q592 398 595 375Q601 370 614 370Q617 354 635 363Z"),e(849,357,22,748,197,215,324,"M828 258L854 255L873 212L942 202L962 287L948 319L926 334L900 335L872 327L871 372L856 387Q862 411 823 417L831 447L815 437L799 420Q779 413 766 399Q751 379 766 351Q770 317 799 308Q777 298 796 276Q788 244 815 245Z"),e(885,426,8,819,334,125,173,"M849 397Q864 370 877 365Q912 346 919 390L936 432L916 489L865 482L830 445Z"),e(1021,406,14,900,289,275,246,"M915 394L914 363Q911 348 949 322L958 295L1115 302L1155 386L1129 427L1097 425L1125 476L1095 529L1048 509L1010 510Q968 495 931 516Q896 484 923 441L938 428Z"),e(1160,478,21,1080,362,174,249,"M1144 391L1254 372V606L1191 604L1145 560L1109 544L1091 578L1086 570L1100 539L1094 510L1102 477L1091 462L1104 466L1116 440L1103 425L1138 411Z"),e(172,476,13,43,356,247,255,"M51 468L139 370L215 382Q266 397 269 449L265 481Q285 548 247 559L236 583L184 586L107 531L81 489Z"),e(68,543,21,0,469,187,241,"M0 473L86 476L104 518L147 525L172 565L152 586L183 616L143 666L52 703L0 630Z"),e(325,456,14,251,382,160,183,"M304 433Q283 385 314 401Q331 384 343 401Q365 382 357 420Q399 375 384 433Q409 435 381 462L358 472L380 474L401 487L388 493L349 486L368 550L356 554L339 530Q308 538 330 490L298 483L279 496L289 469L265 468L291 457L263 451L266 438Z"),e(497,471,12,349,363,254,196,"M457 403Q471 367 505 387Q523 379 548 389L549 399Q601 382 592 429Q588 469 546 484L538 536L456 551L396 538L354 499L397 469L422 469Q382 449 390 405Q420 380 457 403Z"),e(1091,639,12,989,526,233,229,"M1023 549Q1063 519 1100 537L1152 552L1208 603L1211 711L1148 745L1090 746L1017 704Q981 663 1011 608Z"),e(145,718,11,18,588,276,300,"M19 696L70 691Q29 617 85 632Q117 566 168 634L188 628Q239 593 221 684Q302 715 279 759L260 765Q290 813 192 807L172 864L74 880L24 820Z"),e(340,652,6,221,537,226,242,"M248 592L295 602L267 552L321 575L365 541L410 585L439 702L367 737L300 768L275 725L224 692L232 624Z"),e(1010,804,8,931,708,206,183,"M976 746Q998 711 1035 724L1096 761L1116 824L1084 843L1073 836Q1080 882 1014 862Q963 899 940 856L961 829L941 810Z"),e(856,845,6,757,751,213,213,"M794 799Q829 750 896 779L940 790L953 849L934 890Q923 955 864 928Q819 986 772 919L790 863Z"),e(916,664,9,808,566,210,206,"M848 620Q870 586 905 594L922 567Q975 591 964 630Q1028 662 989 712L993 740L947 766L872 757L818 689Z"),e(542,610,7,438,530,255,185,"M464 581Q473 520 557 540L654 563L679 629L650 678L572 713L483 657L453 619Z"),e(477,741,9,360,607,248,262,"M441 695Q391 636 436 621Q474 608 516 638Q564 657 554 733Q604 776 587 823L546 819L527 848L501 845Q470 875 439 836L391 837L378 753L366 681Z"),e(748,813,9,689,756,118,111,"M715 773Q756 789 769 758L790 790Q815 810 778 820Q793 876 751 841Q702 860 711 828L727 810Q699 805 701 775Z"),e(701,606,10,504,406,385,373,"M656 510Q646 432 705 438Q772 431 781 510Q853 497 870 569L851 596Q844 658 752 646Q792 725 700 760Q619 727 669 632L627 612Q579 601 518 525L545 532L544 482Q598 474 656 510Z");const n=i[i.length-1];return n.petals=[S(t,539,474,159,170,"M686 629Q617 625 573 553L546 532L545 482Q594 475 653 509Z"),S(t,709,497,174,159,"M716 629L781 511Q851 496 869 567L851 593Q832 675 716 629Z")],e(831,734,12,740,643,177,174,"M782 696Q756 652 796 670Q800 630 827 673Q852 632 856 681Q885 659 887 698Q920 691 883 730Q929 739 877 753Q911 806 858 786Q846 834 821 799Q788 831 796 777Q748 797 771 749Q735 737 770 719Q736 680 782 696Z"),e(372,795,10,292,706,150,187,"M341 748Q363 699 371 734Q393 753 384 768Q418 719 416 768L402 792Q445 826 393 821Q410 882 383 854L371 879L361 852Q327 887 340 839Q288 841 312 805Q286 782 324 774L309 746Z"),e(416,602,13,333,529,163,159,"M407 581Q381 531 428 550Q465 519 460 586Q504 616 452 617L431 610Q463 663 417 660Q373 706 379 654Q321 657 369 623L386 615Q343 575 407 581Z"),e(988,556,13,917,468,158,168,"M963 505Q962 457 1001 490L1006 510L1018 491L1012 524Q1031 517 1024 559Q1082 525 1046 583Q1073 640 1013 613Q954 655 971 595L943 582L926 541L950 537L937 502Z"),i}function V(t,i){const e=P(O,O);e.drawImage(t,0,0),e.globalCompositeOperation="destination-out";for(const d of i)e.fill(d.path);const n=P(356,226);"filter"in n&&(n.filter="blur(4px)"),n.translate(-570,-211),n.fill(new Path2D("M586 351L685 319L706 368L684 397L652 427L595 431Z M748 251L803 218L908 334L864 352L847 381L780 400L755 368Z")),n.filter="none",n.globalCompositeOperation="source-in",n.drawImage(t,503,218,174,101,570,211,356,226),e.save(),e.globalCompositeOperation="source-over",e.clip(new Path2D("M570 181H772L926 340V455H570Z")),e.drawImage(n.canvas,570,211),e.restore(),e.globalCompositeOperation="destination-over",e.save(),e.clip(new Path2D("M179 481L248 398L322 388L345 353L634 140L809 221L924 332L1030 358L1106 459L1086 549L1167 628L1111 698L1083 713L1077 823L1079 913L936 955L788 962L590 853L420 902L171 863L164 781L89 701L87 571L125 524Z"));const L=P(314,314);"filter"in L&&(L.filter="blur(2px) brightness(.93)"),L.drawImage(t,0,0,314,314),e.drawImage(L.canvas,0,0,O,O),e.fillStyle="#c4b5a4",e.fillRect(170,745,910,222),e.restore(),e.globalCompositeOperation="source-over";const a=P(466,333);a.translate(-227,-921),a.strokeStyle="#fff",a.lineCap="round",a.lineJoin="round","filter"in a&&(a.filter="blur(4px)");function o(d,b){a.lineWidth=d,a.stroke(new Path2D(b))}o(30,"M267 1000C240 1107 345 1099 414 984C425 1064 350 1137 473 1242M424 985Q532 1041 522 1147"),o(78,"M424 986C353 1077 476 1156 457 1188M440 981Q575 977 626 1253"),o(62,"M286 988Q358 973 429 983C522 927 553 954 562 983"),o(28,"M427 985Q459 880 522 978");const r=P(466,333);return r.drawImage(t,646,915,382,333,0,0,466,333),r.drawImage(t,724,1025,166,120,269,16,194,118),r.drawImage(t,713,1051,166,86,147,0,209,90),r.globalCompositeOperation="destination-in",r.drawImage(a.canvas,0,0),e.globalCompositeOperation="destination-out",e.drawImage(a.canvas,227,921),e.globalCompositeOperation="lighter",e.drawImage(r.canvas,227,921),e.canvas}function j(t,i,e,n){for(const L of i){const{cx:a,cy:o,reach:r,phase:d}=L,b=a/O,w=e-.34+.014*r-.1*c(d),C=n(w,b)+.1*c(3.86*e+d),k=n(w-.22,b),m=.0038*r*k,l=.008*r*c(w*1.82-b*2.1+d*.29),u=(a-630)*7e-4,p=r*.27*C,v=r*(.11*c(2.45*w-2*b+d*.54)+.37*u*C)+p*p/390;t.save(),t.translate(a+p,o+v),t.rotate(m+.012*c(2.9*w+d)),t.transform(y(m*1.5),0,c(m*1.5)*c(l),y(l),0,0),t.translate(-a,-o),t.drawImage(L.texture,L.x,L.y),L.petals&&(t.translate(700,629),L.petals.forEach((I,g)=>{t.save();const h=.022*c(7.5*w+g*1.2)+.042*k;t.rotate(h),t.scale(y(.16*c(2*w+g)),1),t.drawImage(I.texture,I.x-700,I.y-629),t.restore()})),t.restore()}}function q(t){return{left:S(t,244,939,198,149,"M424 993Q301 1032 268 1005L265 978Q304 944 398 956L439 963Z M427 989C321 1136 226 1071 272 999L285 1000C233 1075 334 1115 417 984Z"),right:S(t,411,913,190,113,"M417 981Q441 919 487 928Q556 904 588 973Q595 1004 555 1003L514 996Q482 1004 422 992Z M516 964Q519 982 505 985Q535 994 551 1001C582 995 567 930 536 942L496 949Z"),knot:S(t,403,951,54,56,"M409 965Q407 956 432 958L439 973L446 987L433 997L417 991Z"),silk:P(568,431)}}function E(t,i,e,n,L){const a=e>0,o=32,r=n?a?195:252:a?319:224,d=n?.42:.31,b=a?.21:0;let w=425,C=984,k=0;const m=[],l=[],u=[];for(let h=0;h<=o;h++){const s=h/o,Z=L(i-b-.58*s,.34),f=c(3.4*i-4.4*s+e),M=(n?a?1.05-1.17*s:-.54+1.58*s*s:a?1.52-1.22*c(s*1.96):-.84+1.49*c(s*1.82))+d*(.22+.78*s)*Z+.12*s*f,R=.27*c(B*2*s)+(.26*Z+.14*f)*s,W=n?0:.3+.53*c(s*5.1+e)+(.38*Z+.28*f)*s;if(h){const D=r/o;w+=D*c(M)*y(R),C+=D*y(M)*y(R),k+=D*c(R)}const T=n?3:19*Math.min(1,.42+s*2.5),H=T*y(W),x=T*c(R)*c(W),z=H*y(M)+x*c(M),A=-H*c(M)+x*y(M);m.push([w-z,C-A]),l.push([w+z,C+A]),u.push([w,C,k,W])}if(!n){const h=a?l:m;for(let s=o;s>o-6;s--){const Z=o-6+(s-o+6)*.45,f=Math.floor(Z);h[s]=h[f].map((Q,M)=>Q+(h[f+1][M]-Q)*(Z-f))}}function p(h,s,Z){const f=(Q,M)=>[m[Q][0]+(l[Q][0]-m[Q][0])*M,m[Q][1]+(l[Q][1]-m[Q][1])*M];t.beginPath();for(let Q=0;Q<=o;Q++)t.lineTo(...f(Q,h));for(let Q=o;Q>=0;Q--)t.lineTo(...f(Q,s));t.closePath(),t.fillStyle=Z,t.fill()}const[v,I]=u[o],g=t.createLinearGradient(425,984,v,I);if(g.addColorStop(0,n?"#dfd0c6":"#c58f96"),g.addColorStop(.29,n?"#f7f0ee":"#e6b7bf"),g.addColorStop(.66+.09*c(2.58*i+e),n?"#fffaf6":"#fae2e4"),g.addColorStop(1,n?"#e4d8ce":"#e5b0ba"),p(0,1,g),p(.02,n?.28:.055,"#fff9f4bd"),p(.94,1,"#9e75754a"),!n){p(.9,.935,"#fff4edd4");const h=u.map(([s,Z,f,Q])=>.44+.28*c(Q+.019*f));t.beginPath();for(let s=0;s<=o;s++){const Z=h[s];t.lineTo(...m[s].map((f,Q)=>f+(l[s][Q]-f)*Z))}t.strokeStyle="#fff9f72b",t.lineWidth=5,t.stroke()}}function J(t,i,e,n){const L=i.silk;L.setTransform(1,0,0,1,-210,-876),L.clearRect(210,876,568,431),E(L,e,-1,!1,n),E(L,e,1,!1,n),E(L,e-.08,1,!0,n),E(L,e+.13,-1,!0,n);for(const a of[-1,1]){const o=a<0?i.left:i.right,r=n(e-.08*a,.34),d=.055*r+.027*c(3.4*e+a);L.save(),L.translate(425,983),L.rotate(d*a),L.scale(1+r*.031*a,y(.32*c(2.4*e+a))),L.drawImage(o.texture,o.x-425,o.y-983),L.restore()}L.drawImage(i.knot.texture,i.knot.x,i.knot.y),t.save(),t.shadowColor="rgba(93,59,46,.19)",t.shadowBlur=6,t.shadowOffsetX=3,t.shadowOffsetY=6,t.drawImage(L.canvas,210,876),t.restore()}window.createLetterGarden=(t,i)=>{const e=t.querySelector("img");let n,L=!1,a=!1,o={left:0,width:innerWidth},r=innerWidth/(innerHeight*.87),d=0,b=0;function w(l=o,u=r){o=l,r=u;const p=e.getBoundingClientRect(),v=Math.min(p.width,p.height);d=(p.left+(p.width-v)*.5-o.left)*u/o.width,b=u*v/(O*o.width)}const C=l=>d+b*l,k=(l,u)=>window.meadowWind(l,C(u*O));function m(){n||L||i.matches||!a||(L=!0,e.decode().then(()=>{const l=G(e),u=V(e,l),p=q(e);let v;try{v=window.createPetalScene?.(u,l,p)}catch(f){console.warn("Switching to Canvas flowers",f)}const I=v?null:P(1,1),g=v?v.canvas:I.canvas;g.setAttribute("aria-hidden","true"),t.append(g);function h(){const f=Math.min(e.clientWidth,e.clientHeight),Q=Math.max(1,Math.min(1380,Math.ceil(f*1.1*Math.max(1.6,devicePixelRatio))));if(w(),v){v.resize(Q);return}g.width=g.height=Q;const M=g.width/(O*1.1);I.setTransform(M,0,0,M,O*.05*M,O*.05*M)}h(),"ResizeObserver"in window?new ResizeObserver(h).observe(e):window.addEventListener("resize",h);let s=!1;const Z=()=>t.classList.toggle("is-live",!i.matches&&!s);g.addEventListener("webglcontextlost",()=>{s=!0,Z()}),g.addEventListener("webglcontextrestored",()=>{s=!1}),n=f=>{s||(v?v.draw(f,C):(I.clearRect(-65,-65,1384,1384),I.drawImage(u,0,0),j(I,l,f,k),J(I,p,f,k)),t.classList.contains("is-live")||Z())},i.addEventListener("change",Z)}).catch(l=>{console.warn("Letter animation unavailable",l),L=!1}))}if("IntersectionObserver"in window){const l=new IntersectionObserver(u=>{u[0].isIntersecting&&(a=!0,l.disconnect(),m())},{rootMargin:"90% 0px"});l.observe(t)}else a=!0,m();return i.addEventListener("change",m),{align:w,draw(l){n&&n(l)}}}})();

;
(()=>{"use strict";const b=matchMedia("(prefers-reduced-motion: reduce)"),W=document.querySelector("#help"),k=document.querySelector("footer"),D={collection:["nw","ne","west","east","sw"],trio:["ne","sw","runner"],atelier:["ne","se"],help:["nw","se"]},R=[],w=[];function z(e,t){const n=document.createElement("span");n.className="waterline",n.setAttribute("aria-hidden","true"),n.dataset.area=t,e.append(n),w.push(n)}function B(e){e.classList.add("bot-field");const t=document.createElement("span");t.className="shore-grass",e.append(t),R.push(t)}const M=document.querySelector(".scene"),S=document.querySelector(".s-world");z(M,"garden"),M.querySelector(".land").after(w[0]),z(S.querySelector(".s-sky"),"catalog"),B(S.querySelector(".s-bank"));const C="IntersectionObserver"in window?new IntersectionObserver(e=>{for(const t of e)t.target.classList.toggle("bot-live",t.isIntersecting)}):null;for(const[e,t]of Object.entries(D)){const n=document.getElementById(e),s=document.createElement("span");s.className="bot-shore",s.setAttribute("aria-hidden","true");const c=document.createElement("span");c.className="shore-view",s.append(c),z(c,e);const y=document.createElement("span");c.append(y),B(y);for(const m of t){const r=document.createElement("span");r.className="bot-ivy bot-"+m,s.append(r),C?C.observe(r):r.classList.add("bot-live")}n.append(s)}let l,f,v,g,o,i,O=0,N=0,x=-1,Y=0,G=0,A=0,L=1;const d={x:-300,y:-300,t:-2},H=document.querySelector("#drawer"),T=window.createLetterGarden(document.querySelector("#atelier .studio-photo"),b),X=()=>{!O&&!document.hidden&&!H.open&&(O=requestAnimationFrame(J))};function J(e){if(O=0,document.hidden||H.open)return;const t=b.matches,n=Math.min(.05,Math.max(0,(e-G)*.001));G=e,L+=((e<Y?.21:1)-L)*(1-Math.exp(-n*11)),A+=n*L;const s=t?1:A;if(t||x<0||e-x>15){x=e,window.tidalSun.uniforms.solarTime.value=s;const c=t?0:L*Math.max(0,1-(e*.001-d.t)*.81);if(v){const{width:y,height:m,left:r,top:E}=o;l.draw(s,(d.x-r)/y,.54+.46*(d.y-E)/m,c)}g&&f.draw(s,(d.x-i.left)/i.width,(d.y-i.top)/i.height,c),g?.dataset.area==="atelier"&&!t&&T.draw(s)}(v||g)&&!t&&X()}const K=document.querySelector("#nav nav");function Q(){N=0;const e=M.clientWidth,t=M.clientHeight,n=K.clientHeight,{solarAspect:s,solarFrame:c,solarMeadow:y}=window.tidalSun.uniforms;s.value=e/t,c.value.set([0,0,1/e,1/t]);const m=Number(S.style.opacity)||0;let r=-1,E=0;for(let a=0;a<w.length;a++){let q;if(!a)q=scrollY<t*1.54?1-m:0;else{if(a===1&&!m)continue;const I=w[a].parentElement.closest(".s-world,.shore-view").getBoundingClientRect();q=(Math.min(innerHeight,I.bottom)-Math.max(n,I.top))/Math.min(I.height,innerHeight-n),a===1&&(q*=m)}q>E&&(E=q,r=a)}const h=w[r],p=R[r-1],F=Math.max(0,Math.min(1,(E-.585)/.33)),P=b.matches?1:F*F*(3-2*F),U=g!==h;if(p){l||(l=window.createMeadow(p,!!(window.THREE&&window.WebGL2RenderingContext),!0)),p!==v&&p.append(l.canvas),o=p.getBoundingClientRect();const a=Math.round(t*(innerWidth>innerHeight?.87:.64));l.resize(e,a,p.clientHeight/.46),h.dataset.area==="atelier"&&T.align(o,e/a),l.canvas.style.opacity=P}else v&&(l.canvas.style.opacity=0);h?(f||(f=window.createWaterline()),U&&h.append(f.canvas),i=h.getBoundingClientRect(),f.resize(h.clientWidth,h.clientHeight),f.canvas.style.opacity=P,p&&y.value.set([(o.left-i.left)/i.width,(o.top-i.top)/i.height,o.width/i.width,o.height/i.height])):g&&(f.canvas.style.opacity=0),g=h,v=p,U&&(x=-1),X()}function u(){N||(N=requestAnimationFrame(Q))}const j=()=>W.style.setProperty("--bot-footer",k.offsetHeight+"px");if(j(),"ResizeObserver"in window){new ResizeObserver(j).observe(k);const e=new ResizeObserver(u);for(const t of[...R,...w,W,document.querySelector("#collection")])e.observe(t)}window.addEventListener("pointermove",e=>{d.x=e.clientX,d.y=e.clientY,d.t=performance.now()*.001},{passive:!0}),window.addEventListener("pointerdown",e=>{if(!v||b.matches||H.open)return;const t=e.clientY-o.top;t>o.height*.39&&t<o.height&&l.splash(e.clientX-o.left,t,A)},{passive:!0}),window.addEventListener("scroll",()=>{Y=performance.now()+75,u()},{passive:!0}),window.addEventListener("resize",u,{passive:!0}),new MutationObserver(u).observe(S,{attributes:!0,attributeFilter:["class"]}),b.addEventListener("change",u),H.addEventListener("close",u),document.addEventListener("visibilitychange",u),window.startShoreIvy?.(),u()})();

;
(()=>{"use strict";const h=t=>document.querySelector(t),J=h("#nav nav"),N=h(".scene"),X=h("#showcase"),S=h("#collection"),Q=h("#trio"),Z=h("#atelier"),z=h("#help"),H=h("#products"),_=matchMedia("(prefers-reduced-motion: reduce)"),k="input,textarea,select,[contenteditable=true],[role=textbox]",w=()=>!!h("dialog[open]")||(window.visualViewport?.scale||1)>1.01;let y=[],r=null,I,U,T=!1,l=null,tt=0,D=scrollY,et=1,O=innerWidth,R=innerHeight;function M(t){let n=0;for(let e=t;e;e=e.offsetParent)n+=e.offsetTop;return n}function nt(){const t=document.documentElement.clientHeight,n=J.offsetHeight,e=Math.max(1,t-n);let i=1/0;const s=[],m=Math.min(22,Math.round(e*.03));function d(o,a){return a=Math.min(i,Math.max(0,Math.round(a))),(!s.length||a>s[s.length-1].y+3)&&s.push({key:o,y:a}),a}function x(o,a,c){const f=Math.round(c-e);if(f<6)return;const b=Math.ceil(f/(e*.92));for(let E=1;E<=b;E++)d(o+"-"+E,a+f*E/b)}d("garden",0),d("chapter",N.clientHeight*.86);const F=d("catalog",M(X));x("catalog",F,X.offsetHeight-n);let p=d("collection",M(S)-n);const u=[],W=parseFloat(getComputedStyle(H).rowGap)||0,g=M(H);for(const o of H.children){const a=o.offsetTop-(parseFloat(o.style.marginTop)||0);let c=u[u.length-1];if(!c||c.line!==a){const f=c?c.bottom+W:g;u.push(c={line:a,top:f,bottom:f,cards:[],gap:0})}c.cards.push(o),c.bottom=Math.max(c.bottom,c.top+o.offsetHeight)}const v=Math.min(144,Math.round(e*.14));let P=0;for(let o=0;o<u.length;o++){const{top:a,bottom:c}=u[o];if(c+P<=p+t-(o?v:0))continue;let f=o;for(;f+1<u.length&&u[f+1].bottom-a<=e-m-v;)f++;const b=e-(u[f].bottom-a),E=Math.max(0,Math.min(b,m+Math.round(Math.max(0,b-v-m)*.44)));o===0&&a>p+t+m&&d("filters",M(S.querySelector(".filters"))-n-m),o>0&&(u[o].gap=Math.max(0,Math.round(p+t+E-a-P)),P+=u[o].gap),p=d("row"+o,a+P-n-E),b<0&&(x("row"+o,p,e-b),p-=b),o=f}for(const{gap:o,cards:a}of u){const c=o?o+"px":"";for(const f of a)f.style.marginTop!==c&&(f.style.marginTop=c)}const ft=M(H)+H.offsetHeight;S.style.setProperty("--shop-tail",Math.max(0,p+t-ft)+"px"),i=Math.max(0,document.documentElement.scrollHeight-t);for(const o of[Q,Z]){const a=d(o.id,M(o)-n);o.offsetHeight>e&&Array.from(o.querySelectorAll("button,p")).some(c=>M(c)+c.offsetHeight>a+t+2)&&x(o.id,a,o.offsetHeight)}const ct=M(z)-n,lt=d("help",i-ct<Math.min(90,z.querySelector("h2").offsetTop-10)?i:ct);return x("help",lt,i-lt+e),d("end",i),s}function C(t=scrollY){return y.reduce((n,e)=>{const i=Math.abs(e.y-t)-Math.abs(n.y-t);return(Math.abs(i)<=4?et>0:i<0)?e:n})}function G(t){window.scrollTo({top:t,behavior:"instant"})}function Y(){clearTimeout(I),r&&cancelAnimationFrame(r.frame),r=null}function A(t){if(!t||w())return;const n=scrollY,e=t.y-n,i=Math.sign(e),s=r?.direction===i?r.velocity:0;if(Y(),_.matches||Math.abs(e)<3){G(t.y);return}const m=Math.abs(e)/innerHeight,d=Math.min(970,Math.max(330,235+464*m)),x=Math.min(2.3,Math.abs(s*d/e));let F=0,p=performance.now();r={point:t,direction:i,at:n,velocity:s};function u(W){if(w())return Y();if(Math.abs(scrollY-r.at)>2){Y(),q();return}F+=Math.min(34,Math.max(0,W-p)),p=W;const g=Math.min(1,F/d),v=1-g;r.at=n+e*(g*g*(3-2*g)+x*g*v*v),r.velocity=e*(6*g*v+x*v*(1-3*g))/d,G(r.at),g<1?r.frame=requestAnimationFrame(u):r=null}r.frame=requestAnimationFrame(u)}function B(t){const n=r?.direction===t,e=n?r.point.y:scrollY,i=t>0?y.find(s=>s.y>e+2):y.slice().reverse().find(s=>s.y<e-2);return n&&(!i||Math.abs(i.y-scrollY)>innerHeight*1.36)?!1:(A(i||C(e)),!0)}function q(){clearTimeout(I),!(r||w())&&(I=setTimeout(()=>{if(r||l||T||w()||document.activeElement.matches(k)||performance.now()<tt)return;const t=C();Math.abs(t.y-scrollY)>1&&A(t)},160))}function dt(){U=0;const t=O!==innerWidth||R!==innerHeight,n=t?D:scrollY;O=innerWidth,R=innerHeight;const e=r?.point||C(n),i=!!r||Math.abs(n-e.y)<3;if(y=nt(),w()||document.activeElement.matches(k))return;const s=i&&y.find(m=>m.key===e.key);s&&(s.y!==e.y||t)?r?A(s):G(s.y):s||q(),D=scrollY}function K(){U||(U=requestAnimationFrame(dt))}if(y=nt(),window.ResizeObserver){const t=new ResizeObserver(K);for(const n of[J,N,X,S,H,Q,Z,z,h("footer")])t.observe(n)}window.addEventListener("resize",K),window.addEventListener("pageshow",K),window.addEventListener("scroll",()=>{if(O!==innerWidth||R!==innerHeight){K();return}scrollY!==D&&(et=Math.sign(scrollY-D)),D=scrollY,q()},{passive:!0}),document.fonts.ready.then(K),_.addEventListener("change",()=>{r&&A(r.point)});let V=-1/0,ot=0,L=0,it=-1/0,rt=0,$=!1;function at(t,n){const e=h("dialog[open]");return e&&(!t.target.closest?.("dialog[open]")||n<e.getBoundingClientRect().left)}window.addEventListener("wheel",t=>{if(t.defaultPrevented||t.ctrlKey||t.metaKey||t.altKey||t.shiftKey)return;if(at(t,t.clientX)){t.preventDefault();return}if(w()||t.target.closest?.("dialog,textarea,select:focus,[contenteditable=true]")||!t.deltaY||Math.abs(t.deltaX)>Math.abs(t.deltaY)||(t.preventDefault(),T||l))return;const n=Math.sign(t.deltaY),e=performance.now(),i=Math.abs(t.deltaY)*(t.deltaMode===1?32:t.deltaMode===2?innerHeight:1),s=e-V>145||ot!==n,m=i>Math.max(12,rt*1.65);if(V=e,ot=n,rt=i,s&&(L=0,$=!1),L+=i,L<1)return;const d=e-it;$&&!(d>390&&(m||i>=32&&L>150||i>=7&&L>520))||B(n)&&($=!0,it=e,L=0)},{passive:!1}),window.addEventListener("keydown",t=>{if(t.key==="Tab"){Y(),tt=performance.now()+600;return}if(t.defaultPrevented||t.ctrlKey||t.metaKey||t.altKey||w()||T||t.target.closest?.(k)||t.key===" "&&t.target.closest?.("button,summary,[role=button]"))return;const n={ArrowDown:1,PageDown:1,ArrowUp:-1,PageUp:-1," ":t.shiftKey?-1:1}[t.key];!n&&t.key!=="Home"&&t.key!=="End"||(t.preventDefault(),!t.repeat&&(n?B(n):A(y[t.key==="Home"?0:y.length-1])))}),window.addEventListener("pointerdown",t=>{t.target.closest?.("#hit button,.s-track")&&(T=!0),(t.clientX>=document.documentElement.clientWidth||t.target.closest?.(k))&&Y()},{capture:!0});function j(){T=!1}window.addEventListener("pointerup",j,!0),window.addEventListener("pointercancel",j,!0),window.addEventListener("blur",()=>{j(),l=null}),window.addEventListener("touchstart",t=>{if(l=null,t.touches.length!==1||w()||t.target.closest?.("#hit button,dialog,"+k))return;const{clientX:n,clientY:e}=t.touches[0];l={x:n,y:e}},{passive:!0}),window.addEventListener("touchmove",t=>{if(t.touches.length===1&&at(t,t.touches[0].clientX)){t.cancelable&&t.preventDefault();return}if(!l||t.touches.length!==1||w())return;const n=t.touches[0].clientX-l.x,e=l.y-t.touches[0].clientY;!l.axis&&Math.max(Math.abs(n),Math.abs(e))>3&&(l.axis=Math.abs(e)>Math.abs(n)?"y":"x"),l.axis==="y"&&(t.cancelable&&t.preventDefault(),!l.sent&&Math.abs(e)>=12&&(l.sent=!0,B(Math.sign(e))))},{passive:!1});function st(){l&&!l.sent&&q(),l=null}window.addEventListener("touchend",st,{passive:!0}),window.addEventListener("touchcancel",st,{passive:!0}),document.addEventListener("click",t=>{t.target.closest('a[href^="#"]')&&(Y(),V=-1/0)},!0)})();
