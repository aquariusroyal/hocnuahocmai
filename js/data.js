// Dữ liệu bài học: mỗi từ = [tiếng Anh, tiếng Việt, emoji]
const LEVELS = [
  {
    id: 1, name: "Cấp 1 · Làm quen", sub: "Bảng chữ cái, chào hỏi, số đếm, màu sắc", emoji: "🎄", color: "#c62828",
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
    id: 2, name: "Cấp 2 · Từ vựng cơ bản", sub: "Gia đình, động vật, đồ ăn, cơ thể", emoji: "⛄", color: "#2e7d32",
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
    id: 3, name: "Cấp 3 · Đời sống hằng ngày", sub: "Động từ, nhà cửa, trường học, thành phố, nghề nghiệp", emoji: "🎁", color: "#d4a017",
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
    id: 4, name: "Cấp 4 · Giao tiếp đầu tiên", sub: "Cảm xúc, thời gian, phương tiện, câu giao tiếp", emoji: "🔔", color: "#1565c0",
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
  },
  {
    id: 5, name: "Cấp 5 · Mở rộng vốn từ", sub: "Mua sắm, du lịch, sức khỏe, công nghệ, thiên nhiên, quá khứ", emoji: "🦌", color: "#ad1457",
    lessons: [
      { id: "shop", title: "Mua sắm", emoji: "🛍️", tip: "Hỏi giá: How much is this? Muốn giảm giá: Can I have a discount?", words: [
        ["Price","Giá tiền","🏷️"],["Cheap","Rẻ","💸"],["Expensive","Đắt","💎"],["Discount","Giảm giá","🔖"],["Receipt","Hóa đơn","🧾"],["Customer","Khách hàng","🧑‍💼"],
        ["Cash","Tiền mặt","💵"],["Basket","Cái giỏ","🧺"],["Size","Kích cỡ","📐"],["Change","Tiền thối","🪙"],["Sale","Khuyến mãi","📣"],["Wallet","Cái ví","👛"]] },
      { id: "travel", title: "Du lịch", emoji: "🧳", tip: "Đặt phòng: I would like to book a room for two nights. (Tôi muốn đặt phòng 2 đêm.)", words: [
        ["Passport","Hộ chiếu","🛂"],["Ticket","Vé","🎫"],["Luggage","Hành lý","🧳"],["Hotel","Khách sạn","🏨"],["Map","Bản đồ","🗺️"],["Tourist","Khách du lịch","📸"],
        ["Reservation","Đặt chỗ","📋"],["Journey","Chuyến đi","🛤️"],["Destination","Điểm đến","📍"],["Visa","Thị thực","🛃"],["Souvenir","Quà lưu niệm","🎎"],["Passenger","Hành khách","🧍"]] },
      { id: "health", title: "Sức khỏe", emoji: "🩺", tip: "Nói về bệnh: I have a headache. (Tôi bị đau đầu.) Dùng have, không dùng am.", words: [
        ["Headache","Đau đầu","🤕"],["Fever","Sốt","🌡️"],["Medicine","Thuốc","💊"],["Cough","Ho","😷"],["Pharmacy","Hiệu thuốc","⚕️"],["Dentist","Nha sĩ","🪥"],
        ["Healthy","Khỏe mạnh","🥦"],["Exercise","Tập thể dục","🏋️"],["Injury","Chấn thương","🩹"],["Appointment","Cuộc hẹn","🗓️"],["Allergy","Dị ứng","🤧"],["Vitamin","Vitamin","🍊"]] },
      { id: "tech", title: "Công nghệ", emoji: "📱", tip: "Nhiều từ công nghệ dùng làm động từ: to download, to upload, to click, to search.", words: [
        ["Phone","Điện thoại","📱"],["Internet","Mạng Internet","🌐"],["Password","Mật khẩu","🔐"],["Website","Trang web","🖥️"],["Email","Thư điện tử","📧"],["Camera","Máy ảnh","📷"],
        ["Screen","Màn hình","📺"],["Keyboard","Bàn phím","⌨️"],["Battery","Pin","🔋"],["Download","Tải xuống","⬇️"],["Headphones","Tai nghe","🎧"],["Printer","Máy in","🖨️"]] },
      { id: "nature", title: "Thiên nhiên", emoji: "🏔️", tip: "So sánh nhất: the highest mountain (ngọn núi cao nhất), the longest river (con sông dài nhất).", words: [
        ["Mountain","Ngọn núi","🏔️"],["River","Dòng sông","🏞️"],["Forest","Khu rừng","🌲"],["Ocean","Đại dương","🌊"],["Desert","Sa mạc","🏜️"],["Island","Hòn đảo","🏝️"],
        ["Volcano","Núi lửa","🌋"],["Lake","Cái hồ","🛶"],["Waterfall","Thác nước","💦"],["Beach","Bãi biển","🏖️"],["Cave","Hang động","🕳️"],["Valley","Thung lũng","⛰️"]] },
      { id: "past", title: "Động từ quá khứ", emoji: "⏮️", tip: "Động từ bất quy tắc phải học thuộc: go → went, eat → ate, see → saw, buy → bought.", words: [
        ["Went","Đã đi (go)","🚶"],["Ate","Đã ăn (eat)","🍽️"],["Saw","Đã thấy (see)","👀"],["Bought","Đã mua (buy)","🛒"],["Came","Đã đến (come)","📥"],["Took","Đã lấy (take)","🤲"],
        ["Made","Đã làm (make)","🛠️"],["Gave","Đã cho (give)","🎁"],["Found","Đã tìm thấy (find)","🔎"],["Wrote","Đã viết (write)","✍️"],["Spoke","Đã nói (speak)","🗣️"],["Slept","Đã ngủ (sleep)","😴"]] }
    ]
  },
  {
    id: 6, name: "Cấp 6 · Trung cấp", sub: "Tính cách, công việc, môi trường, cụm động từ, câu hỏi & thì", emoji: "🌟", color: "#00897b",
    lessons: [
      { id: "traits", title: "Tính cách", emoji: "🧠", tip: "Thêm very / quite / really trước tính từ để nhấn mạnh: very honest, really creative.", words: [
        ["Honest","Trung thực","🤞"],["Brave","Dũng cảm","🦸"],["Polite","Lịch sự","🙇"],["Lazy","Lười biếng","🦥"],["Generous","Hào phóng","🎁"],["Curious","Tò mò","🧐"],
        ["Patient","Kiên nhẫn","⏳"],["Stubborn","Bướng bỉnh","🐂"],["Ambitious","Đầy tham vọng","🎯"],["Creative","Sáng tạo","💡"],["Shy","Nhút nhát","🙈"],["Friendly","Thân thiện","😄"]] },
      { id: "work", title: "Công việc & văn phòng", emoji: "💼", tip: "Gặp gỡ đồng nghiệp: I work for a company. / I work as an engineer.", words: [
        ["Meeting","Cuộc họp","👥"],["Salary","Tiền lương","💰"],["Colleague","Đồng nghiệp","🤝"],["Manager","Quản lý","🧑‍💼"],["Deadline","Hạn chót","⏰"],["Interview","Phỏng vấn","🎙️"],
        ["Resume","Sơ yếu lý lịch","📄"],["Project","Dự án","📊"],["Boss","Sếp","😎"],["Promotion","Thăng chức","📈"],["Contract","Hợp đồng","📝"],["Office","Văn phòng","🏢"]] },
      { id: "env", title: "Môi trường", emoji: "🌍", tip: "Dùng should để khuyên: We should recycle more. (Chúng ta nên tái chế nhiều hơn.)", words: [
        ["Pollution","Ô nhiễm","🏭"],["Recycle","Tái chế","♻️"],["Climate","Khí hậu","🌡️"],["Energy","Năng lượng","⚡"],["Waste","Rác thải","🗑️"],["Planet","Hành tinh","🪐"],
        ["Plastic","Nhựa","🥤"],["Protect","Bảo vệ","🛡️"],["Endangered","Có nguy cơ tuyệt chủng","🐼"],["Solar","Năng lượng mặt trời","🔆"],["Flood","Lũ lụt","🌊"],["Drought","Hạn hán","🏜️"]] },
      { id: "phrasal", title: "Cụm động từ", emoji: "🔗", tip: "Cụm động từ = động từ + giới từ, nghĩa thường khác hẳn: give up = từ bỏ, look after = chăm sóc.", words: [
        ["Give up","Từ bỏ","🏳️"],["Look for","Tìm kiếm","🔍"],["Turn on","Bật lên","🔛"],["Turn off","Tắt đi","📴"],["Get up","Thức dậy","⏰"],["Put on","Mặc vào","👕"],
        ["Take off","Cởi ra / cất cánh","🛫"],["Find out","Tìm ra","🕵️"],["Come back","Quay lại","↩️"],["Look after","Chăm sóc","🤱"],["Wake up","Tỉnh giấc","🌅"],["Sit down","Ngồi xuống","💺"]] },
      { id: "qwords", title: "Hỏi & trả lời", emoji: "❓", tip: "Từ để hỏi đứng đầu câu: What, Where, When, Why, Who, How. Sau đó là trợ động từ: What do you do?", words: [
        ["What do you do","Bạn làm nghề gì","💼"],["Where do you live","Bạn sống ở đâu","🏠"],["When is your birthday","Sinh nhật bạn khi nào","🎂"],["Why are you late","Sao bạn đến muộn","⏰"],
        ["Who is your teacher","Giáo viên của bạn là ai","🧑‍🏫"],["How old are you","Bạn bao nhiêu tuổi","🔢"],["What time is it","Mấy giờ rồi","🕐"],["Can you help me","Bạn giúp tôi được không","🆘"],
        ["Do you speak English","Bạn nói tiếng Anh không","🗣️"],["How do you spell it","Từ đó đánh vần thế nào","🔡"],["What does it mean","Nó có nghĩa là gì","🤔"],["Could you repeat that","Bạn nhắc lại được không","🔁"]] },
      { id: "tenses", title: "Câu ở các thì", emoji: "⏳", tip: "Quá khứ: went, ate. Tương lai: will + động từ. Hiện tại tiếp diễn: am/is/are + V-ing.", words: [
        ["I went to the market yesterday","Hôm qua tôi đã đi chợ","🛒"],["She is reading a book now","Bây giờ cô ấy đang đọc sách","📖"],["We will travel to Da Nang next week","Tuần sau chúng tôi sẽ đi Đà Nẵng","🏖️"],
        ["He has lived here for five years","Anh ấy sống ở đây được năm năm","🏘️"],["They were playing football","Họ đã đang chơi bóng đá","⚽"],["I am going to learn English every day","Tôi sẽ học tiếng Anh mỗi ngày","📚"],
        ["She did not come to school","Cô ấy đã không đến trường","🏫"],["What did you eat for lunch","Bạn đã ăn gì cho bữa trưa","🍱"],["It will rain tomorrow","Ngày mai trời sẽ mưa","🌧️"],["My brother is taller than me","Anh trai tôi cao hơn tôi","📏"]] }
    ]
  },
  {
    id: 7, name: "Cấp 7 · Nâng cao", sub: "Danh từ trừu tượng, tính từ nâng cao, thành ngữ, câu phức", emoji: "❄️", color: "#5c6bc0",
    lessons: [
      { id: "abstract", title: "Danh từ trừu tượng", emoji: "💭", tip: "Nhiều danh từ trừu tượng có đuôi -tion, -ment, -ness, -ity: achievement, happiness, responsibility.", words: [
        ["Opportunity","Cơ hội","🚪"],["Experience","Kinh nghiệm","🧭"],["Knowledge","Kiến thức","📚"],["Challenge","Thử thách","🧗"],["Achievement","Thành tựu","🏆"],["Responsibility","Trách nhiệm","⚖️"],
        ["Relationship","Mối quan hệ","💞"],["Society","Xã hội","🏙️"],["Independence","Sự độc lập","🕊️"],["Freedom","Tự do","🦅"],["Honesty","Sự trung thực","🤞"],["Behavior","Hành vi","🎭"]] },
      { id: "advadj", title: "Tính từ nâng cao", emoji: "🌟", tip: "Tính từ phủ định thường thêm tiền tố: un- (unusual), in- (inevitable), im- (impossible).", words: [
        ["Reliable","Đáng tin cậy","🤝"],["Efficient","Hiệu quả","⚙️"],["Flexible","Linh hoạt","🤸"],["Sufficient","Đủ","✅"],["Significant","Đáng kể","📊"],["Essential","Thiết yếu","🔑"],
        ["Reasonable","Hợp lý","⚖️"],["Controversial","Gây tranh cãi","🔥"],["Inevitable","Không thể tránh","🌀"],["Ambiguous","Mơ hồ","🌫️"],["Obvious","Hiển nhiên","👁️"],["Temporary","Tạm thời","⏱️"]] },
      { id: "idioms", title: "Thành ngữ", emoji: "🎭", tip: "Thành ngữ không dịch từng chữ được. Break the ice nghĩa là phá vỡ sự ngượng ngùng, không phải đập băng!", words: [
        ["Break the ice","Phá vỡ sự ngượng ngùng","🧊"],["Piece of cake","Dễ như ăn bánh","🍰"],["Under the weather","Không khỏe","🌧️"],["Once in a blue moon","Hiếm khi","🌙"],["Hit the books","Học chăm chỉ","📚"],
        ["Cost an arm and a leg","Rất đắt đỏ","💸"],["Spill the beans","Lỡ lời tiết lộ bí mật","🫘"],["Call it a day","Kết thúc công việc hôm nay","🌆"],["Better late than never","Muộn còn hơn không","⏳"],["Let the cat out of the bag","Để lộ bí mật","🐈"],
        ["Kill two birds with one stone","Một công đôi việc","🎯"],["The ball is in your court","Đến lượt bạn quyết định","🎾"]] },
      { id: "complex", title: "Câu phức", emoji: "🧩", tip: "Câu điều kiện loại 1: If + hiện tại, will + V. Loại 2: If + quá khứ, would + V (điều không có thật).", words: [
        ["If it rains we will stay home","Nếu trời mưa chúng tôi sẽ ở nhà","🏠"],["If I were you I would study more","Nếu tôi là bạn tôi sẽ học nhiều hơn","📖"],["The book that I borrowed was interesting","Quyển sách tôi mượn rất thú vị","📕"],
        ["She has already finished her homework","Cô ấy đã làm xong bài tập","✅"],["I wish I could speak English fluently","Ước gì tôi nói tiếng Anh trôi chảy","🗣️"],["He suggested that we leave early","Anh ấy đề nghị chúng ta đi sớm","🚪"],
        ["Despite the rain we went out","Mặc dù mưa chúng tôi vẫn ra ngoài","☔"],["I have never been to Japan","Tôi chưa từng đến Nhật Bản","🇯🇵"],["Although he was tired he kept working","Dù mệt anh ấy vẫn tiếp tục làm việc","💪"],
        ["You should have called me","Lẽ ra bạn nên gọi cho tôi","📞"],["The more you practice the better you become","Càng luyện tập bạn càng giỏi","📈"],["I used to play the piano","Tôi từng chơi piano","🎹"]] },
      { id: "bizeng", title: "Tiếng Anh công việc", emoji: "📈", tip: "Email công việc lịch sự: Dear Mr. Smith, ... Best regards. Dùng could / would để nhờ vả lịch sự.", words: [
        ["Invoice","Hóa đơn thanh toán","🧾"],["Budget","Ngân sách","💼"],["Revenue","Doanh thu","📈"],["Negotiate","Đàm phán","🤝"],["Schedule","Lịch trình","🗓️"],["Proposal","Bản đề xuất","📑"],
        ["Client","Khách hàng (dịch vụ)","🧑‍💼"],["Agenda","Chương trình họp","📋"],["Please find the attached file","Vui lòng xem tệp đính kèm","📎"],["Could we reschedule the meeting","Chúng ta dời cuộc họp được không","🔄"],
        ["I look forward to hearing from you","Mong sớm nhận được phản hồi","📬"],["Thank you for your prompt reply","Cảm ơn bạn đã phản hồi nhanh","⚡"]] }
    ]
  },
  {
    id: 8, name: "Cấp 8 · Thành thạo", sub: "Từ học thuật, liên từ nghị luận, thành ngữ & câu nâng cao", emoji: "🎅", color: "#ef6c00",
    lessons: [
      { id: "academic", title: "Từ học thuật", emoji: "🎓", tip: "Từ học thuật thường gốc Latin, dài và trang trọng. Hay gặp trong IELTS, TOEFL và bài báo khoa học.", words: [
        ["Substantial","Đáng kể, lớn","📦"],["Elaborate","Trình bày chi tiết","🖊️"],["Persuade","Thuyết phục","🗣️"],["Hypothesis","Giả thuyết","🧪"],["Phenomenon","Hiện tượng","🌠"],["Consequence","Hậu quả","💥"],
        ["Perspective","Quan điểm, góc nhìn","👓"],["Criterion","Tiêu chí","📏"],["Compelling","Hấp dẫn, thuyết phục","🧲"],["Implement","Triển khai thực hiện","🏗️"],["Undermine","Làm suy yếu","⛏️"],["Comprehensive","Toàn diện","🗂️"]] },
      { id: "linkers", title: "Từ nối & lập luận", emoji: "🔗", tip: "Dùng từ nối giúp bài nói và bài viết mạch lạc: First, Moreover, However, Therefore, In conclusion.", words: [
        ["In my opinion","Theo ý kiến tôi","💬"],["On the other hand","Mặt khác","⚖️"],["As a result","Kết quả là","➡️"],["For instance","Ví dụ như","📌"],["In conclusion","Tóm lại","🏁"],["Having said that","Tuy vậy","🔀"],
        ["To sum up","Tổng kết lại","🧮"],["According to the report","Theo bản báo cáo","📰"],["Moreover","Hơn nữa","➕"],["Nevertheless","Tuy nhiên","↪️"],["In addition to this","Ngoài ra","🔁"],["It is widely believed that","Nhiều người tin rằng","👥"]] },
      { id: "advphrase", title: "Câu nâng cao", emoji: "✨", tip: "Đảo ngữ để nhấn mạnh: Not only did he apologize, but he also paid. Dùng trong văn trang trọng.", words: [
        ["Not only did he apologize but he also paid","Anh ấy không chỉ xin lỗi mà còn trả tiền","🙏"],["Had I known I would have helped","Giá mà tôi biết thì tôi đã giúp","🤝"],["Hardly had we arrived when it started to rain","Chúng tôi vừa đến thì trời mưa","🌧️"],
        ["It is high time we made a decision","Đã đến lúc chúng ta phải quyết định","⏰"],["Were it not for your help I would have failed","Nếu không có bạn giúp tôi đã thất bại","🛟"],["No sooner had she left than the phone rang","Cô ấy vừa đi thì điện thoại reo","📞"],
        ["The meeting was postponed owing to the storm","Cuộc họp bị hoãn do cơn bão","⛈️"],["Rarely do we see such talent","Hiếm khi ta thấy tài năng như vậy","🌟"],["He is said to be the best player","Người ta nói anh ấy là cầu thủ giỏi nhất","⚽"],
        ["Whatever happens I will support you","Dù chuyện gì xảy ra tôi vẫn ủng hộ bạn","🫶"]] },
      { id: "idioms2", title: "Thành ngữ nâng cao", emoji: "🎩", tip: "Dùng đúng thành ngữ giúp bạn nói tự nhiên như người bản xứ, nhưng đừng lạm dụng.", words: [
        ["Bite the bullet","Cắn răng chịu đựng","💪"],["Burn the midnight oil","Thức khuya làm việc","🕯️"],["Hit the nail on the head","Nói trúng phóc","🔨"],["Cut corners","Làm ẩu để tiết kiệm","✂️"],
        ["A blessing in disguise","Trong cái rủi có cái may","🎁"],["Back to square one","Quay lại từ đầu","↩️"],["Get out of hand","Vượt khỏi tầm kiểm soát","🌪️"],["The last straw","Giọt nước tràn ly","🥤"],
        ["Beat around the bush","Nói vòng vo","🌳"],["Jump on the bandwagon","Chạy theo xu hướng","🎺"],["Let sleeping dogs lie","Đừng khơi lại chuyện cũ","🐕"],["Add fuel to the fire","Đổ thêm dầu vào lửa","🔥"]] }
    ]
  }
];
