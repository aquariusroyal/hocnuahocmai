(function () {
  const add = (lv, lesson) => LEVELS.find(l => l.id === lv).lessons.push(lesson);
  add(7, { id: "society", title: "Chính trị & xã hội", emoji: "🏛️", tip: "Nhiều từ có đuôi -ment, -tion, -cy là danh từ trừu tượng: Government, Election, Democracy. Hãy chú ý trọng âm khi đọc.", words: [
    ["Government","Chính phủ","🏛️"],["Election","Cuộc bầu cử","🗳️"],["Citizen","Công dân","🧑"],["Law","Luật pháp","⚖️"],["Policy","Chính sách","📜"],["Democracy","Nền dân chủ","🕊️"],
    ["Economy","Nền kinh tế","💹"],["Poverty","Sự nghèo đói","🥣"],["Justice","Công lý","⚖️"],["Community","Cộng đồng","🏘️"],["Protest","Cuộc biểu tình","📢"],["Immigration","Sự nhập cư","🛂"]] });
  add(7, { id: "science", title: "Khoa học & công nghệ cao", emoji: "🔬", tip: "Nhiều từ khoa học có gốc Hy Lạp/Latin nên khá giống tiếng Việt khi nghe: Robot, Algorithm, Genetics.", words: [
    ["Experiment","Thí nghiệm","🧪"],["Invention","Phát minh","💡"],["Artificial intelligence","Trí tuệ nhân tạo","🤖"],["Algorithm","Thuật toán","🧮"],["Discovery","Sự khám phá","🔍"],["Laboratory","Phòng thí nghiệm","🥼"],
    ["Genetics","Di truyền học","🧬"],["Satellite","Vệ tinh","🛰️"],["Robot","Người máy","🦾"],["Innovation","Sự đổi mới","🚀"],["Telescope","Kính thiên văn","🔭"],["Microscope","Kính hiển vi","🔬"]] });
  add(7, { id: "feelings2", title: "Cảm xúc nâng cao", emoji: "🎭", tip: "Đuôi -ed mô tả cảm giác của người (Embarrassed), đuôi -ing mô tả thứ gây ra cảm giác đó (Embarrassing).", words: [
    ["Anxious","Lo lắng","😰"],["Grateful","Biết ơn","🙏"],["Jealous","Ghen tị","😒"],["Embarrassed","Xấu hổ, ngượng","😳"],["Disappointed","Thất vọng","😞"],["Relieved","Nhẹ nhõm","😌"],
    ["Overwhelmed","Choáng ngợp","😵"],["Content","Hài lòng","😊"],["Nostalgic","Hoài niệm","🕰️"],["Furious","Giận dữ","😡"],["Hopeful","Đầy hy vọng","🌈"],["Lonely","Cô đơn","🥺"]] });
  add(8, { id: "ielts", title: "Từ vựng IELTS", emoji: "🎓", tip: "Dùng các từ này trong Writing và Speaking để thay cho từ đơn giản như reduce, common, change.", words: [
    ["Mitigate","Giảm nhẹ","📉"],["Prevalent","Phổ biến, thịnh hành","📊"],["Fluctuate","Dao động","📈"],["Contemporary","Đương đại","🏙️"],["Deteriorate","Xấu đi, suy giảm","⬇️"],["Advocate","Ủng hộ, biện hộ","📣"],
    ["Scrutinize","Xem xét kỹ lưỡng","🧐"],["Ubiquitous","Có mặt ở khắp nơi","🌐"],["Incentive","Động lực, sự khích lệ","🎯"],["Notion","Khái niệm, quan niệm","💭"],["Alleviate","Làm dịu bớt","🩹"],["Subsequent","Tiếp theo, sau đó","⏭️"]] });
  add(8, { id: "colloc", title: "Cụm từ đi liền (collocations)", emoji: "🔗", tip: "Người bản xứ chọn động từ theo thói quen: nói make a decision, không nói do a decision. Hãy học cả cụm.", words: [
    ["Make a decision","Đưa ra quyết định","🤔"],["Take a chance","Liều thử một lần","🎲"],["Pay attention","Chú ý","👀"],["Catch a cold","Bị cảm lạnh","🤧"],["Keep in touch","Giữ liên lạc","📱"],["Break a promise","Thất hứa","💔"],
    ["Save time","Tiết kiệm thời gian","⏱️"],["Do your best","Cố gắng hết sức","💪"],["Give advice","Cho lời khuyên","🗣️"],["Make progress","Tiến bộ","📈"],["Take responsibility","Nhận trách nhiệm","🙋"],["Run a business","Điều hành việc kinh doanh","🏪"]] });
  window.EX = window.EX || {};
  Object.assign(window.EX, {
    "government": ["The government announced a new law.", "Chính phủ đã công bố một luật mới."],
    "election": ["The election will be held next month.", "Cuộc bầu cử sẽ được tổ chức vào tháng sau."],
    "citizen": ["Every citizen has the right to vote.", "Mỗi công dân đều có quyền bỏ phiếu."],
    "law": ["It is against the law to steal.", "Trộm cắp là vi phạm pháp luật."],
    "policy": ["The school has a strict policy on phones.", "Nhà trường có chính sách nghiêm ngặt về điện thoại."],
    "democracy": ["Democracy depends on free and fair voting.", "Nền dân chủ phụ thuộc vào bầu cử tự do và công bằng."],
    "economy": ["The economy grew by five percent last year.", "Nền kinh tế đã tăng trưởng năm phần trăm năm ngoái."],
    "poverty": ["Education can help people escape poverty.", "Giáo dục có thể giúp mọi người thoát nghèo."],
    "justice": ["Everyone deserves justice in court.", "Mọi người đều xứng đáng được công lý tại tòa án."],
    "community": ["Our community built a new playground.", "Cộng đồng của chúng tôi đã xây một sân chơi mới."],
    "protest": ["Thousands joined the protest in the square.", "Hàng nghìn người tham gia cuộc biểu tình ở quảng trường."],
    "immigration": ["Immigration has changed the city over the years.", "Sự nhập cư đã thay đổi thành phố qua nhiều năm."],
    "experiment": ["The students did an experiment in class.", "Các học sinh đã làm một thí nghiệm trong lớp."],
    "invention": ["The telephone was a great invention.", "Điện thoại là một phát minh tuyệt vời."],
    "artificial intelligence": ["Artificial intelligence can translate languages quickly.", "Trí tuệ nhân tạo có thể dịch ngôn ngữ rất nhanh."],
    "algorithm": ["The algorithm sorts the names in seconds.", "Thuật toán sắp xếp các tên trong vài giây."],
    "discovery": ["The discovery of penicillin saved millions of lives.", "Việc phát hiện ra penicillin đã cứu hàng triệu mạng người."],
    "laboratory": ["She works in a laboratory at the university.", "Cô ấy làm việc trong một phòng thí nghiệm ở trường đại học."],
    "genetics": ["Genetics explains why children look like parents.", "Di truyền học giải thích vì sao con giống cha mẹ."],
    "satellite": ["The satellite sends weather photos to Earth.", "Vệ tinh gửi ảnh thời tiết về Trái Đất."],
    "robot": ["The robot cleans the floor every morning.", "Người máy lau sàn nhà mỗi buổi sáng."],
    "innovation": ["Innovation is important for every company.", "Sự đổi mới rất quan trọng với mọi công ty."],
    "telescope": ["We saw Saturn through a telescope.", "Chúng tôi đã nhìn thấy sao Thổ qua kính thiên văn."],
    "microscope": ["You can see tiny cells under a microscope.", "Bạn có thể thấy các tế bào nhỏ dưới kính hiển vi."],
    "anxious": ["I felt anxious before the exam.", "Tôi cảm thấy lo lắng trước kỳ thi."],
    "grateful": ["I am grateful for your help.", "Tôi biết ơn sự giúp đỡ của bạn."],
    "jealous": ["He got jealous when she praised her friend.", "Anh ấy ghen tị khi cô ấy khen bạn của mình."],
    "embarrassed": ["She was embarrassed when she forgot his name.", "Cô ấy thấy xấu hổ khi quên tên anh ấy."],
    "disappointed": ["We were disappointed with the final result.", "Chúng tôi thất vọng với kết quả cuối cùng."],
    "relieved": ["I was relieved when the test was over.", "Tôi thấy nhẹ nhõm khi bài kiểm tra kết thúc."],
    "overwhelmed": ["She felt overwhelmed by so much homework.", "Cô ấy thấy choáng ngợp vì quá nhiều bài tập."],
    "content": ["He is content with his simple life.", "Anh ấy hài lòng với cuộc sống giản dị của mình."],
    "nostalgic": ["Old photos make me feel nostalgic.", "Những bức ảnh cũ khiến tôi thấy hoài niệm."],
    "furious": ["My dad was furious about the broken window.", "Bố tôi giận dữ vì cái cửa sổ bị vỡ."],
    "hopeful": ["We are hopeful about the new project.", "Chúng tôi đầy hy vọng về dự án mới."],
    "lonely": ["He felt lonely in the big city.", "Anh ấy thấy cô đơn trong thành phố lớn."],
    "mitigate": ["Trees can mitigate the effects of heat.", "Cây xanh có thể giảm nhẹ tác động của cái nóng."],
    "prevalent": ["Fast food is prevalent in many cities.", "Đồ ăn nhanh rất phổ biến ở nhiều thành phố."],
    "fluctuate": ["Prices fluctuate throughout the year.", "Giá cả dao động suốt cả năm."],
    "contemporary": ["She enjoys contemporary art and music.", "Cô ấy thích nghệ thuật và âm nhạc đương đại."],
    "deteriorate": ["Air quality may deteriorate in winter.", "Chất lượng không khí có thể xấu đi vào mùa đông."],
    "advocate": ["Many doctors advocate a balanced diet.", "Nhiều bác sĩ ủng hộ chế độ ăn cân bằng."],
    "scrutinize": ["Experts scrutinize every detail of the report.", "Các chuyên gia xem xét kỹ từng chi tiết của báo cáo."],
    "ubiquitous": ["Smartphones are ubiquitous in modern life.", "Điện thoại thông minh có mặt ở khắp nơi trong đời sống hiện đại."],
    "incentive": ["A bonus is a strong incentive to work hard.", "Tiền thưởng là động lực mạnh để làm việc chăm chỉ."],
    "notion": ["The notion of time is different in each culture.", "Quan niệm về thời gian khác nhau ở mỗi nền văn hóa."],
    "alleviate": ["This medicine can alleviate the pain.", "Loại thuốc này có thể làm dịu cơn đau."],
    "subsequent": ["Subsequent studies confirmed the first result.", "Các nghiên cứu tiếp theo đã xác nhận kết quả đầu tiên."],
    "make a decision": ["It is hard to make a decision quickly.", "Thật khó để đưa ra quyết định nhanh chóng."],
    "take a chance": ["Sometimes you have to take a chance.", "Đôi khi bạn phải liều thử một lần."],
    "pay attention": ["Please pay attention to the teacher.", "Hãy chú ý lắng nghe giáo viên."],
    "catch a cold": ["Wear a coat or you will catch a cold.", "Hãy mặc áo khoác kẻo bạn sẽ bị cảm lạnh."],
    "keep in touch": ["Let us keep in touch after graduation.", "Hãy giữ liên lạc với nhau sau khi tốt nghiệp."],
    "break a promise": ["He never wants to break a promise.", "Anh ấy không bao giờ muốn thất hứa."],
    "save time": ["Taking a taxi will save time.", "Đi taxi sẽ tiết kiệm thời gian."],
    "do your best": ["Just do your best and relax.", "Cứ cố gắng hết sức rồi thư giãn."],
    "give advice": ["My grandmother loves to give advice.", "Bà tôi rất thích cho lời khuyên."],
    "make progress": ["You are starting to make progress in English.", "Bạn đang bắt đầu tiến bộ trong tiếng Anh."],
    "take responsibility": ["A good leader will take responsibility for mistakes.", "Một nhà lãnh đạo giỏi sẽ nhận trách nhiệm về sai sót."],
    "run a business": ["She wants to run a business of her own.", "Cô ấy muốn điều hành một việc kinh doanh của riêng mình."]
  });
})();
