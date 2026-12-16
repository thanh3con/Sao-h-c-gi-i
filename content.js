/* Bộ câu hỏi tự soạn. Chủ đề tham khảo mục lục SGK lớp 3 trong thư mục dự án.
   Đây là nội dung minh họa; giáo viên cần rà soát trước khi dùng. */
(function () {
  const q = (prompt, options, answer, hint, explanation, context = "") => ({ prompt, options, answer, hint, explanation, context });
  const mathModules = [
    {
      id: "m-numbers-1000", title: "Kho báu số đến 1 000", icon: "🔢", region: "Thung lũng số", goal: "Đọc, viết, phân tích số và tính cộng trừ trong phạm vi 1 000.",
      remember: "Giá trị mỗi chữ số phụ thuộc vào hàng của nó: trăm, chục, đơn vị. Khi cộng hoặc trừ, đặt các chữ số cùng hàng thẳng cột.",
      source: "Toán 3 tập 1: Chương 1, Ôn tập và bổ sung.",
      questions: [
        q("Số gồm 5 trăm, 2 chục và 8 đơn vị là số nào?", ["582", "528", "258", "520"], 1, "Đọc các hàng theo thứ tự trăm, chục, đơn vị.", "5 trăm là 500, 2 chục là 20, 8 đơn vị là 8. Ghép lại được 528."),
        q("Trong số 704, chữ số 7 có giá trị là bao nhiêu?", ["7", "70", "700", "704"], 2, "Chữ số 7 đứng ở hàng trăm.", "Chữ số 7 ở hàng trăm nên có giá trị 700."),
        q("Tính 368 + 215.", ["573", "583", "593", "683"], 1, "Cộng từng hàng từ phải sang trái và nhớ nếu đủ 10.", "368 + 215 = 583."),
        q("Tính 800 − 356.", ["454", "444", "544", "456"], 1, "Đổi 1 trăm thành 10 chục khi cần mượn.", "800 − 356 = 444. Có thể kiểm tra bằng 444 + 356 = 800."),
        q("Thư viện có 245 quyển truyện, nhận thêm 128 quyển. Thư viện có tất cả bao nhiêu quyển?", ["363", "373", "383", "473"], 1, "Bài toán hỏi tất cả nên em thực hiện phép cộng.", "245 + 128 = 373 quyển truyện."),
      ]
    },
    {
      id: "m-tables", title: "Đảo bảng nhân chia", icon: "✖️", region: "Đảo phép tính", goal: "Luyện bảng nhân, bảng chia và tìm thành phần chưa biết.",
      remember: "Phép nhân và phép chia có liên hệ ngược nhau. Nếu 7 × 6 = 42 thì 42 : 7 = 6 và 42 : 6 = 7.",
      source: "Toán 3 tập 1: Chương 2, Bảng nhân, bảng chia.",
      questions: [
        q("7 × 8 bằng bao nhiêu?", ["54", "56", "58", "64"], 1, "Có thể nhớ 7 × 8 bằng 7 nhóm, mỗi nhóm 8.", "7 × 8 = 56."),
        q("72 : 9 bằng bao nhiêu?", ["7", "8", "9", "81"], 1, "Tìm số mà 9 nhân với số đó bằng 72.", "Vì 9 × 8 = 72 nên 72 : 9 = 8."),
        q("□ × 6 = 42. Số thích hợp điền vào ô trống là gì?", ["6", "7", "8", "36"], 1, "Lấy 42 chia cho 6 để tìm thừa số chưa biết.", "42 : 6 = 7, vậy ô trống là 7."),
        q("Có 8 hộp bút, mỗi hộp 5 chiếc. Có tất cả bao nhiêu chiếc bút?", ["13", "35", "40", "45"], 2, "Số nhóm bằng 8, mỗi nhóm có 5 chiếc.", "8 × 5 = 40 chiếc bút."),
        q("45 chiếc bánh chia đều vào 5 đĩa. Mỗi đĩa có mấy chiếc?", ["8", "9", "10", "40"], 1, "Chia đều 45 chiếc thành 5 phần bằng nhau.", "45 : 5 = 9 chiếc bánh."),
      ]
    },
    {
      id: "m-shapes", title: "Thám hiểm hình học", icon: "📐", region: "Thành phố hình", goal: "Nhận biết điểm, đoạn thẳng, góc, hình phẳng và hình khối.",
      remember: "Đường kính đi qua tâm và nối hai điểm trên đường tròn. Hình vuông có 4 cạnh bằng nhau; khối hộp chữ nhật có các mặt là hình chữ nhật.",
      source: "Toán 3 tập 1: Chương 3; Toán 3 tập 2: Chương 9.",
      questions: [
        q("Đoạn thẳng nối hai điểm trên đường tròn và đi qua tâm gọi là gì?", ["Bán kính", "Đường kính", "Cạnh", "Chu vi"], 1, "Tên gọi bắt đầu bằng “đường”, đoạn này đi qua tâm.", "Đoạn thẳng đi qua tâm, có hai đầu mút trên đường tròn là đường kính."),
        q("Khi so với góc vuông mẫu, góc nào lớn hơn góc vuông?", ["Góc nhọn", "Góc vuông", "Góc tù", "Cả ba đều nhỏ hơn"], 2, "Góc tù mở rộng hơn góc vuông.", "Góc tù lớn hơn góc vuông; góc nhọn bé hơn góc vuông."),
        q("Hình vuông có cạnh dài 4 cm. Chu vi hình vuông là bao nhiêu?", ["8 cm", "12 cm", "16 cm", "20 cm"], 2, "Chu vi hình vuông bằng độ dài một cạnh nhân 4.", "4 × 4 = 16 cm."),
        q("Một hình chữ nhật dài 7 cm, rộng 3 cm. Chu vi là bao nhiêu?", ["10 cm", "20 cm", "21 cm", "24 cm"], 1, "Cộng độ dài bốn cạnh: dài + rộng + dài + rộng.", "Chu vi là 7 + 3 + 7 + 3 = 20 cm."),
        q("Vật nào thường có dạng khối hộp chữ nhật?", ["Quả bóng", "Viên xúc xắc", "Hộp giày", "Chiếc đĩa"], 2, "Hãy nghĩ đến vật có các mặt phẳng hình chữ nhật.", "Hộp giày thường có dạng khối hộp chữ nhật."),
      ]
    },
    {
      id: "m-multiply-divide", title: "Xưởng nhân chia", icon: "🧩", region: "Xưởng tính toán", goal: "Nhân, chia, tính toán có dư và giải bài toán bằng hai bước.",
      remember: "Phép chia có thể có dư; số dư luôn bé hơn số chia. Đọc kĩ câu hỏi để chọn phép tính và thứ tự các bước.",
      source: "Toán 3 tập 1: Chương 4 và Chương 6.",
      questions: [
        q("24 × 3 bằng bao nhiêu?", ["62", "72", "82", "92"], 1, "Tách 24 thành 20 và 4 rồi nhân từng phần với 3.", "20 × 3 + 4 × 3 = 60 + 12 = 72."),
        q("Có 29 quả cam, xếp mỗi túi 4 quả. Xếp được nhiều nhất mấy túi và còn dư mấy quả?", ["6 túi, dư 5", "7 túi, dư 1", "7 túi, dư 2", "8 túi, dư 1"], 1, "Tìm phép chia 29 cho 4; số dư phải bé hơn 4.", "29 : 4 = 7 dư 1, vậy xếp được 7 túi và còn 1 quả."),
        q("Gấp 9 lên 4 lần được bao nhiêu?", ["13", "27", "36", "45"], 2, "“Gấp lên 4 lần” nghĩa là nhân với 4.", "9 × 4 = 36."),
        q("Có 6 khay, mỗi khay 8 cốc. Người ta lấy đi 15 cốc. Còn lại bao nhiêu cốc?", ["23", "33", "48", "63"], 1, "Tính số cốc lúc đầu, sau đó trừ số đã lấy đi.", "6 × 8 = 48; 48 − 15 = 33 cốc."),
        q("Giảm 48 đi 6 lần được số nào?", ["8", "42", "54", "288"], 0, "“Giảm đi 6 lần” nghĩa là chia cho 6.", "48 : 6 = 8."),
      ]
    },
    {
      id: "m-measure", title: "Trạm đo lường", icon: "⚖️", region: "Trạm thực hành", goal: "Chọn và sử dụng đơn vị đo độ dài, khối lượng, dung tích, nhiệt độ.",
      remember: "Độ dài có thể đo bằng mm, cm, m; khối lượng bằng g, kg; dung tích bằng ml, l; nhiệt độ thường đọc theo độ C.",
      source: "Toán 3 tập 1: Chương 5, Một số đơn vị đo.",
      questions: [
        q("Độ dày của một chiếc thẻ mỏng phù hợp đo bằng đơn vị nào?", ["mm", "kg", "l", "°C"], 0, "Chọn đơn vị nhỏ để đo một độ dày rất bé.", "Milimét (mm) phù hợp để đo độ dày nhỏ."),
        q("Một túi gạo nặng 2 kg. Túi gạo đó nặng bao nhiêu gam?", ["20 g", "200 g", "2 000 g", "20 000 g"], 2, "1 kg = 1 000 g.", "2 kg = 2 × 1 000 g = 2 000 g."),
        q("Bình có 1 l nước. Rót ra 300 ml. Còn lại bao nhiêu ml?", ["300 ml", "700 ml", "1 300 ml", "7 000 ml"], 1, "Đổi 1 l thành mililít rồi trừ phần đã rót.", "1 l = 1 000 ml; 1 000 − 300 = 700 ml."),
        q("Nhiệt độ ngoài trời được đọc bằng đơn vị nào?", ["cm", "g", "ml", "°C"], 3, "Đơn vị này thường đọc là độ Xê.", "Nhiệt độ thường được đo bằng độ C, kí hiệu °C."),
        q("Sợi dây dài 35 cm, cắt đi 12 cm. Sợi dây còn lại dài bao nhiêu?", ["23 cm", "27 cm", "47 cm", "53 cm"], 0, "Độ dài còn lại bằng độ dài ban đầu trừ phần đã cắt.", "35 − 12 = 23 cm."),
      ]
    },
    {
      id: "m-10000", title: "Thành phố 10 000", icon: "🏙️", region: "Thành phố số", goal: "Đọc, so sánh số đến 10 000 và làm quen chu vi, diện tích.",
      remember: "So sánh số tự nhiên: số có nhiều chữ số hơn thì lớn hơn; nếu số chữ số bằng nhau, so sánh từ hàng cao nhất. Diện tích hình vuông cạnh a là a × a.",
      source: "Toán 3 tập 2: Chương 8 và Chương 9.",
      questions: [
        q("Số nào lớn nhất?", ["4 908", "4 890", "4 809", "4 098"], 0, "Các số đều có hàng nghìn là 4; so sánh tiếp hàng trăm rồi hàng chục.", "4 908 lớn nhất vì có 9 trăm; các số còn lại có ít hơn ở hàng trăm."),
        q("Làm tròn 6 347 đến hàng trăm được số nào?", ["6 300", "6 350", "6 400", "7 000"], 0, "Xem chữ số hàng chục để quyết định làm tròn hàng trăm.", "Hàng chục là 4, bé hơn 5 nên làm tròn xuống 6 300."),
        q("Số La Mã IX chỉ số nào?", ["4", "6", "9", "11"], 2, "I đứng trước X nghĩa là bớt 1 khỏi 10.", "IX = 10 − 1 = 9."),
        q("Hình vuông có cạnh 5 cm. Diện tích là bao nhiêu?", ["10 cm²", "20 cm²", "25 cm²", "25 cm"], 2, "Diện tích hình vuông bằng cạnh nhân cạnh.", "5 × 5 = 25 cm². Đơn vị diện tích viết là xăng-ti-mét vuông."),
        q("Một hình chữ nhật dài 8 cm, rộng 4 cm. Diện tích là bao nhiêu?", ["12 cm²", "24 cm²", "32 cm²", "32 cm"], 2, "Diện tích hình chữ nhật bằng chiều dài nhân chiều rộng.", "8 × 4 = 32 cm²."),
      ]
    },
    {
      id: "m-100000", title: "Hành trình 100 000", icon: "🚂", region: "Đường ray vạn số", goal: "Đọc, viết, cộng trừ và nhân chia các số trong phạm vi 100 000.",
      remember: "Khi tính với số lớn, đặt tính thẳng hàng. Ước lượng trước giúp kiểm tra kết quả có hợp lí không.",
      source: "Toán 3 tập 2: Chương 10, 11, 12 và 14.",
      questions: [
        q("Trong số 58 206, chữ số 8 có giá trị là bao nhiêu?", ["8", "80", "800", "8 000"], 3, "Chữ số 8 đứng ở hàng nghìn.", "Chữ số 8 ở hàng nghìn có giá trị là 8 000."),
        q("Tính 3 245 + 2 136.", ["5 281", "5 381", "5 481", "6 381"], 1, "Cộng theo từng hàng, bắt đầu từ hàng đơn vị.", "3 245 + 2 136 = 5 381."),
        q("Tính 8 000 − 2 765.", ["5 135", "5 235", "5 335", "6 235"], 1, "Đặt thẳng hàng rồi trừ; cần mượn qua các hàng có chữ số 0.", "8 000 − 2 765 = 5 235."),
        q("125 × 4 bằng bao nhiêu?", ["400", "450", "500", "520"], 2, "Tách 125 thành 100 + 20 + 5 rồi nhân mỗi phần với 4.", "125 × 4 = 500."),
        q("4 800 : 6 bằng bao nhiêu?", ["80", "800", "900", "8 000"], 1, "Tìm số mà khi nhân với 6 được 4 800.", "800 × 6 = 4 800 nên 4 800 : 6 = 800."),
      ]
    },
    {
      id: "m-time-data", title: "Đồng hồ & nhà thống kê", icon: "⏰", region: "Quảng trường thời gian", goal: "Đọc giờ, xem lịch, tính tiền và đọc bảng số liệu đơn giản.",
      remember: "1 giờ = 60 phút; 1 tuần = 7 ngày. Bảng số liệu giúp trả lời câu hỏi bằng cách đọc đúng hàng và cột.",
      source: "Toán 3 tập 2: Chương 13, 15 và 16.",
      questions: [
        q("Kim phút quay từ số 12 đến số 6. Kim phút đã đi bao nhiêu phút?", ["6 phút", "15 phút", "30 phút", "60 phút"], 2, "Mỗi khoảng giữa hai số liên tiếp trên mặt đồng hồ là 5 phút.", "Từ 12 đến 6 có 6 khoảng; 6 × 5 = 30 phút."),
        q("Hôm nay là thứ Ba. Hai ngày nữa là thứ mấy?", ["Thứ Tư", "Thứ Năm", "Thứ Sáu", "Chủ nhật"], 1, "Đếm tiếp một ngày rồi thêm một ngày nữa.", "Sau thứ Ba một ngày là thứ Tư, hai ngày nữa là thứ Năm."),
        q("Lan mua bút giá 7 000 đồng và vở giá 5 000 đồng. Lan trả tất cả bao nhiêu?", ["2 000 đồng", "11 000 đồng", "12 000 đồng", "35 000 đồng"], 2, "Cộng giá tiền hai món đồ.", "7 000 + 5 000 = 12 000 đồng."),
        q("Bảng ghi số cây mỗi lớp trồng: 3A: 12; 3B: 15; 3C: 9. Lớp nào trồng nhiều cây nhất?", ["3A", "3B", "3C", "Các lớp bằng nhau"], 1, "So sánh ba số 12, 15 và 9.", "15 là số lớn nhất nên lớp 3B trồng nhiều cây nhất."),
        q("Từ bảng trên, hai lớp 3A và 3C trồng được tất cả bao nhiêu cây?", ["18 cây", "21 cây", "24 cây", "36 cây"], 1, "Cộng số cây của lớp 3A với lớp 3C.", "12 + 9 = 21 cây.")
      ]
    }
  ];

  const vietModules = [
    {
      id: "v-experiences", title: "Những trải nghiệm thú vị", icon: "🌱", region: "Vườn trải nghiệm", goal: "Đọc hiểu đoạn ngắn, nhận biết nhân vật, hoạt động và trình tự sự việc.",
      reading: "Sáng chủ nhật, Minh cùng bà gieo hạt cải vào chiếc chậu nhỏ. Em tưới nước rồi đặt chậu bên cửa sổ.",
      remember: "Khi đọc, hãy tìm ai làm gì, việc xảy ra ở đâu và trước sau thế nào. Đọc lại câu chứa thông tin để kiểm tra.",
      source: "Tiếng Việt 3 tập 1: Chủ điểm Những trải nghiệm thú vị.",
      questions: [
        q("Đọc: “Sáng chủ nhật, Minh cùng bà gieo hạt cải vào chiếc chậu nhỏ. Em tưới nước rồi đặt chậu bên cửa sổ.” Ai cùng Minh gieo hạt?", ["Mẹ", "Bà", "Bạn An", "Cô giáo"], 1, "Tìm câu đầu tiên và chú ý từ chỉ người đi cùng Minh.", "Trong câu có ghi rõ Minh cùng bà gieo hạt."),
        q("Sau khi gieo hạt, Minh làm gì?", ["Đặt chậu ngoài sân", "Tưới nước", "Hái rau", "Mang chậu đi tặng"], 1, "Tìm hành động tiếp theo trong đoạn đọc.", "Sau khi gieo hạt, Minh tưới nước rồi đặt chậu bên cửa sổ.", "Sáng chủ nhật, Minh cùng bà gieo hạt cải vào chiếc chậu nhỏ. Em tưới nước rồi đặt chậu bên cửa sổ."),
        q("Việc nào xảy ra trước?", ["Minh đặt chậu bên cửa sổ", "Minh tưới nước", "Minh gieo hạt", "Hạt cải mọc thành cây"], 2, "Xem thứ tự các hành động trong đoạn.", "Minh gieo hạt trước, sau đó tưới nước và đặt chậu bên cửa sổ."),
        q("Trong câu “Minh gieo hạt cải”, từ nào chỉ hoạt động?", ["Minh", "gieo", "hạt", "cải"], 1, "Hỏi: Minh đang làm gì?", "“Gieo” là từ chỉ hoạt động."),
        q("Câu nào phù hợp để kể tiếp câu chuyện?", ["Ngày mai, Minh sẽ quan sát mầm cây.", "Chiếc bàn có bốn chân.", "Con mèo ngủ trưa.", "Hôm qua là ngày thứ Hai."], 0, "Chọn câu nối tiếp hợp lí với việc chăm sóc hạt giống.", "Quan sát mầm cây là việc tiếp theo phù hợp với câu chuyện gieo hạt.")
      ],
      writing: { prompt: "Kể lại một việc em đã tự làm để giúp mình hoặc giúp người thân.", model: "Em tự xếp sách vào cặp. Em kiểm tra thời khóa biểu rồi đặt sách vở đúng ngăn. Sáng hôm sau, em đến lớp với chiếc cặp gọn gàng.", checklist: ["Có nói rõ việc em làm", "Các việc được kể theo thứ tự", "Có viết câu kết" ] }
    },
    {
      id: "v-school", title: "Cổng trường rộng mở", icon: "🏫", region: "Sân trường", goal: "Mở rộng vốn từ về trường lớp, viết câu và dùng dấu câu phù hợp.",
      reading: "Trước giờ học, các bạn xếp hàng tưới cây. Hương nhặt chiếc lá khô bỏ vào thùng rác.",
      remember: "Câu kể thường dùng để kể hoặc giới thiệu. Câu hỏi dùng để hỏi điều muốn biết và thường kết thúc bằng dấu hỏi.",
      source: "Tiếng Việt 3 tập 1: Chủ điểm Cổng trường rộng mở.",
      questions: [
        q("Đọc: “Trước giờ học, các bạn xếp hàng tưới cây. Hương nhặt chiếc lá khô bỏ vào thùng rác.” Bạn nào nhặt lá?", ["Nam", "Hương", "Cô giáo", "Bảo vệ"], 1, "Tìm tên người trong câu thứ hai.", "Câu thứ hai cho biết Hương nhặt chiếc lá khô."),
        q("Từ nào trong câu “Các bạn xếp hàng” chỉ hoạt động?", ["Các bạn", "xếp", "hàng", "trước"], 1, "Tìm từ trả lời câu hỏi các bạn làm gì.", "“Xếp” nêu hoạt động của các bạn."),
        q("Dấu câu nào thích hợp ở cuối câu hỏi “Hôm nay lớp mình học môn gì__”", [".", ",", "?", "!"], 2, "Câu này dùng để hỏi.", "Câu hỏi thường kết thúc bằng dấu hỏi (?)."),
        q("Câu nào giới thiệu một sự vật?", ["Bạn đang đọc sách à?", "Thư viện lớp em có nhiều truyện hay.", "Hãy mở cửa sổ nhé!", "Ôi, bông hoa đẹp quá!"], 1, "Tìm câu kể thông tin về thư viện.", "Câu “Thư viện lớp em có nhiều truyện hay” giới thiệu thư viện."),
        q("Chọn từ chỉ đặc điểm phù hợp: “Sân trường buổi sáng rất ___.”", ["chạy", "xanh mát", "học sinh", "nhảy dây"], 1, "Từ cần điền nêu sân trường như thế nào.", "“Xanh mát” nêu đặc điểm của sân trường.")
      ],
      writing: { prompt: "Viết 3–4 câu giới thiệu lớp học của em.", model: "Lớp em là lớp 3A. Phòng học sáng và thoáng. Trên tường có bảng tin của lớp. Em thích cùng các bạn chăm sóc góc cây xanh.", checklist: ["Có câu giới thiệu lớp", "Có từ ngữ nêu đặc điểm", "Viết hoa đầu câu và đặt dấu cuối câu"] }
    },
    {
      id: "v-family", title: "Mái nhà yêu thương", icon: "🏡", region: "Ngôi nhà nhỏ", goal: "Đọc chi tiết, hiểu tình cảm nhân vật, nhận biết từ ngữ gợi tả và phép so sánh.",
      reading: "Mỗi chiều, bố dạy Mai gấp quần áo. Mai gấp chậm nhưng rất cẩn thận. Hai bố con xếp quần áo vào tủ.",
      remember: "Khi đọc, để ý lời nói, việc làm và cảm xúc của nhân vật. So sánh thường dùng từ như: như, giống như, tựa.",
      source: "Tiếng Việt 3 tập 1: Chủ điểm Mái nhà yêu thương.",
      questions: [
        q("Đọc: “Mỗi chiều, bố dạy Mai gấp quần áo. Mai gấp chậm nhưng rất cẩn thận. Hai bố con xếp quần áo vào tủ.” Ai dạy Mai gấp quần áo?", ["Mẹ", "Bố", "Anh trai", "Bà"], 1, "Thông tin nằm ngay ở đầu đoạn.", "Bố dạy Mai gấp quần áo."),
        q("Mai gấp quần áo như thế nào?", ["Rất nhanh", "Cẩu thả", "Chậm nhưng cẩn thận", "Không muốn gấp"], 2, "Tìm câu thứ hai trong đoạn.", "Đoạn đọc nói Mai gấp chậm nhưng rất cẩn thận.", "Mỗi chiều, bố dạy Mai gấp quần áo. Mai gấp chậm nhưng rất cẩn thận. Hai bố con xếp quần áo vào tủ."),
        q("Việc nào xảy ra sau khi Mai gấp quần áo?", ["Bố dạy Mai", "Hai bố con xếp quần áo vào tủ", "Mai đi học", "Bố giặt quần áo"], 1, "Tìm hành động ở câu cuối đoạn.", "Sau khi gấp, hai bố con xếp quần áo vào tủ."),
        q("Từ nào nêu đặc điểm của cách Mai gấp quần áo?", ["bố", "dạy", "cẩn thận", "tủ"], 2, "Chọn từ cho biết Mai làm việc như thế nào.", "“Cẩn thận” nêu cách Mai gấp quần áo."),
        q("Câu nào có hình ảnh so sánh?", ["Mẹ đang nấu cơm.", "Nụ cười của bà hiền như nắng sớm.", "Em rửa chiếc cốc.", "Cả nhà cùng ăn tối."], 1, "Tìm từ dùng để nối hai hình ảnh so sánh.", "Từ “như” nối nụ cười của bà với nắng sớm.")
      ],
      writing: { prompt: "Viết một đoạn ngắn kể về một việc em và người thân cùng làm.", model: "Chiều thứ bảy, em cùng chị lau bàn học. Chị xếp sách lên kệ, còn em lau mặt bàn. Làm xong, góc học tập gọn gàng hơn. Em vui vì hai chị em đã cùng giúp nhau.", checklist: ["Nêu người thân cùng làm", "Kể ít nhất hai việc theo thứ tự", "Có câu nói cảm nghĩ"] }
    },
    {
      id: "v-community", title: "Cộng đồng gắn bó", icon: "🤝", region: "Phố thân quen", goal: "Đọc về cộng đồng, nhận biết tên riêng, từ gần nghĩa và viết lời nhắn.",
      reading: "Cô Hoa là nhân viên thư viện. Cô giúp các bạn tìm sách và giữ cho phòng đọc ngăn nắp.",
      remember: "Tên người, tên địa danh thường viết hoa. Lời nhắn cần nói rõ gửi cho ai và điều muốn nhắn.",
      source: "Tiếng Việt 3 tập 1: Chủ điểm Cộng đồng gắn bó.",
      questions: [
        q("Câu nào viết tên riêng đúng?", ["chúng em thăm hồ hoàn kiếm.", "Chúng em thăm Hồ Hoàn Kiếm.", "Chúng em thăm hồ Hoàn kiếm.", "chúng Em thăm Hồ hoàn kiếm."], 1, "Tên địa danh cần viết hoa các tiếng tạo thành tên riêng.", "“Hồ Hoàn Kiếm” là tên riêng nên viết hoa đúng như phương án này."),
        q("Từ nào gần nghĩa với “chăm chỉ”?", ["siêng năng", "lười biếng", "ồn ào", "vội vàng"], 0, "Tìm từ cũng chỉ sự chịu khó làm việc.", "“Siêng năng” gần nghĩa với “chăm chỉ”."),
        q("Đọc: “Cô Hoa là nhân viên thư viện. Cô giúp các bạn tìm sách và giữ cho phòng đọc ngăn nắp.” Cô Hoa làm công việc gì?", ["Bác sĩ", "Nhân viên thư viện", "Đầu bếp", "Họa sĩ"], 1, "Tìm câu đầu tiên của đoạn.", "Câu đầu cho biết cô Hoa là nhân viên thư viện."),
        q("Cuối lời nhắn gửi bạn, dấu câu nào thường phù hợp?", ["Dấu chấm hỏi", "Dấu chấm", "Dấu hai chấm", "Dấu phẩy"], 1, "Lời nhắn kết thúc một câu kể.", "Câu kể trong lời nhắn thường kết thúc bằng dấu chấm."),
        q("Câu nào là lời nhắn rõ ràng?", ["Bạn ơi, chiều nay nhớ mang quyển truyện đến nhé!", "Quyển truyện màu xanh.", "Ở sân trường.", "Hôm nay trời nắng."], 0, "Lời nhắn cần có người nhận và điều muốn nhắn.", "Câu đầu gọi người nhận và nói rõ việc cần làm.")
      ],
      writing: { prompt: "Viết lời nhắn ngắn cho bạn, dặn bạn mang một đồ dùng đến lớp.", model: "Minh ơi, ngày mai bạn nhớ mang hộp màu đến lớp để nhóm mình làm tranh nhé. Cảm ơn bạn! An", checklist: ["Có tên người nhận", "Nêu điều muốn nhắn", "Có tên người gửi"] }
    },
    {
      id: "v-nature", title: "Sắc màu thiên nhiên", icon: "🌈", region: "Rừng sắc màu", goal: "Đọc văn bản về thiên nhiên, tìm ý chính và nhận biết từ ngữ gợi hình.",
      reading: "Sau cơn mưa, giọt nước đọng trên lá long lanh. Một chú bướm vàng chao qua khóm hoa tím.",
      remember: "Đọc nhan đề và từng câu để đoán nội dung chính. Từ ngữ gợi hình giúp người đọc hình dung màu sắc, hình dáng hoặc chuyển động.",
      source: "Tiếng Việt 3 tập 2: Chủ điểm Những sắc màu thiên nhiên.",
      questions: [
        q("Đọc: “Sau cơn mưa, giọt nước đọng trên lá long lanh. Một chú bướm vàng chao qua khóm hoa tím.” Giọt nước đọng ở đâu?", ["Trên mái nhà", "Trên lá", "Trong chiếc cốc", "Dưới đất"], 1, "Tìm chi tiết ngay câu đầu.", "Giọt nước đọng trên lá.", "Sau cơn mưa, giọt nước đọng trên lá long lanh. Một chú bướm vàng chao qua khóm hoa tím."),
        q("Chú bướm có màu gì?", ["Xanh", "Đỏ", "Vàng", "Tím"], 2, "Tìm từ chỉ màu sắc đứng trước từ “bướm”.", "Đoạn đọc nói một chú bướm vàng."),
        q("Từ nào gợi hình ảnh giọt nước sáng đẹp?", ["cơn mưa", "đọng", "long lanh", "khóm hoa"], 2, "Tìm từ diễn tả vẻ sáng lấp lánh.", "“Long lanh” gợi hình ảnh giọt nước sáng lấp lánh."),
        q("Câu nào có hình ảnh so sánh?", ["Mây trắng như bông.", "Mưa rơi tí tách.", "Gió thổi qua vườn.", "Chim đậu trên cành."], 0, "Tìm câu dùng từ “như” để so sánh.", "Câu “Mây trắng như bông” so sánh mây với bông."),
        q("Ý chính phù hợp với đoạn đọc là gì?", ["Một bạn đi học", "Cảnh vật sau cơn mưa", "Cách làm bánh", "Chuyến tàu về quê"], 1, "Đoạn đọc miêu tả giọt nước và bướm sau cơn mưa.", "Các chi tiết cùng gợi tả vẻ đẹp thiên nhiên sau mưa.")
      ],
      writing: { prompt: "Tả ngắn một cảnh thiên nhiên em thích bằng 3–4 câu.", model: "Buổi sáng, khu vườn nhà em còn ướt sương. Những chiếc lá xanh rung rinh trong gió. Vài chú chim chuyền cành hót líu lo. Em thích khu vườn yên bình ấy.", checklist: ["Nêu cảnh em chọn", "Có từ ngữ tả màu sắc hoặc âm thanh", "Có câu nêu cảm xúc"] }
    },
    {
      id: "v-life-lessons", title: "Bài học từ cuộc sống", icon: "💡", region: "Con đường bài học", goal: "Theo dõi trình tự, nguyên nhân và lời thoại trong câu chuyện ngắn.",
      reading: "Nam thấy bạn làm rơi hộp bút. Em nhặt lên, gọi bạn quay lại rồi trao hộp bút. Bạn mỉm cười cảm ơn.",
      remember: "Từ nối như đầu tiên, sau đó, cuối cùng giúp kể theo trình tự. Lời nói trực tiếp thường được đặt trong dấu ngoặc kép.",
      source: "Tiếng Việt 3 tập 2: Chủ điểm Bài học từ cuộc sống.",
      questions: [
        q("Đọc: “Nam thấy bạn làm rơi hộp bút. Em nhặt lên, gọi bạn quay lại rồi trao hộp bút. Bạn mỉm cười cảm ơn.” Nam làm gì trước tiên?", ["Trao hộp bút", "Gọi bạn quay lại", "Nhặt hộp bút", "Bạn cảm ơn"], 2, "Sự việc đầu tiên được kể ở câu đầu.", "Nam nhìn thấy hộp bút rơi rồi nhặt lên trước."),
        q("Vì sao Nam gọi bạn quay lại?", ["Để trả hộp bút", "Để mượn bút", "Để cùng đi chơi", "Để hỏi bài"], 0, "Đọc các hành động nối tiếp nhau.", "Nam gọi bạn để trao lại hộp bút bạn đánh rơi.", "Nam thấy bạn làm rơi hộp bút. Em nhặt lên, gọi bạn quay lại rồi trao hộp bút. Bạn mỉm cười cảm ơn."),
        q("Câu nào đặt lời nói trực tiếp trong dấu ngoặc kép?", ["Lan nói: “Mình cùng dọn nhé!”", "Lan nói mình cùng dọn nhé.", "Lan: mình cùng dọn nhé!", "Lan nói, mình cùng dọn nhé?"], 0, "Tìm câu có lời nói được đặt giữa hai dấu ngoặc kép.", "Lời nói trực tiếp được đặt trong dấu ngoặc kép."),
        q("Bài học phù hợp với câu chuyện của Nam là gì?", ["Nên giữ im lặng", "Biết giúp người khác", "Không cần trả đồ", "Nên chạy thật nhanh"], 1, "Nam đã làm gì khi thấy bạn đánh rơi đồ?", "Nam nhặt và trả lại hộp bút, thể hiện sự giúp đỡ và trung thực."),
        q("Từ nào phù hợp để nối hai việc theo thứ tự: “Nam nhặt hộp bút, ___ gọi bạn quay lại.”", ["nhưng", "sau đó", "vì", "nếu"], 1, "Chọn từ cho biết việc kế tiếp xảy ra.", "“Sau đó” nối hai sự việc xảy ra lần lượt.")
      ],
      writing: { prompt: "Kể lại một lần em giúp bạn hoặc được bạn giúp.", model: "Hôm qua, em quên mang thước kẻ. Bạn Hà cho em mượn thước để hoàn thành bài tập. Cuối buổi, em cảm ơn bạn và trả lại thước. Em thấy tình bạn thật đáng quý.", checklist: ["Nêu việc đã xảy ra", "Kể theo trình tự", "Nêu cảm nghĩ hoặc bài học"] }
    },
    {
      id: "v-country", title: "Đất nước ngàn năm", icon: "🏮", region: "Dòng sông lịch sử", goal: "Tìm thông tin trong đoạn, nhận biết tên riêng và sắp xếp sự việc.",
      reading: "Trong ngày hội ở trường, lớp 3B dựng một góc trưng bày về Thăng Long. Các bạn vẽ bản đồ, làm cờ nhỏ và giới thiệu tranh với khách tham quan.",
      remember: "Tên người, địa danh viết hoa. Khi kể lại, chọn các chi tiết quan trọng và sắp xếp theo thời gian.",
      source: "Tiếng Việt 3 tập 2: Chủ điểm Đất nước ngàn năm.",
      questions: [
        q("Đọc: “Trong ngày hội ở trường, lớp 3B dựng một góc trưng bày về Thăng Long. Các bạn vẽ bản đồ, làm cờ nhỏ và giới thiệu tranh với khách tham quan.” Lớp nào dựng góc trưng bày?", ["3A", "3B", "3C", "4B"], 1, "Tìm tên lớp ở câu đầu tiên.", "Lớp 3B dựng góc trưng bày.", "Trong ngày hội ở trường, lớp 3B dựng một góc trưng bày về Thăng Long. Các bạn vẽ bản đồ, làm cờ nhỏ và giới thiệu tranh với khách tham quan."),
        q("Các bạn giới thiệu điều gì với khách tham quan?", ["Một bài hát", "Tranh", "Món ăn", "Một trò chơi"], 1, "Tìm hành động cuối đoạn.", "Các bạn giới thiệu tranh với khách tham quan."),
        q("Tên địa danh nào cần viết hoa?", ["thăng long", "Thăng long", "thăng Long", "Thăng Long"], 3, "Tên riêng gồm cả hai tiếng đều viết hoa.", "Tên địa danh được viết là Thăng Long."),
        q("Việc nào được kể trước trong đoạn?", ["Giới thiệu tranh", "Vẽ bản đồ và làm cờ", "Khách ra về", "Dọn lớp"], 1, "Đọc thứ tự các việc trong câu thứ hai.", "Các bạn vẽ bản đồ, làm cờ nhỏ rồi giới thiệu tranh."),
        q("Chọn nhan đề phù hợp với đoạn đọc.", ["Góc trưng bày của lớp 3B", "Một buổi đá bóng", "Chuyến đi biển", "Ngày đầu đến trường"], 0, "Nhan đề nên nêu hoạt động chính của đoạn.", "Đoạn văn chủ yếu kể về góc trưng bày của lớp 3B.")
      ],
      writing: { prompt: "Viết vài câu giới thiệu một địa danh hoặc di tích em biết.", model: "Em biết Văn Miếu – Quốc Tử Giám ở Hà Nội. Đây là một di tích nổi tiếng. Nhiều người đến tham quan và tìm hiểu về truyền thống hiếu học. Em mong có dịp được đến thăm nơi này.", checklist: ["Nêu tên địa danh", "Có ít nhất một thông tin về nơi đó", "Viết hoa đúng tên riêng"] }
    },
    {
      id: "v-earth", title: "Trái đất của chúng mình", icon: "🌍", region: "Hành tinh xanh", goal: "Đọc văn bản thông tin, nắm ý chính và viết hướng dẫn ngắn.",
      reading: "Mỗi chiều, nhóm bạn đặt một chậu nước nhỏ ở góc vườn cho chim uống. Các bạn thay nước sạch và rửa chậu thường xuyên.",
      remember: "Văn bản thông tin thường nêu sự việc hoặc cách làm rõ ràng. Với hướng dẫn, sắp xếp các bước theo thứ tự để người đọc dễ làm theo.",
      source: "Tiếng Việt 3 tập 2: Chủ điểm Trái đất của chúng mình.",
      questions: [
        q("Đọc: “Mỗi chiều, nhóm bạn đặt một chậu nước nhỏ ở góc vườn cho chim uống. Các bạn thay nước sạch và rửa chậu thường xuyên.” Nhóm bạn đặt gì ở góc vườn?", ["Một giỏ quả", "Một chậu nước", "Một chiếc lồng", "Một hộp giấy"], 1, "Tìm vật được nhắc đến trong câu đầu.", "Nhóm bạn đặt một chậu nước nhỏ ở góc vườn.", "Mỗi chiều, nhóm bạn đặt một chậu nước nhỏ ở góc vườn cho chim uống. Các bạn thay nước sạch và rửa chậu thường xuyên."),
        q("Vì sao các bạn thay nước sạch?", ["Để chim có nước uống sạch", "Để tưới cây", "Để rửa xe", "Để làm đồ chơi"], 0, "Liên hệ việc chiếc chậu được đặt cho con vật nào.", "Chậu nước dành cho chim uống nên các bạn thay nước sạch."),
        q("Việc nào nên làm thường xuyên theo đoạn đọc?", ["Sơn lại chậu", "Rửa chậu", "Mang chậu vào lớp", "Đổ hết nước"], 1, "Tìm hành động được nêu ở câu cuối.", "Các bạn rửa chậu thường xuyên."),
        q("Ý chính của đoạn đọc là gì?", ["Cách chăm sóc chim bằng chậu nước sạch", "Cách trồng hoa hồng", "Một chuyến đi xa", "Cách làm diều"], 0, "Hai câu đều nói về việc chuẩn bị nước sạch cho chim.", "Đoạn văn kể cách nhóm bạn giúp chim có nước uống sạch."),
        q("Chọn việc làm có ích để giữ môi trường sạch.", ["Vứt giấy xuống sân", "Bỏ rác đúng thùng", "Bẻ cành cây", "Đổ nước bẩn ra đường"], 1, "Chọn hành động giúp nơi ở gọn sạch hơn.", "Bỏ rác đúng thùng giúp giữ môi trường sạch sẽ.")
      ],
      writing: { prompt: "Viết hướng dẫn 3 bước để giữ góc học tập gọn gàng.", model: "Bước 1: Cất sách vào đúng ngăn. Bước 2: Gom giấy vụn và bỏ vào thùng rác. Bước 3: Lau mặt bàn rồi đặt bút vào hộp.", checklist: ["Có ít nhất ba bước", "Các bước theo thứ tự", "Mỗi bước bắt đầu bằng từ chỉ thứ tự hoặc động từ"] }
    }
  ];

  window.GRADE3_COURSES = {
    math: { id: "math", title: "Toán", icon: "🧮", description: "8 chặng • bài toán lời văn, tính thuận tiện, hình học và dữ liệu", modules: mathModules },
    vietnamese: { id: "vietnamese", title: "Tiếng Việt", icon: "📚", description: "8 chặng • đọc hiểu, từ ngữ, câu, chính tả và viết", modules: vietModules }
  };
})();
