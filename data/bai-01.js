/* ============================================================
   BÀI 1 – ĐẠI CƯƠNG VỀ BỆNH TRUYỀN NHIỄM
   Nguồn chính: slide ThS.BS. Nguyễn Thị Kim Duyên (11 slide)
   Bổ sung: Giáo trình Truyền nhiễm ĐH KTYD Đà Nẵng 2020, tr. 1–4
   [GT] = ý lấy từ giáo trình
   ============================================================ */
addLesson({
  id: "bai-01",
  so: 1,
  ten: "Đại cương về bệnh truyền nhiễm",
  nguon: "Slide (11 slide) + Giáo trình tr. 1–4",
  mucTieu: [
    "Trình bày những đặc điểm của bệnh truyền nhiễm.",
    "Trình bày phân loại bệnh truyền nhiễm theo đường lây.",
    "[GT] Trình bày vị trí và tầm quan trọng của môn truyền nhiễm."
  ],

  phan: [
    {
      h: "1. Vị trí và tầm quan trọng [GT]",
      blocks: [
        { t: "list", items: [
          "Trước kia xếp chung với **bệnh nội khoa**; ==từ nửa đầu thế kỷ XIX== tách thành **chuyên ngành độc lập**.",
          "Đa số là bệnh ==thường gặp ở mọi nước==; tỷ lệ mắc và cơ cấu bệnh tuỳ ==vùng địa lý, khí hậu, dân trí, điều kiện sống== (nhiệt đới, cận nhiệt đới, kinh tế – xã hội nghèo → mắc nhiều hơn, nhiều loại bệnh hơn).",
          "Bệnh ==lây từ người bệnh sang người lành==, nhiều bệnh thành **dịch**, thậm chí **đại dịch** → số bệnh nhân và tử vong lớn.",
          "Nhiều bệnh đã bị đẩy lùi; có bệnh ==bị xoá bỏ vĩnh viễn (đậu mùa)==.",
          "Còn đe doạ nhân loại: **sốt rét, viêm gan virus, SXH Dengue, Ebola, HIV/AIDS**…; mầm bệnh ==đột biến== gây bệnh mới rất nặng, khó chẩn đoán (**SARS, cúm A H5N1**).",
          "**Việt Nam**: nhiệt đới, điều kiện sống còn thấp, nhiều tập quán lạc hậu → tỷ lệ bệnh truyền nhiễm cao, dịch quanh năm (SXH Dengue, sốt rét, lỵ trực khuẩn, lỵ amip…)."
        ]},
        { t: "timeline", items: [
          { k: "Thời Hippocrates", v: "Gọi là ==“bệnh dịch”== (nặng, lan rộng), chưa biết tác nhân" },
          { k: "Đầu thế kỷ XIX", v: "Ra đời ==kính hiển vi== → bằng chứng khoa học: Pasteur, Koch, Mechnikov, Ivanovsky… tìm ra vi khuẩn" },
          { k: "Nửa cuối thế kỷ XIX", v: "Thành tựu vi khuẩn học → ==tách bệnh truyền nhiễm khỏi nội khoa==" },
          { k: "Ngày nay", v: "Hàng trăm bệnh truyền nhiễm; danh mục còn tiếp tục được bổ sung" }
        ]}
      ]
    },

    {
      h: "2. Đặc điểm của bệnh truyền nhiễm",
      blocks: [
        { t: "tree", root: "5 đặc điểm của bệnh truyền nhiễm", kids: [
          { h: "1. Truyền bệnh (lây)", d: ["Lây từ người bệnh sang người khoẻ bằng nhiều đường: hô hấp, tiêu hoá, máu (muỗi, kim tiêm, truyền máu), da – niêm mạc (vết cắn, vết thương)", "[GT] Nhiều bệnh 1 đường lây; ==một số ít có 2–3 đường=="] },
          { h: "2. Tác nhân gây bệnh", d: ["Do ==vi sinh vật (mầm bệnh)==: vi khuẩn, virus, ký sinh trùng, nấm", "[GT] ==Mỗi bệnh truyền nhiễm do một loại mầm bệnh== gây nên"] },
          { h: "3. Diễn tiến có chu kỳ", d: ["==5 thời kỳ kế tiếp==: ủ bệnh → khởi phát → toàn phát → lui bệnh → hồi phục"] },
          { h: "4. Miễn dịch", d: ["Sau khi mắc, cơ thể có ==đáp ứng miễn dịch==", "Mức độ và ==thời gian tồn tại miễn dịch bảo vệ khác nhau== tuỳ bệnh và tuỳ cơ thể"] },
          { h: "5. Khả năng mắc bệnh", d: ["Tuỳ ==loại bệnh và sức đề kháng==", "Có bệnh nhiễm mầm bệnh là ==mắc 100%==; có bệnh nhiễm ==không nhất thiết mắc=="] }
        ]}
      ]
    },

    {
      h: "3. Các thời kỳ của bệnh truyền nhiễm",
      blocks: [
        { t: "flow", title: "Chu kỳ 5 thời kỳ", steps: [
          { h: "Ủ bệnh (nung bệnh)", d: ["Từ lúc ==mầm bệnh xâm nhập → trước triệu chứng đầu tiên==", "==Không có triệu chứng==", "Dài/ngắn tuỳ: ==loại bệnh, số lượng và độc tính mầm bệnh, sức đề kháng==", "Có thể vài giờ đến hàng tháng"] },
          { h: "Khởi phát", d: ["==Triệu chứng đầu tiên== xuất hiện nhưng ==chưa nặng, chưa rầm rộ nhất==", "2 kiểu: ==từ từ hoặc đột ngột==", "Hầu hết có ==sốt==, sốt là triệu chứng khởi phát sớm nhất", "==Chẩn đoán xác định thường khó==, dễ nhầm bệnh khác"] },
          { h: "Toàn phát", d: ["Bệnh ==rầm rộ nhất, đầy đủ triệu chứng nhất, nặng nhất==", "==Biến chứng hay gặp nhất==", "==Chẩn đoán xác định thường dễ=="] },
          { h: "Lui bệnh", d: ["Bệnh nhân đỡ dần, triệu chứng toàn phát mất dần", "Không can thiệp sớm, hiệu lực → một số bệnh ==kéo dài, tái phát==, biến chứng nặng"] },
          { h: "Hồi phục (lại sức)", d: ["Bình phục dần, trở lại hoạt động hầu như bình thường", "Ra viện nghỉ ngơi hoặc tiếp tục lao động tuỳ khả năng bình phục"] }
        ]},
        { t: "note", kind: "tip", text: "Thêm để hiểu: khởi phát = **khó chẩn đoán** (triệu chứng chưa đặc hiệu, thường chỉ có sốt); toàn phát = **dễ chẩn đoán nhưng nặng nhất, nhiều biến chứng nhất**." }
      ]
    },

    {
      h: "4. Phân loại bệnh truyền nhiễm theo đường lây",
      blocks: [
        { t: "note", kind: "key", text: "[GT] Phân loại theo ==đường lây gồm 5 nhóm== để ==tiện cách ly, quản lý== và ==chăm sóc, điều trị==." },
        { t: "table", title: "5 nhóm bệnh theo đường lây", head: ["Nhóm", "Ví dụ"], rows: [
          ["**Đường tiêu hoá**", "Tả, lỵ, thương hàn, ==bại liệt==, ==viêm gan A, viêm gan E==, ==tay chân miệng=="],
          ["**Đường hô hấp**", "Cúm A, sởi, thuỷ đậu, quai bị, bạch hầu, ho gà"],
          ["**Đường máu**", "==SXH Dengue, sốt rét== (qua muỗi), dùng chung bơm kim tiêm, truyền máu"],
          ["**Đường da và niêm mạc**", "==Dại, uốn ván, Leptospira=="],
          ["**Nhiều đường khác nhau**", "==HIV/AIDS, viêm gan B=="]
        ]},
        { t: "tree", root: "Cách thức lây", kids: [
          { h: "Trực tiếp", d: ["==Tiếp xúc với== người bị bệnh, người mang mầm bệnh, động vật bị bệnh, động vật mang mầm bệnh", "Ví dụ: hít giọt bắn khi người bệnh ho, chó dại cắn"] },
          { h: "Gián tiếp", d: ["==Không tiếp xúc== với người/động vật bị bệnh hay mang mầm bệnh", "Qua trung gian: thức ăn, nước, ruồi, đất, muỗi, bơm kim tiêm, máu…"] }
        ]},
        { t: "note", kind: "tip", text: "Thêm để hiểu – mẹo xếp nhóm: **bại liệt, tay chân miệng, viêm gan A/E** dù có biểu hiện thần kinh/da/gan vẫn thuộc **tiêu hoá**; **uốn ván, dại** lây qua **da – niêm mạc** (vết thương, vết cắn); **SXH, sốt rét** là **đường máu** dù trung gian là muỗi." }
      ]
    }
  ],

  tam2: [
    { h: "5 đặc điểm: lây – tác nhân – chu kỳ – miễn dịch – khả năng mắc", d: ["Mỗi bệnh do một loại mầm bệnh; có bệnh mắc 100%, có bệnh không nhất thiết mắc."] },
    { h: "5 thời kỳ: ủ bệnh → khởi phát → toàn phát → lui bệnh → hồi phục", d: ["Khởi phát: khó chẩn đoán, sốt sớm nhất. Toàn phát: nặng nhất, nhiều biến chứng, dễ chẩn đoán."] },
    { h: "Ủ bệnh phụ thuộc loại bệnh, số lượng – độc tính mầm bệnh, sức đề kháng", d: ["Không triệu chứng; vài giờ đến hàng tháng."] },
    { h: "5 nhóm đường lây: tiêu hoá, hô hấp, máu, da – niêm mạc, nhiều đường", d: ["Mục đích: cách ly, quản lý, chăm sóc điều trị."] },
    { h: "Tiêu hoá gồm cả bại liệt, tay chân miệng, viêm gan A, E", d: ["Da – niêm mạc: dại, uốn ván, Leptospira. Nhiều đường: HIV, viêm gan B."] }
  ],

  the: [
    { q: "Bệnh truyền nhiễm tách khỏi nội khoa từ khi nào? [GT]", a: "Từ nửa đầu thế kỷ XIX, nhờ thành tựu vi khuẩn học." },
    { q: "Bệnh truyền nhiễm đã bị xoá bỏ vĩnh viễn? [GT]", a: "Đậu mùa." },
    { q: "Ví dụ bệnh mới do mầm bệnh đột biến? [GT]", a: "SARS, cúm A H5N1." },
    { q: "Vì sao bệnh truyền nhiễm chiếm tỷ lệ cao ở Việt Nam? [GT]", a: "Khí hậu nhiệt đới, điều kiện sống còn thấp, nhiều tập quán sinh hoạt lạc hậu." },
    { q: "5 đặc điểm của bệnh truyền nhiễm?", a: "Lây truyền; do tác nhân vi sinh vật; diễn tiến chu kỳ 5 thời kỳ; tạo miễn dịch; khả năng mắc khác nhau." },
    { q: "Tác nhân gây bệnh truyền nhiễm?", a: "Vi sinh vật (mầm bệnh): vi khuẩn, virus, ký sinh trùng, nấm; mỗi bệnh do một loại mầm bệnh." },
    { q: "Số đường lây của một bệnh? [GT]", a: "Nhiều bệnh 1 đường, một số ít có 2–3 đường." },
    { q: "Miễn dịch sau mắc bệnh truyền nhiễm?", a: "Có đáp ứng miễn dịch; mức độ và thời gian bảo vệ khác nhau tuỳ bệnh và tuỳ cơ thể." },
    { q: "Khả năng mắc bệnh phụ thuộc?", a: "Loại bệnh và sức đề kháng; có bệnh mắc 100%, có bệnh không nhất thiết mắc." },
    { q: "5 thời kỳ của bệnh truyền nhiễm?", a: "Ủ bệnh, khởi phát, toàn phát, lui bệnh, hồi phục." },
    { q: "Thời kỳ ủ bệnh là gì?", a: "Từ lúc mầm bệnh xâm nhập đến trước triệu chứng đầu tiên; không có triệu chứng." },
    { q: "Thời gian ủ bệnh phụ thuộc?", a: "Loại bệnh, số lượng và độc tính mầm bệnh, sức đề kháng cơ thể." },
    { q: "Đặc điểm thời kỳ khởi phát?", a: "Triệu chứng đầu tiên, chưa rầm rộ; từ từ hoặc đột ngột; sốt sớm nhất; chẩn đoán khó." },
    { q: "Đặc điểm thời kỳ toàn phát?", a: "Rầm rộ, đầy đủ triệu chứng, nặng nhất; biến chứng hay gặp; chẩn đoán dễ." },
    { q: "Thời kỳ lui bệnh – nguy cơ?", a: "Không can thiệp sớm, hiệu lực → kéo dài, tái phát, biến chứng nặng." },
    { q: "Mục đích phân loại theo đường lây? [GT]", a: "Tiện cách ly, quản lý, chăm sóc và điều trị." },
    { q: "Bệnh lây đường tiêu hoá?", a: "Tả, lỵ, thương hàn, bại liệt, viêm gan A, viêm gan E, tay chân miệng." },
    { q: "Bệnh lây đường hô hấp?", a: "Cúm A, sởi, thuỷ đậu, quai bị, bạch hầu, ho gà." },
    { q: "Bệnh lây đường máu?", a: "Sốt xuất huyết Dengue, sốt rét." },
    { q: "Bệnh lây đường da và niêm mạc?", a: "Dại, uốn ván, Leptospira." },
    { q: "Bệnh lây nhiều đường?", a: "HIV/AIDS, viêm gan B." },
    { q: "Lây trực tiếp là gì?", a: "Tiếp xúc với người/động vật bị bệnh hoặc mang mầm bệnh." },
    { q: "Lây gián tiếp là gì?", a: "Không tiếp xúc với người/động vật bị bệnh hay mang mầm bệnh (qua trung gian)." }
  ],

  tn: [
    { c: "Nam 20 tuổi sốt nhẹ, mệt mỏi, chán ăn 2 ngày; bác sĩ chưa thể kết luận bệnh gì. Ngày 6, BN sốt cao, vàng da rõ, men gan tăng rất cao, có biến chứng rối loạn đông máu, được chẩn đoán xác định viêm gan virus.",
      q: "Nhận định đúng về các thời kỳ bệnh trong ca này?",
      o: [
        "Ngày đầu là khởi phát (khó chẩn đoán), ngày 6 toàn phát (nặng, dễ chẩn đoán)",
        "Ngày đầu là ủ bệnh vì triệu chứng chưa đặc hiệu, ngày 6 là thời kỳ khởi phát",
        "Ngày đầu là toàn phát vì đã sốt, ngày 6 là lui bệnh do đã có chẩn đoán xác định",
        "Ngày đầu là lui bệnh vì triệu chứng nhẹ, ngày 6 là tái phát với biến chứng nặng"
      ], a: 0,
      g: "Khởi phát: triệu chứng đầu tiên, chưa rầm rộ, sốt sớm, chẩn đoán khó. Toàn phát: rầm rộ, đầy đủ, nặng nhất, biến chứng hay gặp, chẩn đoán dễ. Ủ bệnh không có triệu chứng." },

    { c: "Khoa truyền nhiễm cần bố trí buồng bệnh cho 5 BN mới: bại liệt, tay chân miệng, viêm gan E, thương hàn và tả.",
      q: "Cách xếp nhóm cách ly theo đường lây đúng?",
      o: [
        "Cả 5 bệnh cùng nhóm lây đường tiêu hoá, áp dụng cách ly tiêu hoá",
        "Bại liệt, tay chân miệng thuộc nhóm hô hấp; còn lại thuộc nhóm tiêu hoá",
        "Viêm gan E thuộc nhóm lây đường máu; bốn bệnh còn lại thuộc nhóm tiêu hoá",
        "Tay chân miệng thuộc nhóm da – niêm mạc; bốn bệnh còn lại thuộc tiêu hoá"
      ], a: 0,
      g: "Nhóm tiêu hoá: tả, lỵ, thương hàn, bại liệt, viêm gan A, viêm gan E, tay chân miệng. Phân loại theo đường lây để tiện cách ly, quản lý, điều trị." },

    { c: "Người nông dân bị đinh gỉ đâm vào bàn chân, 10 ngày sau cứng hàm; người hàng xóm bị chó cắn, 2 tháng sau sợ nước, sợ gió.",
      q: "Hai bệnh này thuộc nhóm đường lây nào?",
      o: [
        "Đường da và niêm mạc (uốn ván, dại), cùng nhóm với bệnh Leptospira",
        "Đường máu (uốn ván, dại), cùng nhóm với sốt xuất huyết Dengue, sốt rét",
        "Đường tiêu hoá (uốn ván, dại), cùng nhóm với bại liệt và tay chân miệng",
        "Nhiều đường khác nhau (uốn ván, dại), cùng nhóm với HIV và viêm gan B"
      ], a: 0,
      g: "Nhóm da – niêm mạc: dại, uốn ván, Leptospira." },

    { c: "Một BN nhiễm HIV và viêm gan B được hỏi đường lây để tư vấn gia đình.",
      q: "Hai bệnh này được xếp vào nhóm nào?",
      o: [
        "Nhóm lây nhiều đường khác nhau (máu, tình dục, mẹ – con…)",
        "Nhóm lây duy nhất theo đường máu như sốt rét và SXH Dengue",
        "Nhóm lây theo đường da và niêm mạc như dại và bệnh uốn ván",
        "Nhóm lây theo đường hô hấp do tiếp xúc gần với người bệnh"
      ], a: 0,
      g: "Bệnh lây nhiều đường khác nhau: HIV/AIDS, viêm gan B." },

    { c: "Hai sinh viên cùng ăn chung một món ăn nhiễm vi khuẩn thương hàn: một người sốt cao kéo dài, người kia hoàn toàn không có triệu chứng. Trong khi đó, gần như mọi người chưa có miễn dịch tiếp xúc với virus sởi đều phát bệnh.",
      q: "Đặc điểm của bệnh truyền nhiễm được minh hoạ?",
      o: [
        "Khả năng mắc bệnh khác nhau tuỳ loại bệnh và sức đề kháng của người nhiễm",
        "Mỗi bệnh truyền nhiễm luôn do nhiều loại mầm bệnh phối hợp cùng gây nên",
        "Mọi bệnh truyền nhiễm đều có tỷ lệ mắc bệnh 100% khi nhiễm phải mầm bệnh",
        "Miễn dịch sau mắc bệnh luôn tồn tại suốt đời với mọi bệnh truyền nhiễm"
      ], a: 0,
      g: "Khả năng mắc bệnh khác nhau tuỳ loại bệnh và sức đề kháng: có bệnh nhiễm là mắc 100%, có bệnh nhiễm không nhất thiết mắc." },

    { c: "Hai người cùng nhiễm một loại vi khuẩn: người A nhiễm lượng lớn chủng độc lực cao, có suy giảm miễn dịch, phát bệnh sau 1 ngày; người B nhiễm lượng nhỏ, khoẻ mạnh, phát bệnh sau 7 ngày.",
      q: "Giải thích sự khác biệt thời gian ủ bệnh?",
      o: [
        "Ủ bệnh phụ thuộc số lượng, độc tính mầm bệnh và sức đề kháng của cơ thể",
        "Ủ bệnh chỉ phụ thuộc loại bệnh nên hai người phải có thời gian như nhau",
        "Người A đã qua thời kỳ ủ bệnh mà đi thẳng vào giai đoạn lui bệnh ngay",
        "Người B ủ bệnh dài vì đã có miễn dịch bền vững suốt đời với mầm bệnh"
      ], a: 0,
      g: "Thời kỳ ủ bệnh dài/ngắn tuỳ loại bệnh, số lượng và độc tính mầm bệnh, sức đề kháng; có thể vài giờ đến hàng tháng." },

    { c: "Một trẻ sốt nhẹ được cha mẹ tự cho uống thuốc, sau 3 ngày đỡ sốt thì ngừng điều trị. Một tuần sau trẻ sốt lại, nặng hơn và có biến chứng.",
      q: "Đặc điểm thời kỳ nào giải thích diễn tiến này?",
      o: [
        "Lui bệnh: không can thiệp sớm, hiệu lực có thể kéo dài, tái phát, biến chứng",
        "Ủ bệnh: mầm bệnh nhân lên lại sau khi thuốc ức chế nên trẻ không có triệu chứng",
        "Hồi phục: trẻ đã khỏi bệnh và đây là một lần mắc bệnh mới không liên quan",
        "Khởi phát: đây là lần đầu tiên xuất hiện triệu chứng nên dễ chẩn đoán xác định"
      ], a: 0,
      g: "Lui bệnh: triệu chứng giảm dần; nếu không can thiệp sớm và có hiệu lực, một số bệnh kéo dài, tái phát với biến chứng nặng." },

    { c: "Bác sĩ giải thích cho người nhà: “Bệnh này lây qua muỗi đốt, nhưng cũng có thể lây nếu truyền máu của người đang mang mầm bệnh”.",
      q: "Bác sĩ đang nói về bệnh nào và nhóm nào?",
      o: [
        "Sốt rét (hoặc SXH Dengue) – nhóm bệnh lây theo đường máu",
        "Viêm gan A – nhóm bệnh lây theo đường tiêu hoá qua thực phẩm",
        "Bệnh dại – nhóm bệnh lây qua đường da và niêm mạc khi bị cắn",
        "Bệnh sởi – nhóm bệnh lây theo đường hô hấp qua các giọt bắn"
      ], a: 0,
      g: "Đường máu: SXH Dengue, sốt rét (qua muỗi), truyền máu, dùng chung bơm kim tiêm." },

    { c: "Người A hít phải giọt bắn khi người bệnh cúm ho ngay trước mặt. Người B uống nước giếng bị nhiễm vi khuẩn tả từ phân của người bệnh ở làng bên.",
      q: "Cách thức lây của A và B?",
      o: [
        "A lây trực tiếp (tiếp xúc người bệnh); B gián tiếp (qua nước, không tiếp xúc)",
        "A lây gián tiếp (qua không khí); B lây trực tiếp vì nước có chứa mầm bệnh tả",
        "Cả hai đều lây trực tiếp vì mầm bệnh đều xuất phát từ người đang mắc bệnh",
        "Cả hai đều lây gián tiếp vì không có ai chạm tay vào người bệnh lúc đó"
      ], a: 0,
      g: "Trực tiếp: tiếp xúc người/động vật bị bệnh hoặc mang mầm bệnh. Gián tiếp: không tiếp xúc, qua trung gian (nước, thức ăn, côn trùng…)." },

    { c: "Một sinh viên nói: “Ở thời kỳ ủ bệnh, bệnh nhân đã có sốt nhẹ nên đó là triệu chứng khởi phát sớm nhất của bệnh truyền nhiễm”.",
      q: "Nhận xét đúng về câu nói này?",
      o: [
        "Sai: ủ bệnh không có triệu chứng; sốt là dấu hiệu sớm của thời kỳ khởi phát",
        "Đúng: sốt nhẹ là dấu hiệu đặc trưng của thời kỳ ủ bệnh ở mọi bệnh truyền nhiễm",
        "Sai: sốt chỉ xuất hiện từ thời kỳ toàn phát, khi bệnh đã nặng và rầm rộ nhất",
        "Đúng: thời kỳ ủ bệnh và khởi phát là cùng một giai đoạn với tên gọi khác nhau"
      ], a: 0,
      g: "Ủ bệnh: từ xâm nhập đến trước triệu chứng đầu tiên, không có triệu chứng. Khởi phát: hầu hết có sốt, là triệu chứng khởi phát sớm nhất." },

    { c: "Hai người khỏi bệnh truyền nhiễm cùng lúc: người A khỏi sởi, người B khỏi cúm. Một năm sau, B mắc cúm lại còn A không mắc sởi lần nữa dù tiếp xúc.",
      q: "Đặc điểm nào của bệnh truyền nhiễm giải thích điều này?",
      o: [
        "Miễn dịch sau mắc bệnh có mức độ, thời gian bảo vệ khác nhau tuỳ bệnh",
        "Bệnh truyền nhiễm không tạo miễn dịch nên mọi bệnh đều có thể mắc lại",
        "Mỗi bệnh do nhiều mầm bệnh nên luôn tạo miễn dịch suốt đời như nhau",
        "Khả năng mắc bệnh 100% nên người đã khỏi bệnh sẽ mắc lại lần thứ hai"
      ], a: 0,
      g: "Sau khi mắc bệnh có đáp ứng miễn dịch; tuỳ bệnh và tuỳ cơ thể mà mức độ, thời gian tồn tại miễn dịch bảo vệ khác nhau." },

    { c: "Một đoàn công tác nghiên cứu tình hình bệnh truyền nhiễm ở một vùng nhiệt đới nghèo, dân trí thấp, nhiều tập quán sinh hoạt lạc hậu.",
      q: "Dự đoán phù hợp theo giáo trình?",
      o: [
        "Tỷ lệ mắc cao, nhiều loại bệnh truyền nhiễm hơn, dịch có thể quanh năm",
        "Tỷ lệ mắc thấp vì khí hậu nóng làm mầm bệnh khó tồn tại ngoài môi trường",
        "Cơ cấu bệnh tật giống hệt vùng ôn đới vì mầm bệnh không phụ thuộc địa lý",
        "Chỉ có bệnh lây đường hô hấp, không có bệnh lây theo đường tiêu hoá"
      ], a: 0,
      g: "Tỷ lệ mắc và cơ cấu bệnh tuỳ vùng địa lý, khí hậu, dân trí, điều kiện sống; vùng nhiệt đới, nghèo nàn lạc hậu → tỷ lệ cao, nhiều loại bệnh hơn." }
  ]
});
