/* ============================================================
   BÀI 19 – SỐT XUẤT HUYẾT DENGUE (giáo trình: Bài 20)
   Nguồn chính: slide ThS.BSNT. Lê Ngọc Khánh Linh (48 slide, OneNote)
     – theo Hướng dẫn chẩn đoán, điều trị SXHD của Bộ Y tế (QĐ 2760/QĐ-BYT ngày 04/7/2023)
   Bổ sung: Giáo trình Truyền nhiễm ĐH KTYD Đà Nẵng 2020, tr. 129–134
   [GT] = ý lấy từ giáo trình · [!] = slide và giáo trình khác nhau
   ============================================================ */
addLesson({
  id: "bai-19",
  so: 19,
  ten: "Sốt xuất huyết Dengue",
  nguon: "Slide (48 slide, theo QĐ 2760/QĐ-BYT 2023) + Giáo trình tr. 129–134",
  mucTieu: [
    "Trình bày nguyên nhân, đường lây, triệu chứng lâm sàng và biến chứng của SXH Dengue.",
    "Trình bày chẩn đoán SXH Dengue.",
    "Điều trị được SXHD và phòng bệnh SXHD trong cộng đồng."
  ],

  phan: [
    {
      h: "1. Đại cương",
      blocks: [
        { t: "list", items: [
          "**Bệnh truyền nhiễm cấp tính**, do ==virus Dengue== gây ra.",
          "**Vector truyền bệnh**: ==muỗi Aedes aegypti==.",
          "**Lâm sàng**: ==sốt + xuất huyết==; thể nặng có ==sốc do giảm khối lượng máu lưu hành== [GT].",
          "Bệnh **có thể gây tử vong**.",
          "[GT] Lây theo **đường máu** qua muỗi.",
          "[GT] Lịch sử: mô tả lần đầu 1764; Ashburn và Craig phát hiện virus 1907; WHO thống nhất tên gọi “SXH Dengue” năm 1964."
        ]}
      ]
    },

    {
      h: "2. Virus Dengue và miễn dịch",
      blocks: [
        { t: "list", items: [
          "**Họ Togaviridae**, **giống Flavivirus**, **nhóm Arbovirus** (theo slide và GT).",
          "Genome: ==1 chuỗi RNA== (sợi đơn); cấu trúc: protein vỏ (envelope), protein màng (membrane), RNA; gen gồm 5'UTR – protein cấu trúc – protein không cấu trúc (có **NS1**).",
          "Có ==4 typ huyết thanh: D1, D2, D3, D4==.",
          "**Việt Nam: có thể gặp cả 4 typ**."
        ]},
        { t: "note", kind: "warn", text: "[!] Slide ghi “họ Togaviridae, giống Flaviviridae”, GT ghi “họ Togaviridae, giống flavivirus”. Thêm để hiểu: phân loại hiện nay là **họ Flaviviridae, giống Flavivirus**. Khi làm bài, nhận diện đáp án có chữ **Flavi** + **Arbovirus** + **RNA** + **4 typ**." },
        { t: "flow", title: "Miễn dịch sau nhiễm (slide)", steps: [
          { h: "Nhiễm lần đầu 1 typ", d: ["==Miễn dịch bền vững với typ đã nhiễm==", "==Miễn dịch chéo một phần (khoảng 6 tháng)== với các typ còn lại"] },
          { h: "Hệ quả", d: ["Một người ==chỉ nhiễm mỗi typ 1 lần==", "Một người ==tối đa 4 lần mắc bệnh==", "==Không mắc bệnh trong vòng 6 tháng== so với đợt nhiễm trước"] }
        ]},
        { t: "note", kind: "warn", text: "[!] **GT**: “không cho miễn dịch chéo giữa các typ”. **Slide**: có miễn dịch chéo một phần ~6 tháng. ==Làm bài theo slide.==" }
      ]
    },

    {
      h: "3. Dịch tễ",
      blocks: [
        { t: "list", items: [
          "**Thế giới**: lưu hành vùng nhiệt đới – cận nhiệt đới, nặng nề ở **Đông Nam Á**, châu Mỹ La tinh (bản đồ CDC 2016).",
          { x: "**Việt Nam (kinh điển)**", sub: [
            "==Toàn bộ lãnh thổ==; nhiều nhất ==miền Nam==.",
            "Thời gian: ==tháng 7, 8, 9== hằng năm ([GT] mùa mưa, mùa nóng).",
            "Lứa tuổi: **trẻ em 3–9 tuổi (80%)**; người lớn 16–25 tuổi."
          ]},
          { x: "**Dịch tễ thay đổi**", sub: [
            "Tuổi: ==tăng dần== (cả người 70, 80 tuổi).",
            "Địa điểm: từ đồng bằng ==lan lên miền núi==.",
            "Typ: lưu hành cả D1, D2, D3, D4.",
            "Thời gian: ==quanh năm==.",
            "Lâm sàng: ==sốt kéo dài 8–9 ngày==, xuất huyết kéo dài, ==tổn thương gan==, tiểu cầu giảm nhiều, ==rối loạn thần kinh==."
          ]},
          "[GT] **Nguồn bệnh**: người bệnh; ==người bệnh thể nhẹ ít được quản lý== là nguồn bệnh quan trọng.",
          "[GT] **Cơ thể cảm thụ**: vùng lưu hành nhiều năm → trẻ em dễ mắc, tuổi mắc ngày càng nhỏ; vùng lần đầu có dịch → mọi lứa tuổi; không khác biệt giới."
        ]}
      ]
    },

    {
      h: "4. Vector truyền bệnh – muỗi Aedes",
      blocks: [
        { t: "tree", root: "Muỗi vằn Aedes aegypti (chủ yếu), Aedes albopictus (thứ yếu)", kids: [
          { h: "Sinh sản", d: ["Đẻ trứng ở ==chỗ nước trong và sạch==", "[GT] Dụng cụ chứa nước nhân tạo gần nhà; ==1 nắp chai cũng đủ nước cho muỗi đẻ=="] },
          { h: "Nơi đậu", d: ["==Chỗ tối, trong nhà==", "[GT] Độ cao ≤ 2 m; bay xa ~400 m"] },
          { h: "Đốt người", d: ["==Ban ngày, chủ yếu sáng sớm và chiều muộn==", "[GT] Ưa đốt người, đốt dai, đốt nhiều lần đến khi no máu"] },
          { h: "Truyền bệnh", d: ["Có thể truyền bệnh ==ngay sau khi đốt người bệnh=="] },
          { h: "Phân bố", d: ["Mọi miền: nông thôn, thành thị, đồng bằng, ven biển, miền núi", "[GT] A. aegypti ở thành thị; A. albopictus ở nông thôn"] }
        ]},
        { t: "flow", title: "Vòng đời muỗi (~7 ngày)", steps: [
          { h: "Trứng", d: ["[GT] > 26 °C: 11–18 ngày; 32–33 °C: chỉ 4–7 ngày"] },
          { h: "Bọ gậy (lăng quăng)", d: [] },
          { h: "Cung quăng", d: [] },
          { h: "Muỗi trưởng thành", d: ["Thời điểm “đi săn”: lúc ==mặt trời mọc và vài giờ trước khi lặn=="] }
        ]}
      ]
    },

    {
      h: "5. Sinh lý bệnh – sinh bệnh học",
      blocks: [
        { t: "tree", root: "2 cơ chế khởi động", kids: [
          { h: "Cytokin", d: ["Bạch cầu trung tính, mono, lympho B/T hoạt hoá → ==TNF-α, IL-1==, defensin, elastase, CTSG"] },
          { h: "Phức hợp kháng nguyên – kháng thể", d: ["Virus/**NS1** + kháng thể → hoạt hoá bổ thể, tổn thương nội mô"] }
        ]},
        { t: "flow", title: "Từ virus đến thoát huyết tương", steps: [
          { h: "Virus Dengue + NS1", d: ["Hoạt hoá BC trung tính, mono, lympho B, T"] },
          { h: "Cytokin + phức hợp KN–KT", d: ["Kết dính, ==tổn thương tế bào nội mô=="] },
          { h: "Tăng tính thấm mao mạch", d: ["==Thoát huyết tương== → cô đặc máu (Hct ↑), tràn dịch màng phổi/bụng → ==sốc giảm thể tích=="] }
        ]},
        { t: "tree", root: "3 rối loạn chính", kids: [
          { h: "1. Tăng tính thấm mao mạch", d: ["Thoát huyết tương"] },
          { h: "2. Rối loạn đông máu", d: ["==Thay đổi ở thành mạch==", "==Giảm tiểu cầu==: ức chế tuỷ xương, tăng tiêu thụ, tăng ngưng tập/kết dính", "Bệnh lý đông máu"] },
          { h: "3. Hoạt hoá bổ thể", d: ["==Giảm C3, C5=="] }
        ]},
        { t: "list", items: [
          "[GT] RL đông máu: tiểu cầu giảm, ==tỷ lệ prothrombin giảm, fibrinogen giảm==, giảm yếu tố VIII, XII, V, VII, IX; Hct tăng.",
          { x: "**Tổn thương gan**", sub: [
            "Tổn thương mô bệnh học quan trọng: ==hoại tử tế bào gan==.",
            "Virus Dengue gây nhiễm và gây ==chết tế bào gan theo chương trình (apoptosis)==.",
            "Tổn thương qua ==cơ chế miễn dịch==.",
            "Do ==thiếu oxy tế bào gan==: sốc, DIC, suy hô hấp."
          ]}
        ]}
      ]
    },

    {
      h: "6. Lâm sàng – 3 giai đoạn",
      blocks: [
        { t: "list", items: [
          "**Ủ bệnh**: ==3–14 ngày, trung bình 4–7 ngày==; không có triệu chứng. Sau đó có thể biểu hiện triệu chứng hoặc không.",
          "Nếu có triệu chứng: ==giai đoạn sốt (ngày 1–2)== → ==giai đoạn nguy hiểm (ngày 3–7)== → ==giai đoạn hồi phục (ngày 8–10)==."
        ]},
        { t: "note", kind: "warn", text: "[!] **GT**: nung bệnh trung bình **4–10 ngày (3–15)**. **Slide**: **3–14 ngày, TB 4–7**. ==Làm bài theo slide.==" },
        { t: "table", title: "Diễn tiến theo ngày bệnh", head: ["", "Sốt (N1–2/3)", "Nguy hiểm (N3–7)", "Hồi phục (N8 trở đi)"], rows: [
          ["Nhiệt độ", "Sốt cao ~40 °C", "Còn sốt hoặc ==đã giảm sốt==", "Hết sốt"],
          ["Vấn đề chính", "Mất nước", "==Sốc / xuất huyết==; suy tạng", "==Tái hấp thu / quá tải dịch=="],
          ["Xét nghiệm", "Tiểu cầu bắt đầu giảm", "==Hct tăng, tiểu cầu giảm thấp nhất==", "Tiểu cầu dần hồi phục, Hct về bình thường"],
          ["Huyết thanh – virus", "==Virus máu (NS1)==", "Virus giảm, kháng thể tăng", "IgM/IgG"]
        ]},
        { t: "list", items: [
          { x: "**Giai đoạn sốt** – lâm sàng", sub: [
            "==Sốt cao đột ngột, liên tục==.",
            "Nhức đầu, chán ăn, buồn nôn.",
            "==Da xung huyết==.",
            "Đau cơ, đau khớp, ==nhức hai hố mắt==.",
            "==Nghiệm pháp dây thắt (+)==.",
            "Chấm xuất huyết dưới da, chảy máu chân răng hoặc chảy máu mũi."
          ]},
          { x: "**Giai đoạn sốt** – cận lâm sàng", sub: [
            "==Hct bình thường==.",
            "Tiểu cầu bình thường hoặc giảm dần (nhưng ==còn > 100.000/mm³==).",
            "Bạch cầu thường giảm."
          ]},
          { x: "**Giai đoạn nguy hiểm** – lâm sàng", sub: [
            "Còn sốt hoặc đã giảm sốt.",
            "==Đau bụng nhiều, nhất là vùng gan==.",
            "Vật vã, lừ đừ, li bì.",
            "==Gan to > 2 cm dưới bờ sườn==.",
            "Nôn ói.",
            "**Thoát huyết tương** (thường ==kéo dài 24–48 giờ==): tràn dịch màng phổi, màng bụng, phù nề mi mắt, sốc.",
            "**Xuất huyết**: dưới da, niêm mạc, xuất huyết nặng.",
            "**Tổn thương cơ quan**: gan, thận, tim mạch, não."
          ]},
          { x: "**Giai đoạn nguy hiểm** – cận lâm sàng", sub: [
            "==Cô đặc máu khi Hct tăng > 20%== so với giá trị ban đầu của người bệnh hoặc giá trị trung bình dân số cùng lứa tuổi.",
            "==Tiểu cầu giảm < 100.000/mm³==.",
            "AST, ALT thường tăng.",
            "Trường hợp nặng: rối loạn đông máu.",
            "Siêu âm hoặc X quang: tràn dịch màng bụng, màng phổi."
          ]},
          { x: "**Giai đoạn hồi phục**", sub: [
            "Hết sốt, toàn trạng tốt lên, thèm ăn, huyết động ổn định, ==tiểu nhiều==.",
            "==Ban hồi phục== hoặc ngứa ngoài da.",
            "Nguy cơ ==quá tải dịch truyền==.",
            "Hct về bình thường hoặc ==có thể thấp hơn== (do pha loãng).",
            "==Bạch cầu tăng sớm== sau giai đoạn hạ sốt; tiểu cầu dần về bình thường; AST, ALT giảm dần."
          ]}
        ]},
        { t: "list", items: [
          "[GT] Sốt kéo dài **2–7 ngày**; ==17–20% sốt 2 pha== (giảm 2–3 ngày rồi sốt lại 3–5 ngày).",
          { x: "[GT] **Các dạng xuất huyết**", sub: [
            "**Dưới da**: chấm, nốt, đốm, mảng, “u/bọc” xuất huyết; nhiều ở vùng da mỏng; mọc dày cẳng chân, cẳng tay (==dấu “đi bít tất”==); chỗ va đập, đo HA, tiêm truyền để lại mảng.",
            "**Niêm mạc**: hay nhất ==chảy máu cam (điểm Kisselbach)==, chảy máu chân răng; xuất huyết kết mạc ít hơn.",
            "**Phủ tạng**: tiêu hoá, tử cung, sau đó tiết niệu, hô hấp, não – màng não."
          ]},
          "[GT] Khác: đau bụng vùng gan ở trẻ, gan to, hiếm vàng da; viêm long hô hấp trên, tràn dịch màng phổi; hạch sưng; BC bình thường/giảm, lympho tăng, ==tốc độ lắng máu không tăng==."
        ]}
      ]
    },

    {
      h: "7. Chẩn đoán thể lâm sàng (BYT 2023)",
      blocks: [
        { t: "flow", title: "3 thể – 3 nhóm điều trị", steps: [
          { h: "SXH Dengue → Nhóm A", d: ["Điều trị ngoại trú có theo dõi"] },
          { h: "SXHD có dấu hiệu cảnh báo → Nhóm B", d: ["Nhập viện điều trị (BV quận/huyện)"] },
          { h: "SXHD nặng → Nhóm C", d: ["Nhập khoa hồi sức, cấp cứu tại cơ sở có phương tiện thích hợp"] }
        ]},
        { t: "list", items: [
          { x: "**Sốt xuất huyết Dengue**", sub: [
            "Sống/đi đến ==vùng có dịch==.",
            "==Sốt ≤ 7 ngày==.",
            "Có **≥ 2** dấu hiệu: buồn nôn, nôn; phát ban; đau cơ, đau khớp, nhức hai hố mắt; xuất huyết da hoặc ==dấu dây thắt (+)==; ==Hct bình thường hoặc tăng==; BC bình thường hoặc giảm; tiểu cầu bình thường hoặc giảm."
          ]}
        ]},
        { t: "table", title: "SXHD có dấu hiệu cảnh báo = SXHD + ≥ 1 trong 9 dấu hiệu", head: ["#", "Dấu hiệu cảnh báo"], rows: [
          ["1", "==Vật vã, lừ đừ, li bì=="],
          ["2", "==Đau bụng nhiều và liên tục== hoặc tăng cảm giác đau vùng gan"],
          ["3", "==Nôn ói nhiều ≥ 3 lần/1 giờ hoặc ≥ 4 lần/6 giờ=="],
          ["4", "Xuất huyết niêm mạc: chảy máu chân răng, mũi, nôn ra máu, tiêu phân đen/có máu, xuất huyết âm đạo, tiểu máu"],
          ["5", "==Gan to > 2 cm dưới bờ sườn=="],
          ["6", "==Tiểu ít=="],
          ["7", "==Hct tăng kèm tiểu cầu giảm nhanh=="],
          ["8", "==AST/ALT ≥ 400 U/L=="],
          ["9", "Tràn dịch màng phổi, màng bụng trên siêu âm hoặc X quang"]
        ]},
        { t: "tree", root: "SXHD nặng = 1 trong 3", kids: [
          { h: "1. Thoát huyết tương nặng", d: ["==Sốc giảm thể tích==", "==Ứ dịch gây suy hô hấp=="] },
          { h: "2. Xuất huyết nặng", d: ["Xuất huyết nhiều và huyết động không ổn định", "Huyết động không ổn định và ==Hct giảm nhanh khi bù dịch chống sốc==", "==Sốc không cải thiện khi đã truyền 40–60 mL/kg==", "==Hct thấp khi vào sốc==", "Toan chuyển hoá kéo dài, tiến triển xấu dù HATT bình thường"] },
          { h: "3. Suy tạng", d: ["Gan: ==AST hoặc ALT ≥ 1000 U/L==", "Thần kinh: rối loạn tri giác, co giật, thần kinh khu trú", "==Tổn thương thận cấp==", "==Viêm cơ tim, suy tim cấp=="] }
        ]},
        { t: "note", kind: "tip", text: "Thêm để hiểu: “Hct thấp khi vào sốc” hay “Hct giảm nhanh khi đang bù dịch” mà huyết động không ổn → nghĩ **xuất huyết ẩn (nội tạng)**, không phải thoát huyết tương đơn thuần." },
        { t: "list", items: [
          { x: "[GT] **Phân độ cũ của WHO (4 độ)**", sub: [
            "**Độ I**: sốt + dây thắt (+), không xuất huyết tự nhiên.",
            "**Độ II**: sốt + xuất huyết tự nhiên dưới da hoặc niêm mạc.",
            "**Độ III**: độ I/II + mạch nhanh nhỏ, HA kẹt hoặc tụt, da lạnh, bứt rứt vật vã.",
            "**Độ IV**: ==sốc sâu, HA không đo được, mạch không bắt được==."
          ]},
          "[GT] **Dengue cổ điển**: sốt cao liên tục, đau cơ khớp, hạch sưng đau, ban dát sẩn; hiếm xuất huyết, ==dây thắt (−)==, không sốc, Hct và tiểu cầu bình thường.",
          "[GT] **Sốc Dengue**: thường ==ngày 3–7==; mạch nhanh nhỏ, HA kẹt, tụt hoặc không đo được, da lạnh nhớp nháp, mệt lả. ==Sốc ở trẻ em thường nặng hơn người lớn==.",
          "[GT] **5 dấu hiệu tiền sốc (WHO 1980)**: ==vật vã hoặc li bì, đau bụng dữ dội, lạnh đầu chi, xung huyết da, đái ít==. Khác: xuất huyết phủ tạng/niêm mạc tăng, da xung huyết nhưng chi lạnh, dấu “ấn ngón tay” kéo dài."
        ]},
        { t: "list", items: [
          { x: "[GT] **Biến chứng** (do tăng thấm thành mạch và RL đông máu)", sub: [
            "Xuất huyết phủ tạng nặng, giai đoạn muộn do ==DIC==.",
            "Hôn mê, hội chứng não cấp, phù não nặng.",
            "Tim: tràn dịch màng ngoài tim, suy vành, rối loạn dẫn truyền, phù nề/xuất huyết cơ tim.",
            "Phổi: tràn dịch màng phổi, phù phổi cấp. Thận: suy thận cấp.",
            "Tràn dịch màng bụng, màng tinh hoàn; phù thiểu dưỡng; ==sảy thai, đẻ non== ở phụ nữ có thai."
          ]}
        ]}
      ]
    },

    {
      h: "8. Chẩn đoán căn nguyên",
      blocks: [
        { t: "list", items: [
          "**Test nhanh DEN-DUO**: tìm ==kháng nguyên NS1==, ==kháng thể IgM==, ==kháng thể IgG==.",
          "[GT] Khác: phân lập virus (làm sớm những ngày đầu), phản ứng ngưng kết hồng cầu HI 2 lần (lần 1 tuần đầu, lần 2 cách 7–14 ngày), ELISA, Mac-ELISA, PCR."
        ]},
        { t: "table", title: "Động học dấu ấn (sơ đồ DEN DUO)", head: ["", "Nhiễm lần 1 (tiên phát)", "Nhiễm lần 2 (tái nhiễm)"], rows: [
          ["Virus / NS1", "==Dương tính ngay từ ngày đầu==, mất dần sau ~ngày 5–7", "Tương tự, dương tính những ngày đầu"],
          ["IgM", "Xuất hiện ~==ngày 5==, đỉnh ngày 7–10, mất sau ~90 ngày", "==Thấp, có thể không phát hiện== (IgM?)"],
          ["IgG", "Xuất hiện muộn, tăng chậm, tồn tại lâu (90–180 ngày trở đi)", "==Tăng sớm và rất cao== (từ ~ngày 5–7, đỉnh 15–21)"]
        ]},
        { t: "note", kind: "tip", text: "Thêm để hiểu: **ngày 1–3** → tìm **NS1**; **từ ngày 5** → IgM. **IgG tăng sớm, cao vượt IgM** gợi ý **tái nhiễm** (nhiễm typ khác) – yếu tố nguy cơ bệnh nặng." }
      ]
    },

    {
      h: "9. Điều trị nhóm A – ngoại trú có theo dõi",
      blocks: [
        { t: "list", items: [
          "**Điều trị triệu chứng**: thuốc hạ sốt ==khi nhiệt ≥ 38,5 °C==.",
          "**Điều trị nguyên nhân**: ==không có điều trị đặc hiệu==.",
          { x: "**Điều trị hỗ trợ**", sub: [
            "Bù dịch và điện giải đường uống (==ORS==, nước trái cây…).",
            "Vitamin C 1–2 g/ngày."
          ]},
          "==Theo dõi và tái khám hằng ngày==; ==nhập viện khi có dấu hiệu cảnh báo==."
        ]},
        { t: "note", kind: "gt", text: "[GT] Hạ sốt: nới lỏng quần áo, lau nước mát, ==không chườm đá==. ==Chỉ dùng paracetamol đơn chất 10–15 mg/kg/lần, cách 4–6 giờ, tổng ≤ 60 mg/kg/24 giờ==. ==Không dùng aspirin, analgin, ibuprofen== (gây xuất huyết, toan máu). An thần: bromua canxi, diazepam." },
        { t: "table", title: "“Nhóm A đặc biệt” – không có dấu hiệu cảnh báo nhưng NÊN NHẬP VIỆN", head: ["Cơ địa", "Hoàn cảnh xã hội"], rows: [
          ["==Phụ nữ có thai==", "==Sống một mình=="],
          ["==Trẻ nhũ nhi==", "Nhà quá xa cơ sở y tế, không thể nhập viện kịp thời"],
          ["==Người lớn tuổi (≥ 60)==", "Gia đình không có khả năng theo dõi sát"],
          ["Dư cân, béo phì", ""],
          ["Bệnh mạn tính kèm theo: thận, tim, gan, hen, COPD kém kiểm soát, ĐTĐ, thiếu máu tan máu…", ""]
        ]}
      ]
    },

    {
      h: "10. Điều trị nhóm B – có dấu hiệu cảnh báo",
      blocks: [
        { t: "list", items: [
          "Điều trị nội trú tại ==bệnh viện quận/huyện==.",
          "Hạ sốt; hỗ trợ: ==bù dịch sớm bằng đường uống==; vitamin C 1–2 g/ngày.",
          "Theo dõi ==huyết động, dấu hiệu cảnh báo và công thức máu (Hct, tiểu cầu)==.",
          { x: "**Chỉ định truyền dịch tĩnh mạch**", sub: [
            "==Nôn ói nhiều, không uống được và Hct cao==.",
            "==Nôn ói nhiều, không uống được và có dấu mất nước==."
          ]}
        ]},
        { t: "flow", title: "Phụ lục 6 – Truyền dịch SXHD có dấu hiệu cảnh báo (người lớn)", steps: [
          { h: "RL hoặc NaCl 0,9% 6 mL/kg/giờ × 1–2 giờ", d: ["Lâm sàng ổn định → bước tiếp"] },
          { h: "RL hoặc NaCl 0,9% 3 mL/kg/giờ × 2–4 giờ", d: ["Ổn định → bước tiếp"] },
          { h: "RL hoặc NaCl 0,9% 1,5 mL/kg/giờ × 6–18 giờ", d: ["Ổn định → ==ngưng dịch truyền=="] },
          { h: "Bất kỳ bước nào KHÔNG ổn định / có sốc", d: ["==Chống sốc theo Phụ lục 16==, liều đầu là ==dung dịch cao phân tử (CPT) 10–15 mL/kg/giờ=="] }
        ]},
        { t: "note", kind: "key", text: "Nhớ nhanh nhóm B: **6 → 3 → 1,5 mL/kg/giờ** (1–2 h → 2–4 h → 6–18 h). Cứ không ổn → nhảy sang phác đồ sốc với **CPT 10–15 mL/kg/giờ**." }
      ]
    },

    {
      h: "11. Điều trị nhóm C – SXHD nặng",
      blocks: [
        { t: "list", items: [
          "Điều trị tại ==hồi sức cấp cứu==.",
          { x: "**Sốc**", sub: ["Thở O₂ 1–6 L/phút khi ==SpO₂ < 95%==.", "Bù dịch tĩnh mạch theo phác đồ."] },
          { x: "**Suy hô hấp do tràn dịch**", sub: ["Thở O₂ 1–6 L/phút khi ==SpO₂ < 92%==.", "NKQ, thở máy.", "Chọc tháo dịch."] },
          { x: "**Xuất huyết nặng**", sub: ["Cầm máu cơ học, ==PPI==, vitamin K…", "==Truyền máu==."] },
          "**Suy tạng**: điều trị tuỳ cơ quan."
        ]},
        { t: "flow", title: "Phụ lục 16.1 – Sốc SXHD ở người lớn (nhánh cải thiện)", steps: [
          { h: "Thở oxy + RL hoặc NaCl 0,9% 15 mL/kg/giờ × 1 giờ", d: ["Đánh giá cải thiện lâm sàng và Hct"] },
          { h: "Cải thiện → 10 mL/kg/giờ × 2 giờ", d: [] },
          { h: "→ 6 mL/kg/giờ × 2 giờ", d: [] },
          { h: "→ 3 mL/kg/giờ × 5–7 giờ", d: [] },
          { h: "→ 1,5 mL/kg/giờ × 12 giờ", d: ["→ ==Ngưng dịch truyền=="] }
        ]},
        { t: "flow", title: "Không cải thiện (*) → xem Hct", steps: [
          { h: "Hct tăng / không đổi / giảm < 20% so với lúc vào sốc", d: ["→ Thoát huyết tương còn tiếp diễn → ==CPT 10–15 mL/kg/giờ × 1 giờ==", "Cải thiện → quay về RL/NaCl 10 mL/kg/giờ × 2 giờ"] },
          { h: "Vẫn không cải thiện, Hct tăng/không đổi/giảm < 20% Hct trước đó", d: ["→ ==CPT 10 mL/kg/giờ × 1 giờ==", "Không cải thiện → ==hội chẩn chuyên gia SXHD==, Phụ lục 18 (sốc không đáp ứng dịch truyền)"] },
          { h: "Hct giảm > 20% (so lúc vào sốc/trước đó) hoặc Hct < 35%", d: ["→ ==XUẤT HUYẾT==: ==hồng cầu lắng 5–10 mL/kg hoặc máu toàn phần 10–20 mL/kg trong 1–2 giờ==", "Xem Phụ lục 17"] }
        ]},
        { t: "list", items: [
          "Mọi bước “Không cải thiện LS và Hct” → về nhánh (*).",
          "==Cải thiện LS nhưng Hct có xu hướng tăng== → đánh giá mạch, HA mỗi giờ, động học Hct và ==lactate==, kiểm tra và điều trị ==ACS (hội chứng chèn ép khoang bụng)==, hội chẩn chuyên gia để quyết định thay đổi điều trị."
        ]},
        { t: "flow", title: "Phụ lục 16.2 – Sốc SXHD nặng ở người lớn (M = 0 và HA = 0)", steps: [
          { h: "Thở oxy + bolus RL hoặc NaCl 0,9% 15 mL/kg/15 phút", d: [] },
          { h: "CPT 15 mL/kg/giờ × 1 giờ", d: ["Đánh giá LS và Hct"] },
          { h: "Cải thiện", d: ["RL/NaCl 15 mL/kg/giờ × 1 giờ → 10 × 1–2 giờ → 6 × 2 giờ → 3 × 5–7 giờ → … → ngưng"] },
          { h: "Không cải thiện", d: ["Hct tăng/không đổi/giảm < 20% → ==CPT 15 mL/kg/giờ × 1 giờ== → nếu chưa → CPT 10 mL/kg/giờ × 1 giờ + ==điều trị ABCS== (nếu có)", "Hct giảm > 20% hoặc < 35% → xuất huyết: truyền máu như trên"] }
        ]},
        { t: "note", kind: "tip", text: "Thêm để hiểu – ABCS: **A**cidosis (toan), **B**leeding (chảy máu), **C**alcium (hạ canxi), **S**ugar (rối loạn đường huyết) – các yếu tố làm sốc kéo dài cần kiểm tra và điều chỉnh." },
        { t: "table", title: "Truyền tiểu cầu", head: ["Tiểu cầu", "Chỉ định"], rows: [
          ["> 50.000/µL", "==Không truyền=="],
          ["5.000–50.000/µL", "Không xuất huyết: không truyền · ==Xuất huyết nặng: truyền=="],
          ["< 5.000/µL", "Truyền, ==tuỳ trường hợp cụ thể=="]
        ]},
        { t: "note", kind: "gt", text: "[GT – phác đồ cũ theo độ] Độ I chủ yếu uống (ORESOL); độ II uống + truyền; độ III chủ yếu truyền; độ IV truyền tốc độ nhanh. Dịch: Ringer lactat/NaCl 0,9% + glucose 5% (2/1, 3/1, 1/1), toan → bicarbonat 1,4%; sốc → dung dịch keo (plasma, dextran). Hct rất thấp + sốc → máu tươi. Bù đủ dịch, CVP 8 cmH₂O vẫn sốc → dopamin. Chảy máu cam: bông thấm antipyrin 20%, Gelaspon; nhiều → TMH. Xuất huyết phủ tạng: máu tươi khi Hct thấp; huyết tương, khối tiểu cầu khi Hct cao." }
      ]
    },

    {
      h: "12. Tiêu chuẩn ra viện",
      blocks: [
        { t: "list", items: [
          "==Hết sốt ít nhất 2 ngày==.",
          "Tỉnh táo; ==ăn uống được==.",
          "Mạch, HA bình thường.",
          "Không khó thở do tràn dịch; không xuất huyết.",
          "==AST, ALT < 400 U/L==.",
          "Hct bình thường.",
          "==Tiểu cầu > 50 × 10⁹/L== (> 50.000/mm³)."
        ]}
      ]
    },

    {
      h: "13. Phòng bệnh",
      blocks: [
        { t: "note", kind: "key", text: "==Không có muỗi = Không có sốt xuất huyết.== Loại bỏ nơi sinh sản của muỗi — ==1 lần/tuần==." },
        { t: "list", items: [
          { x: "**Diệt bọ gậy (1 lần/tuần)**", sub: [
            "Cọ rửa và đậy kín dụng cụ chứa nước; đổ hết nước khi không dùng.",
            "Cọ rửa bình hoa, chậu cây, thay nước cho hoa.",
            "Vệ sinh cống và máng xối.",
            "Loại bỏ vật phế thải gây đọng nước.",
            "Lật úp dụng cụ chứa nước khi không dùng, ngăn nước mưa vào.",
            "[GT] Chum vại không súc rửa/đậy được → ==thả cá==."
          ]},
          "[GT] **Không để muỗi đốt**: ngủ màn, thoa thuốc chống muỗi, đốt nhang muỗi; phun thuốc diệt muỗi."
        ]},
        { t: "timeline", items: [
          { k: "Dengvaxia (Sanofi)", v: "Vaccine sống giảm độc lực 4 typ. ==11/2017 Sanofi thông báo: người chưa từng nhiễm Dengue có nguy cơ mắc bệnh nặng sau tiêm== → Philippines (nước đầu tiên dùng) treo vô thời hạn; WHO yêu cầu thêm dữ liệu an toàn" },
          { k: "15/05/2024", v: "Bộ Y tế cấp phép ==Qdenga (Takeda)==: hiệu lực bảo vệ ==> 80% với cả 4 typ==; ==trẻ từ 4 tuổi trở lên==; lịch ==2 mũi cách nhau 3 tháng==" }
        ]},
        { t: "note", kind: "warn", text: "[!] **GT** (2020): “hiện chưa có vaccin phòng SXH Dengue”. **Slide**: đã có Qdenga (cấp phép 15/05/2024). ==Làm bài theo slide.==" }
      ]
    }
  ],

  tam2: [
    { h: "Virus Dengue: Flavivirus, Arbovirus, RNA đơn, 4 typ D1–D4", d: ["Muỗi Aedes aegypti đốt ban ngày (sáng sớm, chiều muộn), đẻ ở nước trong sạch, đậu chỗ tối trong nhà."] },
    { h: "3 giai đoạn: sốt N1–2 → nguy hiểm N3–7 → hồi phục N8–10", d: ["Nguy hiểm: thoát huyết tương 24–48 giờ, Hct ↑ > 20%, TC < 100.000; thường lúc hạ sốt."] },
    { h: "9 dấu hiệu cảnh báo", d: ["Vật vã/li bì; đau bụng vùng gan; nôn ≥ 3 lần/1 h hoặc ≥ 4 lần/6 h; XH niêm mạc; gan > 2 cm; tiểu ít; Hct ↑ + TC ↓ nhanh; AST/ALT ≥ 400; tràn dịch."] },
    { h: "SXHD nặng: thoát huyết tương nặng / XH nặng / suy tạng", d: ["Sốc, ứ dịch suy hô hấp; sốc không cải thiện sau 40–60 mL/kg, Hct thấp khi vào sốc; AST/ALT ≥ 1000, RL tri giác, thận, tim."] },
    { h: "Nhóm A ngoại trú; A đặc biệt nhập viện", d: ["Thai phụ, nhũ nhi, ≥ 60 tuổi, béo phì, bệnh mạn, sống một mình, xa cơ sở y tế, gia đình không theo dõi được."] },
    { h: "Nhóm B truyền dịch: 6 → 3 → 1,5 mL/kg/giờ", d: ["Chỉ khi nôn nhiều không uống được + Hct cao hoặc mất nước. Không ổn → CPT 10–15 mL/kg/giờ."] },
    { h: "Sốc: 15 mL/kg/giờ × 1 giờ (sốc nặng: bolus 15 mL/kg/15 phút)", d: ["Không cải thiện: Hct ≈/↑ → CPT; Hct ↓ > 20% hoặc < 35% → xuất huyết → truyền máu."] },
    { h: "Paracetamol ≥ 38,5 °C, ≤ 60 mg/kg/ngày; cấm aspirin, ibuprofen", d: ["Không có điều trị đặc hiệu; ORS, vitamin C."] },
    { h: "NS1 ngày đầu, IgM từ ngày 5; IgG sớm cao = tái nhiễm", d: ["Miễn dịch bền với typ đã nhiễm, chéo 1 phần ~6 tháng; tối đa 4 lần mắc."] },
    { h: "Tiểu cầu: > 50k không truyền; 5–50k chỉ khi XH nặng; < 5k tuỳ ca", d: ["Ra viện: hết sốt ≥ 2 ngày, AST/ALT < 400, TC > 50.000, Hct bình thường."] }
  ],

  the: [
    { q: "Virus Dengue thuộc họ/giống/nhóm nào (theo bài)?", a: "Họ Togaviridae, giống Flavivirus, nhóm Arbovirus (phân loại hiện nay: họ Flaviviridae)." },
    { q: "Bộ gen và số typ huyết thanh?", a: "1 chuỗi RNA; 4 typ D1, D2, D3, D4; Việt Nam gặp cả 4." },
    { q: "Miễn dịch sau nhiễm Dengue (slide)?", a: "Bền vững với typ đã nhiễm; chéo một phần ~6 tháng với typ khác." },
    { q: "Một người có thể mắc SXHD tối đa mấy lần?", a: "4 lần (mỗi typ 1 lần)." },
    { q: "Vector chính và phụ?", a: "Aedes aegypti (chính, thành thị); Aedes albopictus (phụ, nông thôn)." },
    { q: "Đặc điểm đẻ trứng và nơi đậu của muỗi vằn?", a: "Đẻ ở nước trong và sạch; đậu chỗ tối trong nhà." },
    { q: "Giờ đốt người của Aedes?", a: "Ban ngày, chủ yếu sáng sớm và chiều muộn." },
    { q: "Muỗi truyền bệnh khi nào?", a: "Có thể ngay sau khi đốt người bệnh." },
    { q: "Dịch tễ kinh điển ở Việt Nam?", a: "Toàn lãnh thổ, nhiều ở miền Nam; tháng 7–9; trẻ 3–9 tuổi (80%), người lớn 16–25." },
    { q: "Dịch tễ thay đổi gần đây?", a: "Tuổi tăng, lan miền núi, cả 4 typ, quanh năm; sốt 8–9 ngày, XH kéo dài, tổn thương gan, TC giảm nhiều, RL thần kinh." },
    { q: "Nguồn bệnh quan trọng? [GT]", a: "Người bệnh thể nhẹ ít được quản lý." },
    { q: "3 rối loạn sinh lý bệnh chính?", a: "Tăng tính thấm mao mạch; rối loạn đông máu; hoạt hoá bổ thể (giảm C3, C5)." },
    { q: "3 cơ chế giảm tiểu cầu?", a: "Ức chế tuỷ xương, tăng tiêu thụ, tăng ngưng tập/kết dính." },
    { q: "4 cơ chế tổn thương gan?", a: "Hoại tử tế bào gan; virus gây apoptosis; cơ chế miễn dịch; thiếu oxy (sốc, DIC, suy hô hấp)." },
    { q: "Thời gian ủ bệnh (slide)?", a: "3–14 ngày, trung bình 4–7 ngày." },
    { q: "3 giai đoạn lâm sàng?", a: "Sốt (ngày 1–2), nguy hiểm (ngày 3–7), hồi phục (ngày 8–10)." },
    { q: "Triệu chứng giai đoạn sốt?", a: "Sốt cao đột ngột liên tục, nhức đầu, da xung huyết, đau cơ khớp, nhức hai hố mắt, dây thắt (+), chấm XH, chảy máu chân răng/mũi." },
    { q: "Xét nghiệm giai đoạn sốt?", a: "Hct bình thường; TC bình thường/giảm dần nhưng > 100.000; BC thường giảm." },
    { q: "Thoát huyết tương kéo dài bao lâu?", a: "Thường 24–48 giờ (giai đoạn nguy hiểm)." },
    { q: "Định nghĩa cô đặc máu?", a: "Hct tăng > 20% so với giá trị ban đầu hoặc trung bình dân số cùng tuổi." },
    { q: "Xét nghiệm giai đoạn nguy hiểm?", a: "Hct tăng > 20%, TC < 100.000, AST/ALT tăng, RL đông máu nặng, tràn dịch trên SA/XQ." },
    { q: "Giai đoạn hồi phục có biểu hiện gì?", a: "Hết sốt, thèm ăn, tiểu nhiều, ban hồi phục/ngứa; quá tải dịch; Hct bình thường/thấp; BC tăng sớm; TC hồi phục." },
    { q: "Tiêu chuẩn chẩn đoán SXH Dengue?", a: "Sống/đến vùng dịch, sốt ≤ 7 ngày + ≥ 2: buồn nôn/nôn, ban, đau cơ khớp/hố mắt, XH da/dây thắt (+), Hct bình thường/tăng, BC và TC bình thường/giảm." },
    { q: "Tiêu chuẩn nôn trong dấu hiệu cảnh báo?", a: "≥ 3 lần/1 giờ hoặc ≥ 4 lần/6 giờ." },
    { q: "Ngưỡng men gan: cảnh báo vs nặng?", a: "Cảnh báo AST/ALT ≥ 400 U/L; nặng ≥ 1000 U/L." },
    { q: "Dấu hiệu XH nặng liên quan dịch truyền?", a: "Hct giảm nhanh khi bù dịch chống sốc; sốc không cải thiện sau 40–60 mL/kg; Hct thấp khi vào sốc." },
    { q: "Suy tạng trong SXHD nặng?", a: "Gan AST/ALT ≥ 1000; RL tri giác, co giật, TK khu trú; tổn thương thận cấp; viêm cơ tim, suy tim cấp." },
    { q: "5 dấu hiệu tiền sốc (WHO 1980)? [GT]", a: "Vật vã/li bì, đau bụng dữ dội, lạnh đầu chi, xung huyết da, đái ít." },
    { q: "Phân độ WHO cũ độ IV? [GT]", a: "Sốc sâu, HA không đo được, mạch không bắt được." },
    { q: "DEN-DUO phát hiện gì?", a: "Kháng nguyên NS1, kháng thể IgM, IgG." },
    { q: "Ngày 1–2 sốt nên làm xét nghiệm gì?", a: "NS1 (IgM thường chỉ dương từ ~ngày 5)." },
    { q: "IgG tăng sớm, rất cao, IgM thấp gợi ý?", a: "Tái nhiễm (nhiễm lần 2, typ khác)." },
    { q: "Điều trị nhóm A?", a: "Ngoại trú: hạ sốt khi ≥ 38,5 °C; không có điều trị đặc hiệu; ORS, vitamin C 1–2 g; tái khám hằng ngày; nhập viện khi có cảnh báo." },
    { q: "Thuốc hạ sốt được dùng và liều? [GT]", a: "Paracetamol đơn chất 10–15 mg/kg/4–6 giờ, ≤ 60 mg/kg/24 giờ; không aspirin, analgin, ibuprofen; không chườm đá." },
    { q: "Nhóm A đặc biệt cần nhập viện?", a: "Thai phụ, nhũ nhi, ≥ 60 tuổi, béo phì, bệnh mạn tính; sống một mình, nhà xa, gia đình không theo dõi được." },
    { q: "Chỉ định truyền dịch ở nhóm B?", a: "Nôn ói nhiều không uống được + Hct cao, hoặc + có dấu mất nước." },
    { q: "Phác đồ dịch nhóm B?", a: "RL/NaCl 6 mL/kg/h × 1–2 h → 3 × 2–4 h → 1,5 × 6–18 h → ngưng. Không ổn → sốc, CPT 10–15 mL/kg/h." },
    { q: "Liều dịch đầu trong sốc SXHD (người lớn)?", a: "RL/NaCl 0,9% 15 mL/kg/giờ × 1 giờ." },
    { q: "Sốc SXHD nặng (M = 0, HA = 0)?", a: "Thở oxy, bolus RL/NaCl 15 mL/kg/15 phút, rồi CPT 15 mL/kg/giờ × 1 giờ." },
    { q: "Nhánh cải thiện của sốc SXHD?", a: "15 × 1 h → 10 × 2 h → 6 × 2 h → 3 × 5–7 h → 1,5 × 12 h → ngưng (mL/kg/giờ)." },
    { q: "Không cải thiện, Hct tăng/không đổi?", a: "Còn thoát huyết tương → dung dịch cao phân tử 10–15 mL/kg/giờ × 1 giờ." },
    { q: "Không cải thiện, Hct giảm > 20% hoặc < 35%?", a: "Xuất huyết → HC lắng 5–10 mL/kg hoặc máu toàn phần 10–20 mL/kg trong 1–2 giờ." },
    { q: "Cải thiện LS nhưng Hct tăng dần?", a: "Theo dõi M, HA mỗi giờ, Hct, lactate; kiểm tra điều trị ACS; hội chẩn chuyên gia." },
    { q: "Oxy trong nhóm C?", a: "Sốc: O₂ 1–6 L/phút khi SpO₂ < 95%; suy hô hấp do tràn dịch: khi SpO₂ < 92%, NKQ thở máy, chọc tháo." },
    { q: "Chỉ định truyền tiểu cầu?", a: "> 50.000 không truyền; 5.000–50.000 chỉ khi XH nặng; < 5.000 truyền tuỳ trường hợp." },
    { q: "Tiêu chuẩn ra viện?", a: "Hết sốt ≥ 2 ngày, tỉnh, ăn được, M/HA bình thường, không khó thở, không XH, AST/ALT < 400, Hct bình thường, TC > 50.000." },
    { q: "Biện pháp diệt bọ gậy?", a: "1 lần/tuần: cọ rửa, đậy kín dụng cụ chứa nước, bình hoa, cống máng, loại vật phế thải, lật úp; thả cá." },
    { q: "Vì sao Dengvaxia bị treo?", a: "Người chưa từng nhiễm Dengue có nguy cơ bệnh nặng sau tiêm (Sanofi 11/2017)." },
    { q: "Vaccine Qdenga?", a: "Takeda; BYT cấp phép 15/05/2024; > 80% bảo vệ 4 typ; trẻ ≥ 4 tuổi; 2 mũi cách 3 tháng." }
  ],

  tn: [
    { c: "Nữ 25 tuổi sống ở TP.HCM, sốt cao đột ngột ngày 2, nhức đầu, đau cơ, nhức hai hố mắt, da xung huyết, dây thắt (+). Không đau bụng, không nôn. Hct 40% (bình thường của BN), TC 140.000/mm³.",
      q: "Chẩn đoán và hướng xử trí phù hợp?",
      o: [
        "SXH Dengue giai đoạn sốt, nhóm A: điều trị ngoại trú, tái khám mỗi ngày",
        "SXHD có dấu hiệu cảnh báo, nhóm B: nhập viện huyện để truyền dịch sớm",
        "SXHD nặng, nhóm C: nhập hồi sức vì dây thắt (+) báo hiệu sắp xuất huyết",
        "Sốt virus thông thường: không cần theo dõi Hct, tiểu cầu trong những ngày tới"
      ], a: 0,
      g: "Vùng dịch, sốt ≤ 7 ngày + ≥ 2 dấu hiệu (đau cơ, hố mắt, dây thắt +), không dấu cảnh báo, không cơ địa đặc biệt → nhóm A ngoại trú, tái khám hằng ngày." },

    { c: "BN SXHD ngày 2, sốt 39,5 °C, đau nhức nhiều. Người nhà hỏi có nên dùng ibuprofen cho hạ sốt nhanh và giảm đau tốt hơn paracetamol không.",
      q: "Tư vấn đúng?",
      o: [
        "Không: chỉ dùng paracetamol đơn chất ≤ 60 mg/kg/ngày, NSAID gây xuất huyết",
        "Có: ibuprofen hạ sốt mạnh hơn nên phù hợp khi sốt trên 39 °C kéo dài liên tục",
        "Có: phối hợp ibuprofen với paracetamol xen kẽ mỗi 3 giờ để kiểm soát sốt",
        "Không: chỉ nên chườm đá toàn thân, không dùng thuốc hạ sốt trong SXH Dengue"
      ], a: 0,
      g: "GT: chỉ dùng paracetamol đơn chất 10–15 mg/kg cách 4–6 giờ, ≤ 60 mg/kg/24 giờ; không aspirin, analgin, ibuprofen (xuất huyết, toan máu); không chườm đá." },

    { c: "Nam 30 tuổi SXHD ngày 4, vừa hết sốt nhưng mệt lừ đừ, đau bụng vùng gan liên tục, nôn 4 lần trong 6 giờ. Gan to 3 cm dưới bờ sườn. Mạch 96, HA 110/80 mmHg.",
      q: "Phân loại và xử trí theo BYT 2023?",
      o: [
        "SXHD có dấu hiệu cảnh báo (nhóm B): nhập viện, theo dõi huyết động, Hct",
        "SXH Dengue (nhóm A): đã hết sốt là bệnh đang hồi phục, điều trị ngoại trú",
        "SXHD nặng (nhóm C): gan to > 2 cm là tiêu chuẩn suy tạng cần hồi sức ngay",
        "Sốt Dengue cổ điển: không có xuất huyết nên chỉ cần dùng thuốc chống nôn"
      ], a: 0,
      g: "Ngày 3–7 là giai đoạn nguy hiểm, thường lúc hạ sốt. Lừ đừ, đau bụng vùng gan, nôn ≥ 4 lần/6 giờ, gan > 2 cm là dấu hiệu cảnh báo → nhóm B." },

    { c: "Nữ 22 tuổi SXHD ngày 5: Hct ngày 1 là 38%, nay 47%; TC giảm từ 120.000 xuống 45.000/mm³ trong 24 giờ. Tỉnh, mạch 90, HA 110/80 mmHg, uống được.",
      q: "Nhận định đúng?",
      o: [
        "Hct tăng > 20% kèm TC giảm nhanh là dấu cảnh báo, BN thuộc nhóm B",
        "TC < 50.000 là tiêu chuẩn SXHD nặng, cần truyền tiểu cầu dự phòng ngay",
        "Hct 47% vẫn trong giới hạn bình thường nên chưa có thoát huyết tương",
        "Huyết động ổn nên là nhóm A, cho về nhà uống ORS và tái khám sau 3 ngày"
      ], a: 0,
      g: "Cô đặc máu khi Hct tăng > 20% so với ban đầu (38 → 47 = +24%). Hct tăng kèm TC giảm nhanh là dấu hiệu cảnh báo. TC 5.000–50.000 không xuất huyết → không truyền." },

    { c: "BN SXHD có dấu hiệu cảnh báo nhập viện huyện, nôn liên tục không uống được, môi khô, Hct tăng cao; mạch 100, HA 110/90 mmHg, chưa sốc. Cân nặng 60 kg.",
      q: "Y lệnh dịch truyền khởi đầu đúng?",
      o: [
        "Ringer lactat hoặc NaCl 0,9% 6 mL/kg/giờ (360 mL/giờ) trong 1–2 giờ đầu",
        "Ringer lactat bolus 15 mL/kg trong 15 phút như phác đồ sốc SXHD nặng",
        "Dung dịch cao phân tử 10–15 mL/kg/giờ ngay từ đầu để chống thoát huyết tương",
        "Glucose 5% 1,5 mL/kg/giờ duy trì trong 24 giờ, kết hợp uống ORS tại giường"
      ], a: 0,
      g: "Nhóm B có chỉ định truyền (nôn nhiều không uống được + Hct cao): RL/NaCl 6 mL/kg/giờ × 1–2 giờ → 3 × 2–4 giờ → 1,5 × 6–18 giờ." },

    { c: "BN nhóm B đang truyền RL 3 mL/kg/giờ, lâm sàng ổn định 4 giờ, mạch 88, HA 120/80 mmHg, Hct giảm dần.",
      q: "Bước tiếp theo theo Phụ lục 6?",
      o: [
        "Giảm còn 1,5 mL/kg/giờ trong 6–18 giờ, nếu ổn định thì ngưng dịch truyền",
        "Ngưng ngay dịch truyền vì huyết động đã ổn định ngay sau 4 giờ đầu tiên",
        "Tăng lên 6 mL/kg/giờ để phòng thoát huyết tương tái diễn ở giai đoạn sau",
        "Chuyển sang dung dịch cao phân tử 10 mL/kg/giờ trong 1 giờ để duy trì"
      ], a: 0,
      g: "Phụ lục 6: 6 mL/kg/giờ × 1–2 giờ → 3 × 2–4 giờ → 1,5 × 6–18 giờ → ngưng khi ổn định. Không ổn → chống sốc." },

    { c: "Nam 35 tuổi, 60 kg, SXHD ngày 5: vật vã, chi lạnh, mạch 120 nhẹ, HA 100/85 mmHg (kẹt), Hct 52%.",
      q: "Xử trí dịch ban đầu theo Phụ lục 16.1?",
      o: [
        "Thở oxy, RL/NaCl 0,9% 15 mL/kg/giờ × 1 giờ (900 mL), rồi đánh giá LS và Hct",
        "Bolus RL 15 mL/kg trong 15 phút vì đây là sốc nặng, mạch và HA không đo được",
        "Truyền ngay hồng cầu lắng 10 mL/kg vì Hct cao chứng tỏ có xuất huyết nội tạng",
        "RL 6 mL/kg/giờ × 1–2 giờ như SXHD có dấu hiệu cảnh báo vì HA tâm thu còn 100"
      ], a: 0,
      g: "Sốc SXHD (HA kẹt, chi lạnh, mạch nhanh): thở oxy + RL/NaCl 15 mL/kg/giờ × 1 giờ. Bolus 15 mL/kg/15 phút dành cho sốc nặng (M = 0, HA = 0)." },

    { c: "Nữ 28 tuổi SXHD ngày 4, nhập viện mạch không bắt được, HA không đo được, chi lạnh tím.",
      q: "Xử trí đúng theo Phụ lục 16.2?",
      o: [
        "Thở oxy, bolus RL/NaCl 15 mL/kg/15 phút, rồi CPT 15 mL/kg/giờ × 1 giờ",
        "RL 15 mL/kg/giờ × 1 giờ rồi đánh giá như sốc SXHD thông thường ở người lớn",
        "Dopamin truyền tĩnh mạch ngay trước khi bù dịch vì HA không đo được",
        "Truyền tiểu cầu và huyết tương tươi đông lạnh trước khi bắt đầu bù dịch"
      ], a: 0,
      g: "Sốc SXHD nặng (M = 0, HA = 0): thở oxy, bolus RL/NaCl 15 mL/kg trong 15 phút, sau đó CPT 15 mL/kg/giờ × 1 giờ, đánh giá LS và Hct." },

    { c: "BN sốc SXHD, đã truyền RL 15 mL/kg/giờ × 1 giờ. Mạch vẫn 125, HA 90/75 mmHg. Hct lúc vào sốc 50%, nay 49%.",
      q: "Bước tiếp theo?",
      o: [
        "Hct không đổi → còn thoát huyết tương: cao phân tử 10–15 mL/kg/giờ × 1 giờ",
        "Hct không đổi → nghĩ xuất huyết: truyền máu toàn phần 10–20 mL/kg ngay",
        "Hct không đổi → giảm RL xuống 10 mL/kg/giờ × 2 giờ theo nhánh cải thiện",
        "Hct không đổi → ngưng dịch, dùng lợi tiểu vì nguy cơ quá tải dịch rất cao"
      ], a: 0,
      g: "Không cải thiện + Hct tăng/không đổi/giảm < 20% Hct lúc vào sốc → thoát huyết tương tiếp diễn → CPT 10–15 mL/kg/giờ × 1 giờ." },

    { c: "BN sốc SXHD, đã truyền 50 mL/kg dịch, vẫn mạch nhanh nhỏ, HA kẹt. Hct lúc vào sốc 48%, nay 33%. Không thấy chảy máu ra ngoài.",
      q: "Nhận định và xử trí?",
      o: [
        "Hct giảm > 20% và < 35% → xuất huyết nội: HC lắng 5–10 mL/kg trong 1–2 giờ",
        "Hct giảm là dấu hiệu hồi phục → giảm tốc độ dịch xuống 3 mL/kg/giờ và theo dõi",
        "Hct giảm do pha loãng dịch truyền → tiếp tục cao phân tử 15 mL/kg/giờ × 2 giờ",
        "Hct giảm do quá tải dịch → ngưng dịch, dùng furosemid tĩnh mạch và thở oxy"
      ], a: 0,
      g: "Không cải thiện + Hct giảm > 20% hoặc < 35% → xuất huyết: HC lắng 5–10 mL/kg hoặc máu toàn phần 10–20 mL/kg trong 1–2 giờ. Sốc không cải thiện sau 40–60 mL/kg cũng là tiêu chuẩn XH nặng." },

    { c: "BN SXHD ngày 6 vào viện trong tình trạng sốc, Hct ngay lúc vào sốc chỉ 34%, nôn ra máu đen ít.",
      q: "Phân loại mức độ và lý do?",
      o: [
        "SXHD nặng do xuất huyết nặng: Hct thấp khi vào sốc gợi ý mất máu đáng kể",
        "SXHD có dấu hiệu cảnh báo: chỉ có xuất huyết niêm mạc, Hct chưa tăng cao",
        "SXHD nặng do suy tạng: Hct thấp chứng tỏ suy tủy xương không tạo hồng cầu",
        "SXH Dengue nhóm A: Hct không tăng nên chưa có thoát huyết tương, ổn định"
      ], a: 0,
      g: "Xuất huyết nặng gồm: XH nhiều + huyết động không ổn; Hct giảm nhanh khi bù dịch; sốc không cải thiện sau 40–60 mL/kg; Hct thấp khi vào sốc; toan chuyển hoá kéo dài." },

    { c: "Nam 45 tuổi SXHD ngày 6: lơ mơ, vàng da, AST 2.400 U/L, ALT 1.800 U/L, huyết động tạm ổn, Hct 45%.",
      q: "Phân loại theo BYT 2023?",
      o: [
        "SXHD nặng do suy tạng: AST/ALT ≥ 1000 U/L và rối loạn tri giác, nhóm C",
        "SXHD có dấu hiệu cảnh báo: AST/ALT ≥ 400 U/L, điều trị tại BV quận/huyện",
        "SXH Dengue nhóm A: huyết động ổn, men gan tăng là biến đổi thường gặp",
        "Viêm gan virus cấp phối hợp: men gan > 1000 loại trừ tổn thương do Dengue"
      ], a: 0,
      g: "Ngưỡng: AST/ALT ≥ 400 U/L là cảnh báo; ≥ 1000 U/L là suy gan (SXHD nặng). Rối loạn tri giác cũng là suy tạng thần kinh → nhóm C hồi sức." },

    { c: "Nữ 30 tuổi mang thai 28 tuần, SXHD ngày 2, sốt, đau cơ, không có dấu hiệu cảnh báo, huyết động ổn, TC 150.000/mm³.",
      q: "Hướng xử trí đúng?",
      o: [
        "Nhập viện theo dõi dù chưa có dấu cảnh báo vì thai phụ là nhóm A đặc biệt",
        "Điều trị ngoại trú như nhóm A thông thường vì chưa có dấu hiệu cảnh báo nào",
        "Truyền dịch ngay 6 mL/kg/giờ để phòng sốc vì thai phụ dễ thoát huyết tương",
        "Chỉ định chấm dứt thai kỳ sớm để tránh xuất huyết nặng ở giai đoạn nguy hiểm"
      ], a: 0,
      g: "Nhóm A đặc biệt nên nhập viện: phụ nữ có thai, nhũ nhi, ≥ 60 tuổi, béo phì, bệnh mạn tính; sống một mình, nhà xa, gia đình không theo dõi sát." },

    { c: "Ông 72 tuổi sống một mình ở xã miền núi cách bệnh viện 40 km, SXHD ngày 3, chưa có dấu hiệu cảnh báo.",
      q: "Quyết định phù hợp?",
      o: [
        "Cho nhập viện theo dõi vì cao tuổi, sống một mình và ở xa cơ sở y tế",
        "Cho về nhà, dặn tự theo dõi và chỉ quay lại khi có xuất huyết rõ ràng",
        "Cho về nhà vì ngày 3 là giai đoạn hồi phục, nguy cơ biến chứng đã giảm",
        "Truyền dịch tại trạm xã 1,5 mL/kg/giờ trong 12 giờ rồi cho về nhà ngay"
      ], a: 0,
      g: "Người ≥ 60 tuổi, sống một mình, nhà quá xa cơ sở y tế đều thuộc “nhóm A đặc biệt” cần nhập viện. Ngày 3–7 là giai đoạn nguy hiểm." },

    { c: "BN SXHD ngày 5, không chảy máu, TC 18.000/µL, huyết động ổn. Người nhà đề nghị truyền tiểu cầu “cho an toàn”.",
      q: "Quyết định đúng?",
      o: [
        "Không truyền: TC 5.000–50.000 không xuất huyết thì không chỉ định truyền",
        "Truyền ngay: mọi trường hợp TC < 20.000 đều cần truyền để phòng xuất huyết",
        "Truyền ngay: TC < 50.000 là chỉ định tuyệt đối truyền tiểu cầu trong SXHD",
        "Truyền huyết tương thay tiểu cầu vì huyết tương vừa bù dịch vừa cầm máu"
      ], a: 0,
      g: "Truyền TC: > 50.000 không truyền; 5.000–50.000: không XH → không, XH nặng → truyền; < 5.000: truyền tuỳ trường hợp." },

    { c: "BN SXHD ngày 1, sốt cao 39 °C, cần xác định chẩn đoán căn nguyên nhanh tại phòng khám.",
      q: "Xét nghiệm có giá trị nhất ở thời điểm này?",
      o: [
        "Kháng nguyên NS1 vì dương tính sớm từ ngày đầu khi virus còn trong máu",
        "Kháng thể IgM vì luôn xuất hiện từ ngày đầu tiên sau khi bắt đầu sốt",
        "Kháng thể IgG vì là dấu ấn đặc hiệu nhất cho nhiễm Dengue lần đầu",
        "Phản ứng HI một lần duy nhất vì đủ khẳng định chẩn đoán ngay hôm nay"
      ], a: 0,
      g: "NS1 dương tính từ ngày đầu (giai đoạn virus máu); IgM xuất hiện ~ngày 5; IgG muộn (lần 1) hoặc sớm, cao (tái nhiễm). HI cần 2 mẫu cách 7–14 ngày." },

    { c: "Nữ 20 tuổi từng mắc SXHD 3 năm trước. Lần này SXHD ngày 6: DEN-DUO NS1 (−), IgM dương yếu, IgG dương mạnh.",
      q: "Diễn giải phù hợp?",
      o: [
        "Tái nhiễm typ khác: IgG tăng sớm, cao, IgM thấp, nguy cơ bệnh nặng hơn",
        "Nhiễm lần đầu: IgG luôn cao hơn IgM ở ngày 6 của nhiễm Dengue tiên phát",
        "Nhiễm lại cùng typ cũ: vì miễn dịch với typ đã nhiễm chỉ tồn tại 6 tháng",
        "Không phải Dengue: NS1 âm tính ở ngày 6 đã loại trừ chẩn đoán Dengue"
      ], a: 0,
      g: "Tái nhiễm: IgG tăng sớm, rất cao; IgM thấp/không thấy. Miễn dịch bền vững với typ đã nhiễm (không mắc lại cùng typ); chéo một phần ~6 tháng với typ khác. NS1 giảm sau ngày 5–7." },

    { c: "BN SXHD ngày 8: hết sốt 2 ngày, ăn ngon, tiểu nhiều, nổi ban ngứa ở chi; đang truyền dịch duy trì. Xuất hiện khó thở, ran ẩm đáy phổi, Hct 34%.",
      q: "Nhận định và xử trí?",
      o: [
        "Giai đoạn hồi phục, quá tải dịch do tái hấp thu: ngưng dịch, theo dõi",
        "Sốc tái phát do thoát huyết tương: tăng tốc độ dịch lên 10 mL/kg/giờ ngay",
        "Xuất huyết phổi do giảm tiểu cầu: truyền tiểu cầu và hồng cầu lắng khẩn",
        "Viêm phổi bội nhiễm do thở máy: dùng kháng sinh phổ rộng, tăng dịch truyền"
      ], a: 0,
      g: "Giai đoạn hồi phục: hết sốt, thèm ăn, tiểu nhiều, ban hồi phục/ngứa; dịch được tái hấp thu → nguy cơ quá tải dịch, Hct có thể thấp hơn bình thường." },

    { c: "BN SXHD ngày 7 nằm viện: hết sốt 1 ngày, ăn uống được, M và HA ổn, AST 320 U/L, Hct bình thường, TC 62.000/mm³. Xin về.",
      q: "Đánh giá tiêu chuẩn ra viện?",
      o: [
        "Chưa đủ: cần hết sốt ít nhất 2 ngày, các tiêu chí còn lại đều đã đạt",
        "Đủ: AST < 400, TC > 50.000, Hct bình thường nên có thể ra viện ngay hôm nay",
        "Chưa đủ: TC phải > 100.000/mm³ và AST phải trở về dưới 40 U/L mới ra viện",
        "Đủ: chỉ cần huyết động ổn định là đã có thể cho BN ra viện an toàn được rồi"
      ], a: 0,
      g: "Ra viện: hết sốt ≥ 2 ngày, tỉnh, ăn được, M/HA bình thường, không khó thở/xuất huyết, AST/ALT < 400, Hct bình thường, TC > 50 × 10⁹/L." },

    { c: "Hội chẩn ca SXHD nặng: tràn dịch màng phổi 2 bên lượng nhiều, thở nhanh 32 lần/phút, SpO₂ 90% khí trời; huyết động ổn.",
      q: "Xử trí hô hấp phù hợp?",
      o: [
        "Thở oxy 1–6 L/phút vì SpO₂ < 92%; không đáp ứng: NKQ, thở máy, chọc tháo",
        "Không cần oxy vì ngưỡng thở oxy trong suy hô hấp do tràn dịch là SpO₂ < 85%",
        "Chọc tháo toàn bộ dịch màng phổi ngay hai bên trước khi cho BN thở oxy",
        "Tăng tốc độ dịch truyền để bù lượng dịch đã thoát vào khoang màng phổi"
      ], a: 0,
      g: "Nhóm C – suy hô hấp do tràn dịch: thở O₂ 1–6 L/phút khi SpO₂ < 92%, NKQ thở máy, chọc tháo dịch. Sốc: O₂ khi SpO₂ < 95%." },

    { c: "Trạm y tế phường tổ chức chiến dịch phòng SXHD trước mùa mưa. Một người dân cho rằng chỉ cần phun thuốc diệt muỗi buổi tối là đủ.",
      q: "Tư vấn phù hợp nhất?",
      o: [
        "Diệt bọ gậy hằng tuần (đậy, cọ rửa, lật úp dụng cụ) và tránh muỗi đốt ban ngày",
        "Phun thuốc buổi tối là đủ vì muỗi Aedes chủ yếu đốt người vào ban đêm khi ngủ",
        "Chỉ cần tiêm vaccine cho toàn dân vì vaccine Dengue hiện bảo vệ hoàn toàn 100%",
        "Chỉ cần ngủ màn ban đêm vì muỗi vằn đẻ trứng ở nước bẩn, cống rãnh ngoài trời"
      ], a: 0,
      g: "Aedes đốt ban ngày (sáng sớm, chiều muộn), đẻ ở nước trong sạch, đậu chỗ tối trong nhà. “Không có muỗi = không có SXH”: loại bỏ nơi sinh sản 1 lần/tuần." },

    { c: "Một phụ huynh hỏi về vaccine SXH Dengue cho con 3 tuổi và cho bản thân chưa từng mắc SXH.",
      q: "Thông tin đúng theo bài?",
      o: [
        "Qdenga cho trẻ từ 4 tuổi, 2 mũi cách 3 tháng, bảo vệ > 80% với 4 typ",
        "Qdenga dùng cho trẻ từ 6 tháng tuổi, 1 mũi duy nhất, bảo vệ suốt đời",
        "Dengvaxia an toàn nhất cho người chưa từng nhiễm Dengue, nên ưu tiên tiêm",
        "Hiện chưa có vaccine nào được Bộ Y tế cấp phép phòng SXH Dengue ở nước ta"
      ], a: 0,
      g: "Qdenga (Takeda) được BYT cấp phép 15/05/2024: > 80% bảo vệ 4 typ, trẻ ≥ 4 tuổi, 2 mũi cách 3 tháng. Dengvaxia: nguy cơ bệnh nặng ở người chưa từng nhiễm." }
  ]
});
