// Dữ liệu bài học: mỗi từ = [tiếng Anh, tiếng Việt, emoji]
const LEVELS = [
  {
    id: 1, name: "Cấp 1 · Làm quen", sub: "Bảng chữ cái, chào hỏi, số đếm, màu sắc", emoji: "🌱", color: "#22c55e",
    lessons: [
      { id: "abc1", title: "ABC (A–M)", emoji: "🔤", tip: "Mỗi chữ cái đi kèm 1 từ quen thuộc. Bấm 🔊 để nghe phát âm chuẩn Mỹ.", words: [
        ["Apple","Quả táo","🍎"],["Ball","Quả bóng","⚽"],["Cat","Con mèo","🐱"],["Dog","Con chó","🐶"],["Egg","Quả trứng","🥚"],["Fish","Con cá","🐟"],
        ["Gift","Món quà","🎁"],["Hat","Cái mũ","👒"],["Ice cream","Kem","🍦"],["Juice","Nước ép","🧃"],["Kite","Cái diều","🪁"],["Lion","Sư tử","🦁"],["Moon","Mặt trăng","🌙"]] },
      { id: "abc2", title: "ABC (N–Z)", emoji: "🔡", tip: "Chữ X thường gặp ở cuối từ: Box (cái hộp), Fox (con cáo).", words: [
        ["Nose","Cái mũi","👃"],["Orange","Quả cam","🍊"],["Pen","Cây bút","🖊️"],["Queen","Nữ hoàng","👸"],["Rabbit","Con thỏ","🐰"],["Sun","Mặt trời","☀️"],
        ["Tree","Cái cây","🌳"],["Umbrella","Cái ô","☂️"],["Water","Nước","💧"],["Box","Cái hộp","📦"],["Yacht","Du thuyền","⛵"],["Zebra","Ngựa vằn","🦓"]] },
      { id: "greet", title: "Chào hỏi", emoji: "👋", tip: "Hello dùng mọi lúc, Hi thân mật hơn. Good morning chỉ dùng buổi sáng.", words: [
        ["Hello","Xin chào","👋"],["Hi","Chào (thân mật)","🙋"],["Goodbye","Tạm biệt","🚪"],["Good morning","Chào buổi sáng","🌅"],["Good night","Chúc ngủ ngon","🌙"],
        ["Thank you","Cảm ơn","🙏"],["Sorry","Xin lỗi","😔"],["Please","Làm ơn","🥺"],["Yes","Vâng / Có","✅"],["No","Không","❌"],["Welcome","Chào mừng","🤗"]] },
      { id: "nums", title: "Số đếm 1–10", emoji: "🔢", tip: "Số 13–19 kết thúc bằng -teen, các số tròn chục kết thúc bằng -ty (twenty, thirty...).", words: [
        ["One","Một","1️⃣"],["Two","Hai","2️⃣"],["Three","Ba","3️⃣"],["Four","Bốn","4️⃣"],["Five","Năm","5️⃣"],
        ["Six","Sáu","6️⃣"],["Seven","Bảy","7️⃣"],["Eight","Tám","8️⃣"],["Nine","Chín","9️⃣"],["Ten","Mười","🔟"]] },
      { id: "colors", title: "Màu sắc", emoji: "🎨", tip: "Trong tiếng Anh tính từ đứng TRƯỚC danh từ: a red apple (một quả táo đỏ).", words: [
        ["Red","Màu đỏ","🔴"],["Blue","Xanh dương","🔵"],["Green","Xanh lá","🟢"],["Yellow","Màu vàng","🟡"],["Purple","Màu tím","🟣"],
        ["Black","Màu đen","⚫"],["White","Màu trắng","⚪"],["Brown","Màu nâu","🟤"],["Pink","Màu hồng","🌸"],["Gray","Màu xám","🩶"]] }
    ]
  },
  {
    id: 2, name: "Cấp 2 · Từ vựng cơ bản", sub: "Gia đình, động vật, đồ ăn, cơ thể", emoji: "🌿", color: "#0ea5e9",
    lessons: [
      { id: "family", title: "Gia đình", emoji: "👪", tip: "my + danh từ = của tôi: my mother (mẹ của tôi), my friend (bạn của tôi).", words: [
        ["Mother","Mẹ","👩"],["Father","Bố","👨"],["Sister","Chị / em gái","👧"],["Brother","Anh / em trai","👦"],["Grandmother","Bà","👵"],
        ["Grandfather","Ông","👴"],["Baby","Em bé","👶"],["Uncle","Chú / bác / cậu","👨‍🦱"],["Aunt","Cô / dì","👩‍🦱"],["Family","Gia đình","👪"],["Friend","Bạn bè","🧑‍🤝‍🧑"]] },
      { id: "animals", title: "Động vật", emoji: "🐘", tip: "Số nhiều thường thêm -s: one cat → two cats. Duck → ducks, Monkey → monkeys.", words: [
        ["Horse","Con ngựa","🐴"],["Cow","Con bò","🐮"],["Pig","Con heo","🐷"],["Chicken","Con gà","🐔"],["Duck","Con vịt","🦆"],["Bird","Con chim","🐦"],
        ["Monkey","Con khỉ","🐒"],["Elephant","Con voi","🐘"],["Tiger","Con hổ","🐯"],["Bear","Con gấu","🐻"],["Snake","Con rắn","🐍"],["Frog","Con ếch","🐸"]] },
      { id: "food", title: "Đồ ăn & thức uống", emoji: "🍜", tip: "Muốn gọi món: I would like a coffee, please. (Cho tôi một ly cà phê.)", words: [
        ["Rice","Cơm / gạo","🍚"],["Bread","Bánh mì","🍞"],["Noodles","Mì / phở","🍜"],["Meat","Thịt","🥩"],["Milk","Sữa","🥛"],["Coffee","Cà phê","☕"],
        ["Tea","Trà","🍵"],["Cake","Bánh ngọt","🍰"],["Soup","Súp / canh","🥣"],["Salad","Rau trộn","🥗"],["Pizza","Bánh pizza","🍕"]] },
      { id: "fruits", title: "Trái cây", emoji: "🍓", tip: "Dùng a trước phụ âm (a banana), an trước nguyên âm (an apple).", words: [
        ["Banana","Chuối","🍌"],["Mango","Xoài","🥭"],["Grape","Nho","🍇"],["Watermelon","Dưa hấu","🍉"],["Strawberry","Dâu tây","🍓"],["Pineapple","Dứa / thơm","🍍"],
        ["Lemon","Chanh vàng","🍋"],["Pear","Quả lê","🍐"],["Peach","Quả đào","🍑"],["Coconut","Dừa","🥥"],["Cherry","Anh đào","🍒"],["Tomato","Cà chua","🍅"]] },
      { id: "body", title: "Cơ thể", emoji: "🧍", tip: "Một số từ số nhiều đặc biệt: foot → feet (bàn chân), tooth → teeth (răng).", words: [
        ["Head","Cái đầu","🙂"],["Eye","Con mắt","👁️"],["Ear","Cái tai","👂"],["Mouth","Cái miệng","👄"],["Hand","Bàn tay","✋"],["Foot","Bàn chân","🦶"],
        ["Leg","Cái chân","🦵"],["Arm","Cánh tay","💪"],["Tooth","Cái răng","🦷"],["Hair","Tóc","💇"],["Heart","Trái tim","❤️"],["Brain","Bộ não","🧠"]] }
    ]
  },
  {
    id: 3, name: "Cấp 3 · Đời sống hằng ngày", sub: "Động từ, nhà cửa, trường học, thành phố, nghề nghiệp", emoji: "🌳", color: "#f59e0b",
    lessons: [
      { id: "verbs", title: "Động từ thông dụng", emoji: "🏃", tip: "I / you / we / they + động từ gốc (I eat). He / she / it + động từ thêm -s (she eats).", words: [
        ["Eat","Ăn","🍽️"],["Drink","Uống","🥤"],["Sleep","Ngủ","😴"],["Run","Chạy","🏃"],["Walk","Đi bộ","🚶"],["Read","Đọc","📖"],
        ["Write","Viết","✍️"],["Sing","Hát","🎤"],["Dance","Nhảy múa","💃"],["Swim","Bơi","🏊"],["Cook","Nấu ăn","🍳"],["Play","Chơi","🎮"]] },
      { id: "house", title: "Ngôi nhà", emoji: "🏠", tip: "Chỉ vị trí: in the kitchen (trong bếp), on the table (trên bàn).", words: [
        ["House","Ngôi nhà","🏠"],["Kitchen","Nhà bếp","🍳"],["Bedroom","Phòng ngủ","🛏️"],["Bathroom","Phòng tắm","🚿"],["Door","Cửa ra vào","🚪"],["Window","Cửa sổ","🪟"],
        ["Table","Cái bàn","🍽️"],["Chair","Cái ghế","🪑"],["Sofa","Ghế sofa","🛋️"],["Lamp","Cái đèn","💡"],["Key","Chìa khóa","🔑"],["Garden","Khu vườn","🌷"]] },
      { id: "school", title: "Trường học", emoji: "🏫", tip: "Hỏi bài: What is this? — It is a book. (Đây là cái gì? — Đó là quyển sách.)", words: [
        ["School","Trường học","🏫"],["Teacher","Giáo viên","🧑‍🏫"],["Student","Học sinh","🧑‍🎓"],["Book","Quyển sách","📚"],["Pencil","Bút chì","✏️"],["Bag","Cái cặp","🎒"],
        ["Homework","Bài tập về nhà","📝"],["Computer","Máy tính","💻"],["Ruler","Cái thước","📏"],["Notebook","Quyển vở","📓"],["Classroom","Lớp học","🏛️"]] },
      { id: "town", title: "Thành phố", emoji: "🏙️", tip: "Hỏi đường: Where is the bank? (Ngân hàng ở đâu?)", words: [
        ["Hospital","Bệnh viện","🏥"],["Market","Chợ","🛒"],["Park","Công viên","🏞️"],["Bank","Ngân hàng","🏦"],["Restaurant","Nhà hàng","🍴"],["Airport","Sân bay","🛫"],
        ["Station","Nhà ga","🚉"],["Shop","Cửa hàng","🏪"],["Library","Thư viện","📖"],["Cinema","Rạp chiếu phim","🎬"],["Street","Con đường","🛣️"],["Bridge","Cây cầu","🌉"]] },
      { id: "weather", title: "Thời tiết", emoji: "⛅", tip: "Hỏi thời tiết: What is the weather like? — It is sunny. (Trời nắng.)", words: [
        ["Sunny","Có nắng","☀️"],["Rainy","Có mưa","🌧️"],["Cloudy","Có mây","☁️"],["Windy","Có gió","💨"],["Snowy","Có tuyết","❄️"],
        ["Hot","Nóng","🥵"],["Cold","Lạnh","🥶"],["Storm","Cơn bão","⛈️"],["Rainbow","Cầu vồng","🌈"],["Fog","Sương mù","🌫️"]] },
      { id: "jobs", title: "Nghề nghiệp", emoji: "👷", tip: "Giới thiệu nghề: I am a doctor. (Tôi là bác sĩ.) Dùng a/an trước nghề.", words: [
        ["Doctor","Bác sĩ","🧑‍⚕️"],["Engineer","Kỹ sư","👷"],["Farmer","Nông dân","🧑‍🌾"],["Chef","Đầu bếp","🧑‍🍳"],["Police officer","Cảnh sát","👮"],["Singer","Ca sĩ","🎤"],
        ["Artist","Họa sĩ","🧑‍🎨"],["Pilot","Phi công","🧑‍✈️"],["Firefighter","Lính cứu hỏa","🧑‍🚒"],["Scientist","Nhà khoa học","🧑‍🔬"],["Driver","Tài xế","🚕"]] }
    ]
  },
  {
    id: 4, name: "Cấp 4 · Giao tiếp đầu tiên", sub: "Cảm xúc, thời gian, phương tiện, câu giao tiếp", emoji: "🌟", color: "#a855f7",
    lessons: [
      { id: "feel", title: "Cảm xúc & tính từ", emoji: "😊", tip: "I am + tính từ: I am happy (Tôi vui). Rút gọn: I'm happy.", words: [
        ["Happy","Vui vẻ","😊"],["Sad","Buồn","😢"],["Angry","Tức giận","😠"],["Tired","Mệt","😩"],["Hungry","Đói","🤤"],["Thirsty","Khát","🥵"],
        ["Scared","Sợ hãi","😨"],["Surprised","Ngạc nhiên","😲"],["Bored","Chán","🥱"],["Excited","Hào hứng","🤩"],["Big","To, lớn","🐘"],["Small","Nhỏ bé","🐜"]] },
      { id: "time", title: "Thứ & thời gian", emoji: "📅", tip: "Dùng on trước thứ: on Monday (vào thứ Hai). Tên thứ luôn viết hoa.", words: [
        ["Monday","Thứ Hai","📅"],["Tuesday","Thứ Ba","📅"],["Wednesday","Thứ Tư","📅"],["Thursday","Thứ Năm","📅"],["Friday","Thứ Sáu","🎉"],
        ["Saturday","Thứ Bảy","😎"],["Sunday","Chủ nhật","🛌"],["Today","Hôm nay","📆"],["Tomorrow","Ngày mai","⏭️"],["Yesterday","Hôm qua","⏮️"]] },
      { id: "transport", title: "Phương tiện", emoji: "🚌", tip: "Đi bằng phương tiện: by bus, by car, by train. Đi bộ là on foot.", words: [
        ["Car","Ô tô","🚗"],["Bus","Xe buýt","🚌"],["Bike","Xe đạp","🚲"],["Motorbike","Xe máy","🏍️"],["Train","Tàu hỏa","🚆"],["Plane","Máy bay","✈️"],
        ["Boat","Thuyền","⛵"],["Taxi","Xe taxi","🚕"],["Truck","Xe tải","🚚"],["Helicopter","Trực thăng","🚁"],["Subway","Tàu điện ngầm","🚇"]] },
      { id: "phrases", title: "Câu giao tiếp", emoji: "💬", tip: "Đây là các câu hoàn chỉnh. Ở bài Xếp chữ bạn sẽ sắp xếp từng TỪ thành câu đúng.", words: [
        ["My name is Anna","Tên tôi là Anna","👤"],["How are you","Bạn khỏe không","🙂"],["I am fine","Tôi khỏe","👍"],["Nice to meet you","Rất vui được gặp bạn","🤝"],
        ["What is your name","Bạn tên là gì","❓"],["I am from Vietnam","Tôi đến từ Việt Nam","🇻🇳"],["I like pizza","Tôi thích pizza","🍕"],["Where is the toilet","Nhà vệ sinh ở đâu","🚻"],
        ["How much is it","Cái này giá bao nhiêu","💰"],["I do not understand","Tôi không hiểu","🤷"],["Please speak slowly","Làm ơn nói chậm lại","🐢"],["See you tomorrow","Hẹn gặp ngày mai","👋"]] }
    ]
  }
];
