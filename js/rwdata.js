window.REWRITE = [
  { id: "negbe", level: 1, title: "Câu phủ định với To be", emoji: "🚫", tip: "Thêm not sau am/is/are để tạo câu phủ định. Có thể viết tắt: is not = isn't, are not = aren't, I am not = I'm not.", items: [
    { s: "I am a student.", task: "Viết lại thành câu phủ định.", a: ["I am not a student.", "I'm not a student."], note: "Công thức: S + am/is/are + not. Với I chỉ viết tắt thành I'm not." },
    { s: "She is happy.", task: "Viết lại thành câu phủ định.", a: ["She is not happy.", "She isn't happy.", "She's not happy."], note: "is + not = isn't; she is = she's." },
    { s: "They are at home.", task: "Viết lại thành câu phủ định.", a: ["They are not at home.", "They aren't at home.", "They're not at home."], note: "are + not = aren't; they are = they're." },
    { s: "He is my brother.", task: "Viết lại thành câu phủ định.", a: ["He is not my brother.", "He isn't my brother.", "He's not my brother."], note: "Thêm not ngay sau is." },
    { s: "We are late.", task: "Viết lại thành câu phủ định.", a: ["We are not late.", "We aren't late.", "We're not late."], note: "Thêm not ngay sau are." },
    { s: "It is cold today.", task: "Viết lại thành câu phủ định.", a: ["It is not cold today.", "It isn't cold today.", "It's not cold today."], note: "Thêm not ngay sau is." },
    { s: "You are a doctor.", task: "Viết lại thành câu phủ định.", a: ["You are not a doctor.", "You aren't a doctor.", "You're not a doctor."], note: "Thêm not ngay sau are." },
    { s: "The books are on the table.", task: "Viết lại thành câu phủ định.", a: ["The books are not on the table.", "The books aren't on the table."], note: "Chủ ngữ số nhiều dùng are not / aren't." }
  ] },
  { id: "qbe", level: 1, title: "Câu hỏi Yes/No với To be", emoji: "❓", tip: "Đưa am/is/are lên trước chủ ngữ để tạo câu hỏi Yes/No: Is she...? Are they...? Am I...?", items: [
    { s: "She is a teacher.", task: "Viết lại thành câu hỏi Yes/No.", a: ["Is she a teacher?"], note: "Đảo is lên trước chủ ngữ: Is + S ...?" },
    { s: "You are tired.", task: "Viết lại thành câu hỏi Yes/No.", a: ["Are you tired?"], note: "Đảo are lên trước chủ ngữ: Are + S ...?" },
    { s: "They are students.", task: "Viết lại thành câu hỏi Yes/No.", a: ["Are they students?"], note: "Đảo are lên đầu câu." },
    { s: "He is at school.", task: "Viết lại thành câu hỏi Yes/No.", a: ["Is he at school?"], note: "Đảo is lên đầu câu." },
    { s: "The soup is hot.", task: "Viết lại thành câu hỏi Yes/No.", a: ["Is the soup hot?"], note: "Đảo is lên trước cụm danh từ the soup." },
    { s: "I am late.", task: "Viết lại thành câu hỏi Yes/No, bắt đầu bằng: Am ...", a: ["Am I late?"], note: "Với I dùng Am I ...?" },
    { s: "Your parents are at home.", task: "Viết lại thành câu hỏi Yes/No.", a: ["Are your parents at home?"], note: "Chủ ngữ số nhiều nên dùng Are ...?" },
    { s: "It is a big house.", task: "Viết lại thành câu hỏi Yes/No.", a: ["Is it a big house?"], note: "Đảo is lên đầu câu." }
  ] },
  { id: "plural", level: 2, title: "Danh từ số nhiều", emoji: "👥", tip: "Khi đổi sang số nhiều: danh từ thêm -s/-es (hoặc bất quy tắc: child - children, man - men), this/that thành these/those, is thành are, has thành have.", items: [
    { s: "This is a cat.", task: "Viết lại ở số nhiều (bắt đầu bằng: These ...).", a: ["These are cats."], note: "this - these, is - are, a cat - cats." },
    { s: "That is a book.", task: "Viết lại ở số nhiều (bắt đầu bằng: Those ...).", a: ["Those are books."], note: "that - those, is - are, a book - books." },
    { s: "He is a student.", task: "Viết lại ở số nhiều (bắt đầu bằng: They ...).", a: ["They are students.", "They're students."], note: "he - they, is - are, a student - students." },
    { s: "The child is happy.", task: "Viết lại ở số nhiều.", a: ["The children are happy."], note: "child - children (bất quy tắc), is - are." },
    { s: "I am a doctor.", task: "Viết lại ở số nhiều (bắt đầu bằng: We ...).", a: ["We are doctors.", "We're doctors."], note: "I - we, am - are, a doctor - doctors." },
    { s: "There is a box on the table.", task: "Viết lại ở số nhiều (bắt đầu bằng: There are ...).", a: ["There are boxes on the table."], note: "box thêm -es thành boxes; there is - there are." },
    { s: "She has a baby.", task: "Viết lại ở số nhiều (bắt đầu bằng: They ...).", a: ["They have babies."], note: "she - they, has - have, baby - babies (y thành ies)." },
    { s: "The man is tall.", task: "Viết lại ở số nhiều.", a: ["The men are tall."], note: "man - men (bất quy tắc), is - are." }
  ] },
  { id: "presneg", level: 3, title: "Hiện tại đơn: phủ định và nghi vấn", emoji: "🔄", tip: "Phủ định: S + do/does + not + V (nguyên mẫu). Nghi vấn: Do/Does + S + V (nguyên mẫu)? Với he/she/it dùng does và động từ bỏ -s.", items: [
    { s: "I like coffee.", task: "Viết lại thành câu phủ định.", a: ["I do not like coffee.", "I don't like coffee."], note: "Phủ định: S + do not + V." },
    { s: "She works in a bank.", task: "Viết lại thành câu hỏi Yes/No.", a: ["Does she work in a bank?"], note: "Does + she + V nguyên mẫu (works - work)." },
    { s: "They play football on Sundays.", task: "Viết lại thành câu phủ định.", a: ["They do not play football on Sundays.", "They don't play football on Sundays."], note: "Chủ ngữ they dùng do not / don't." },
    { s: "He lives in Hanoi.", task: "Viết lại thành câu hỏi Yes/No.", a: ["Does he live in Hanoi?"], note: "Does + he + V nguyên mẫu (lives - live)." },
    { s: "We speak English at home.", task: "Viết lại thành câu hỏi Yes/No.", a: ["Do we speak English at home?"], note: "Chủ ngữ we dùng Do + S + V?" },
    { s: "My father drinks tea.", task: "Viết lại thành câu phủ định.", a: ["My father does not drink tea.", "My father doesn't drink tea."], note: "My father = he nên dùng does not + V nguyên mẫu (drinks - drink)." },
    { s: "You study every day.", task: "Viết lại thành câu hỏi Yes/No.", a: ["Do you study every day?"], note: "Chủ ngữ you dùng Do you + V?" },
    { s: "The shop opens at nine.", task: "Viết lại thành câu phủ định.", a: ["The shop does not open at nine.", "The shop doesn't open at nine."], note: "The shop = it nên dùng does not + V nguyên mẫu (opens - open)." }
  ] },
  { id: "past", level: 4, title: "Quá khứ đơn", emoji: "⏪", tip: "Động từ có quy tắc thêm -ed (watch - watched); bất quy tắc phải học thuộc (go - went, eat - ate, buy - bought, see - saw). Phủ định/nghi vấn dùng did + V nguyên mẫu.", items: [
    { s: "I go to school every day.", task: "Viết lại ở quá khứ đơn, thay every day bằng yesterday (đặt ở cuối câu).", a: ["I went to school yesterday.", "Yesterday I went to school."], note: "go - went; yesterday là dấu hiệu quá khứ." },
    { s: "She watches TV every evening.", task: "Viết lại ở quá khứ đơn, thay every evening bằng yesterday evening.", a: ["She watched TV yesterday evening.", "Yesterday evening she watched TV."], note: "watches - watched (thêm -ed)." },
    { s: "They eat rice for lunch.", task: "Viết lại ở quá khứ đơn, thêm yesterday vào cuối câu.", a: ["They ate rice for lunch yesterday.", "Yesterday they ate rice for lunch."], note: "eat - ate (bất quy tắc)." },
    { s: "He buys a new bike.", task: "Viết lại ở quá khứ đơn, thêm last week vào cuối câu.", a: ["He bought a new bike last week.", "Last week he bought a new bike."], note: "buy - bought (bất quy tắc)." },
    { s: "We see a movie on Saturday.", task: "Viết lại ở quá khứ đơn, thay on Saturday bằng last Saturday.", a: ["We saw a movie last Saturday.", "Last Saturday we saw a movie."], note: "see - saw (bất quy tắc)." },
    { s: "My mother cooks dinner.", task: "Viết lại ở quá khứ đơn, thêm yesterday vào cuối câu.", a: ["My mother cooked dinner yesterday.", "Yesterday my mother cooked dinner."], note: "cooks - cooked (thêm -ed)." },
    { s: "I do not know the answer.", task: "Viết lại ở quá khứ đơn, thêm yesterday vào cuối câu.", a: ["I did not know the answer yesterday.", "I didn't know the answer yesterday.", "Yesterday I did not know the answer.", "Yesterday I didn't know the answer."], note: "Phủ định quá khứ: did not + V nguyên mẫu." },
    { s: "They do not take the bus.", task: "Viết lại ở quá khứ đơn, thêm last night vào cuối câu.", a: ["They did not take the bus last night.", "They didn't take the bus last night.", "Last night they did not take the bus.", "Last night they didn't take the bus."], note: "Phủ định quá khứ: did not + V nguyên mẫu (take giữ nguyên)." }
  ] },
  { id: "future", level: 5, title: "Thì tương lai: will và be going to", emoji: "🔮", tip: "will + V nguyên mẫu (quyết định, dự đoán); am/is/are going to + V (kế hoạch, dự định). Phủ định của will là will not / won't.", items: [
    { s: "I visit my grandmother.", task: "Viết lại với will, thêm tomorrow vào cuối câu.", a: ["I will visit my grandmother tomorrow.", "I'll visit my grandmother tomorrow.", "Tomorrow I will visit my grandmother.", "Tomorrow I'll visit my grandmother."], note: "will + V nguyên mẫu; tomorrow là dấu hiệu tương lai." },
    { s: "She cooks dinner.", task: "Viết lại với be going to, thêm tonight vào cuối câu.", a: ["She is going to cook dinner tonight.", "She's going to cook dinner tonight.", "Tonight she is going to cook dinner.", "Tonight she's going to cook dinner."], note: "is going to + V nguyên mẫu (cooks - cook)." },
    { s: "They play football.", task: "Viết lại với will, thêm tomorrow vào cuối câu.", a: ["They will play football tomorrow.", "They'll play football tomorrow.", "Tomorrow they will play football.", "Tomorrow they'll play football."], note: "will + V nguyên mẫu." },
    { s: "We travel to Da Nang.", task: "Viết lại với be going to, thêm next month vào cuối câu.", a: ["We are going to travel to Da Nang next month.", "We're going to travel to Da Nang next month.", "Next month we are going to travel to Da Nang.", "Next month we're going to travel to Da Nang."], note: "are going to + V nguyên mẫu." },
    { s: "He does not come to the party.", task: "Viết lại với will, thêm tomorrow vào cuối câu.", a: ["He will not come to the party tomorrow.", "He won't come to the party tomorrow.", "Tomorrow he will not come to the party.", "Tomorrow he won't come to the party."], note: "Phủ định: will not / won't + V nguyên mẫu." },
    { s: "You help me.", task: "Viết lại thành câu hỏi Yes/No với will, thêm tomorrow vào cuối câu.", a: ["Will you help me tomorrow?"], note: "Câu hỏi: Will + S + V nguyên mẫu?" },
    { s: "It rains.", task: "Viết lại với be going to, thêm tomorrow vào cuối câu.", a: ["It is going to rain tomorrow.", "It's going to rain tomorrow.", "Tomorrow it is going to rain.", "Tomorrow it's going to rain."], note: "It is going to + V nguyên mẫu (rains - rain)." },
    { s: "I am not at home.", task: "Viết lại với will, thêm tonight vào cuối câu.", a: ["I will not be at home tonight.", "I won't be at home tonight.", "I'll not be at home tonight.", "Tonight I will not be at home.", "Tonight I won't be at home.", "Tonight I'll not be at home."], note: "am - be sau will: will not be." }
  ] },
  { id: "compare", level: 5, title: "Các dạng so sánh", emoji: "⚖️", tip: "So sánh hơn: tính từ ngắn + -er than, tính từ dài more + adj + than. So sánh nhất: the + adj-est / the most + adj. Bằng nhau: as + adj + as (phủ định not as ... as).", items: [
    { s: "Tom is 1.60 m tall. Ben is 1.75 m tall.", task: "Viết một câu so sánh hơn với tall, bắt đầu bằng: Ben is ...", a: ["Ben is taller than Tom."], note: "tall - taller than." },
    { s: "This bag costs 10 dollars. That bag costs 20 dollars.", task: "Viết một câu so sánh hơn với cheap, bắt đầu bằng: This bag is ...", a: ["This bag is cheaper than that bag."], note: "cheap - cheaper than." },
    { s: "My sister is 20 years old. I am 20 years old.", task: "Viết lại với as ... as (dùng old), bắt đầu bằng: My sister is ...", a: ["My sister is as old as I am.", "My sister is as old as me."], note: "as + adj + as diễn tả bằng nhau." },
    { s: "Mount Everest is higher than all other mountains.", task: "Viết lại với so sánh nhất, bắt đầu bằng: Mount Everest is the highest ... và kết thúc bằng: in the world.", a: ["Mount Everest is the highest mountain in the world."], note: "the + adj-est + noun + in the world." },
    { s: "This book is more interesting than that book.", task: "Viết lại với not as ... as, bắt đầu bằng: That book ...", a: ["That book is not as interesting as this book.", "That book isn't as interesting as this book."], note: "A more adj than B = B is not as adj as A." },
    { s: "The red car is 5 years old. The blue car is 3 years old.", task: "Viết một câu so sánh hơn với old, bắt đầu bằng: The red car is ...", a: ["The red car is older than the blue car."], note: "old - older than." },
    { s: "Football is more popular than the other sports in my country.", task: "Viết lại với so sánh nhất, bắt đầu bằng: Football is the most popular ... và kết thúc bằng: in my country.", a: ["Football is the most popular sport in my country."], note: "the most + adj dài + noun." },
    { s: "My brother is taller than me.", task: "Viết lại với not as ... as, bắt đầu bằng: I ...", a: ["I am not as tall as my brother.", "I'm not as tall as my brother."], note: "A taller than B = B is not as tall as A." }
  ] },
  { id: "perfect", level: 6, title: "Hiện tại hoàn thành", emoji: "✅", tip: "have/has + V3 (quá khứ phân từ). Dùng for + khoảng thời gian hoặc since + mốc thời gian; already, yet, ever, never thường đi kèm. know - known, eat - eaten, see - seen.", items: [
    { s: "I know Tom. I met him five years ago.", task: "Viết một câu hiện tại hoàn thành với for, bắt đầu bằng: I have ...", a: ["I have known Tom for five years.", "I've known Tom for five years."], note: "have + V3 + for + khoảng thời gian." },
    { s: "She lives in Hue. She moved there in 2020.", task: "Viết một câu hiện tại hoàn thành với since, bắt đầu bằng: She has ...", a: ["She has lived in Hue since 2020.", "She's lived in Hue since 2020."], note: "has + V3 + since + mốc thời gian." },
    { s: "They finish their homework.", task: "Viết lại ở hiện tại hoàn thành, thêm already.", a: ["They have already finished their homework.", "They've already finished their homework.", "They have finished their homework already.", "They've finished their homework already."], note: "have + V3; already đứng sau have hoặc cuối câu." },
    { s: "He eats sushi.", task: "Viết lại ở hiện tại hoàn thành phủ định, thêm never (không dùng not).", a: ["He has never eaten sushi.", "He's never eaten sushi."], note: "has never + V3 (eat - eaten)." },
    { s: "Did you see this film?", task: "Viết lại thành câu hỏi hiện tại hoàn thành, thêm ever.", a: ["Have you ever seen this film?"], note: "Have + S + ever + V3 (see - seen)?" },
    { s: "I did not meet her.", task: "Viết lại ở hiện tại hoàn thành phủ định, thêm yet vào cuối câu.", a: ["I have not met her yet.", "I haven't met her yet."], note: "have not + V3 + yet." },
    { s: "My father works here. He started working here in 2010.", task: "Viết một câu hiện tại hoàn thành với since, bắt đầu bằng: My father has ...", a: ["My father has worked here since 2010."], note: "has + V3 + since + mốc thời gian." },
    { s: "We are friends. We became friends ten years ago.", task: "Viết một câu hiện tại hoàn thành với for, bắt đầu bằng: We have ...", a: ["We have been friends for ten years.", "We've been friends for ten years."], note: "be - been; have been + for + khoảng thời gian." }
  ] },
  { id: "passive", level: 7, title: "Câu bị động", emoji: "🔁", tip: "Bị động: tân ngữ lên làm chủ ngữ + be + V3 (+ by + tác nhân). Hiện tại: am/is/are + V3; quá khứ: was/were + V3; tương lai: will be + V3.", items: [
    { s: "People speak English all over the world.", task: "Viết lại thành câu bị động, bắt đầu bằng: English ... (không dùng by).", a: ["English is spoken all over the world."], note: "Hiện tại đơn bị động: is/are + V3 (speak - spoken)." },
    { s: "My mother cooks dinner every day.", task: "Viết lại thành câu bị động, bắt đầu bằng: Dinner ... (dùng by).", a: ["Dinner is cooked by my mother every day."], note: "Hiện tại đơn bị động: is + V3 + by + tác nhân." },
    { s: "They built this bridge in 1990.", task: "Viết lại thành câu bị động, bắt đầu bằng: This bridge ...", a: ["This bridge was built in 1990.", "This bridge was built by them in 1990."], note: "Quá khứ đơn bị động: was/were + V3 (build - built)." },
    { s: "Tom broke the window.", task: "Viết lại thành câu bị động, bắt đầu bằng: The window ... (dùng by).", a: ["The window was broken by Tom."], note: "Quá khứ đơn bị động: was + V3 (break - broken) + by Tom." },
    { s: "Someone stole my bike yesterday.", task: "Viết lại thành câu bị động, bắt đầu bằng: My bike ... (không dùng by).", a: ["My bike was stolen yesterday."], note: "was + V3 (steal - stolen); bỏ someone." },
    { s: "They will finish the work tomorrow.", task: "Viết lại thành câu bị động, bắt đầu bằng: The work ...", a: ["The work will be finished tomorrow.", "The work will be finished by them tomorrow."], note: "Tương lai bị động: will be + V3." },
    { s: "We will paint the wall next week.", task: "Viết lại thành câu bị động, bắt đầu bằng: The wall ...", a: ["The wall will be painted next week.", "The wall will be painted by us next week."], note: "Tương lai bị động: will be + V3." },
    { s: "Lan writes the letters.", task: "Viết lại thành câu bị động, bắt đầu bằng: The letters ... (dùng by).", a: ["The letters are written by Lan."], note: "Tân ngữ số nhiều nên dùng are + V3 (write - written)." }
  ] },
  { id: "conditional", level: 7, title: "Câu điều kiện loại 1 và 2", emoji: "🔀", tip: "Loại 1 (có thể xảy ra): If + hiện tại đơn, S + will + V. Loại 2 (không có thật ở hiện tại): If + quá khứ đơn (be - were), S + would + V.", items: [
    { s: "Study hard. You will pass the exam.", task: "Viết thành câu điều kiện loại 1, bắt đầu bằng: If you ...", a: ["If you study hard, you will pass the exam.", "If you study hard, you'll pass the exam."], note: "Loại 1: If + hiện tại đơn, S + will + V." },
    { s: "It may rain tomorrow. We will stay at home.", task: "Viết thành câu điều kiện loại 1, bắt đầu bằng: If it rains tomorrow, ...", a: ["If it rains tomorrow, we will stay at home.", "If it rains tomorrow, we'll stay at home."], note: "Loại 1: mệnh đề If dùng hiện tại đơn (rains)." },
    { s: "Hurry up. You will catch the bus.", task: "Viết thành câu điều kiện loại 1, bắt đầu bằng: If you hurry up, ...", a: ["If you hurry up, you will catch the bus.", "If you hurry up, you'll catch the bus."], note: "Loại 1: If + hiện tại đơn, will + V." },
    { s: "Tom does not study. He will fail the test.", task: "Viết thành câu điều kiện loại 1, bắt đầu bằng: If Tom ... (mệnh đề If phủ định).", a: ["If Tom does not study, he will fail the test.", "If Tom doesn't study, he will fail the test.", "If Tom does not study, he'll fail the test.", "If Tom doesn't study, he'll fail the test."], note: "Mệnh đề If phủ định: does not + V (hiện tại đơn)." },
    { s: "I do not have enough money, so I do not buy that car.", task: "Viết thành câu điều kiện loại 2, bắt đầu bằng: If I had enough money, ...", a: ["If I had enough money, I would buy that car.", "If I had enough money, I'd buy that car."], note: "Loại 2: If + quá khứ đơn, S + would + V." },
    { s: "She is not rich, so she does not travel around the world.", task: "Viết thành câu điều kiện loại 2, bắt đầu bằng: If she were rich, ...", a: ["If she were rich, she would travel around the world.", "If she were rich, she'd travel around the world."], note: "Loại 2: dùng were cho mọi chủ ngữ với be." },
    { s: "I am not a bird, so I cannot fly.", task: "Viết thành câu điều kiện loại 2, bắt đầu bằng: If I were a bird, ...", a: ["If I were a bird, I could fly.", "If I was a bird, I could fly."], note: "Loại 2: If + were, S + could/would + V." },
    { s: "I do not live near the sea, so I do not swim every day.", task: "Viết thành câu điều kiện loại 2, bắt đầu bằng: If I lived near the sea, ...", a: ["If I lived near the sea, I would swim every day.", "If I lived near the sea, I'd swim every day."], note: "Loại 2: If + quá khứ đơn, would + V." }
  ] },
  { id: "reported", level: 8, title: "Câu tường thuật", emoji: "💬", tip: "Lùi thì khi tường thuật: am/is - was, will - would, hiện tại đơn - quá khứ đơn; đổi đại từ. Câu hỏi Yes/No dùng if/whether, câu hỏi Wh- giữ từ để hỏi, trật tự như câu khẳng định.", items: [
    { s: "He said, 'I am tired.'", task: "Viết lại thành câu tường thuật, bắt đầu bằng: He said that ...", a: ["He said that he was tired.", "He said he was tired."], note: "am - was; I - he." },
    { s: "She said, 'I like this song.'", task: "Viết lại thành câu tường thuật, bắt đầu bằng: She said that ...", a: ["She said that she liked that song.", "She said she liked that song.", "She said that she liked this song.", "She said she liked this song."], note: "like - liked; I - she; this thường đổi thành that." },
    { s: "Tom said, 'I will come.'", task: "Viết lại thành câu tường thuật, bắt đầu bằng: Tom said that ...", a: ["Tom said that he would come.", "Tom said he would come."], note: "will - would; I - he." },
    { s: "They said, 'We are busy.'", task: "Viết lại thành câu tường thuật, bắt đầu bằng: They said that ...", a: ["They said that they were busy.", "They said they were busy."], note: "are - were; we - they." },
    { s: "She asked, 'Do they like tea?'", task: "Viết lại thành câu tường thuật, bắt đầu bằng: She asked if ... (hoặc whether).", a: ["She asked if they liked tea.", "She asked whether they liked tea."], note: "Yes/No: if/whether + S + V lùi thì (like - liked), bỏ do." },
    { s: "He asked, 'Where does she live?'", task: "Viết lại thành câu tường thuật, bắt đầu bằng: He asked where ...", a: ["He asked where she lived."], note: "Wh-: từ để hỏi + S + V lùi thì (does live - lived)." },
    { s: "Mary said, 'I do not eat meat.'", task: "Viết lại thành câu tường thuật, bắt đầu bằng: Mary said that ...", a: ["Mary said that she did not eat meat.", "Mary said that she didn't eat meat.", "Mary said she did not eat meat.", "Mary said she didn't eat meat."], note: "do not eat - did not eat; I - she." },
    { s: "The boy asked, 'What is her name?'", task: "Viết lại thành câu tường thuật, bắt đầu bằng: The boy asked what ...", a: ["The boy asked what her name was."], note: "Trật tự như câu khẳng định, is - was." }
  ] },
  { id: "sameway", level: 8, title: "Viết lại câu cùng nghĩa", emoji: "🧩", tip: "Các cấu trúc hay gặp: although/despite, so ... that, too ... to, enough to, unless (= if not), wish + quá khứ đơn (ước điều không có thật ở hiện tại).", items: [
    { s: "Although it rained, we went out.", task: "Viết lại với despite, bắt đầu bằng: Despite the rain, ...", a: ["Despite the rain, we went out."], note: "Although + mệnh đề = Despite + danh từ." },
    { s: "The box is so heavy that I cannot lift it.", task: "Viết lại với too ... to, bắt đầu bằng: The box is too heavy ...", a: ["The box is too heavy for me to lift.", "The box is too heavy to lift."], note: "so ... that ... cannot = too ... (for sb) to + V." },
    { s: "The tea is too hot for me to drink.", task: "Viết lại với so ... that, bắt đầu bằng: The tea is so hot that ...", a: ["The tea is so hot that I cannot drink it.", "The tea is so hot that I can't drink it."], note: "too ... to = so ... that ... cannot." },
    { s: "He is so strong that he can lift the box.", task: "Viết lại với enough to, bắt đầu bằng: He is strong enough ...", a: ["He is strong enough to lift the box."], note: "adj + enough + to + V." },
    { s: "If you do not hurry, you will be late.", task: "Viết lại với unless, bắt đầu bằng: Unless ...", a: ["Unless you hurry, you will be late."], note: "Unless = if ... not; mệnh đề sau unless dùng dạng khẳng định." },
    { s: "I am not tall.", task: "Viết lại với wish, bắt đầu bằng: I wish I ...", a: ["I wish I were tall.", "I wish I was tall."], note: "wish + quá khứ đơn (were) để ước điều trái với hiện tại." },
    { s: "I do not have a car.", task: "Viết lại với wish, bắt đầu bằng: I wish I ...", a: ["I wish I had a car."], note: "wish + quá khứ đơn (have - had)." },
    { s: "Despite being tired, she kept working.", task: "Viết lại với although, bắt đầu bằng: Although she ...", a: ["Although she was tired, she kept working."], note: "Despite + V-ing = Although + S + V." }
  ] }
];
