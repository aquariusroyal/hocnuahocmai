(function () {
  const add = (lv, lesson) => LEVELS.find(l => l.id === lv).lessons.push(lesson);
  add(3, { id: "sports", title: "Thể thao", emoji: "⚽", tip: "Với môn thể thao, người Mỹ nói play soccer, play tennis nhưng go swimming, go cycling.", words: [
    ["Soccer","Bóng đá","⚽"],["Basketball","Bóng rổ","🏀"],["Volleyball","Bóng chuyền","🏐"],["Badminton","Cầu lông","🏸"],["Tennis","Quần vợt","🎾"],["Golf","Gôn","⛳"],
    ["Boxing","Quyền anh","🥊"],["Swimming","Bơi lội","🏊"],["Cycling","Đua xe đạp","🚴"],["Referee","Trọng tài","🧑‍⚖️"],["Stadium","Sân vận động","🏟️"],["Medal","Huy chương","🏅"]] });
  add(3, { id: "restaurant", title: "Nhà hàng", emoji: "🍽️", tip: "Khi gọi món, bạn có thể nói I would like... (Tôi muốn...) cho lịch sự.", words: [
    ["Appetizer","Món khai vị","🥗"],["Main course","Món chính","🍛"],["Chopsticks","Đôi đũa","🥢"],["Napkin","Khăn ăn","🧻"],["Spicy","Cay","🌶️"],["Delicious","Ngon","😋"],
    ["Sweet","Ngọt","🍬"],["Sour","Chua","🍋"],["Bitter","Đắng","☕"],["Vegetarian","Người ăn chay","🥦"],["Salt","Muối","🧂"],["Sauce","Nước sốt","🥫"]] });
  add(3, { id: "music", title: "Âm nhạc & giải trí", emoji: "🎵", tip: "Nói play the guitar, play the piano (có the) khi chơi nhạc cụ.", words: [
    ["Guitar","Đàn ghi-ta","🎸"],["Piano","Đàn dương cầm","🎹"],["Drum","Cái trống","🥁"],["Violin","Đàn vĩ cầm","🎻"],["Movie","Bộ phim","🎬"],["Music","Âm nhạc","🎵"],
    ["Painting","Bức tranh","🖼️"],["Concert","Buổi hòa nhạc","🎤"],["Song","Bài hát","🎶"],["Actor","Diễn viên","🎭"],["Theater","Nhà hát","🏛️"],["Microphone","Micro","🎙️"]] });
  add(4, { id: "bignum", title: "Số lớn & số thứ tự", emoji: "🔢", tip: "Số thứ tự thường thêm th: fourth, fifth. Riêng first, second, third là bất quy tắc.", words: [
    ["Eleven","Mười một","1️⃣"],["Twelve","Mười hai","🕛"],["Twenty","Hai mươi","2️⃣"],["Thirty","Ba mươi","3️⃣"],["Fifty","Năm mươi","5️⃣"],["Hundred","Một trăm","💯"],
    ["Thousand","Một nghìn","🔟"],["Million","Một triệu","💰"],["First","Thứ nhất","🥇"],["Second","Thứ hai","🥈"],["Third","Thứ ba","🥉"],["Half","Một nửa","🍕"]] });
  add(4, { id: "months", title: "Các tháng trong năm", emoji: "📅", tip: "Tên tháng trong tiếng Anh luôn viết hoa chữ cái đầu.", words: [
    ["January","Tháng Một","❄️"],["February","Tháng Hai","💝"],["March","Tháng Ba","🌱"],["April","Tháng Tư","🌦️"],["May","Tháng Năm","🌸"],["June","Tháng Sáu","☀️"],
    ["July","Tháng Bảy","🏖️"],["August","Tháng Tám","🌻"],["September","Tháng Chín","🎒"],["October","Tháng Mười","🎃"],["November","Tháng Mười Một","🍂"],["December","Tháng Mười Hai","🎄"]] });
  add(4, { id: "seasons", title: "Mùa & lễ hội", emoji: "🎆", tip: "Autumn là cách nói của Anh, người Mỹ hay dùng Fall. Cả hai đều đúng.", words: [
    ["Spring","Mùa xuân","🌷"],["Summer","Mùa hè","🌞"],["Autumn","Mùa thu","🍁"],["Winter","Mùa đông","⛄"],["Christmas","Lễ Giáng sinh","🎅"],["New Year","Năm mới","🎊"],
    ["Birthday","Sinh nhật","🎂"],["Holiday","Kỳ nghỉ","🏝️"],["Festival","Lễ hội","🎪"],["Fireworks","Pháo hoa","🎆"],["Lantern","Đèn lồng","🏮"],["Party","Bữa tiệc","🎉"]] });
  add(4, { id: "phrases2", title: "Câu giao tiếp 2", emoji: "💬", tip: "Dùng Can I have... để xin thứ gì đó một cách lịch sự.", words: [
    ["Can I have some water","Cho tôi xin ít nước","💧"],["I am looking for a hotel","Tôi đang tìm một khách sạn","🏨"],["It is very nice here","Ở đây rất đẹp","😊"],["What do you do for fun","Bạn làm gì để giải trí","🎮"],
    ["Where is the bus stop","Trạm xe buýt ở đâu","🚌"],["I would like a cup of coffee","Tôi muốn một tách cà phê","☕"],["How long does it take","Mất bao lâu","⏱️"],["I am here on holiday","Tôi đến đây để nghỉ mát","🧳"],
    ["Can you take a photo of me","Bạn chụp giúp tôi một tấm ảnh được không","📸"],["I need to buy a ticket","Tôi cần mua một vé","🎫"],["Do you have a table for two","Bạn có bàn cho hai người không","🍽️"],["Let us go together","Chúng ta cùng đi nhé","🚶"]] });
  window.EX = window.EX || {};
  Object.assign(window.EX, {
    "soccer": ["My brother plays soccer every weekend.", "Anh trai tôi chơi bóng đá mỗi cuối tuần."],
    "basketball": ["They play basketball after school.", "Họ chơi bóng rổ sau giờ học."],
    "volleyball": ["We play volleyball on the beach.", "Chúng tôi chơi bóng chuyền trên bãi biển."],
    "badminton": ["She plays badminton with her mother.", "Cô ấy chơi cầu lông với mẹ."],
    "tennis": ["He hits the tennis ball very hard.", "Anh ấy đánh bóng tennis rất mạnh."],
    "golf": ["My grandfather plays golf on Sundays.", "Ông tôi chơi gôn vào Chủ nhật."],
    "boxing": ["Boxing is a tough sport.", "Quyền anh là một môn thể thao khắc nghiệt."],
    "swimming": ["Swimming is good for your health.", "Bơi lội tốt cho sức khỏe."],
    "cycling": ["I go cycling in the park.", "Tôi đi đạp xe trong công viên."],
    "referee": ["The referee blew his whistle.", "Trọng tài thổi còi."],
    "stadium": ["The stadium is full of fans.", "Sân vận động đầy người hâm mộ."],
    "medal": ["She won a gold medal.", "Cô ấy giành được một huy chương vàng."],
    "appetizer": ["I ordered a small appetizer.", "Tôi gọi một món khai vị nhỏ."],
    "main course": ["The main course is grilled fish.", "Món chính là cá nướng."],
    "chopsticks": ["He eats noodles with chopsticks.", "Anh ấy ăn mì bằng đũa."],
    "napkin": ["Please give me a napkin.", "Làm ơn đưa tôi một cái khăn ăn."],
    "spicy": ["This soup is too spicy for me.", "Món súp này quá cay với tôi."],
    "delicious": ["The cake is really delicious.", "Chiếc bánh này thật sự rất ngon."],
    "sweet": ["I like sweet tea.", "Tôi thích trà ngọt."],
    "sour": ["This lemon is very sour.", "Quả chanh này rất chua."],
    "bitter": ["Black coffee tastes bitter.", "Cà phê đen có vị đắng."],
    "vegetarian": ["My sister is a vegetarian.", "Chị tôi là người ăn chay."],
    "salt": ["Please pass the salt.", "Làm ơn đưa giúp tôi lọ muối."],
    "sauce": ["This sauce is very tasty.", "Nước sốt này rất ngon."],
    "guitar": ["She plays the guitar very well.", "Cô ấy chơi ghi-ta rất giỏi."],
    "piano": ["My daughter practices the piano daily.", "Con gái tôi tập đàn piano mỗi ngày."],
    "drum": ["He plays the drum in a band.", "Anh ấy chơi trống trong một ban nhạc."],
    "violin": ["The violin sounds beautiful.", "Đàn vĩ cầm nghe thật hay."],
    "movie": ["We watched a funny movie last night.", "Tối qua chúng tôi xem một bộ phim hài."],
    "music": ["I listen to music on the bus.", "Tôi nghe nhạc trên xe buýt."],
    "painting": ["This painting is very old.", "Bức tranh này rất cũ."],
    "concert": ["We went to a concert last Friday.", "Thứ Sáu tuần trước chúng tôi đi xem hòa nhạc."],
    "song": ["This song is my favorite.", "Bài hát này là bài tôi thích nhất."],
    "actor": ["He is a famous actor.", "Anh ấy là một diễn viên nổi tiếng."],
    "theater": ["The theater opens at seven.", "Nhà hát mở cửa lúc bảy giờ."],
    "microphone": ["The singer holds a microphone.", "Ca sĩ cầm một cái micro."],
    "eleven": ["There are eleven players on the team.", "Có mười một cầu thủ trong đội."],
    "twelve": ["The party starts at twelve.", "Bữa tiệc bắt đầu lúc mười hai giờ."],
    "twenty": ["She is twenty years old.", "Cô ấy hai mươi tuổi."],
    "thirty": ["The class has thirty students.", "Lớp có ba mươi học sinh."],
    "fifty": ["This shirt costs fifty dollars.", "Chiếc áo này giá năm mươi đô la."],
    "hundred": ["I have one hundred stamps.", "Tôi có một trăm con tem."],
    "thousand": ["The city has a thousand bikes.", "Thành phố có một nghìn chiếc xe đạp."],
    "million": ["Over a million people live here.", "Hơn một triệu người sống ở đây."],
    "first": ["I am the first student in class.", "Tôi là học sinh đầu tiên trong lớp."],
    "second": ["He finished in second place.", "Anh ấy về đích ở vị trí thứ hai."],
    "third": ["My office is on the third floor.", "Văn phòng tôi ở tầng ba."],
    "half": ["I ate half of the cake.", "Tôi đã ăn một nửa chiếc bánh."],
    "january": ["My birthday is in January.", "Sinh nhật tôi vào Tháng Một."],
    "february": ["February is a short month.", "Tháng Hai là một tháng ngắn."],
    "march": ["Spring starts in March.", "Mùa xuân bắt đầu vào Tháng Ba."],
    "april": ["It rains a lot in April.", "Tháng Tư trời mưa nhiều."],
    "may": ["We travel in May.", "Chúng tôi đi du lịch vào Tháng Năm."],
    "june": ["School ends in June.", "Năm học kết thúc vào Tháng Sáu."],
    "july": ["It is very hot in July.", "Tháng Bảy trời rất nóng."],
    "august": ["We go to the beach in August.", "Chúng tôi đi biển vào Tháng Tám."],
    "september": ["School starts in September.", "Năm học bắt đầu vào Tháng Chín."],
    "october": ["The weather is cool in October.", "Thời tiết mát mẻ vào Tháng Mười."],
    "november": ["November is a cold month.", "Tháng Mười Một là một tháng lạnh."],
    "december": ["Christmas is in December.", "Giáng sinh vào Tháng Mười Hai."],
    "spring": ["Flowers bloom in spring.", "Hoa nở vào mùa xuân."],
    "summer": ["We swim in the sea in summer.", "Chúng tôi bơi biển vào mùa hè."],
    "autumn": ["The leaves fall in autumn.", "Lá rụng vào mùa thu."],
    "winter": ["It snows in winter.", "Trời có tuyết vào mùa đông."],
    "christmas": ["We decorate a tree at Christmas.", "Chúng tôi trang trí cây thông vào dịp Giáng sinh."],
    "new year": ["We celebrate New Year with fireworks.", "Chúng tôi đón năm mới bằng pháo hoa."],
    "birthday": ["Today is my birthday.", "Hôm nay là sinh nhật của tôi."],
    "holiday": ["We have a long holiday in summer.", "Chúng tôi có kỳ nghỉ dài vào mùa hè."],
    "festival": ["The festival is held every year.", "Lễ hội được tổ chức mỗi năm."],
    "fireworks": ["The kids love the fireworks.", "Bọn trẻ rất thích pháo hoa."],
    "lantern": ["She made a paper lantern.", "Cô ấy làm một chiếc đèn lồng giấy."],
    "party": ["We are having a party tonight.", "Tối nay chúng tôi có một bữa tiệc."]
  });
})();
