(function () {
  const add = (lv, lesson) => LEVELS.find(l => l.id === lv).lessons.push(lesson);
  add(5, { id: "money", title: "Ngân hàng & tiền bạc", emoji: "🏦", tip: "Deposit là gửi tiền vào, Withdraw là rút tiền ra. Hai từ này luôn đi thành cặp.", words: [
    ["Account","Tài khoản","💳"], ["Deposit","Gửi tiền","📥"], ["Withdraw","Rút tiền","📤"], ["Loan","Khoản vay","🤝"],
    ["Interest","Lãi suất","📈"], ["Saving","Tiền tiết kiệm","🐷"], ["Debt","Khoản nợ","📉"], ["Income","Thu nhập","💵"],
    ["Credit card","Thẻ tín dụng","💳"], ["Exchange rate","Tỷ giá hối đoái","💱"], ["Balance","Số dư","⚖️"], ["Transfer","Chuyển khoản","🔁"] ] });
  add(5, { id: "traffic", title: "Giao thông đường phố", emoji: "🚦", tip: "Người Mỹ nói Highway cho đường cao tốc và Parking lot cho bãi đỗ xe.", words: [
    ["Traffic","Giao thông","🚗"], ["Crosswalk","Vạch qua đường","🚸"], ["Highway","Đường cao tốc","🛣️"], ["Parking","Việc đỗ xe","🅿️"],
    ["Pedestrian","Người đi bộ","🚶"], ["Fuel","Nhiên liệu","⛽"], ["License","Giấy phép lái xe","🪪"], ["Accident","Tai nạn","💥"],
    ["Speed","Tốc độ","🏎️"], ["Roundabout","Vòng xuyến","🔄"], ["Traffic light","Đèn giao thông","🚦"], ["Intersection","Ngã tư","➕"] ] });
  add(6, { id: "education", title: "Giáo dục & đại học", emoji: "🎓", tip: "Ở Mỹ, Tuition là học phí, còn Scholarship là học bổng giúp giảm học phí.", words: [
    ["Degree","Bằng cấp","📜"], ["Scholarship","Học bổng","🏅"], ["Lecture","Bài giảng","👨‍🏫"], ["Graduate","Tốt nghiệp","🎓"],
    ["Subject","Môn học","📚"], ["Research","Nghiên cứu","🔬"], ["Semester","Học kỳ","🗓️"], ["Campus","Khuôn viên trường","🏫"],
    ["Tuition","Học phí","💰"], ["Certificate","Chứng chỉ","📄"], ["Professor","Giáo sư","🧑‍🏫"], ["Dormitory","Ký túc xá","🛏️"] ] });
  add(6, { id: "media", title: "Truyền thông & tin tức", emoji: "📰", tip: "News là danh từ không đếm được, nói a piece of news chứ không nói a news.", words: [
    ["News","Tin tức","📢"], ["Newspaper","Tờ báo","🗞️"], ["Headline","Tiêu đề báo","🔠"], ["Journalist","Nhà báo","🎙️"],
    ["Advertisement","Quảng cáo","📺"], ["Broadcast","Phát sóng","📡"], ["Social media","Mạng xã hội","📱"], ["Article","Bài báo","📝"],
    ["Audience","Khán giả","👥"], ["Podcast","Chương trình podcast","🎧"], ["Editor","Biên tập viên","🖋️"], ["Documentary","Phim tài liệu","🎬"] ] });
  add(6, { id: "phrasal2", title: "Cụm động từ 2", emoji: "🔗", tip: "Cụm động từ đổi nghĩa so với động từ gốc, hãy học cả cụm và đặt câu.", words: [
    ["Set up","Thiết lập","🛠️"], ["Carry on","Tiếp tục","▶️"], ["Break down","Hỏng, trục trặc","🔧"], ["Run out of","Hết, cạn kiệt","🈳"],
    ["Pick up","Nhặt lên, đón","🤲"], ["Show up","Xuất hiện","🙋"], ["Throw away","Vứt đi","🗑️"], ["Work out","Tập thể dục, giải quyết","🏋️"],
    ["Fill in","Điền vào","✍️"], ["Check in","Làm thủ tục nhận phòng","🏨"], ["Turn down","Từ chối, vặn nhỏ","🔉"], ["Hand in","Nộp bài","📥"] ] });
  window.EX = window.EX || {};
  Object.assign(window.EX, {
    "account": ["I opened a bank account.", "Tôi đã mở một tài khoản ngân hàng."],
    "deposit": ["I will deposit my salary today.", "Hôm nay tôi sẽ gửi tiền lương vào."],
    "withdraw": ["She wants to withdraw some cash.", "Cô ấy muốn rút một ít tiền mặt."],
    "loan": ["He took a loan to buy a house.", "Anh ấy vay tiền để mua nhà."],
    "interest": ["The bank pays high interest.", "Ngân hàng trả lãi suất cao."],
    "saving": ["Her saving grows every month.", "Tiền tiết kiệm của cô ấy tăng mỗi tháng."],
    "debt": ["They paid off all their debt.", "Họ đã trả hết nợ."],
    "income": ["His income is quite stable.", "Thu nhập của anh ấy khá ổn định."],
    "credit card": ["I paid with my credit card.", "Tôi đã trả bằng thẻ tín dụng."],
    "exchange rate": ["The exchange rate changes every day.", "Tỷ giá hối đoái thay đổi mỗi ngày."],
    "balance": ["Please check your account balance.", "Hãy kiểm tra số dư tài khoản của bạn."],
    "transfer": ["I need to transfer money to my mom.", "Tôi cần chuyển tiền cho mẹ."],
    "traffic": ["The traffic is terrible this morning.", "Sáng nay giao thông rất tệ."],
    "crosswalk": ["Use the crosswalk to cross the street.", "Hãy dùng vạch qua đường để sang đường."],
    "highway": ["We drove on the highway for hours.", "Chúng tôi chạy trên đường cao tốc hàng giờ."],
    "parking": ["Parking is free after six.", "Đỗ xe miễn phí sau sáu giờ."],
    "pedestrian": ["A pedestrian walked across the road.", "Một người đi bộ băng qua đường."],
    "fuel": ["We stopped to buy fuel.", "Chúng tôi dừng lại để mua nhiên liệu."],
    "license": ["He lost his driver license.", "Anh ấy làm mất giấy phép lái xe."],
    "accident": ["There was an accident on Main Street.", "Đã có một vụ tai nạn trên phố Main."],
    "speed": ["Please reduce your speed here.", "Xin hãy giảm tốc độ ở đây."],
    "roundabout": ["Turn right at the roundabout.", "Rẽ phải ở vòng xuyến."],
    "traffic light": ["Stop when the traffic light is red.", "Hãy dừng lại khi đèn giao thông màu đỏ."],
    "intersection": ["Turn left at the next intersection.", "Rẽ trái ở ngã tư tiếp theo."],
    "degree": ["She has a degree in biology.", "Cô ấy có bằng về sinh học."],
    "scholarship": ["He won a scholarship to study abroad.", "Anh ấy giành học bổng đi du học."],
    "lecture": ["The lecture starts at nine.", "Bài giảng bắt đầu lúc chín giờ."],
    "graduate": ["I will graduate next year.", "Năm sau tôi sẽ tốt nghiệp."],
    "subject": ["Math is my favorite subject.", "Toán là môn học yêu thích của tôi."],
    "research": ["They do research on cancer.", "Họ nghiên cứu về ung thư."],
    "semester": ["The new semester begins in January.", "Học kỳ mới bắt đầu vào tháng Một."],
    "campus": ["The campus is large and green.", "Khuôn viên trường rộng và nhiều cây xanh."],
    "tuition": ["Tuition is expensive in some colleges.", "Học phí ở một số trường rất đắt."],
    "certificate": ["She received a certificate of completion.", "Cô ấy nhận được chứng chỉ hoàn thành."],
    "professor": ["The professor gave a great speech.", "Vị giáo sư đã có bài phát biểu hay."],
    "dormitory": ["I live in a dormitory.", "Tôi sống trong ký túc xá."],
    "news": ["I watch the news every evening.", "Tối nào tôi cũng xem tin tức."],
    "newspaper": ["He reads the newspaper at breakfast.", "Anh ấy đọc báo vào bữa sáng."],
    "headline": ["The headline caught my attention.", "Tiêu đề báo thu hút sự chú ý của tôi."],
    "journalist": ["The journalist asked a hard question.", "Nhà báo đã hỏi một câu khó."],
    "advertisement": ["I saw an advertisement for shoes.", "Tôi đã thấy một quảng cáo giày."],
    "broadcast": ["They will broadcast the game live.", "Họ sẽ phát sóng trực tiếp trận đấu."],
    "social media": ["She uses social media every day.", "Cô ấy dùng mạng xã hội mỗi ngày."],
    "article": ["I read an interesting article online.", "Tôi đã đọc một bài báo thú vị trên mạng."],
    "audience": ["The audience clapped loudly.", "Khán giả vỗ tay rất to."],
    "podcast": ["I listen to a podcast on the bus.", "Tôi nghe podcast trên xe buýt."],
    "editor": ["The editor corrected my article.", "Biên tập viên đã sửa bài báo của tôi."],
    "documentary": ["We watched a documentary about whales.", "Chúng tôi đã xem phim tài liệu về cá voi."],
    "set up": ["Can you set up the meeting room?", "Bạn có thể chuẩn bị phòng họp không?"],
    "carry on": ["Please carry on with your work.", "Xin hãy tiếp tục công việc của bạn."],
    "break down": ["Our car might break down on the road.", "Xe của chúng tôi có thể hỏng giữa đường."],
    "run out of": ["We might run out of milk.", "Chúng ta có thể hết sữa."],
    "pick up": ["I will pick up the kids at five.", "Tôi sẽ đón bọn trẻ lúc năm giờ."],
    "show up": ["He did not show up on time.", "Anh ấy đã không xuất hiện đúng giờ."],
    "throw away": ["Do not throw away that box.", "Đừng vứt cái hộp đó đi."],
    "work out": ["I work out three times a week.", "Tôi tập thể dục ba lần một tuần."],
    "fill in": ["Please fill in this form.", "Vui lòng điền vào mẫu này."],
    "check in": ["We check in at the hotel at noon.", "Chúng tôi làm thủ tục nhận phòng khách sạn lúc trưa."],
    "turn down": ["She decided to turn down the offer.", "Cô ấy quyết định từ chối lời đề nghị."],
    "hand in": ["You must hand in your homework today.", "Bạn phải nộp bài tập về nhà hôm nay."]
  });
})();
