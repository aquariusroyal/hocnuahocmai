window.REWRITE = window.REWRITE || [];
window.REWRITE.push(
  { id: "r2_presprog", level: 2, title: "Hiện tại tiếp diễn", emoji: "⏱️", tip: "Hiện tại tiếp diễn diễn tả việc đang xảy ra ngay lúc nói: am/is/are + V-ing. Phủ định thêm not sau am/is/are; câu hỏi đưa am/is/are lên trước chủ ngữ.", items: [
    { s: "She reads a book.", task: "Viết lại ở thì hiện tại tiếp diễn (bây giờ).", a: ["She is reading a book.", "She's reading a book."], note: "Công thức: S + is + V-ing (reads - reading)." },
    { s: "They do not play football.", task: "Viết lại ở thì hiện tại tiếp diễn (bây giờ).", a: ["They are not playing football.", "They aren't playing football.", "They're not playing football."], note: "Phủ định: S + are not + V-ing (play - playing)." },
    { s: "Does he watch TV?", task: "Viết lại thành câu hỏi ở thì hiện tại tiếp diễn (bây giờ).", a: ["Is he watching TV?"], note: "Câu hỏi: Is + he + V-ing? (watch - watching)." },
    { s: "I cook dinner.", task: "Viết lại ở thì hiện tại tiếp diễn (bây giờ).", a: ["I am cooking dinner.", "I'm cooking dinner."], note: "I đi với am: I am + V-ing (cook - cooking)." },
    { s: "The children do not sleep.", task: "Viết lại ở thì hiện tại tiếp diễn (bây giờ).", a: ["The children are not sleeping.", "The children aren't sleeping."], note: "The children số nhiều nên dùng are not + V-ing (sleep - sleeping)." },
    { s: "Do you listen to music?", task: "Viết lại thành câu hỏi ở thì hiện tại tiếp diễn (bây giờ).", a: ["Are you listening to music?"], note: "Câu hỏi: Are + you + V-ing? (listen - listening)." },
    { s: "My dad washes the car.", task: "Viết lại ở thì hiện tại tiếp diễn (bây giờ).", a: ["My dad is washing the car.", "My dad's washing the car."], note: "My dad = he nên dùng is + V-ing (washes - washing)." },
    { s: "We swim in the pool.", task: "Viết lại ở thì hiện tại tiếp diễn (bây giờ).", a: ["We are swimming in the pool.", "We're swimming in the pool."], note: "swim gấp đôi phụ âm cuối: swimming." },
    { s: "Tom does not run in the park.", task: "Viết lại ở thì hiện tại tiếp diễn (bây giờ).", a: ["Tom is not running in the park.", "Tom isn't running in the park.", "Tom's not running in the park."], note: "Phủ định: is not + V-ing; run gấp đôi phụ âm cuối: running." },
    { s: "Does your sister write a letter?", task: "Viết lại thành câu hỏi ở thì hiện tại tiếp diễn (bây giờ).", a: ["Is your sister writing a letter?"], note: "write bỏ e rồi thêm -ing: writing." }
  ] },
  { id: "r2_modals1", level: 3, title: "Động từ khuyết thiếu: can, must, should, have to", emoji: "🧭", tip: "can/can't: khả năng, xin phép; must: bắt buộc (mustn't: cấm); should: lời khuyên; have to: bắt buộc do quy định (don't have to: không cần). Sau động từ khuyết thiếu dùng V nguyên mẫu, không thêm -s.", items: [
    { s: "I swim well.", task: "Viết lại với can (khả năng).", a: ["I can swim well."], note: "can + V nguyên mẫu diễn tả khả năng." },
    { s: "She plays the piano.", task: "Viết lại thành câu phủ định với can't (hoặc cannot).", a: ["She can't play the piano.", "She cannot play the piano."], note: "can't + V nguyên mẫu, bỏ -s của plays." },
    { s: "Do you speak French?", task: "Viết lại thành câu hỏi với can.", a: ["Can you speak French?"], note: "Câu hỏi: Can + S + V nguyên mẫu?" },
    { s: "It is necessary for us to wear a uniform.", task: "Viết lại với must, bắt đầu bằng: We ...", a: ["We must wear a uniform."], note: "must + V nguyên mẫu diễn tả sự bắt buộc." },
    { s: "It is a good idea for you to see a doctor.", task: "Viết lại với should (lời khuyên), bắt đầu bằng: You ...", a: ["You should see a doctor."], note: "should + V nguyên mẫu dùng để khuyên." },
    { s: "He works on Sundays.", task: "Viết lại thành câu phủ định với have to (không bắt buộc).", a: ["He does not have to work on Sundays.", "He doesn't have to work on Sundays."], note: "Với he dùng does not have to + V nguyên mẫu (không cần phải)." },
    { s: "You smoke here.", task: "Viết lại thành câu cấm đoán với must not (hoặc mustn't).", a: ["You must not smoke here.", "You mustn't smoke here."], note: "must not / mustn't diễn tả điều bị cấm." },
    { s: "You clean your room every day.", task: "Viết lại thành câu hỏi với have to, bắt đầu bằng: Do ...", a: ["Do you have to clean your room every day?"], note: "Câu hỏi với have to: Do/Does + S + have to + V?" },
    { s: "Children eat too much candy.", task: "Viết lại thành câu khuyên không nên với should not (hoặc shouldn't).", a: ["Children should not eat too much candy.", "Children shouldn't eat too much candy."], note: "should not + V nguyên mẫu: khuyên không nên." },
    { s: "I open the window.", task: "Viết lại thành câu hỏi xin phép với can.", a: ["Can I open the window?"], note: "Can I + V nguyên mẫu? dùng để xin phép." }
  ] },
  { id: "r2_whq", level: 3, title: "Đặt câu hỏi Wh-", emoji: "🔎", tip: "Đặt từ để hỏi (what, where, when, who, why, how...) lên đầu câu. Với động từ thường dùng trợ động từ do/does/did + S + V nguyên mẫu; với to be thì đảo to be lên trước chủ ngữ. Khi hỏi chủ ngữ (who) thì không cần trợ động từ.", items: [
    { s: "She lives in HANOI.", task: "Đặt câu hỏi cho phần được in HOA, bắt đầu bằng: Where ...", a: ["Where does she live?"], note: "Where + does + she + V nguyên mẫu (lives - live)?" },
    { s: "Tom plays football ON SUNDAYS.", task: "Đặt câu hỏi cho phần được in HOA, bắt đầu bằng: When ...", a: ["When does Tom play football?"], note: "When + does + Tom + V nguyên mẫu (plays - play)?" },
    { s: "They are watching A FILM.", task: "Đặt câu hỏi cho phần được in HOA, bắt đầu bằng: What ...", a: ["What are they watching?"], note: "What + are + they + V-ing?" },
    { s: "MARY broke the window.", task: "Đặt câu hỏi cho phần được in HOA, bắt đầu bằng: Who ...", a: ["Who broke the window?"], note: "Hỏi chủ ngữ: Who + V (không dùng did)." },
    { s: "He goes to school BY BUS.", task: "Đặt câu hỏi cho phần được in HOA, bắt đầu bằng: How ...", a: ["How does he go to school?", "How does he get to school?"], note: "How + does + he + V nguyên mẫu (goes - go)?" },
    { s: "The shop closes AT NINE.", task: "Đặt câu hỏi cho phần được in HOA, bắt đầu bằng: What time ...", a: ["What time does the shop close?"], note: "What time + does + the shop + V nguyên mẫu (closes - close)?" },
    { s: "She is crying BECAUSE SHE IS SAD.", task: "Đặt câu hỏi cho phần được in HOA, bắt đầu bằng: Why ...", a: ["Why is she crying?"], note: "Why + is + she + V-ing?" },
    { s: "These shoes cost TWENTY DOLLARS.", task: "Đặt câu hỏi cho phần được in HOA, bắt đầu bằng: How much ...", a: ["How much do these shoes cost?"], note: "How much + do + these shoes + V nguyên mẫu?" },
    { s: "She has THREE brothers.", task: "Đặt câu hỏi cho phần được in HOA, bắt đầu bằng: How many ...", a: ["How many brothers does she have?"], note: "How many + danh từ số nhiều + does + she + have?" },
    { s: "That is TOM'S bike.", task: "Đặt câu hỏi cho phần được in HOA, bắt đầu bằng: Whose ...", a: ["Whose bike is that?"], note: "Whose + danh từ + is + that? hỏi về sở hữu." }
  ] },
  { id: "r2_pastprog", level: 4, title: "Quá khứ tiếp diễn", emoji: "🕰️", tip: "Quá khứ tiếp diễn: was/were + V-ing, diễn tả việc đang xảy ra tại một thời điểm trong quá khứ hoặc khi có việc khác xen vào. I/he/she/it dùng was; you/we/they dùng were.", items: [
    { s: "She is cooking dinner.", task: "Viết lại ở quá khứ tiếp diễn, thêm at six last night vào cuối câu.", a: ["She was cooking dinner at six last night."], note: "is - was; at six last night là mốc thời gian trong quá khứ." },
    { s: "They are playing in the garden.", task: "Viết lại ở quá khứ tiếp diễn, thêm at five o'clock yesterday vào cuối câu.", a: ["They were playing in the garden at five o'clock yesterday."], note: "are - were + V-ing." },
    { s: "I am not sleeping.", task: "Viết lại ở quá khứ tiếp diễn, thêm at ten last night vào cuối câu.", a: ["I was not sleeping at ten last night.", "I wasn't sleeping at ten last night."], note: "Phủ định: was not / wasn't + V-ing." },
    { s: "Are you watching TV?", task: "Viết lại thành câu hỏi ở quá khứ tiếp diễn, thêm at eight o'clock vào cuối câu.", a: ["Were you watching TV at eight o'clock?"], note: "Câu hỏi: Were + you + V-ing?" },
    { s: "He is writing an email.", task: "Viết lại ở quá khứ tiếp diễn, thêm when I called him vào cuối câu.", a: ["He was writing an email when I called him."], note: "Việc đang diễn ra (was writing) bị việc khác xen vào (called)." },
    { s: "We are not working.", task: "Viết lại ở quá khứ tiếp diễn, thêm at noon yesterday vào cuối câu.", a: ["We were not working at noon yesterday.", "We weren't working at noon yesterday."], note: "Phủ định: were not / weren't + V-ing." },
    { s: "The baby is crying.", task: "Viết lại ở quá khứ tiếp diễn, thêm when the phone rang vào cuối câu.", a: ["The baby was crying when the phone rang."], note: "The baby = it/he/she nên dùng was + V-ing." },
    { s: "Is it raining?", task: "Viết lại thành câu hỏi ở quá khứ tiếp diễn, thêm when you left vào cuối câu.", a: ["Was it raining when you left?"], note: "Câu hỏi: Was + it + V-ing?" },
    { s: "My parents are watching the news.", task: "Viết lại ở quá khứ tiếp diễn, thêm at seven yesterday evening vào cuối câu.", a: ["My parents were watching the news at seven yesterday evening."], note: "My parents số nhiều nên dùng were + V-ing." },
    { s: "She is not listening.", task: "Viết lại ở quá khứ tiếp diễn, thêm when the teacher spoke vào cuối câu.", a: ["She was not listening when the teacher spoke.", "She wasn't listening when the teacher spoke."], note: "Phủ định: was not / wasn't + V-ing." }
  ] },
  { id: "r2_usedto", level: 4, title: "Used to và didn't use to", emoji: "📼", tip: "used to + V nguyên mẫu: thói quen hoặc trạng thái trong quá khứ nay không còn. Phủ định và nghi vấn dùng did: didn't use to, Did ... use to ...? (bỏ d trong use to).", items: [
    { s: "She walked to school when she was young.", task: "Viết lại với used to.", a: ["She used to walk to school when she was young."], note: "used to + V nguyên mẫu (walked - walk)." },
    { s: "They lived in a small village.", task: "Viết lại với used to.", a: ["They used to live in a small village."], note: "used to + V nguyên mẫu (lived - live)." },
    { s: "I did not like vegetables as a child.", task: "Viết lại với use to (dùng did not / didn't + use to).", a: ["I did not use to like vegetables as a child.", "I didn't use to like vegetables as a child."], note: "Phủ định: did not + use to + V (bỏ d của used)." },
    { s: "Did you play the piano when you were young?", task: "Viết lại thành câu hỏi với use to (Did ... use to ...?).", a: ["Did you use to play the piano when you were young?"], note: "Câu hỏi: Did + S + use to + V?" },
    { s: "My grandfather smoked a lot.", task: "Viết lại với used to.", a: ["My grandfather used to smoke a lot."], note: "used to + V nguyên mẫu (smoked - smoke)." },
    { s: "We did not have a car.", task: "Viết lại với use to (dùng did not / didn't + use to).", a: ["We did not use to have a car.", "We didn't use to have a car."], note: "Phủ định: did not + use to + V nguyên mẫu." },
    { s: "Tom had long hair.", task: "Viết lại với used to.", a: ["Tom used to have long hair."], note: "used to + have: nói về trạng thái trong quá khứ." },
    { s: "Did she work in a bank?", task: "Viết lại thành câu hỏi với use to (Did ... use to ...?).", a: ["Did she use to work in a bank?"], note: "Câu hỏi: Did + she + use to + V?" },
    { s: "There was a cinema near my house.", task: "Viết lại với used to.", a: ["There used to be a cinema near my house."], note: "There used to be: trước đây có nhưng nay không còn." },
    { s: "The children did not go to bed early.", task: "Viết lại với use to (dùng did not / didn't + use to).", a: ["The children did not use to go to bed early.", "The children didn't use to go to bed early."], note: "Phủ định: did not + use to + V nguyên mẫu." }
  ] },
  { id: "r2_quant", level: 4, title: "Từ chỉ lượng: some, any, much, many, a lot of, enough, too", emoji: "🧺", tip: "some dùng trong câu khẳng định, any trong phủ định và nghi vấn; many đi với danh từ đếm được số nhiều, much với danh từ không đếm được (thường trong phủ định và câu hỏi); a lot of dùng cho cả hai loại; enough = đủ; too much/many = quá nhiều.", items: [
    { s: "There are no apples in the bag.", task: "Viết lại với not ... any, bắt đầu bằng: There ...", a: ["There are not any apples in the bag.", "There aren't any apples in the bag."], note: "no + danh từ = not any + danh từ." },
    { s: "You have a lot of friends.", task: "Viết lại thành câu hỏi với many, bắt đầu bằng: Do ...", a: ["Do you have many friends?"], note: "Câu hỏi và phủ định thường dùng many thay cho a lot of." },
    { s: "There is a lot of traffic in the city.", task: "Viết lại thành câu phủ định với much, bắt đầu bằng: There ...", a: ["There is not much traffic in the city.", "There isn't much traffic in the city."], note: "traffic không đếm được nên dùng not much." },
    { s: "There is some milk in the fridge.", task: "Viết lại thành câu hỏi với any, bắt đầu bằng: Is ...", a: ["Is there any milk in the fridge?"], note: "Câu hỏi dùng any thay cho some." },
    { s: "We have enough chairs for everyone.", task: "Viết lại thành câu phủ định với enough, bắt đầu bằng: We ...", a: ["We do not have enough chairs for everyone.", "We don't have enough chairs for everyone."], note: "Phủ định: do not have enough + danh từ." },
    { s: "I need some help.", task: "Viết lại thành câu phủ định với any.", a: ["I do not need any help.", "I don't need any help."], note: "Câu phủ định dùng any thay cho some." },
    { s: "Tom drinks too much coffee.", task: "Viết lại thành câu hỏi Yes/No, bắt đầu bằng: Does ...", a: ["Does Tom drink too much coffee?"], note: "Does + Tom + V nguyên mẫu (drinks - drink); too much + danh từ không đếm được." },
    { s: "There are a lot of cars on the road.", task: "Viết lại thành câu phủ định với many, bắt đầu bằng: There ...", a: ["There are not many cars on the road.", "There aren't many cars on the road."], note: "cars đếm được số nhiều nên dùng not many." },
    { s: "You have enough money to buy the book.", task: "Viết lại thành câu hỏi Yes/No, bắt đầu bằng: Do ...", a: ["Do you have enough money to buy the book?"], note: "Do + you + have enough + danh từ + to V?" },
    { s: "He has many friends.", task: "Viết lại với a lot of thay cho many.", a: ["He has a lot of friends."], note: "a lot of dùng được với cả danh từ đếm được và không đếm được." }
  ] },
  { id: "r2_cmp2", level: 5, title: "So sánh nâng cao", emoji: "📈", tip: "The + so sánh hơn ..., the + so sánh hơn ...: càng ... càng ... A + be + adj-er + than + B = B + be + not as + adj + as + A. So sánh nhất có thể viết lại bằng so sánh hơn với any other.", items: [
    { s: "When you study more, you learn more.", task: "Viết lại với cấu trúc càng ... càng ..., bắt đầu bằng: The more ...", a: ["The more you study, the more you learn."], note: "The more + S + V, the more + S + V." },
    { s: "As the weather gets hotter, I feel more tired.", task: "Viết lại với cấu trúc càng ... càng ..., bắt đầu bằng: The hotter ...", a: ["The hotter the weather is, the more tired I feel.", "The hotter the weather gets, the more tired I feel."], note: "The + so sánh hơn + S + V, the + so sánh hơn + S + V." },
    { s: "Tom is taller than Ben.", task: "Viết lại với not as ... as, bắt đầu bằng: Ben ...", a: ["Ben is not as tall as Tom.", "Ben isn't as tall as Tom."], note: "A taller than B = B is not as tall as A." },
    { s: "No other student in the class is as clever as Lan.", task: "Viết lại với so sánh nhất, bắt đầu bằng: Lan is the ... và kết thúc bằng: in the class.", a: ["Lan is the cleverest student in the class.", "Lan is the most clever student in the class."], note: "the + adj-est + danh từ + in + nơi chốn." },
    { s: "When you drive faster, it is more dangerous.", task: "Viết lại với cấu trúc càng ... càng ..., bắt đầu bằng: The faster ...", a: ["The faster you drive, the more dangerous it is."], note: "The + so sánh hơn + S + V, the + so sánh hơn + S + V." },
    { s: "My phone is cheaper than yours.", task: "Viết lại với not as ... as, bắt đầu bằng: Your phone ...", a: ["Your phone is not as cheap as mine.", "Your phone isn't as cheap as mine."], note: "A cheaper than B = B is not as cheap as A; yours - mine." },
    { s: "The film is not as good as the book.", task: "Viết lại với so sánh hơn (better), bắt đầu bằng: The book ...", a: ["The book is better than the film."], note: "good - better (bất quy tắc); đảo hai vế so sánh." },
    { s: "As you get older, you become wiser.", task: "Viết lại với cấu trúc càng ... càng ..., bắt đầu bằng: The older you get, ...", a: ["The older you get, the wiser you become.", "The older you get, the wiser you get."], note: "The + so sánh hơn + S + V, the + so sánh hơn + S + V." },
    { s: "Hanoi is not as big as Ho Chi Minh City.", task: "Viết lại với so sánh hơn (bigger), bắt đầu bằng: Ho Chi Minh City ...", a: ["Ho Chi Minh City is bigger than Hanoi."], note: "A is not as big as B = B is bigger than A." },
    { s: "Anna is the tallest girl in the class.", task: "Viết lại với so sánh hơn, bắt đầu bằng: Anna is taller than any other ... và kết thúc bằng: in the class.", a: ["Anna is taller than any other girl in the class."], note: "the tallest = taller than any other + danh từ số ít." }
  ] },
  { id: "r2_gerund", level: 5, title: "V-ing và to V", emoji: "🔤", tip: "enjoy, like, love, hate, finish, avoid + V-ing; want, decide, hope, promise + to V. like/love/hate dùng được cả hai dạng. stop + V-ing = ngừng làm gì; stop + to V = dừng lại để làm gì.", items: [
    { s: "Tom plays chess. He enjoys it.", task: "Viết thành một câu với enjoy, bắt đầu bằng: Tom enjoys ...", a: ["Tom enjoys playing chess."], note: "enjoy + V-ing." },
    { s: "She wants to learn Japanese.", task: "Viết lại thành câu phủ định.", a: ["She does not want to learn Japanese.", "She doesn't want to learn Japanese."], note: "Phủ định: does not want + to V (want vẫn bỏ -s)." },
    { s: "He smoked, but now he does not.", task: "Viết lại với stop, bắt đầu bằng: He stopped ...", a: ["He stopped smoking."], note: "stop + V-ing = ngừng làm việc gì." },
    { s: "We stopped. We bought some bread.", task: "Viết thành một câu với stop + to V (dừng lại để làm gì), bắt đầu bằng: We stopped ...", a: ["We stopped to buy some bread."], note: "stop + to V = dừng lại để làm việc khác." },
    { s: "My brother likes to read comics.", task: "Viết lại với V-ing thay cho to V.", a: ["My brother likes reading comics."], note: "like dùng được với cả to V và V-ing." },
    { s: "I hate it when I get up early.", task: "Viết lại với hate + V-ing, bắt đầu bằng: I hate ...", a: ["I hate getting up early."], note: "hate + V-ing (get up - getting up)." },
    { s: "Lan decided to go home.", task: "Viết lại thành câu phủ định (quyết định không về nhà), bắt đầu bằng: Lan decided ...", a: ["Lan decided not to go home."], note: "Phủ định của to V: not to + V." },
    { s: "He wants to eat pizza.", task: "Viết lại thành câu hỏi Yes/No, bắt đầu bằng: Does ...", a: ["Does he want to eat pizza?"], note: "Does + he + want + to V? (wants - want)." },
    { s: "Tom enjoys cooking.", task: "Viết lại thành câu phủ định.", a: ["Tom does not enjoy cooking.", "Tom doesn't enjoy cooking."], note: "Phủ định: does not enjoy + V-ing (enjoys - enjoy)." },
    { s: "They love playing games.", task: "Viết lại với to V thay cho V-ing.", a: ["They love to play games."], note: "love dùng được với cả V-ing và to V." }
  ] }
);
