(function () {
  const add = (lv, lesson) => LEVELS.find(l => l.id === lv).lessons.push(lesson);
  add(1, { id: "objects", title: "Đồ dùng quanh em", emoji: "🥄", tip: "Dùng a/an trước đồ vật đếm được: a cup, a spoon, an egg. Hỏi: What is this? — It is a cup.", words: [
    ["Cup","Cái cốc","🥤"], ["Spoon","Cái muỗng","🥄"], ["Fork","Cái nĩa","🍴"], ["Plate","Cái đĩa","🍽️"], ["Knife","Con dao","🔪"], ["Bowl","Cái bát","🥣"],
    ["Bottle","Cái chai","🍼"], ["Towel","Cái khăn tắm","🧺"], ["Soap","Xà phòng","🧼"], ["Mirror","Cái gương","🪞"], ["Toothbrush","Bàn chải đánh răng","🪥"], ["Scissors","Cái kéo","✂️"]] });
  add(1, { id: "pronouns", title: "Đại từ & động từ To be", emoji: "🙋", tip: "I đi với am; He/She/It đi với is; You/We/They đi với are. Ví dụ: I am a student.", words: [
    ["I","Tôi","🙋"], ["You","Bạn / các bạn","🫵"], ["He","Anh ấy / ông ấy","👨"], ["She","Cô ấy / bà ấy","👩"], ["It","Nó (đồ vật, con vật)","🐾"], ["We","Chúng tôi / chúng ta","👫"],
    ["They","Họ / chúng nó","👥"], ["This","Cái này / đây","👇"], ["That","Cái kia / kia","👉"], ["Am","Thì/là (đi với I)","🅰️"], ["Is","Thì/là (đi với he, she, it)","🟰"], ["Are","Thì/là (đi với you, we, they)","➕"]] });
  add(2, { id: "clothes", title: "Quần áo", emoji: "👕", tip: "Quần, giày, tất, găng tay luôn ở số nhiều: pants, shoes, socks, gloves. Nói: These are my shoes.", words: [
    ["Shirt","Áo sơ mi","👔"], ["T-shirt","Áo thun","👕"], ["Pants","Quần dài","👖"], ["Shorts","Quần đùi","🩳"], ["Dress","Cái váy liền","👗"], ["Skirt","Chân váy","🩱"],
    ["Jacket","Áo khoác","🧥"], ["Sweater","Áo len","🧶"], ["Shoes","Đôi giày","👟"], ["Socks","Đôi tất","🧦"], ["Gloves","Găng tay","🧤"], ["Scarf","Khăn quàng cổ","🧣"]] });
  add(2, { id: "veggies", title: "Rau củ", emoji: "🥕", tip: "Rau củ đếm được thì thêm -s: one carrot → two carrots. Potato → potatoes, tomato → tomatoes.", words: [
    ["Carrot","Cà rốt","🥕"], ["Potato","Khoai tây","🥔"], ["Onion","Hành tây","🧅"], ["Garlic","Tỏi","🧄"], ["Cucumber","Dưa chuột","🥒"], ["Cabbage","Bắp cải","🥬"],
    ["Pumpkin","Bí ngô","🎃"], ["Corn","Ngô / bắp","🌽"], ["Broccoli","Súp lơ xanh","🥦"], ["Eggplant","Cà tím","🍆"], ["Pepper","Ớt chuông / tiêu","🫑"], ["Mushroom","Nấm","🍄"]] });
  add(2, { id: "position", title: "Giới từ chỉ vị trí", emoji: "📍", tip: "Hỏi vị trí: Where is the cat? — It is under the table. (Con mèo ở đâu? — Nó ở dưới bàn.)", words: [
    ["In","Ở trong","📥"], ["On","Ở trên (có tiếp xúc)","🔝"], ["Under","Ở dưới","⬇️"], ["Behind","Ở phía sau","🔙"], ["Next to","Bên cạnh","↔️"], ["Between","Ở giữa (hai vật)","🔀"],
    ["Above","Ở phía trên (không chạm)","⬆️"], ["Near","Gần","📌"], ["Inside","Bên trong","🏠"], ["Outside","Bên ngoài","🌳"], ["In front of","Ở phía trước","⏩"], ["Opposite","Đối diện","🔁"]] });
  window.EX = window.EX || {};
  Object.assign(window.EX, {
    "cup": ["I drink water from a cup.", "Tôi uống nước bằng cốc."],
    "spoon": ["Use a spoon to eat soup.", "Hãy dùng muỗng để ăn súp."],
    "fork": ["She eats noodles with a fork.", "Cô ấy ăn mì bằng nĩa."],
    "plate": ["The plate is on the table.", "Cái đĩa ở trên bàn."],
    "knife": ["Be careful with the knife.", "Hãy cẩn thận với con dao."],
    "bowl": ["He has a bowl of rice.", "Anh ấy có một bát cơm."],
    "bottle": ["I need a bottle of water.", "Tôi cần một chai nước."],
    "towel": ["Please give me a towel.", "Làm ơn đưa tôi một cái khăn tắm."],
    "soap": ["Wash your hands with soap.", "Hãy rửa tay bằng xà phòng."],
    "mirror": ["She looks in the mirror.", "Cô ấy nhìn vào gương."],
    "toothbrush": ["My toothbrush is blue.", "Bàn chải đánh răng của tôi màu xanh."],
    "scissors": ["I need scissors to cut paper.", "Tôi cần kéo để cắt giấy."],
    "i": ["I am a student.", "Tôi là học sinh."],
    "you": ["You are my best friend.", "Bạn là bạn thân nhất của tôi."],
    "he": ["He is a doctor.", "Anh ấy là bác sĩ."],
    "she": ["She is very kind.", "Cô ấy rất tốt bụng."],
    "it": ["It is a small cat.", "Nó là một con mèo nhỏ."],
    "we": ["We are good friends.", "Chúng tôi là bạn tốt."],
    "they": ["They are at school.", "Họ đang ở trường."],
    "this": ["This is my book.", "Đây là quyển sách của tôi."],
    "that": ["That is a big tree.", "Kia là một cái cây lớn."],
    "am": ["I am happy today.", "Hôm nay tôi vui."],
    "is": ["She is a teacher.", "Cô ấy là giáo viên."],
    "are": ["We are in the park.", "Chúng tôi đang ở công viên."],
    "shirt": ["He wears a white shirt.", "Anh ấy mặc áo sơ mi trắng."],
    "t-shirt": ["I like this red T-shirt.", "Tôi thích chiếc áo thun đỏ này."],
    "pants": ["These pants are too long.", "Chiếc quần dài này quá dài."],
    "shorts": ["I wear shorts in summer.", "Tôi mặc quần đùi vào mùa hè."],
    "dress": ["She has a blue dress.", "Cô ấy có một chiếc váy liền màu xanh."],
    "skirt": ["The skirt is very short.", "Chiếc chân váy rất ngắn."],
    "jacket": ["Take your jacket with you.", "Hãy mang áo khoác theo."],
    "sweater": ["I wear a sweater in winter.", "Tôi mặc áo len vào mùa đông."],
    "shoes": ["Where are my shoes?", "Giày của tôi đâu rồi?"],
    "socks": ["I need clean socks.", "Tôi cần đôi tất sạch."],
    "gloves": ["Wear gloves when it is cold.", "Hãy đeo găng tay khi trời lạnh."],
    "scarf": ["She wears a warm scarf.", "Cô ấy quàng một chiếc khăn ấm."],
    "carrot": ["Rabbits love to eat a carrot.", "Thỏ rất thích ăn cà rốt."],
    "potato": ["I like fried potato.", "Tôi thích khoai tây chiên."],
    "onion": ["Cut the onion first.", "Hãy cắt hành tây trước."],
    "garlic": ["Add some garlic to the soup.", "Hãy thêm một ít tỏi vào súp."],
    "cucumber": ["A cucumber is fresh and cool.", "Dưa chuột tươi và mát."],
    "cabbage": ["My mother buys cabbage at the market.", "Mẹ tôi mua bắp cải ở chợ."],
    "pumpkin": ["We make soup from pumpkin.", "Chúng tôi nấu súp từ bí ngô."],
    "corn": ["He eats corn for lunch.", "Anh ấy ăn ngô vào bữa trưa."],
    "broccoli": ["Children should eat broccoli.", "Trẻ em nên ăn súp lơ xanh."],
    "eggplant": ["She cooks an eggplant with garlic.", "Cô ấy nấu cà tím với tỏi."],
    "pepper": ["I put a red pepper in the salad.", "Tôi cho một quả ớt chuông đỏ vào món rau trộn."],
    "mushroom": ["This mushroom soup is delicious.", "Món súp nấm này rất ngon."],
    "in": ["The milk is in the fridge.", "Sữa ở trong tủ lạnh."],
    "on": ["The book is on the desk.", "Quyển sách ở trên bàn học."],
    "under": ["The cat is under the chair.", "Con mèo ở dưới ghế."],
    "behind": ["The garden is behind the house.", "Khu vườn ở phía sau ngôi nhà."],
    "next to": ["I sit next to my friend.", "Tôi ngồi bên cạnh bạn tôi."],
    "between": ["The bank is between two shops.", "Ngân hàng ở giữa hai cửa hàng."],
    "above": ["The lamp is above the table.", "Cái đèn ở phía trên cái bàn."],
    "near": ["My school is near my house.", "Trường tôi gần nhà tôi."],
    "inside": ["The keys are inside the bag.", "Chìa khóa ở bên trong cái cặp."],
    "outside": ["The children play outside.", "Bọn trẻ chơi bên ngoài."],
    "in front of": ["He stands in front of the door.", "Anh ấy đứng ở phía trước cửa."],
    "opposite": ["The park is opposite the library.", "Công viên đối diện thư viện."]
  });
})();
