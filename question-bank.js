/* Ngân hàng bài tập mở rộng: nội dung tự soạn, không sao chép đề/lời giải trên web. */
(function () {
  let answerSlot = 0;
  const formatNumber = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  function mc(prompt, answer, wrong, hint, explanation, context = "", kind = "practice") {
    const correct = String(answer);
    const distractors = [...new Set(wrong.map(String).filter((item) => item !== correct))];
    const fallbacks = ["Chưa xác định", "Không đủ thông tin", "Cần kiểm tra lại", "Phương án khác"];
    for (const candidate of fallbacks) {
      if (distractors.length >= 3) break;
      if (candidate !== correct && !distractors.includes(candidate)) distractors.push(candidate);
    }
    const slot = (answerSlot++ * 3 + 1) % 4;
    const options = distractors.slice(0, 3);
    options.splice(slot, 0, correct);
    return { prompt, options, answer: slot, hint, explanation, context, kind };
  }
  function num(prompt, answer, hint, explanation, unit = "", kind = "calculation") {
    const step = answer >= 10000 ? 1000 : answer >= 1000 ? 100 : answer >= 100 ? 10 : answer >= 10 ? 2 : 1;
    const wrong = [answer + step, Math.max(0, answer - step), answer + 2 * step].map((n) => formatNumber(n) + unit);
    return mc(prompt, formatNumber(answer) + unit, wrong, hint, explanation, "", kind);
  }
  function makeTier(factories, count) {
    return Array.from({ length: count }, (_unused, i) => factories[i % factories.length](i));
  }
  const people = ["Lan", "Minh", "An", "Mai", "Bình", "Vy", "Hà", "Nam", "Linh", "Phúc", "Thảo", "Khoa"];
  const items = ["quyển truyện", "chậu cây", "chiếc bút", "tấm thiệp", "quả bóng", "hộp sữa", "bông hoa", "quyển vở", "chiếc khăn", "con diều", "nhãn vở", "giỏ cam"];
  const places = ["thư viện", "sân trường", "góc học tập", "vườn nhà", "phòng đọc", "nhà văn hóa", "lớp học", "cửa hàng"];

  const mathFactories = {
    "m-numbers-1000": {
      easy: [
        (i) => { const h = 2 + i % 7, t = (i * 3 + 1) % 10, u = (i * 7 + 2) % 10, a = h * 100 + t * 10 + u; return mc("Số gồm " + h + " trăm, " + t + " chục và " + u + " đơn vị là số nào?", formatNumber(a), [formatNumber(h * 100 + u * 10 + t), formatNumber(t * 100 + h * 10 + u), formatNumber(h * 100 + t * 10)], "Đọc lần lượt hàng trăm, hàng chục, hàng đơn vị.", h + " trăm + " + t + " chục + " + u + " đơn vị = " + formatNumber(a) + "."); },
        (i) => { const a = 310 + i * 71, digit = Math.floor(a / 100) % 10, value = digit * 100; return mc("Trong số " + formatNumber(a) + ", chữ số " + digit + " có giá trị là bao nhiêu?", formatNumber(value), [formatNumber(digit), formatNumber(digit * 10), formatNumber(a)], "Xác định chữ số đứng ở hàng trăm.", "Chữ số " + digit + " đứng ở hàng trăm nên có giá trị " + value + "."); },
        (i) => { const a = 214 + i * 53, b = 16 + i * 7, result = a + b; return num("Tính " + formatNumber(a) + " + " + formatNumber(b) + ".", result, "Cộng từ hàng đơn vị sang trái.", formatNumber(a) + " + " + formatNumber(b) + " = " + formatNumber(result) + "."); },
        (i) => { const start = 18 + i * 5, add = 12 + i * 3, result = start + add; return num(people[i % people.length] + " có " + start + " nhãn vở, được tặng thêm " + add + " nhãn. Bạn ấy có tất cả bao nhiêu nhãn?", result, "Từ “tất cả” gợi ý phép cộng.", start + " + " + add + " = " + result + " nhãn.", " nhãn", "word"); }
      ],
      practice: [
        (i) => { const a = 326 + i * 31, b = 142 + i * 17, result = a + b; return num("Đặt tính rồi tính " + formatNumber(a) + " + " + formatNumber(b) + ".", result, "Đặt các chữ số cùng hàng thẳng cột.", formatNumber(a) + " + " + formatNumber(b) + " = " + formatNumber(result) + "."); },
        (i) => { const a = 720 + i * 19, b = 235 + i * 11, result = a - b; return num("Tính " + formatNumber(a) + " − " + formatNumber(b) + ".", result, "Trừ từng hàng; mượn 1 trăm thành 10 chục nếu cần.", formatNumber(a) + " − " + formatNumber(b) + " = " + formatNumber(result) + "."); },
        (i) => { const a = 230 + i * 17, result = a + 165; return num("Điền số còn thiếu: " + formatNumber(a) + " + □ = " + formatNumber(result) + ".", 165, "Lấy tổng trừ đi số hạng đã biết.", formatNumber(result) + " − " + formatNumber(a) + " = 165."); },
        (i) => { const a = 240 + i * 23, b = a + 19; return mc("Số nào lớn hơn: " + formatNumber(a) + " hay " + formatNumber(b) + "?", formatNumber(b), [formatNumber(a), "Hai số bằng nhau", "Không thể so sánh"], "So sánh từ hàng cao nhất.", formatNumber(b) + " lớn hơn " + formatNumber(a) + "."); },
        (i) => { const a = 280 + i * 21, b = 95 + i * 9, result = a - b; return num("" + people[i % people.length] + " có " + a + " thẻ, cho bạn " + b + " thẻ. Còn lại bao nhiêu thẻ?", result, "Số còn lại bằng số ban đầu trừ số đã cho.", formatNumber(a) + " − " + formatNumber(b) + " = " + formatNumber(result) + " thẻ.", " thẻ", "word"); },
        (i) => { const a = 175 + i * 18, b = 225 + i * 13, result = a + b; return num("" + places[i % places.length] + " có " + a + " quyển sách, nhận thêm " + b + " quyển. Có tất cả bao nhiêu quyển?", result, "Gộp hai nhóm sách bằng phép cộng.", a + " + " + b + " = " + result + " quyển.", " quyển", "word"); }
      ],
      challenge: [
        (i) => { const a = 145 + i * 12, b = 235 + i * 8, c = 155 + i * 6, result = a + b + c; return num("Ba lớp quyên góp " + a + ", " + b + " và " + c + " quyển vở. Cả ba lớp quyên góp bao nhiêu quyển?", result, "Cộng số vở của cả ba lớp.", a + " + " + b + " + " + c + " = " + result + " quyển.", " quyển", "word"); },
        (i) => { const a = 37 + i * 4, b = 63 + i * 6, c = 48 + i * 3, result = a + b + c; return num("Tính thuận tiện: " + a + " + " + c + " + " + b + ".", result, "Tìm hai số có tổng tròn chục trước.", a + " + " + b + " = " + (a + b) + "; cộng tiếp " + c + " được " + result + ".", "", "convenient"); },
        (i) => { const a = 560 + i * 17, b = 180 + i * 9, c = 95 + i * 7, result = a - b + c; return num("Kho có " + a + " chiếc bút, xuất " + b + " chiếc rồi nhập thêm " + c + " chiếc. Kho còn bao nhiêu chiếc?", result, "Tính số còn lại sau khi xuất, rồi cộng số mới nhập.", a + " − " + b + " + " + c + " = " + result + " chiếc.", " chiếc", "word"); },
        (i) => { const a = 400 + i * 25, b = 175 + i * 10, c = 25 + i * 5, result = a - (b + c); return num("Tính thuận tiện: " + a + " − " + b + " − " + c + ".", result, "Cộng hai số bị trừ trước nếu tổng tròn trăm.", b + " + " + c + " = " + (b + c) + "; " + a + " − " + (b + c) + " = " + result + ".", "", "convenient"); },
        (i) => { const a = 245 + i * 15, b = 125 + i * 8, sold = 96 + i * 4, result = a + b - sold; return num("Cửa hàng có " + a + " quả cam, nhập thêm " + b + " quả rồi bán " + sold + " quả. Còn bao nhiêu quả?", result, "Tính số cam sau khi nhập, rồi trừ số đã bán.", a + " + " + b + " − " + sold + " = " + result + " quả.", " quả", "word"); },
        (i) => { const a = 318 + i * 13, b = 177 + i * 9, result = a + b; return num("Tổng của " + formatNumber(a) + " và " + formatNumber(b) + " là bao nhiêu?", result, "Cộng các hàng cùng tên.", formatNumber(a) + " + " + formatNumber(b) + " = " + formatNumber(result) + "."); }
      ]
    },
    "m-tables": {
      easy: [
        (i) => { const a = 3 + i % 7, b = 2 + (i * 3) % 8, result = a * b; return num(a + " × " + b + " bằng bao nhiêu?", result, "Có thể đếm theo nhóm " + a + " hoặc nhớ bảng nhân.", a + " × " + b + " = " + result + "."); },
        (i) => { const b = 3 + i % 7, a = 2 + (i * 2) % 8, result = a * b; return num(formatNumber(result) + " : " + a + " bằng bao nhiêu?", b, "Tìm số nhân với " + a + " để được " + result + ".", "Vì " + a + " × " + b + " = " + result + " nên kết quả là " + b + "."); },
        (i) => { const a = 4 + i % 5, b = 3 + i % 6, result = a * b; return num("Có " + a + " giỏ, mỗi giỏ " + b + " quả. Có tất cả bao nhiêu quả?", result, "Số nhóm nhân số quả trong mỗi nhóm.", a + " × " + b + " = " + result + " quả.", " quả", "word"); }
      ],
      practice: [
        (i) => { const a = 6 + i % 4, b = 4 + (i * 3) % 6, result = a * b; return num(a + " × " + b + " = □. Điền kết quả.", result, "Tách thành các nhóm bằng nhau hoặc dùng bảng nhân.", a + " × " + b + " = " + result + "."); },
        (i) => { const a = 4 + i % 6, b = 5 + (i * 2) % 5, result = a * b; return mc("□ × " + a + " = " + result + ". Số cần điền là gì?", String(b), [String(b + 1), String(Math.max(1, b - 1)), String(result - a)], "Lấy tích chia cho thừa số đã biết.", result + " : " + a + " = " + b + "."); },
        (i) => { const boxes = 5 + i % 6, each = 4 + (i * 3) % 7, result = boxes * each; return num("" + boxes + " hộp, mỗi hộp có " + each + " viên bi. Có bao nhiêu viên bi?", result, "Đây là số nhóm nhân số viên trong mỗi nhóm.", boxes + " × " + each + " = " + result + " viên bi.", " viên", "word"); },
        (i) => { const total = 48 + (i % 5) * 9, groups = 4 + i % 6, result = total / groups; return num("Chia đều " + total + " chiếc bánh vào " + groups + " đĩa. Mỗi đĩa có mấy chiếc?", result, "Chia tổng số bánh thành " + groups + " phần bằng nhau.", total + " : " + groups + " = " + result + " chiếc.", " chiếc", "word"); },
        (i) => { const a = 6 + i % 4, b = 7 + (i * 2) % 3, result = a * b; return num("Tính " + a + " × " + b + " rồi dùng phép chia để kiểm tra.", result, "Sau khi nhân, lấy tích chia cho một thừa số.", a + " × " + b + " = " + result + "; " + result + " : " + b + " = " + a + "."); },
        (i) => { const peopleCount = 4 + i % 5, each = 6 + i % 4, result = peopleCount * each; return num("" + people[ i % people.length] + " xếp " + each + " tấm ảnh vào mỗi trang của " + peopleCount + " trang. Cần bao nhiêu tấm ảnh?", result, "Mỗi trang là một nhóm ảnh bằng nhau.", peopleCount + " × " + each + " = " + result + " tấm ảnh.", " tấm ảnh", "word"); }
      ],
      challenge: [
        (i) => { const groups = 7 + i % 4, each = 8 + i % 3, taken = 9 + i % 7, result = groups * each - taken; return num("Có " + groups + " túi, mỗi túi " + each + " chiếc kẹo. Đã ăn " + taken + " chiếc. Còn lại bao nhiêu?", result, "Nhân để tìm số ban đầu, rồi trừ số đã ăn.", groups + " × " + each + " − " + taken + " = " + result + " chiếc.", " chiếc", "word"); },
        (i) => { const groups = 6 + i % 5, each = 5 + (i * 2) % 6, add = 12 + i % 8, result = groups * each + add; return num("Mỗi bàn có " + each + " học sinh, " + groups + " bàn đã ngồi kín. " + add + " bạn đến thêm. Có tất cả bao nhiêu bạn?", result, "Tìm số bạn ban đầu rồi cộng số bạn đến sau.", groups + " × " + each + " + " + add + " = " + result + " bạn.", " bạn", "word"); },
        (i) => { const a = 12 + i, b = 8 + i, factor = 5 + i % 4, result = (a + b) * factor; return num("Tính thuận tiện: " + a + " × " + factor + " + " + b + " × " + factor + ".", result, "Hai tích có cùng thừa số " + factor + "; cộng hai nhóm trước.", a + " + " + b + " = " + (a + b) + "; " + (a + b) + " × " + factor + " = " + result + ".", "", "convenient"); },
        (i) => { const packs = 4 + i % 5, each = 9 + i % 4, students = 3 + i % 5, total = packs * each, result = total - students; return num("Có " + packs + " khay, mỗi khay " + each + " chiếc bánh. Tặng " + students + " chiếc. Còn bao nhiêu?", result, "Tính tổng số bánh trước rồi bớt số đã tặng.", packs + " × " + each + " − " + students + " = " + result + " chiếc.", " chiếc", "word"); },
        (i) => { const total = 65 + i * 4, share = 7 + i % 5, result = Math.floor(total / share), rem = total % share; return mc("" + total + " hạt chia vào " + share + " chậu đều nhau. Mỗi chậu nhiều nhất bao nhiêu hạt?", String(result), [String(result + 1), String(result - 1), String(rem)], "Tính " + total + " chia cho " + share + "; chỉ hỏi số hạt mỗi chậu.", total + " : " + share + " = " + result + " dư " + rem + ". Mỗi chậu có " + result + " hạt.", "", "word"); },
        (i) => { const a = 5 + i % 5, b = 6 + i % 4, c = 4 + i % 3, result = a * b + a * c; return num("Tính thuận tiện: " + a + " × " + b + " + " + a + " × " + c + ".", result, "Tính riêng hai tích cùng thừa số " + a + " rồi cộng.", a + " × " + b + " = " + (a * b) + "; " + a + " × " + c + " = " + (a * c) + "; tổng là " + result + ".", "", "convenient"); }
      ]
    },
    "m-shapes": {
      easy: [
        (i) => { const facts = [["Hình tam giác có bao nhiêu cạnh?", "3"], ["Hình tứ giác có bao nhiêu cạnh?", "4"], ["Hình vuông có bao nhiêu cạnh bằng nhau?", "4"], ["Hình chữ nhật có bao nhiêu góc vuông?", "4"], ["Khối lập phương có bao nhiêu mặt?", "6"], ["Khối hộp chữ nhật có bao nhiêu mặt?", "6"], ["Một hình tròn có bao nhiêu tâm?", "1"]]; const [prompt, answer] = facts[i % facts.length]; return mc(prompt, answer, ["2", "3", "5", "8"].filter((value) => value !== answer).slice(0, 3), "Nhớ đặc điểm của hình được nêu.", prompt.replace("?", " là " + answer + ".")); },
        (i) => { const facts = [["Hình chữ nhật có bao nhiêu góc vuông?", "4"], ["Hình vuông có bao nhiêu góc vuông?", "4"], ["Hình tam giác có bao nhiêu đỉnh?", "3"], ["Hình tứ giác có bao nhiêu đỉnh?", "4"], ["Một đoạn thẳng có bao nhiêu đầu mút?", "2"], ["Đường kính đi qua điểm nào của hình tròn?", "Tâm"], ["Bán kính nối tâm với điểm nào?", "Điểm trên đường tròn"]]; const [prompt, answer] = facts[i % facts.length]; const choices = answer === "Tâm" ? ["Một đỉnh", "Một cạnh", "Một góc"] : answer === "Điểm trên đường tròn" ? ["Một điểm ngoài đường tròn", "Một đỉnh", "Một cạnh"] : ["1", "3", "5", "8"].filter((value) => value !== answer).slice(0, 3); return mc(prompt, answer, choices, "Hình dung hoặc vẽ hình ra giấy để kiểm tra.", "Theo đặc điểm hình học cơ bản, đáp án là " + answer + "."); },
        (i) => { const side = 3 + i % 6, result = side * 4; return num("Hình vuông cạnh " + side + " cm có chu vi bao nhiêu?", result, "Chu vi hình vuông bằng độ dài một cạnh nhân 4.", side + " × 4 = " + result + " cm.", " cm", "word"); }
      ],
      practice: [
        (i) => { const length = 6 + i, width = 3 + i % 5, result = 2 * (length + width); return num("Hình chữ nhật dài " + length + " cm, rộng " + width + " cm. Chu vi là bao nhiêu?", result, "Cộng chiều dài và chiều rộng rồi nhân 2.", "(" + length + " + " + width + ") × 2 = " + result + " cm.", " cm", "word"); },
        (i) => { const side = 4 + i % 7, result = side * side; return num("Hình vuông cạnh " + side + " cm có diện tích bao nhiêu?", result, "Diện tích hình vuông bằng cạnh nhân cạnh.", side + " × " + side + " = " + result + " cm².", " cm²", "word"); },
        (i) => { const length = 5 + i, width = 2 + i % 5, result = length * width; return num("Mặt bàn hình chữ nhật dài " + length + " cm, rộng " + width + " cm. Diện tích là bao nhiêu?", result, "Diện tích hình chữ nhật bằng dài nhân rộng.", length + " × " + width + " = " + result + " cm².", " cm²", "word"); },
        (i) => { const facts = [["Đoạn thẳng đi qua tâm và có hai đầu trên đường tròn là gì?", "Đường kính", ["Bán kính", "Chu vi", "Cạnh hình vuông"]], ["Đoạn thẳng nối tâm với một điểm trên đường tròn là gì?", "Bán kính", ["Đường kính", "Chu vi", "Cạnh hình vuông"]], ["Điểm nằm chính giữa đoạn thẳng gọi là gì?", "Trung điểm", ["Tâm đường tròn", "Đỉnh", "Góc vuông"]], ["Hình nào có ba cạnh?", "Hình tam giác", ["Hình tròn", "Hình tứ giác", "Hình chữ nhật"]], ["Hình nào có bốn cạnh bằng nhau và bốn góc vuông?", "Hình vuông", ["Hình tam giác", "Hình tròn", "Hình chữ nhật"]], ["Góc nào nhỏ hơn góc vuông?", "Góc nhọn", ["Góc tù", "Góc bẹt", "Góc vuông"]]]; const [prompt, answer, wrong] = facts[i % facts.length]; return mc(prompt, answer, wrong, "Nhớ tên gọi và đặc điểm của các hình, góc.", "Đáp án đúng là " + answer + "."); },
        (i) => { const facts = [["Góc nào lớn hơn góc vuông?", "Góc tù", ["Góc nhọn", "Góc vuông", "Đoạn thẳng"]], ["Góc nào bé hơn góc vuông?", "Góc nhọn", ["Góc tù", "Góc bẹt", "Đường kính"]], ["Đường kính của hình tròn đi qua điểm nào?", "Tâm", ["Đỉnh", "Trung điểm cạnh", "Góc vuông"]], ["Khối lập phương có các mặt dạng hình gì?", "Hình vuông", ["Hình tròn", "Hình tam giác", "Hình chữ nhật dài ngắn khác nhau"]], ["Khối hộp chữ nhật có các mặt dạng hình gì?", "Hình chữ nhật", ["Hình tròn", "Hình tam giác", "Đoạn thẳng"]], ["Điểm chính giữa đoạn thẳng chia đoạn thành mấy phần bằng nhau?", "Hai phần", ["Một phần", "Ba phần", "Bốn phần"]]]; const [prompt, answer, wrong] = facts[i % facts.length]; return mc(prompt, answer, wrong, "Dựa vào hình mẫu hoặc tưởng tượng cách đặt thước góc.", "Đáp án đúng là " + answer + "."); },
        (i) => { const side = 5 + i, perimeter = side * 4; return num("Bạn An đi một vòng quanh sân hình vuông cạnh " + side + " m. Bạn đi bao nhiêu mét?", perimeter, "Một vòng quanh sân là chu vi hình vuông.", side + " × 4 = " + perimeter + " m.", " m", "word"); }
      ],
      challenge: [
        (i) => { const l = 12 + i, w = 5 + i % 6, result = 2 * (l + w); return num("Vườn hình chữ nhật dài " + l + " m, rộng " + w + " m. Cần bao nhiêu mét hàng rào để quây kín một vòng?", result, "Tính chu vi: (dài + rộng) × 2.", "(" + l + " + " + w + ") × 2 = " + result + " m hàng rào.", " m", "word"); },
        (i) => { const l = 9 + i, w = 4 + i % 6, area = l * w, extra = (i + 1) * 3; return num("Một tấm bìa hình chữ nhật có diện tích " + area + " cm². Tấm thứ hai có diện tích lớn hơn " + extra + " cm². Tổng diện tích hai tấm là bao nhiêu?", area * 2 + extra, "Cộng diện tích tấm thứ nhất với diện tích tấm thứ hai.", area + " + (" + area + " + " + extra + ") = " + (area * 2 + extra) + " cm².", " cm²", "word"); },
        (i) => { const l = 14 + i, w = 6 + i % 4, area = l * w; return num("Bảng trưng bày hình chữ nhật dài " + l + " cm, rộng " + w + " cm. Diện tích mặt bảng là bao nhiêu?", area, "Diện tích bằng chiều dài nhân chiều rộng.", l + " × " + w + " = " + area + " cm².", " cm²", "word"); },
        (i) => { const side = 8 + i, result = side * 4; return num("Một bồn hoa hình vuông cạnh " + side + " m cần viền dây quanh mép. Dây dài bao nhiêu mét?", result, "Viền quanh mép cần đúng bằng chu vi.", side + " × 4 = " + result + " m.", " m", "word"); },
        (i) => { const l = 13 + i, w = 7 + i % 5, area = l * w; return num("Một bảng hình chữ nhật rộng " + w + " cm, dài " + l + " cm. Diện tích mặt bảng là bao nhiêu?", area, "Lấy chiều dài nhân chiều rộng.", l + " × " + w + " = " + area + " cm².", " cm²", "word"); },
        (i) => { const a = 25 + i * 2, b = 75 + i * 2, result = a + b + 4 * (3 + i % 3); return num("Tính thuận tiện: " + a + " + " + b + " + 4 × " + (3 + i % 3) + ".", result, "Cộng hai số đầu để được số tròn trăm.", a + " + " + b + " = " + (a + b) + "; cộng thêm " + (4 * (3 + i % 3)) + " được " + result + ".", "", "convenient"); }
      ]
    },
    "m-multiply-divide": {
      easy: [
        (i) => { const a = 12 + i * 3, b = 2 + i % 6, result = a * b; return num(a + " × " + b + " bằng bao nhiêu?", result, "Tách số có hai chữ số thành chục và đơn vị.", a + " × " + b + " = " + result + "."); },
        (i) => { const divisor = 3 + i % 7, quotient = 12 + i * 2, total = divisor * quotient; return num(formatNumber(total) + " : " + divisor + " bằng bao nhiêu?", quotient, "Dùng phép nhân để kiểm tra phép chia.", divisor + " × " + quotient + " = " + total + " nên thương là " + quotient + "."); },
        (i) => { const per = 4 + i % 6, groups = 3 + i % 5; return num("" + groups + " túi, mỗi túi " + per + " chiếc nhãn. Có bao nhiêu chiếc nhãn?", per * groups, "Nhân số túi với số nhãn mỗi túi.", groups + " × " + per + " = " + (per * groups) + " chiếc.", " chiếc", "word"); }
      ],
      practice: [
        (i) => { const a = 24 + i * 4, b = 2 + i % 7; return num(a + " × " + b + " = □", a * b, "Nhân lần lượt hàng chục và hàng đơn vị.", a + " × " + b + " = " + (a * b) + "."); },
        (i) => { const groups = 4 + i % 5, per = 7 + i % 6, total = groups * per, sold = 5 + i % 8; return num("Có " + groups + " hộp, mỗi hộp " + per + " chiếc bánh. Đã bán " + sold + " chiếc. Còn bao nhiêu?", total - sold, "Tìm số bánh lúc đầu rồi trừ số đã bán.", groups + " × " + per + " − " + sold + " = " + (total - sold) + " chiếc.", " chiếc", "word"); },
        (i) => { const amount = 55 + i * 4, groups = 6 + i % 6, q = Math.floor(amount / groups), r = amount % groups; return mc("" + amount + " hạt chia đều vào " + groups + " chậu. Mỗi chậu nhận nhiều nhất mấy hạt?", formatNumber(q), [formatNumber(q + 1), formatNumber(q - 1), formatNumber(r)], "Chia số hạt cho số chậu; câu hỏi chỉ hỏi số hạt mỗi chậu.", amount + " : " + groups + " = " + q + " dư " + r + ". Mỗi chậu nhận " + q + " hạt.", "", "word"); },
        (i) => { const a = 3 + i % 6, b = 8 + i % 5, result = a * b; return num("□ × " + b + " = " + result + ". Tìm thừa số chưa biết.", a, "Lấy tích chia cho thừa số đã biết.", result + " : " + b + " = " + a + "."); },
        (i) => { const one = 15 + i * 3, times = 3 + i % 5; return num("Một dải ruy-băng dài " + one + " cm. Dải thứ hai dài gấp " + times + " lần. Dải thứ hai dài bao nhiêu?", one * times, "“Gấp ... lần” nghĩa là nhân.", one + " × " + times + " = " + (one * times) + " cm.", " cm", "word"); },
        (i) => { const total = 72 + i * 6, divisor = 4 + i % 5, result = total / divisor; return num("" + total + " quyển vở xếp đều vào " + divisor + " ngăn. Mỗi ngăn có bao nhiêu quyển?", result, "Chia đều tổng số quyển cho số ngăn.", total + " : " + divisor + " = " + result + " quyển.", " quyển", "word"); }
      ],
      challenge: [
        (i) => { const boxes = 5 + i % 5, per = 12 + i, given = 14 + i * 2, result = boxes * per + given; return num("Mỗi thùng có " + per + " chai nước. Có " + boxes + " thùng và thêm " + given + " chai lẻ. Có tất cả bao nhiêu chai?", result, "Nhân số thùng với số chai, rồi cộng chai lẻ.", boxes + " × " + per + " + " + given + " = " + result + " chai.", " chai", "word"); },
        (i) => { const total = 84 + i * 6, group = 7 + i % 5, result = total / group; return num("" + total + " bạn chia thành các đội, mỗi đội " + group + " bạn. Có bao nhiêu đội?", result, "Lấy tổng số bạn chia cho số bạn trong mỗi đội.", total + " : " + group + " = " + result + " đội.", " đội", "word"); },
        (i) => { const a = 25 + i, b = 15 + i, k = 4 + i % 4, result = (a + b) * k; return num("Tính thuận tiện: " + a + " × " + k + " + " + b + " × " + k + ".", result, "Gom hai nhóm có cùng thừa số " + k + ".", a + " + " + b + " = " + (a + b) + "; nhân với " + k + " được " + result + ".", "", "convenient"); },
        (i) => { const boxes = 6 + i % 5, each = 14 + i, eaten = 13 + i * 2, result = boxes * each - eaten; return num("Có " + boxes + " hộp, mỗi hộp " + each + " viên phấn. Lớp dùng " + eaten + " viên. Còn bao nhiêu viên?", result, "Tính số phấn ban đầu rồi trừ số đã dùng.", boxes + " × " + each + " − " + eaten + " = " + result + " viên.", " viên", "word"); },
        (i) => { const total = 97 + i * 3, size = 8 + i % 6, q = Math.floor(total / size), r = total % size; return mc("Có " + total + " chiếc cúc, xếp mỗi túi " + size + " chiếc. Đóng được nhiều nhất bao nhiêu túi?", String(q), [String(q + 1), String(q - 1), String(r)], "Chia số cúc cho số cúc mỗi túi; chỉ lấy số túi đủ.", total + " : " + size + " = " + q + " dư " + r + ", vậy đóng được " + q + " túi.", "", "word"); },
        (i) => { const groups = 7 + i % 5, each = 12 + i * 2, first = groups * each, more = 25 + i * 3; return num("Nhà kho có " + groups + " kệ, mỗi kệ " + each + " quyển sách. Nhập thêm " + more + " quyển. Có tất cả bao nhiêu?", first + more, "Tính sách trên các kệ rồi cộng số sách mới.", groups + " × " + each + " + " + more + " = " + (first + more) + " quyển.", " quyển", "word"); }
      ]
    },
    "m-measure": {
      easy: [
        (i) => { const cm = 2 + i; return num(cm + " cm bằng bao nhiêu mm?", cm * 10, "Một xăng-ti-mét bằng 10 milimét.", cm + " × 10 = " + (cm * 10) + " mm.", " mm"); },
        (i) => { const kg = 2 + i % 7; return num(kg + " kg bằng bao nhiêu g?", kg * 1000, "Một ki-lô-gam bằng 1 000 gam.", kg + " kg = " + (kg * 1000) + " g.", " g"); },
        (i) => { const l = 2 + i % 6; return num(l + " l bằng bao nhiêu ml?", l * 1000, "Một lít bằng 1 000 mililít.", l + " l = " + (l * 1000) + " ml.", " ml"); }
      ],
      practice: [
        (i) => { const a = 35 + i * 7, b = 12 + i * 3; return num("Một sợi dây dài " + a + " cm, cắt đi " + b + " cm. Còn lại bao nhiêu?", a - b, "Lấy độ dài ban đầu trừ đoạn đã cắt.", a + " − " + b + " = " + (a - b) + " cm.", " cm", "word"); },
        (i) => { const a = 125 + i * 35, b = 240 + i * 20; return num("Hai túi gạo nặng " + a + " g và " + b + " g. Cả hai nặng bao nhiêu gam?", a + b, "Cộng khối lượng hai túi.", a + " + " + b + " = " + (a + b) + " g.", " g", "word"); },
        (i) => { const bottle = 350 + i * 50, cups = 120 + i * 20; return num("Bình có " + bottle + " ml nước, rót ra " + cups + " ml. Còn bao nhiêu ml?", bottle - cups, "Lượng còn lại bằng ban đầu trừ lượng đã rót.", bottle + " − " + cups + " = " + (bottle - cups) + " ml.", " ml", "word"); },
        (i) => { const c = 20 + i * 2, next = c + 4; return mc("Buổi sáng " + c + "°C, buổi trưa " + next + "°C. Buổi trưa ấm hơn bao nhiêu độ?", (next - c) + "°C", ["2°C", "5°C", "8°C"], "Lấy nhiệt độ buổi trưa trừ buổi sáng.", next + " − " + c + " = " + (next - c) + "°C.", "", "word"); },
        (i) => { const m = 2 + i % 5, cm = 15 + i * 5; return num("Đoạn đường dài " + m + " m " + cm + " cm. Viết độ dài đó theo xăng-ti-mét.", m * 100 + cm, "Một mét bằng 100 xăng-ti-mét.", m + " m = " + (m * 100) + " cm; cộng thêm " + cm + " cm được " + (m * 100 + cm) + " cm.", " cm", "word"); },
        (i) => { const a = 2 + i % 4, b = 300 + i * 50; return num("Can thứ nhất có " + a + " l nước, can thứ hai có " + b + " ml. Tổng lượng nước là bao nhiêu ml?", a * 1000 + b, "Đổi lít ra mililít trước khi cộng.", a + " l = " + a * 1000 + " ml; tổng là " + (a * 1000 + b) + " ml.", " ml", "word"); }
      ],
      challenge: [
        (i) => { const l = 3 + i % 5, ml = 250 + i * 50, used = 500 + i * 50, result = l * 1000 + ml - used; return num("Bình có " + l + " l " + ml + " ml nước. Dùng " + used + " ml. Còn bao nhiêu ml?", result, "Đổi toàn bộ sang ml, rồi trừ lượng đã dùng.", l * 1000 + " + " + ml + " − " + used + " = " + result + " ml.", " ml", "word"); },
        (i) => { const kg = 2 + i % 4, g = 250 + i * 50, eaten = 500 + i * 100, result = kg * 1000 + g - eaten; return num("Bao gạo nặng " + kg + " kg " + g + " g. Đã dùng " + eaten + " g. Còn lại bao nhiêu gam?", result, "Đổi khối lượng bao gạo thành gam trước.", kg * 1000 + " + " + g + " − " + eaten + " = " + result + " g.", " g", "word"); },
        (i) => { const a = 125 + i * 25, b = 375 + i * 25, c = 500 + i * 50; return num("Tính thuận tiện lượng nước: " + a + " ml + " + b + " ml + " + c + " ml.", a + b + c, "Gom hai số đầu thành một số tròn trăm.", a + " + " + b + " = " + (a + b) + "; tổng là " + (a + b + c) + " ml.", " ml", "convenient"); },
        (i) => { const first = 2 + i % 4, second = 3 + i % 5, result = first * 1000 + second * 1000; return num("Một bể nhận " + first + " l nước vào buổi sáng và " + second + " l vào buổi chiều. Bể nhận tất cả bao nhiêu ml?", result, "Cộng số lít rồi đổi sang mililít.", first + " + " + second + " = " + (first + second) + " l = " + result + " ml.", " ml", "word"); },
        (i) => { const a = 450 + i * 30, b = 275 + i * 25, result = a + b; return num("Hai đoạn dây dài " + a + " mm và " + b + " mm. Tổng chiều dài là bao nhiêu milimét?", result, "Cộng hai độ dài cùng đơn vị.", a + " + " + b + " = " + result + " mm.", " mm", "word"); },
        (i) => { const t1 = 18 + i % 8, t2 = t1 + 6, diff = t2 - t1; return mc("Nhiệt kế chỉ " + t1 + "°C rồi tăng lên " + t2 + "°C. Nhiệt độ tăng bao nhiêu độ?", diff + "°C", ["3°C", "5°C", (diff + 2) + "°C"], "Tính hiệu giữa nhiệt độ sau và nhiệt độ trước.", t2 + " − " + t1 + " = " + diff + "°C.", "", "word"); }
      ]
    },
    "m-10000": {
      easy: [
        (i) => { const a = 1200 + i * 317; return mc("Trong số " + formatNumber(a) + ", chữ số " + Math.floor(a / 1000) % 10 + " ở hàng nào?", "hàng nghìn", ["hàng đơn vị", "hàng chục", "hàng trăm"], "Đọc các hàng từ phải sang trái.", "Chữ số hàng nghìn đứng ở vị trí thứ tư tính từ phải sang."); },
        (i) => { const a = 3400 + i * 211, b = a + 100; return mc("Số nào lớn hơn: " + formatNumber(a) + " hay " + formatNumber(b) + "?", formatNumber(b), [formatNumber(a), "Hai số bằng nhau", "Không đủ thông tin"], "So sánh từ hàng nghìn rồi đến hàng trăm.", formatNumber(b) + " lớn hơn " + formatNumber(a) + "."); },
        (i) => { const a = 6 + i % 3, value = a * 1000 + (i * 37) % 1000; const rounded = Math.round(value / 100) * 100; return num("Làm tròn " + formatNumber(value) + " đến hàng trăm.", rounded, "Nhìn chữ số hàng chục.", "Hàng chục của " + formatNumber(value) + " quyết định làm tròn được " + formatNumber(rounded) + "."); }
      ],
      practice: [
        (i) => { const a = 3200 + i * 213, b = 1450 + i * 102; return num("Tính " + formatNumber(a) + " + " + formatNumber(b) + ".", a + b, "Cộng các chữ số cùng hàng.", formatNumber(a) + " + " + formatNumber(b) + " = " + formatNumber(a + b) + "."); },
        (i) => { const a = 7200 + i * 107, b = 2510 + i * 82; return num("Tính " + formatNumber(a) + " − " + formatNumber(b) + ".", a - b, "Trừ theo cột và mượn qua hàng nếu cần.", formatNumber(a) + " − " + formatNumber(b) + " = " + formatNumber(a - b) + "."); },
        (i) => { const l = 18 + i, w = 7 + i % 5; return num("Sân hình chữ nhật dài " + l + " m, rộng " + w + " m. Chu vi sân là bao nhiêu?", 2 * (l + w), "Chu vi hình chữ nhật bằng (dài + rộng) × 2.", "(" + l + " + " + w + ") × 2 = " + (2 * (l + w)) + " m.", " m", "word"); },
        (i) => { const values = [["IV", 4], ["V", 5], ["VI", 6], ["VII", 7], ["VIII", 8], ["IX", 9], ["X", 10]], [numeral, value] = values[i % values.length]; return mc("Số La Mã " + numeral + " chỉ số nào?", String(value), [String(value - 1), String(value + 1), String(value + 2)], "Nhớ cách viết số La Mã từ I đến X.", numeral + " là cách viết số " + value + "."); },
        (i) => { const l = 15 + i, w = 5 + i % 7; return num("Tấm bìa hình chữ nhật dài " + l + " cm, rộng " + w + " cm. Diện tích là bao nhiêu?", l * w, "Diện tích bằng chiều dài nhân chiều rộng.", l + " × " + w + " = " + l * w + " cm².", " cm²", "word"); },
        (i) => { const a = 1400 + i * 150, b = 650 + i * 75; return num("Cửa hàng bán " + a + " chiếc bút buổi sáng và " + b + " chiếc buổi chiều. Cả ngày bán bao nhiêu?", a + b, "Cộng số bút bán trong hai buổi.", formatNumber(a) + " + " + formatNumber(b) + " = " + formatNumber(a + b) + " chiếc.", " chiếc", "word"); }
      ],
      challenge: [
        (i) => { const a = 1350 + i * 70, b = 2650 + i * 60, c = 850 + i * 25; return num("Tính thuận tiện: " + a + " + " + b + " + " + c + ".", a + b + c, "Thử ghép hai số có tổng tròn nghìn trước.", formatNumber(a) + " + " + formatNumber(b) + " + " + formatNumber(c) + " = " + formatNumber(a + b + c) + ".", "", "convenient"); },
        (i) => { const starting = 4200 + i * 230, sold = 1350 + i * 80, restock = 750 + i * 40; return num("Kho có " + starting + " quyển sách, bán " + sold + " quyển rồi nhập thêm " + restock + " quyển. Kho có bao nhiêu quyển?", starting - sold + restock, "Lần lượt trừ số đã bán rồi cộng số nhập.", formatNumber(starting) + " − " + formatNumber(sold) + " + " + formatNumber(restock) + " = " + formatNumber(starting - sold + restock) + " quyển.", " quyển", "word"); },
        (i) => { const side = 24 + i; return num("Một khu vườn hình vuông cạnh " + side + " m cần hàng rào quanh vườn. Cần bao nhiêu mét hàng rào?", side * 4, "Tính chu vi hình vuông.", side + " × 4 = " + side * 4 + " m.", " m", "word"); },
        (i) => { const a = 75 + i * 4, b = 25 + i * 4, c = 125 + i * 3; return num("Tính thuận tiện: " + a + " + " + c + " + " + b + ".", a + b + c, "Ghép hai số có tổng tròn trăm trước.", a + " + " + b + " = " + (a + b) + "; cộng " + c + " được " + (a + b + c) + ".", "", "convenient"); },
        (i) => { const soldA = 1850 + i * 45, soldB = 2170 + i * 55, result = soldA + soldB; return num("Hai quầy bán được " + formatNumber(soldA) + " và " + formatNumber(soldB) + " vé. Cả hai quầy bán bao nhiêu vé?", result, "Cộng số vé của hai quầy.", formatNumber(soldA) + " + " + formatNumber(soldB) + " = " + formatNumber(result) + " vé.", " vé", "word"); },
        (i) => { const a = 9000 - i * 120, b = 2750 + i * 65, c = 250 + i * 15; return num("Một cửa hàng có " + formatNumber(a) + " hộp sữa, bán " + formatNumber(b) + " rồi nhận thêm " + formatNumber(c) + " hộp. Còn bao nhiêu?", a - b + c, "Lấy số ban đầu trừ số đã bán rồi cộng hàng mới.", formatNumber(a) + " − " + formatNumber(b) + " + " + formatNumber(c) + " = " + formatNumber(a - b + c) + ".", " hộp", "word"); }
      ]
    },
    "m-100000": {
      easy: [
        (i) => { const a = 31245 + i * 321; return mc("Trong số " + formatNumber(a) + ", chữ số hàng chục nghìn là chữ số nào?", String(Math.floor(a / 10000) % 10), [String(Math.floor(a / 1000) % 10), String(Math.floor(a / 100) % 10), String(a % 10)], "Nhìn vị trí thứ năm tính từ phải sang.", "Chữ số hàng chục nghìn của " + formatNumber(a) + " là " + Math.floor(a / 10000) % 10 + "."); },
        (i) => { const a = 42000 + i * 827, b = a + 1000; return mc("Số nào nhỏ hơn: " + formatNumber(a) + " hay " + formatNumber(b) + "?", formatNumber(a), [formatNumber(b), "Hai số bằng nhau", "Không thể biết"], "So sánh từ hàng chục nghìn.", formatNumber(a) + " nhỏ hơn " + formatNumber(b) + "."); },
        (i) => { const a = 23000 + i * 1700, b = 12500 + i * 800; return num("Tính " + formatNumber(a) + " + " + formatNumber(b) + ".", a + b, "Cộng thẳng các hàng.", formatNumber(a) + " + " + formatNumber(b) + " = " + formatNumber(a + b) + "."); }
      ],
      practice: [
        (i) => { const a = 51425 + i * 521, b = 16213 + i * 211; return num("Tính " + formatNumber(a) + " − " + formatNumber(b) + ".", a - b, "Đặt tính thẳng cột rồi trừ từng hàng.", formatNumber(a) + " − " + formatNumber(b) + " = " + formatNumber(a - b) + "."); },
        (i) => { const a = 123 + i * 17, b = 4 + i % 5; return num(a + " × " + b + " bằng bao nhiêu?", a * b, "Nhân số có ba chữ số với số có một chữ số.", a + " × " + b + " = " + a * b + "."); },
        (i) => { const divisor = 3 + i % 7, q = 125 + i * 23, total = divisor * q; return num(formatNumber(total) + " : " + divisor + " bằng bao nhiêu?", q, "Chia theo từng hàng hoặc kiểm tra bằng phép nhân.", formatNumber(total) + " : " + divisor + " = " + q + "."); },
        (i) => { const first = 12400 + i * 1100, second = 5300 + i * 700; return num("Một thư viện có " + formatNumber(first) + " cuốn sách, được tặng thêm " + formatNumber(second) + " cuốn. Có tất cả bao nhiêu?", first + second, "Cộng số sách đang có với số được tặng.", formatNumber(first) + " + " + formatNumber(second) + " = " + formatNumber(first + second) + " cuốn.", " cuốn", "word"); },
        (i) => { const groups = 4 + i % 5, each = 125 + i * 15; return num("" + groups + " xe chở hàng, mỗi xe chở " + each + " kg. Cả đoàn xe chở bao nhiêu ki-lô-gam?", groups * each, "Nhân số xe với số ki-lô-gam mỗi xe.", groups + " × " + each + " = " + groups * each + " kg.", " kg", "word"); },
        (i) => { const a = 45000 + i * 1700, b = 12650 + i * 870; return num("Tính " + formatNumber(a) + " + " + formatNumber(b) + ".", a + b, "Cộng lần lượt đơn vị, chục, trăm, nghìn và chục nghìn.", formatNumber(a) + " + " + formatNumber(b) + " = " + formatNumber(a + b) + "."); }
      ],
      challenge: [
        (i) => { const a = 24350 + i * 130, b = 15650 + i * 70, c = 17500 + i * 90; return num("Tính thuận tiện: " + formatNumber(a) + " + " + formatNumber(c) + " + " + formatNumber(b) + ".", a + b + c, "Ghép hai số có tổng tròn chục nghìn trước.", formatNumber(a) + " + " + formatNumber(b) + " = " + formatNumber(a + b) + "; tổng là " + formatNumber(a + b + c) + ".", "", "convenient"); },
        (i) => { const start = 78400 + i * 170, sold = 25750 + i * 80, delivered = 13800 + i * 90; return num("Kho có " + formatNumber(start) + " kg gạo, chuyển đi " + formatNumber(sold) + " kg rồi nhận " + formatNumber(delivered) + " kg. Còn bao nhiêu?", start - sold + delivered, "Trừ số chuyển đi rồi cộng số mới nhận.", formatNumber(start) + " − " + formatNumber(sold) + " + " + formatNumber(delivered) + " = " + formatNumber(start - sold + delivered) + " kg.", " kg", "word"); },
        (i) => { const a = 325 + i * 11, b = 3 + i % 6, c = 125 + i * 7, result = a * b + c; return num("Xưởng làm " + a + " món quà mỗi ngày trong " + b + " ngày rồi làm thêm " + c + " món. Có tất cả bao nhiêu món?", result, "Tính số quà làm trong các ngày rồi cộng số làm thêm.", a + " × " + b + " + " + c + " = " + result + " món.", " món", "word"); },
        (i) => { const a = 1250 + i * 80, b = 750 + i * 45, c = 3000 + i * 100; return num("Tính thuận tiện: " + formatNumber(a) + " + " + formatNumber(c) + " + " + formatNumber(b) + ".", a + b + c, "Thử ghép hai số có tổng tròn nghìn.", formatNumber(a) + " + " + formatNumber(b) + " = " + formatNumber(a + b) + "; tổng là " + formatNumber(a + b + c) + ".", "", "convenient"); },
        (i) => { const groups = 6 + i % 4, each = 235 + i * 13, lost = 480 + i * 30, result = groups * each - lost; return num("Có " + groups + " thùng, mỗi thùng " + each + " quyển vở. Chuyển đi " + lost + " quyển. Còn bao nhiêu?", result, "Nhân để tính tổng số vở rồi trừ số chuyển đi.", groups + " × " + each + " − " + lost + " = " + result + " quyển.", " quyển", "word"); },
        (i) => { const a = 99900 - i * 500, b = 15750 + i * 360, result = a - b; return num("Tính " + formatNumber(a) + " − " + formatNumber(b) + ".", result, "Đặt thẳng cột và trừ từ hàng đơn vị.", formatNumber(a) + " − " + formatNumber(b) + " = " + formatNumber(result) + "."); }
      ]
    },
    "m-time-data": {
      easy: [
        (i) => { const h = 2 + i % 5, mins = h * 60; return num(h + " giờ bằng bao nhiêu phút?", mins, "Một giờ có 60 phút.", h + " × 60 = " + mins + " phút.", " phút"); },
        (i) => { const facts = [["Một tuần có bao nhiêu ngày?", "7 ngày", ["5 ngày", "6 ngày", "8 ngày"]], ["Một ngày có bao nhiêu giờ?", "24 giờ", ["12 giờ", "30 giờ", "60 giờ"]], ["Một giờ có bao nhiêu phút?", "60 phút", ["30 phút", "50 phút", "100 phút"]], ["Một năm thường có bao nhiêu tháng?", "12 tháng", ["10 tháng", "11 tháng", "13 tháng"]], ["Một nửa giờ là bao nhiêu phút?", "30 phút", ["15 phút", "45 phút", "60 phút"]], ["Tháng liền sau tháng 6 là tháng mấy?", "7", ["5", "8", "12"]], ["Một tuần rưỡi có bao nhiêu ngày?", "10 ngày", ["7 ngày", "9 ngày", "14 ngày"]]]; const [prompt, answer, wrong] = facts[i % facts.length]; return mc(prompt, answer, wrong, "Nhớ đơn vị thời gian quen thuộc.", "Đáp án đúng là " + answer + "."); },
        (i) => { const a = 3000 + i * 1000, b = 2000 + i * 500; return num("Một quyển vở giá " + a + " đồng, bút giá " + b + " đồng. Mua cả hai hết bao nhiêu?", a + b, "Cộng giá hai món đồ.", a + " + " + b + " = " + (a + b) + " đồng.", " đồng", "word"); }
      ],
      practice: [
        (i) => { const h = 1 + i % 4, m = 10 + i * 5, result = h * 60 + m; return num(h + " giờ " + m + " phút bằng bao nhiêu phút?", result, "Đổi giờ thành phút rồi cộng số phút lẻ.", h + " × 60 + " + m + " = " + result + " phút.", " phút"); },
        (i) => { const start = 8 * 60 + 10 + i * 5, duration = 35 + i * 3, finish = start + duration, hh = Math.floor(finish / 60), mm = finish % 60; return mc("Buổi học bắt đầu lúc " + Math.floor(start / 60) + ":" + String(start % 60).padStart(2, "0") + " và kéo dài " + duration + " phút. Buổi học kết thúc lúc nào?", hh + ":" + String(mm).padStart(2, "0"), [hh + ":" + String((mm + 5) % 60).padStart(2, "0"), (hh - 1) + ":" + String(mm).padStart(2, "0"), hh + ":" + String((mm + 15) % 60).padStart(2, "0")], "Cộng số phút vào thời điểm bắt đầu.", "Thời điểm kết thúc là " + hh + ":" + String(mm).padStart(2, "0") + ".", "", "word"); },
        (i) => { const a = 6500 + i * 700, b = 2500 + i * 300; return num("Mua đồ hết " + a + " đồng, trả " + (a + b) + " đồng. Tiền thừa là bao nhiêu?", b, "Tiền thừa bằng tiền trả trừ giá món hàng.", (a + b) + " − " + a + " = " + b + " đồng.", " đồng", "word"); },
        (i) => { const a = 12 + i, b = 8 + i % 7, c = 9 + i * 2, total = a + b + c; return num("Bảng ghi số sách ba tổ đọc được: " + a + ", " + b + " và " + c + ". Cả ba tổ đọc bao nhiêu quyển?", total, "Cộng số sách của cả ba tổ.", a + " + " + b + " + " + c + " = " + total + " quyển.", " quyển", "word"); },
        (i) => { const a = 1250 + i * 250, b = 1750 + i * 250; return num("Tính thuận tiện tiền mua hai món giá " + a + " đồng và " + b + " đồng.", a + b, "Cộng hai số để được tổng tiền.", a + " + " + b + " = " + (a + b) + " đồng.", " đồng", "convenient"); },
        (i) => { const month = 3 + i % 6, days = [31, 30, 31, 30, 31, 31][i % 6]; return mc("Tháng " + month + " có bao nhiêu ngày?", days + " ngày", ["28 ngày", "29 ngày", (days === 31 ? "30 ngày" : "31 ngày")], "Nhớ số ngày của các tháng trong năm.", "Tháng " + month + " có " + days + " ngày."); }
      ],
      challenge: [
        (i) => { const start = 9 * 60 + 15, d1 = 25 + i * 2, d2 = 20 + i * 3, total = d1 + d2, h = Math.floor((start + total) / 60), m = (start + total) % 60; return mc("Câu lạc bộ bắt đầu lúc 9:" + String(15).padStart(2, "0") + ". Hai hoạt động kéo dài " + d1 + " phút và " + d2 + " phút. Kết thúc lúc nào?", h + ":" + String(m).padStart(2, "0"), [(h + 1) + ":" + String(m).padStart(2, "0"), h + ":" + String((m + 10) % 60).padStart(2, "0"), (h - 1) + ":" + String(m).padStart(2, "0")], "Cộng thời lượng hai hoạt động rồi cộng vào giờ bắt đầu.", d1 + " + " + d2 + " = " + total + " phút; kết thúc lúc " + h + ":" + String(m).padStart(2, "0") + ".", "", "word"); },
        (i) => { const a = 8500 + i * 700, b = 6500 + i * 500, c = 5000 + i * 600; return num("Tính thuận tiện tiền mua ba món giá " + a + ", " + b + " và " + c + " đồng.", a + b + c, "Thử ghép hai giá tiền có tổng tròn nghìn.", a + " + " + b + " + " + c + " = " + (a + b + c) + " đồng.", " đồng", "convenient"); },
        (i) => { const a = 14 + i, b = 11 + i * 2, c = 8 + i * 3, result = a + b + c; return num("Bảng ghi số cây ba lớp trồng: " + a + ", " + b + " và " + c + ". Cả ba lớp trồng được bao nhiêu cây?", result, "Cộng số cây của ba lớp.", a + " + " + b + " + " + c + " = " + result + " cây.", " cây", "word"); },
        (i) => { const day = 8 + i, next = day + 3; return mc("Một hoạt động bắt đầu ngày " + day + " và kéo dài đến ngày " + next + ". Hoạt động kéo dài mấy ngày nếu tính khoảng cách giữa hai ngày?", String(next - day) + " ngày", [String(next - day - 1) + " ngày", String(next - day + 1) + " ngày", "7 ngày"], "Lấy ngày kết thúc trừ ngày bắt đầu.", next + " − " + day + " = " + (next - day) + " ngày.", "", "word"); },
        (i) => { const a = 17500 + i * 500, b = 22500 + i * 500, pay = a + b + 10000; return num("Mua hai món giá " + a + " đồng và " + b + " đồng, trả " + pay + " đồng. Tiền thừa là bao nhiêu?", 10000, "Cộng giá hai món rồi so với số tiền trả.", a + " + " + b + " = " + (a + b) + "; " + pay + " − " + (a + b) + " = 10 000 đồng.", " đồng", "word"); },
        (i) => { const red = 6 + i % 5, blue = 2 + i % 2, green = 1; return mc("Hộp có " + red + " thẻ đỏ, " + blue + " thẻ xanh và " + green + " thẻ vàng. Rút không nhìn, màu nào có khả năng được rút cao nhất?", "Đỏ", ["Xanh", "Vàng", "Các màu như nhau"], "Màu có nhiều thẻ hơn có khả năng được rút cao hơn.", "Có nhiều thẻ đỏ nhất nên rút được thẻ đỏ có khả năng cao nhất."); }
      ]
    }
  };

  function buildMathTiers(moduleId) {
    const set = mathFactories[moduleId];
    return {
      easy: makeTier(set.easy, 7),
      practice: makeTier(set.practice, 12),
      challenge: makeTier(set.challenge, 12)
    };
  }

  const languageTasks = {
    "v-experiences": [
      ["Trong câu “Bé Na chăm sóc cây”, từ nào chỉ hoạt động?", "chăm sóc", ["Bé Na", "cây", "một"], "Hỏi: Bé Na đang làm gì?", "“Chăm sóc” nêu việc Bé Na làm."],
      ["Từ nào gần nghĩa với “vui mừng”?", "hớn hở", ["buồn bã", "mệt mỏi", "lo lắng"], "Tìm từ cũng chỉ cảm xúc vui.", "“Hớn hở” gần nghĩa với “vui mừng”."],
      ["Câu nào kể một trải nghiệm?", "Em lần đầu tự đi xe đạp quanh sân.", ["Em có đi xe đạp không?", "Hãy đi chậm nhé!", "Ôi, chiếc xe đẹp quá!"], "Chọn câu kể một việc đã trải qua.", "Câu đầu kể lại một trải nghiệm."],
      ["Từ nào chỉ sự vật?", "chiếc diều", ["chạy", "nhanh nhẹn", "vui vẻ"], "Sự vật là người, vật hoặc con vật được gọi tên.", "“Chiếc diều” gọi tên một đồ vật."],
      ["Câu hỏi thường kết thúc bằng dấu nào?", "?", [".", ",", "!"], "Câu này dùng để hỏi.", "Dấu hỏi đặt cuối câu hỏi."],
      ["Chọn từ viết đúng: “___ trường”", "sân", ["xân", "săng", "xăng"], "Từ chỉ khoảng sân nơi học sinh vui chơi.", "Viết đúng là “sân trường”."],
      ["Từ nào chỉ đặc điểm của chiếc lá?", "xanh non", ["rơi", "nhặt", "chiếc lá"], "Hỏi chiếc lá như thế nào.", "“Xanh non” nêu màu sắc, đặc điểm của lá."]
    ],
    "v-school": [
      ["Trong câu “Học sinh đọc sách ở thư viện”, từ nào chỉ hoạt động?", "đọc", ["học sinh", "sách", "thư viện"], "Hỏi học sinh đang làm gì.", "“Đọc” là hoạt động."],
      ["Từ nào chỉ đặc điểm của lớp học?", "sáng sủa", ["quét", "bàn học", "xếp hàng"], "Hỏi lớp học như thế nào.", "“Sáng sủa” nêu đặc điểm của lớp học."],
      ["Câu nào là câu đề nghị?", "Chúng mình cùng tưới cây nhé!", ["Sân trường có nhiều cây.", "Ai tưới cây vậy?", "Cây đang lớn lên."], "Câu đề nghị rủ mọi người cùng làm.", "Câu đầu rủ các bạn cùng tưới cây."],
      ["Chọn chữ đúng: “___éo co”", "k", ["c", "gh", "ng"], "Âm đầu trong từ chỉ trò chơi kéo một sợi dây.", "Viết là “kéo co”."],
      ["Dấu phẩy có thể dùng để làm gì?", "Ngăn cách các từ ngữ cùng loại", ["Kết thúc mọi câu hỏi", "Thay cho chữ hoa", "Nối hai tiếng thành tên"], "Dấu phẩy thường giúp ngắt các thành phần trong câu.", "Có thể dùng dấu phẩy để ngăn cách các từ ngữ cùng loại."],
      ["Chọn từ viết đúng: “___ế đá”", "gh", ["g", "ng", "ngh"], "Âm đầu /gh/ đứng trước âm e.", "Viết đúng là “ghế đá”."],
      ["Từ nào gần nghĩa với “chăm chỉ”?", "siêng năng", ["lười biếng", "ồn ào", "vội vã"], "Tìm từ chỉ sự chịu khó.", "“Siêng năng” gần nghĩa với “chăm chỉ”."]
    ],
    "v-family": [
      ["Trong câu “Bà kể chuyện cho cháu nghe”, ai kể chuyện?", "Bà", ["Cháu", "Bạn nhỏ", "Cô giáo"], "Tìm người thực hiện hoạt động kể.", "Bà là người kể chuyện."],
      ["Từ nào nêu tình cảm trong câu “Em thương mẹ nhiều lắm”?", "thương", ["Em", "mẹ", "nhiều"], "Từ này cho biết tình cảm của em.", "“Thương” nêu tình cảm."],
      ["Câu nào có hình ảnh so sánh?", "Tiếng cười của em trong như tiếng chuông.", ["Em đang giúp mẹ.", "Mẹ về nhà lúc chiều.", "Cả nhà cùng ăn cơm."], "Tìm từ nối hai hình ảnh để so sánh.", "Từ “như” nối tiếng cười với tiếng chuông."],
      ["Từ nào trái nghĩa với “gọn gàng”?", "bừa bộn", ["ngăn nắp", "sạch sẽ", "ngay ngắn"], "Tìm từ chỉ tình trạng không được sắp xếp ngăn nắp.", "“Bừa bộn” trái nghĩa với “gọn gàng”."],
      ["Chọn dấu thích hợp: “Mẹ đang đọc sách__”", ".", ["?", ",", ":"], "Đây là một câu kể.", "Câu kể này kết thúc bằng dấu chấm."],
      ["Từ nào gọi tên một người thân?", "chị gái", ["dịu dàng", "nấu ăn", "ấm áp"], "Tìm từ chỉ người trong gia đình.", "“Chị gái” gọi tên một người thân."],
      ["Từ nào miêu tả giọng nói của bà?", "ấm áp", ["kể", "quyển truyện", "nghe"], "Hỏi giọng nói như thế nào.", "“Ấm áp” nêu đặc điểm của giọng nói."]
    ],
    "v-community": [
      ["Tên riêng nào được viết đúng?", "Hà Nội", ["hà Nội", "Hà nội", "hà nội"], "Tên địa danh viết hoa các tiếng tạo thành tên.", "Tên riêng được viết là “Hà Nội”."],
      ["Từ nào gần nghĩa với “giúp đỡ”?", "hỗ trợ", ["cản trở", "bỏ quên", "từ chối"], "Tìm từ chỉ việc giúp người khác.", "“Hỗ trợ” gần nghĩa với “giúp đỡ”."],
      ["Từ nào trái nghĩa với “đông đúc”?", "vắng vẻ", ["tấp nập", "nhộn nhịp", "nhiều người"], "Tìm từ chỉ nơi có ít người.", "“Vắng vẻ” trái nghĩa với “đông đúc”."],
      ["Trong lời nhắn, điều gì cần được nói rõ?", "Người nhận và việc cần nhắn", ["Chỉ màu sắc tờ giấy", "Tên tất cả hàng xóm", "Một câu đố khó"], "Lời nhắn cần giúp người nhận hiểu điều muốn nói.", "Nêu người nhận và nội dung cần nhắn giúp lời nhắn rõ ràng."],
      ["Chọn cách viết tên đúng: “bạn ___ giúp em tìm sách.”", "Lan", ["lan", "LAn", "lAn"], "Tên người cần viết hoa chữ đầu.", "Tên người được viết hoa chữ cái đầu: Lan."],
      ["Dấu hai chấm thường dùng trước phần nào?", "Lời nói hoặc phần liệt kê", ["Mọi dấu chấm hỏi", "Một chữ cái viết hoa", "Một từ chỉ hoạt động"], "Dấu này thường báo hiệu phần giải thích, lời nói hoặc liệt kê.", "Dấu hai chấm có thể báo hiệu lời nói hoặc phần liệt kê."],
      ["Từ nào chỉ người làm việc trong cộng đồng?", "bác sĩ", ["bệnh viện", "khỏe mạnh", "chăm sóc"], "Chọn tên một nghề nghiệp.", "“Bác sĩ” gọi tên một nghề nghiệp."]
    ],
    "v-nature": [
      ["Từ nào chỉ màu sắc của bầu trời?", "xanh biếc", ["thổi nhẹ", "tiếng chim", "bay lượn"], "Chọn từ nêu màu sắc.", "“Xanh biếc” nêu màu sắc của bầu trời."],
      ["Câu nào có từ ngữ gợi âm thanh?", "Tiếng suối róc rách bên sườn đồi.", ["Mây trắng trên cao.", "Cánh đồng rộng lớn.", "Bông hoa màu đỏ."], "Tìm từ mô phỏng âm thanh.", "“Róc rách” gợi âm thanh của dòng suối."],
      ["Chọn từ phù hợp: “Đàn chim ___ trên bầu trời.”", "chao liệng", ["xanh thẳm", "lấp lánh", "mát rượi"], "Cần một từ chỉ hoạt động bay.", "“Chao liệng” chỉ chuyển động của đàn chim."],
      ["Từ nào gần nghĩa với “trong trẻo”?", "thanh trong", ["đục ngầu", "ồn ào", "khô cằn"], "Tìm từ chỉ âm thanh hoặc màu sắc trong, sáng.", "“Thanh trong” gần nghĩa với “trong trẻo”."],
      ["Trong câu “Mây trắng như bông”, hai sự vật nào được so sánh?", "Mây và bông", ["Mây và gió", "Trắng và trời", "Bông và nắng"], "Tìm hai hình ảnh đứng hai bên từ “như”.", "Mây được so sánh với bông."],
      ["Câu nào là câu kể về thiên nhiên?", "Những giọt sương đọng trên cỏ.", ["Em có thấy giọt sương không?", "Hãy ngắm bầu trời nhé!", "Ôi, đẹp quá!"], "Chọn câu nêu một thông tin.", "Câu đầu kể về giọt sương trên cỏ."],
      ["Từ nào nêu đặc điểm của con đường sau mưa?", "ướt mềm", ["bước đi", "chiếc ô", "chạy nhanh"], "Hỏi con đường như thế nào.", "“Ướt mềm” nêu đặc điểm của con đường."]
    ],
    "v-life-lessons": [
      ["Từ nào nối các sự việc theo trình tự?", "sau đó", ["vì vậy", "nhưng", "nếu"], "Chọn từ báo hiệu việc kế tiếp.", "“Sau đó” nối các việc xảy ra lần lượt."],
      ["Câu nào dùng dấu ngoặc kép cho lời nói trực tiếp?", "Nam nói: “Mình sẽ giúp bạn.”", ["Nam nói mình sẽ giúp bạn.", "Nam nói, mình sẽ giúp bạn?", "Nam: mình sẽ giúp bạn."], "Lời nói trực tiếp được đặt trong một cặp dấu.", "Lời nói “Mình sẽ giúp bạn” nằm trong dấu ngoặc kép."],
      ["Chọn từ nối chỉ nguyên nhân: “___ trời mưa, trận đấu tạm hoãn.”", "Vì", ["Sau đó", "Cuối cùng", "Tuy nhiên"], "Từ cần điền giải thích lí do.", "“Vì” nêu nguyên nhân trận đấu bị hoãn."],
      ["Từ nào trái nghĩa với “dũng cảm”?", "nhút nhát", ["gan dạ", "mạnh mẽ", "can đảm"], "Tìm từ chỉ sự sợ sệt, thiếu tự tin.", "“Nhút nhát” trái nghĩa với “dũng cảm”."],
      ["Câu nào là lời khuyên?", "Em nên xin lỗi khi làm bạn buồn.", ["Bạn có buồn không?", "Bạn đang đọc sách.", "Ôi, quyển sách đẹp!"], "Chọn câu nêu điều nên làm.", "Câu đầu đưa ra một lời khuyên."],
      ["Từ nào thể hiện sự hợp tác?", "cùng nhau", ["một mình", "xa cách", "vội vàng"], "Tìm từ nói về nhiều người làm chung.", "“Cùng nhau” thể hiện mọi người phối hợp."],
      ["Dấu nào thường đặt cuối lời cảm ơn?", "!", ["?", ":", ","], "Lời cảm ơn có thể kết thúc bằng dấu chấm than.", "Dấu chấm than phù hợp để thể hiện lời cảm ơn thân tình."]
    ],
    "v-country": [
      ["Tên riêng nào được viết đúng?", "Sông Hồng", ["sông hồng", "Sông hồng", "sông Hồng"], "Tên riêng gồm tên chung và tên riêng đều viết hoa.", "Viết đúng là “Sông Hồng”."],
      ["Chọn từ gần nghĩa với “quê hương”.", "nơi chôn rau cắt rốn", ["nơi xa lạ", "chốn đông vui", "bến xe"], "Tìm cách gọi thân thuộc về nơi mình sinh ra hoặc lớn lên.", "“Nơi chôn rau cắt rốn” chỉ quê hương."],
      ["Từ nào chỉ hoạt động trong câu “Các bạn dựng cờ ở sân trường”?", "dựng", ["các bạn", "cờ", "sân trường"], "Hỏi các bạn đã làm gì.", "“Dựng” chỉ hoạt động."],
      ["Khi kể lại sự việc, em nên làm gì?", "Sắp xếp các việc theo trình tự", ["Đổi hết tên nhân vật", "Bỏ mọi chi tiết", "Viết các câu không liên quan"], "Người đọc cần theo dõi việc nào trước, việc nào sau.", "Kể theo trình tự giúp câu chuyện dễ hiểu."],
      ["Tên người nào được viết đúng?", "Nguyễn Trãi", ["nguyễn Trãi", "Nguyễn trãi", "nguyễn trãi"], "Viết hoa chữ đầu mỗi tiếng trong tên riêng.", "Tên người viết là “Nguyễn Trãi”."],
      ["Từ nào gần nghĩa với “dũng cảm”?", "gan dạ", ["sợ hãi", "rụt rè", "lo lắng"], "Tìm từ chỉ sự can đảm.", "“Gan dạ” gần nghĩa với “dũng cảm”."],
      ["Dấu phẩy trong câu liệt kê có tác dụng gì?", "Ngăn cách các sự vật được kể", ["Đặt câu hỏi", "Kết thúc đoạn văn", "Viết hoa tên riêng"], "Ví dụ: cờ, trống, tranh và hoa.", "Dấu phẩy ngăn cách các từ ngữ trong phần liệt kê."]
    ],
    "v-earth": [
      ["Việc nào giúp giữ lớp học sạch?", "Bỏ giấy vụn vào thùng rác", ["Vứt giấy dưới bàn", "Bẻ cành cây", "Để nước tràn trên sàn"], "Chọn việc thu gom rác đúng nơi.", "Bỏ giấy vụn vào thùng rác giúp lớp sạch sẽ."],
      ["Từ nào chỉ sự vật trong câu “Chim làm tổ trên cành cây”?", "chim", ["làm", "trên", "đẹp"], "Từ này gọi tên một con vật.", "“Chim” là từ chỉ sự vật."],
      ["Từ nào gần nghĩa với “bảo vệ”?", "giữ gìn", ["phá hoại", "vứt bỏ", "làm bẩn"], "Tìm từ chỉ việc chăm nom, giữ cho an toàn.", "“Giữ gìn” gần nghĩa với “bảo vệ”."],
      ["Từ nào phù hợp mở đầu các bước hướng dẫn?", "Trước tiên", ["Tuy nhiên", "Bởi vì", "Mặc dù"], "Chọn từ chỉ bước đầu tiên.", "“Trước tiên” giúp báo hiệu bước đầu."],
      ["Câu nào nêu một thông tin?", "Cây xanh giúp làm mát sân trường.", ["Cây xanh có làm mát không?", "Hãy trồng cây nhé!", "Ôi, cây đẹp quá!"], "Chọn câu kể một điều có thể kiểm tra.", "Câu đầu nêu thông tin về cây xanh."],
      ["Từ nào trái nghĩa với “tiết kiệm nước”?", "lãng phí nước", ["khóa vòi nước", "dùng vừa đủ", "sửa vòi bị rò"], "Chọn việc làm ngược với sử dụng vừa đủ.", "Lãng phí nước là làm ngược với tiết kiệm nước."],
      ["Dấu câu nào phù hợp cuối câu hướng dẫn “Hãy phân loại rác__”", "!", ["?", ",", ":"], "Đây là câu nhắc nhở, yêu cầu.", "Dấu chấm than có thể kết thúc câu hướng dẫn mạnh."]
    ]
  };

  const storyScenes = {
    "v-experiences": [
      ["Sáng chủ nhật, Linh cùng ông ra vườn. Hai ông cháu gieo hạt cải rồi tưới nước. Chiều hôm sau, mầm xanh nhú lên.", "Linh và ông", "gieo hạt cải rồi tưới nước", "mầm cây bắt đầu mọc", "cùng chăm sóc cây giúp cây lớn lên"],
      ["Sau giờ học, Mai thử tự gấp quần áo. Bạn xếp áo vào ngăn tủ và đặt tất vào chiếc hộp nhỏ. Căn phòng gọn hơn.", "Mai", "gấp áo và xếp tất vào tủ", "căn phòng gọn gàng hơn", "tự làm việc nhỏ giúp rèn tính ngăn nắp"],
      ["Trong buổi dã ngoại, Nam ghi lại hình dáng chiếc lá. Bạn dùng kính lúp quan sát gân lá rồi kể điều vừa khám phá cho nhóm.", "Nam", "quan sát gân lá bằng kính lúp", "nhóm bạn biết thêm về chiếc lá", "quan sát kĩ giúp tìm ra điều mới"],
      ["Vy tập đi xe đạp trên lối nhỏ. Mẹ đi bên cạnh nhắc bạn nhìn về phía trước. Cuối buổi, Vy tự đi được một quãng dài.", "Vy", "tập đi xe đạp và nhìn về phía trước", "Vy tự đi được một quãng dài", "kiên trì luyện tập giúp tiến bộ"],
      ["Bình làm rơi hộp bút màu khi vẽ. Bạn nhặt từng chiếc bút, lau sạch rồi xếp lại vào hộp. Lần sau, Bình đặt hộp xa mép bàn.", "Bình", "nhặt, lau và xếp bút màu vào hộp", "Bình biết đặt hộp xa mép bàn", "sau một trải nghiệm, ta có thể rút kinh nghiệm"],
      ["Hà lần đầu phụ bà nhặt rau. Bà chỉ cách bỏ lá úa vào rổ riêng. Hai bà cháu rửa rau rồi chuẩn bị bữa tối.", "Hà và bà", "nhặt và rửa rau để chuẩn bị bữa tối", "hai bà cháu cùng chuẩn bị bữa ăn", "học việc mới cùng người thân thật vui"],
      ["Phúc thử làm chiếc chong chóng giấy. Bạn gấp giấy theo nếp, nhờ anh gắn chiếc ghim an toàn rồi chạy ra sân thử gió.", "Phúc", "gấp giấy làm chong chóng rồi thử ngoài sân", "chong chóng quay khi gặp gió", "làm thử và quan sát giúp hiểu cách đồ vật hoạt động"],
      ["Thảo ghi vào sổ một việc tốt mỗi ngày. Hôm nay bạn viết về lần nhường chỗ cho em nhỏ trên xe buýt. Bạn thấy lòng vui hơn.", "Thảo", "ghi lại việc nhường chỗ cho em nhỏ", "Thảo cảm thấy vui", "việc tốt nhỏ có thể mang lại niềm vui"]
    ],
    "v-school": [
      ["Trước giờ học, An cùng tổ lau bảng. Sau đó các bạn xếp phấn vào hộp và kê lại bàn ghế. Lớp học sáng sủa hơn.", "An và các bạn", "lau bảng rồi xếp phấn, kê bàn ghế", "lớp học sáng sủa hơn", "cùng giữ lớp sạch sẽ là việc chung của cả tổ"],
      ["Giờ ra chơi, Minh thấy một chậu cây bị khô. Bạn lấy bình tưới vừa đủ nước rồi đặt bình về đúng chỗ. Lá cây dần tươi lại.", "Minh", "tưới vừa đủ nước cho chậu cây", "lá cây dần tươi lại", "chăm sóc cây cần làm đúng cách"],
      ["Lớp 3A mở một góc đọc sách. Chi cùng các bạn dán nhãn theo chủ đề và xếp truyện lên kệ. Bạn nào cũng dễ tìm sách hơn.", "Chi và các bạn", "dán nhãn và xếp truyện theo chủ đề", "mọi người dễ tìm sách hơn", "sắp xếp khoa học giúp dùng chung đồ vật thuận tiện"],
      ["Trong tiết học, cô giáo giao nhóm của Khoa làm tranh. Mỗi bạn vẽ một phần rồi cả nhóm ghép lại. Bức tranh hoàn thành đúng giờ.", "Khoa và các bạn", "mỗi người vẽ một phần rồi ghép tranh", "bức tranh hoàn thành đúng giờ", "chia việc hợp lí giúp nhóm làm xong nhiệm vụ"],
      ["Sau cơn mưa, sân trường có vài vũng nước. Hương đặt biển nhắc các bạn đi chậm và cùng bác lao công lau lối đi. Sân trường an toàn hơn.", "Hương và bác lao công", "nhắc mọi người đi chậm và lau lối đi", "sân trường an toàn hơn", "chú ý an toàn và giúp đỡ nhau rất cần thiết"],
      ["Tổ của Nam chăm sóc bồn hoa. Các bạn nhổ cỏ, nhặt lá khô rồi ghi lịch tưới nước. Bồn hoa luôn được chăm đều đặn.", "Tổ của Nam", "nhổ cỏ, nhặt lá và lập lịch tưới", "bồn hoa được chăm thường xuyên", "phân công và duy trì việc chăm sóc rất hữu ích"],
      ["Mai làm mất thẻ mượn sách. Bạn báo với cô thủ thư, rồi cùng cô tìm lại ở bàn đọc. Mai hứa sẽ cất thẻ vào ngăn riêng.", "Mai", "báo cô và cùng tìm lại thẻ", "Mai nhớ cất thẻ vào ngăn riêng", "trung thực và biết rút kinh nghiệm giúp giải quyết sự việc"],
      ["Cuối tuần, lớp Bình làm hộp góp ý. Các bạn viết lời nhắn lịch sự, gấp giấy và bỏ vào hộp. Cả lớp chọn một việc để cùng cải thiện.", "Lớp của Bình", "viết góp ý lịch sự rồi cùng chọn việc cải thiện", "cả lớp thống nhất một việc cần làm", "góp ý tử tế giúp tập thể tiến bộ"]
    ],
    "v-family": [
      ["Chiều mưa, Mai cùng mẹ xếp giày dép gần cửa. Hai mẹ con lau khô nền nhà rồi đặt khăn ở chỗ dễ lấy. Lối vào gọn gàng hơn.", "Mai và mẹ", "xếp giày dép và lau nền nhà", "lối vào gọn gàng hơn", "cùng chia sẻ việc nhà giúp mọi người"],
      ["Ông kể cho Nam nghe chuyện ngày nhỏ. Nam chăm chú lắng nghe rồi hỏi thêm về chiếc diều giấy. Ông vui vẻ chỉ cách làm một chiếc mới.", "Ông và Nam", "nghe chuyện rồi hỏi về chiếc diều giấy", "ông chỉ Nam cách làm diều", "lắng nghe và trò chuyện giúp gần gũi với người thân"],
      ["Bà bị đau tay nên Vy giúp tưới mấy chậu hoa. Bạn rót nước chậm để không làm đổ. Bà khen Vy biết quan tâm.", "Vy", "tưới hoa cẩn thận giúp bà", "bà cảm thấy được quan tâm", "giúp đỡ người thân bằng việc phù hợp là đáng quý"],
      ["Anh của Bình đang học bài. Bình vặn nhỏ tiếng tivi rồi lấy sách sang phòng khác đọc. Anh có thể tập trung hơn.", "Bình", "giảm tiếng tivi và sang phòng khác đọc sách", "anh tập trung học tốt hơn", "tôn trọng không gian học tập của người thân"],
      ["Ngày nghỉ, Hà cùng bố làm thiệp tặng mẹ. Bố cắt giấy, Hà viết lời chúc và trang trí viền. Mẹ nhận thiệp với nụ cười thật tươi.", "Hà và bố", "cùng làm thiệp và viết lời chúc", "mẹ vui khi nhận tấm thiệp", "món quà tự làm chứa đựng tình cảm"],
      ["Em nhỏ làm đổ hộp khối gỗ. Anh Phúc không trách em mà cùng nhặt từng khối. Hai anh em dựng lại tòa tháp cao.", "Anh Phúc và em nhỏ", "cùng nhặt khối gỗ rồi dựng lại tòa tháp", "hai anh em hoàn thành tòa tháp", "bình tĩnh giúp đỡ nhau tốt hơn là trách móc"],
      ["Mỗi tối, Linh đọc một trang truyện cho em nghe. Khi em chưa hiểu, Linh giải thích bằng lời dễ hiểu. Em mong đến giờ đọc sách.", "Linh", "đọc truyện và giải thích cho em", "em thích giờ đọc sách", "chia sẻ điều mình biết đem lại niềm vui"],
      ["Mẹ đi làm về muộn, Nam chủ động dọn bàn ăn. Bạn đặt bát đũa ngay ngắn rồi gọi cả nhà. Bữa tối bắt đầu vui vẻ.", "Nam", "dọn bàn và sắp bát đũa", "cả nhà cùng ăn tối vui vẻ", "chủ động giúp việc nhỏ làm gia đình thêm ấm áp"]
    ],
    "v-community": [
      ["Trên đường đến thư viện, Lan gặp bác bảo vệ đang mang thùng sách. Bạn giữ cửa để bác đi qua. Bác cảm ơn Lan.", "Lan", "giữ cửa giúp bác bảo vệ mang sách", "bác đi qua dễ dàng và cảm ơn Lan", "một hành động lịch sự có thể giúp người khác"],
      ["Ở công viên, Minh thấy em nhỏ làm rơi mũ. Bạn nhặt mũ, hỏi em ở cùng ai rồi đưa em đến quầy thông tin. Em gặp lại mẹ.", "Minh", "đưa em nhỏ đến quầy thông tin", "em nhỏ gặp lại mẹ", "khi cần giúp người lạ, nên tìm người lớn có trách nhiệm"],
      ["Cô bán hàng xếp rau lên quầy. Bình chờ đến lượt, nói lời chào rồi mới chọn bó rau. Cô bán hàng mỉm cười vui vẻ.", "Bình", "chờ lượt và chào cô bán hàng", "việc mua bán diễn ra vui vẻ", "xếp hàng và chào hỏi thể hiện sự lịch sự"],
      ["Tổ dân phố tổ chức đổi giấy cũ lấy cây xanh. Hà cùng bố cân giấy, ghi số liệu rồi chọn một cây nhỏ mang về. Cả nhà trồng cây trước hiên.", "Hà và bố", "đổi giấy cũ lấy cây rồi trồng cây", "gia đình có thêm cây xanh", "tái sử dụng đồ cũ có thể góp phần bảo vệ môi trường"],
      ["Bác đưa thư mang bưu phẩm đến nhà An. An nhận bằng hai tay, cảm ơn bác rồi báo với mẹ. Bưu phẩm được chuyển đúng người.", "An", "nhận bưu phẩm và báo với mẹ", "bưu phẩm đến đúng người nhận", "lễ phép và cẩn thận giúp công việc chung thuận lợi"],
      ["Nhóm bạn dựng bảng chỉ đường cho hội sách. Vy viết chữ lớn, Nam vẽ mũi tên, còn Chi kiểm tra lối đi. Khách tham quan dễ tìm khu sách.", "Vy, Nam và Chi", "cùng làm bảng chỉ đường và kiểm tra lối đi", "khách dễ tìm khu sách", "phối hợp theo nhiệm vụ giúp ích cho cộng đồng"],
      ["Bình thấy vỉa hè có vỏ chuối. Bạn báo chú công nhân vệ sinh rồi đứng tránh sang bên. Chú dọn sạch để mọi người đi an toàn.", "Bình và chú công nhân", "báo người lớn và dọn vật gây trơn trượt", "lối đi an toàn hơn", "báo người có trách nhiệm giúp xử lí nguy hiểm"],
      ["Ở nhà văn hóa, các bạn tập múa cho ngày hội. Thảo nhắc nhóm đứng đúng hàng và cùng kiểm tra nhạc. Tiết mục diễn ra đều nhịp.", "Thảo và các bạn", "xếp hàng và kiểm tra nhạc trước khi tập", "tiết mục diễn ra đều nhịp", "luyện tập và phối hợp giúp hoạt động chung tốt hơn"]
    ],
    "v-nature": [
      ["Buổi sớm, An nghe tiếng chim gọi nhau trên hàng tre. Bạn ngồi yên quan sát một lúc rồi vẽ lại chiếc tổ nhỏ. Bức vẽ có nhiều nét xanh.", "An", "nghe tiếng chim rồi vẽ chiếc tổ", "bức vẽ ghi lại cảnh hàng tre", "quan sát yên lặng giúp cảm nhận thiên nhiên"],
      ["Sau mưa, con đường làng sáng lên dưới nắng. Mai nhìn thấy những giọt nước trên lá lấp lánh như hạt ngọc. Bạn gọi em ra cùng ngắm.", "Mai", "ngắm giọt nước trên lá rồi gọi em", "hai chị em cùng ngắm cảnh sau mưa", "cùng chia sẻ vẻ đẹp thiên nhiên"],
      ["Gió thổi qua cánh đồng làm lúa nghiêng thành từng đợt. Khoa đứng bên bờ ruộng, nghe tiếng lá xào xạc. Bạn nhớ mãi buổi chiều ấy.", "Khoa", "đứng ngắm lúa và nghe tiếng lá", "Khoa nhớ buổi chiều trên đồng", "thiên nhiên có thể gợi nhiều cảm xúc"],
      ["Trong vườn, bướm vàng bay quanh khóm hoa tím. Hà ghi lại màu sắc vào sổ quan sát rồi khẽ khàng bước đi. Những bông hoa không bị rung.", "Hà", "ghi màu sắc vào sổ rồi bước đi nhẹ nhàng", "khóm hoa được giữ nguyên", "quan sát nhẹ nhàng giúp không làm ảnh hưởng cảnh vật"],
      ["Sáng mùa đông, sương phủ trên mái cỏ. Nam nhìn giọt sương tan dần khi nắng lên rồi kể lại sự thay đổi cho bạn. Cả nhóm cùng đoán nguyên nhân.", "Nam", "quan sát sương tan rồi kể cho bạn", "nhóm bạn cùng suy nghĩ về hiện tượng", "quan sát và trao đổi giúp tìm hiểu tự nhiên"],
      ["Bên bờ hồ, Vy thấy đàn vịt bơi thành hàng. Bạn giữ im lặng và đứng sau hàng rào. Đàn vịt tiếp tục bơi bình yên.", "Vy", "đứng yên sau hàng rào để ngắm vịt", "đàn vịt không bị làm phiền", "giữ khoảng cách giúp bảo vệ động vật"],
      ["Cơn gió mạnh làm vài chiếc lá rụng xuống sân. Bình nhặt lá khô bỏ vào giỏ ủ phân. Vườn trường sạch hơn và có thêm phân bón.", "Bình", "gom lá khô để ủ phân", "sân sạch hơn và có phân bón", "có thể tận dụng lá khô thay vì vứt bỏ"],
      ["Trên đồi, Phúc nghe tiếng suối róc rách. Bạn nhìn dòng nước trong rồi nhắc em không ném rác xuống suối. Hai anh em mang rác về đúng thùng.", "Phúc và em", "ngắm suối và mang rác về thùng", "dòng suối được giữ sạch", "mọi người cùng giữ gìn cảnh quan thiên nhiên"]
    ],
    "v-life-lessons": [
      ["Trong giờ thủ công, Mai cắt giấy chưa thẳng. Bạn không bỏ cuộc mà đo lại bằng thước rồi cắt lần nữa. Tấm thiệp hoàn thành ngay ngắn.", "Mai", "đo lại rồi cắt giấy lần nữa", "tấm thiệp ngay ngắn hơn", "kiên trì và làm cẩn thận giúp sửa lỗi"],
      ["Nam làm vỡ chậu cây khi chơi bóng trong nhà. Bạn kể thật với bố và cùng bố quét dọn. Nam hứa lần sau sẽ chơi ngoài sân.", "Nam", "nói thật với bố và cùng dọn dẹp", "Nam rút kinh nghiệm về nơi chơi bóng", "trung thực và nhận trách nhiệm rất quan trọng"],
      ["Nhóm của Vy làm mô hình cầu. Khi hai bạn cùng muốn dùng một chiếc kéo, Vy đề nghị thay phiên nhau. Cả nhóm hoàn thành mô hình đúng giờ.", "Vy", "đề nghị các bạn thay phiên dùng kéo", "nhóm hoàn thành mô hình đúng giờ", "biết thỏa thuận giúp giải quyết bất đồng"],
      ["Bình quên lời thoại trong buổi tập kể chuyện. Bạn xin nhóm chờ một phút, xem lại thẻ ghi nhớ rồi kể tiếp. Các bạn động viên Bình.", "Bình", "xem lại thẻ ghi nhớ rồi kể tiếp", "nhóm tiếp tục buổi tập và động viên bạn", "bình tĩnh tìm cách giải quyết khi gặp khó khăn"],
      ["Hà thấy bạn mới ngồi một mình trong giờ ra chơi. Bạn mời bạn cùng chơi chuyền bóng và giới thiệu với các bạn khác. Cả nhóm có thêm thành viên.", "Hà", "mời bạn mới chơi cùng và giới thiệu với nhóm", "bạn mới hòa nhập với nhóm", "chủ động chào đón giúp bạn cảm thấy gần gũi"],
      ["Khoa mượn truyện của thư viện nhưng làm cong một góc bìa. Bạn báo cô thủ thư, xin cách sửa rồi dùng sách cẩn thận hơn. Cô hướng dẫn Khoa.", "Khoa", "báo cô về quyển sách và hỏi cách sửa", "Khoa biết cách giữ sách tốt hơn", "biết nhận lỗi và hỏi cách khắc phục"],
      ["An thua cuộc thi chạy nên hơi buồn. Bạn chúc mừng người thắng rồi hỏi thầy cách luyện tập. An quyết định tập đều mỗi tuần.", "An", "chúc mừng bạn và hỏi cách luyện tập", "An có kế hoạch tập đều", "thắng thua là dịp học hỏi và cố gắng thêm"],
      ["Thảo và em tranh nhau chọn chương trình xem. Thảo đề nghị mỗi người chọn một ngày. Hai chị em vui vẻ thống nhất lịch.", "Thảo", "đề nghị chia ngày chọn chương trình", "hai chị em thống nhất được lịch", "lắng nghe và thỏa thuận giúp giải quyết mâu thuẫn"]
    ],
    "v-country": [
      ["Lớp 3B tìm hiểu một địa danh qua bản đồ. An đọc tên sông, Mai tìm vị trí trên bản đồ, rồi cả nhóm đánh dấu bằng chấm màu. Tấm bản đồ có thêm chú thích.", "An, Mai và các bạn", "đọc tên sông, tìm vị trí rồi đánh dấu", "bản đồ có chú thích rõ hơn", "phối hợp nhiều cách tìm hiểu giúp bài học rõ ràng"],
      ["Trong ngày hội đọc, Bình chọn cuốn truyện về một danh nhân. Bạn ghi tên tác giả lên phiếu rồi giới thiệu điều mình thích. Các bạn mượn sách đọc thêm.", "Bình", "chọn truyện, ghi tên tác giả và giới thiệu sách", "các bạn muốn đọc thêm", "chia sẻ sách giúp lan tỏa niềm yêu thích đọc"],
      ["Cô giáo cho nhóm của Linh sắp xếp ảnh theo thời gian. Các bạn nhìn chú thích, đặt ảnh cũ trước rồi đến ảnh mới. Câu chuyện lịch sử dễ theo dõi hơn.", "Nhóm của Linh", "xếp ảnh theo thứ tự cũ trước, mới sau", "câu chuyện dễ theo dõi", "sắp xếp theo thời gian giúp hiểu trình tự sự việc"],
      ["Phúc xem tấm bản đồ quê nhà cùng ông. Ông chỉ con đường dẫn đến bến sông cũ. Phúc vẽ lại đường đi để kể với lớp.", "Phúc và ông", "xem bản đồ và vẽ lại đường đến bến sông", "Phúc có thể kể lại đường đi", "nghe người thân kể giúp hiểu thêm về quê hương"],
      ["Hà đọc bảng giới thiệu ở bảo tàng. Bạn ghi lại tên hiện vật và nơi tìm thấy. Khi về lớp, Hà dùng ghi chú để kể cho nhóm.", "Hà", "ghi tên hiện vật và nơi tìm thấy", "Hà có thông tin để kể cho nhóm", "ghi chú thông tin giúp nhớ điều đã đọc"],
      ["Các bạn dựng góc trưng bày về một lễ hội quê em. Nam làm biển tên, Chi sắp ảnh, Vy viết lời giới thiệu. Khách xem hiểu được các hoạt động chính.", "Nam, Chi và Vy", "làm biển, sắp ảnh và viết lời giới thiệu", "khách hiểu hoạt động của lễ hội", "mỗi bạn góp một việc giúp góc trưng bày hoàn chỉnh"],
      ["Mai hỏi bà về một món ăn truyền thống. Bà kể món ăn thường có trong ngày Tết. Mai ghi lại các nguyên liệu rồi vẽ món ăn vào vở.", "Mai và bà", "trò chuyện, ghi nguyên liệu và vẽ món ăn", "Mai hiểu thêm về món ăn ngày Tết", "tìm hiểu câu chuyện gia đình giúp gìn giữ nét văn hóa"],
      ["Trong chuyến tham quan, hướng dẫn viên chỉ một cây cầu cổ. Minh lắng nghe, đọc tấm biển rồi nhắc các bạn không viết lên thành cầu. Cây cầu được giữ sạch.", "Minh", "nghe giới thiệu và nhắc bạn giữ gìn cây cầu", "cây cầu được bảo vệ sạch sẽ", "tìm hiểu di tích đi cùng ý thức giữ gìn"]
    ],
    "v-earth": [
      ["Nhóm của Mai đặt ba thùng giấy, nhựa và rác khác ở hành lang. Các bạn dán hình minh họa lên từng thùng. Mọi người phân loại rác dễ hơn.", "Nhóm của Mai", "đặt thùng và dán hình minh họa", "mọi người phân loại rác dễ hơn", "hướng dẫn rõ ràng giúp nhiều người cùng làm đúng"],
      ["Bình thấy vòi nước ở sân trường chưa khóa. Bạn báo cô trực rồi chờ cô khóa vòi. Nước không còn chảy lãng phí.", "Bình", "báo cô về vòi nước chưa khóa", "nước được khóa lại", "tiết kiệm tài nguyên bắt đầu từ việc nhỏ"],
      ["Lớp của An trồng cây ở bồn trước cửa. Mỗi tổ nhận chăm một tuần, tưới nước và nhặt lá khô. Cây xanh lớn dần.", "Lớp của An", "luân phiên tưới cây và nhặt lá", "cây xanh được chăm đều đặn", "chia việc theo lượt giúp duy trì việc chăm sóc"],
      ["Sau buổi dã ngoại, Hà kiểm tra khu vực nhóm ngồi. Bạn nhặt vỏ bánh, bỏ vào túi rác rồi mang đến thùng. Bãi cỏ sạch như lúc đầu.", "Hà", "nhặt vỏ bánh và mang rác đến thùng", "bãi cỏ được giữ sạch", "dọn sạch nơi mình sử dụng là việc có trách nhiệm"],
      ["Phúc dùng hai mặt giấy nháp để vẽ sơ đồ. Khi vẽ xong, bạn xếp giấy vào hộp tái chế. Nhóm giảm được giấy bỏ đi.", "Phúc", "dùng mặt giấy còn trắng rồi để vào hộp tái chế", "nhóm giảm giấy bị bỏ phí", "tái sử dụng đồ dùng giúp tiết kiệm"],
      ["Vy làm biển nhắc tắt đèn khi ra khỏi phòng. Bạn vẽ hình bóng đèn và đặt biển cạnh công tắc. Các bạn nhớ tắt đèn hơn.", "Vy", "làm biển nhắc tắt đèn cạnh công tắc", "các bạn nhớ tiết kiệm điện", "đặt lời nhắc đúng chỗ giúp hình thành thói quen"],
      ["Cơn gió làm cành cây nhỏ rơi xuống lối đi. Nam báo bác bảo vệ, rồi đứng cách xa để nhắc bạn khác đi lối bên cạnh. Mọi người tránh được chỗ nguy hiểm.", "Nam", "báo bác bảo vệ và nhắc bạn tránh lối nguy hiểm", "mọi người đi đường an toàn", "khi thấy nguy hiểm, báo người lớn và giữ khoảng cách"],
      ["Tổ của Chi làm tờ hướng dẫn chăm sóc cây. Các bạn viết từng bước: kiểm tra đất, tưới vừa đủ rồi đặt cây nơi có ánh sáng. Tờ hướng dẫn được dán cạnh bồn cây.", "Tổ của Chi", "viết các bước chăm cây theo thứ tự", "mọi người có thể làm theo hướng dẫn", "các bước rõ ràng giúp người đọc thực hiện đúng"]
    ]
  };

  const peoplePool = people.slice(0, 8);
  const actionPool = ["gieo hạt và tưới cây", "xếp đồ dùng gọn gàng", "đọc sách cùng bạn", "nhặt rác bỏ đúng thùng", "hỏi người lớn để được giúp", "luyện tập thêm một lần", "chia sẻ việc với nhóm", "quan sát rồi ghi lại điều mới"];
  const lessonPool = ["kiên trì giúp em tiến bộ", "cùng làm việc giúp mọi người gần nhau", "giữ gìn đồ chung là trách nhiệm của mọi người", "quan sát kĩ giúp em hiểu thêm", "lời nói lịch sự làm cuộc trò chuyện vui hơn", "biết nhận trách nhiệm giúp sửa sai", "lắng nghe giúp tìm được cách giải quyết", "việc nhỏ mỗi ngày cũng có ích"];

  function storyQuestions(stories, start, count) {
    const subset = stories.slice(start, start + count);
    const allActions = subset.map((story) => story[2]);
    const allLessons = subset.map((story) => story[3]);
    const result = [];
    for (const story of subset) {
      const [text, who, action, lesson] = story;
      const peopleWrong = peoplePool.filter((name) => !who.includes(name)).slice(0, 3);
      const actionsWrong = [...new Set([...allActions, ...actionPool])].filter((item) => item !== action).slice(0, 3);
      const lessonsWrong = [...new Set([...allLessons, ...lessonPool])].filter((item) => item !== lesson).slice(0, 3);
      result.push(mc("Ai được nhắc đến trong đoạn đọc?", who, peopleWrong, "Tìm tên người hoặc nhóm người trong đoạn.", "Đoạn văn nhắc đến " + who + ".", text, "reading"));
      result.push(mc("Việc nào bạn ấy hoặc nhóm đã làm?", action, actionsWrong, "Đọc lại các hành động theo thứ tự.", "Đoạn đọc cho biết: " + action + ".", text, "reading"));
      result.push(mc("Đoạn đọc gợi cho em điều gì?", lesson, lessonsWrong, "Suy nghĩ xem nhân vật đã làm gì và kết quả ra sao.", "Việc làm trong đoạn cho thấy " + lesson + ".", text, "reading"));
    }
    return result;
  }

  const mathModules = window.GRADE3_COURSES.math.modules;
  for (const module of mathModules) {
    const tiers = buildMathTiers(module.id);
    module.questions = [
      ...module.questions.map((question) => ({ ...question, level: "Cơ bản" })),
      ...tiers.easy.map((question) => ({ ...question, level: "Cơ bản" })),
      ...tiers.practice.map((question) => ({ ...question, level: "Luyện tập" })),
      ...tiers.challenge.map((question) => ({ ...question, level: "Thử thách" }))
    ];
  }

  for (const module of window.GRADE3_COURSES.vietnamese.modules) {
    const language = languageTasks[module.id].map(([prompt, answer, wrong, hint, explanation]) => mc(prompt, answer, wrong, hint, explanation, module.reading || "", "language"));
    const stories = storyScenes[module.id];
    module.questions = [
      ...module.questions.map((question) => ({ ...question, level: "Cơ bản" })),
      ...language.map((question) => ({ ...question, level: "Cơ bản" })),
      ...storyQuestions(stories, 0, 4).map((question) => ({ ...question, level: "Luyện tập" })),
      ...storyQuestions(stories, 4, 4).map((question) => ({ ...question, level: "Thử thách" }))
    ];
  }

  for (const course of Object.values(window.GRADE3_COURSES)) {
    for (const module of course.modules) {
      module.questions.forEach((question, index) => {
        question.id = module.id + ":" + index;
        question.moduleId = module.id;
        question.subjectId = course.id;
      });
    }
  }

  const convenientRows = [
    ["Tính thuận tiện: 37 + 48 + 63.", "148", ["138", "158", "168"], "Ghép 37 với 63 trước.", "37 + 63 = 100; cộng 48 được 148."],
    ["Tính thuận tiện: 125 + 75 + 246.", "446", ["436", "456", "546"], "Hai số đầu có tổng tròn trăm.", "125 + 75 = 200; 200 + 246 = 446."],
    ["Tính thuận tiện: 29 + 54 + 71 + 46.", "200", ["190", "210", "220"], "Ghép 29 với 71 và 54 với 46.", "29 + 71 = 100; 54 + 46 = 100; tổng là 200."],
    ["Tính thuận tiện: 640 − 175 − 25.", "440", ["430", "450", "540"], "Cộng hai số bị trừ trước.", "175 + 25 = 200; 640 − 200 = 440."],
    ["Tính thuận tiện: 725 + 198 + 75.", "998", ["988", "1 008", "1 098"], "Ghép 725 với 75 trước.", "725 + 75 = 800; 800 + 198 = 998."],
    ["Tính thuận tiện: 8 × 7 + 2 × 7.", "70", ["56", "66", "72"], "Hai tích có cùng thừa số 7.", "8 × 7 = 56; 2 × 7 = 14; tổng là 70."],
    ["Tính thuận tiện: 25 × 4.", "100", ["90", "110", "120"], "Có thể tính 25 + 25 + 25 + 25.", "Bốn nhóm 25 tạo thành 100."],
    ["Tính thuận tiện: 5 × 16 + 5 × 4.", "100", ["90", "110", "120"], "Gom hai tích có cùng thừa số 5.", "5 × 16 + 5 × 4 = 5 × 20 = 100."],
    ["Tính thuận tiện: 6 × 12 + 6 × 8.", "120", ["110", "130", "140"], "Tính 12 + 8 trước.", "6 × 12 + 6 × 8 = 6 × 20 = 120."],
    ["Tính thuận tiện: 9 × 4 + 9 × 6.", "90", ["80", "100", "108"], "Tính 4 + 6 trước.", "9 × 4 + 9 × 6 = 9 × 10 = 90."],
    ["Tính thuận tiện: 1 250 + 750 + 2 300.", "4 300", ["4 200", "4 400", "5 300"], "Ghép 1 250 với 750.", "1 250 + 750 = 2 000; cộng 2 300 được 4 300."],
    ["Tính thuận tiện: 3 450 + 2 650 + 1 500.", "7 600", ["7 500", "7 700", "8 600"], "Ghép 3 450 với 2 650.", "3 450 + 2 650 = 6 100; cộng 1 500 được 7 600."],
    ["Tính thuận tiện: 4 800 − 1 200 − 800.", "2 800", ["2 700", "2 900", "3 800"], "Cộng hai số bị trừ trước.", "1 200 + 800 = 2 000; 4 800 − 2 000 = 2 800."],
    ["Tính thuận tiện tiền mua đồ: 12 500 + 7 500 + 4 000 đồng.", "24 000 đồng", ["23 000 đồng", "25 000 đồng", "34 000 đồng"], "Ghép hai giá có tổng tròn chục nghìn.", "12 500 + 7 500 = 20 000; thêm 4 000 là 24 000 đồng."],
    ["Một cửa hàng bán 35 quyển buổi sáng, 65 buổi trưa và 28 buổi chiều. Tổng bán được bao nhiêu?", "128 quyển", ["118 quyển", "138 quyển", "228 quyển"], "Ghép 35 và 65 trước.", "35 + 65 = 100; thêm 28 được 128 quyển.", "word"],
    ["Tính thuận tiện: 320 + 185 + 80 + 15.", "600", ["590", "610", "700"], "Ghép 320 với 80 và 185 với 15.", "320 + 80 = 400; 185 + 15 = 200; tổng là 600."],
    ["Tính thuận tiện: 2 500 + 1 750 + 500 + 250.", "5 000", ["4 900", "5 100", "6 000"], "Ghép các số để được 3 000 và 2 000.", "2 500 + 500 = 3 000; 1 750 + 250 = 2 000."],
    ["Tính thuận tiện: 7 × 9 + 3 × 9.", "90", ["81", "99", "100"], "Gộp số nhóm trước khi nhân.", "7 × 9 + 3 × 9 = 10 × 9 = 90."],
    ["Tính thuận tiện: 450 − 125 − 75.", "250", ["240", "260", "350"], "125 + 75 là một số tròn trăm.", "125 + 75 = 200; 450 − 200 = 250."],
    ["Tính thuận tiện: 16 + 84 + 127 + 73.", "300", ["290", "310", "400"], "Ghép hai cặp có tổng tròn trăm.", "16 + 84 = 100; 127 + 73 = 200; tổng là 300."]
  ];
  window.CONVENIENT_MATH = convenientRows.map((row) => mc(row[0], row[1], row[2], row[3], row[4], "", row[5] || "convenient"));
})();

