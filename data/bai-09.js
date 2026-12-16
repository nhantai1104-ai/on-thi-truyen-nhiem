/* ============================================================
   BÀI 9 – BỆNH BẠCH HẦU (giáo trình: Bài 10)
   Nguồn chính: slide ThS.BS. Đoàn Ngọc Tú (39 slide)
   Bổ sung: Giáo trình Truyền nhiễm ĐH KTYD Đà Nẵng 2020, tr. 58–62
   [GT] = ý lấy từ giáo trình · [!] = slide và giáo trình khác nhau
   ============================================================ */
addLesson({
  id: "bai-09",
  so: 9,
  ten: "Bệnh bạch hầu",
  nguon: "Slide (39 slide) + Giáo trình tr. 58–62",
  mucTieu: [
    "Trình bày được nguyên nhân, đường lây, triệu chứng lâm sàng và biến chứng của bệnh bạch hầu.",
    "Phân tích được chẩn đoán xác định và chẩn đoán phân biệt bệnh bạch hầu.",
    "Phân tích được điều trị và phương pháp phòng bệnh bạch hầu."
  ],

  phan: [
    {
      h: "1. Đại cương",
      blocks: [
        { t: "list", items: [
          "Bệnh truyền nhiễm **cấp tính**, lây theo ==đường hô hấp==, do **trực khuẩn bạch hầu** gây nên.",
          { x: "Đặc điểm lâm sàng:", sub: [
            "Quá trình **viêm niêm mạc với màng giả**",
            "Biểu hiện **nhiễm độc nặng**",
            "==Tổn thương hệ thần kinh và tim mạch=="
          ]}
        ]},
        { t: "timeline", title: "Lịch sử [GT]", items: [
          { k: "TK I", v: "Mô tả lần đầu (A. Kapdokiski)." },
          { k: "1826", v: "**Bretonneau** chứng minh bạch hầu là một bệnh." },
          { k: "1846", v: "**Trousseau** đặt tên bệnh là **Diphtheria** (vụ dịch Paris)." },
          { k: "1883–84", v: "**Klebs** phát hiện trực khuẩn (GT ghi 1833); **Loeffler** phân lập chủng tinh khiết (1884)." },
          { k: "1888", v: "Xác định được **độc tố** của trực khuẩn bạch hầu." }
        ]},
        { t: "list", title: "Dịch tễ hiện nay (slide)", items: [
          "Thế giới: số ca **giảm mạnh** từ 1980 nhờ tăng độ phủ DTP3; năm 2016 còn **7.097 ca**.",
          "Gần đây **tái bùng phát**: ~13.000 ca (2021) → **24.780 ca (2023)**; châu Phi 2025: **20.412 ca nghi nhiễm** (đầu năm – T11/2025).",
          "Tỷ lệ tử vong trung bình **6,1%** (so với 3,5% giai đoạn 2023–2024); có nơi rất cao (Guinea 2025: **25,8%**).",
          "Nguyên nhân cốt lõi: **giảm tỷ lệ tiêm DTP3** (86% → 81%).",
          "**Việt Nam**: 2023 **12 ca**, đầu năm 2024 **6 ca** (1 tử vong); ổ dịch nổi bật **Hà Giang, Kỳ Sơn – Nghệ An, Hiệp Hoà – Bắc Giang**; tỷ lệ tử vong ~**16,7%**.",
          "==Lỗ hổng miễn dịch==: nhóm **5–18 tuổi**, **< 30 tuổi**, **người lớn**; mũi nhắc lại **DTP4 < 70%**; phần lớn ca nặng và tử vong **do thiếu mũi nhắc lại**.",
          "Nguyên nhân gây dịch: **sau COVID-19**, **sự chủ quan trong tiêm chủng**."
        ]}
      ]
    },

    {
      h: "2. Mầm bệnh",
      blocks: [
        { t: "list", items: [
          "**Corynebacterium diphtheriae** (trực khuẩn **Klebs–Loeffler**).",
          "Sống **khá lâu ngoài môi trường**, ở nhiệt độ phòng, ==trong màng giả đã khô== hoặc dính vào quần áo, đồ dùng…",
          "**Trong sữa sống được 20 ngày**.",
          "Chết ở **50 °C trong 6 phút**, **65 °C trong 2 phút**.",
          "Dưới ánh sáng tự nhiên sống được **vài ngày**."
        ]}
      ]
    },

    {
      h: "3. Dịch tễ học",
      blocks: [
        { t: "list", title: "Nguồn bệnh", items: [
          "==Người là nguồn bệnh duy nhất== (bệnh nhân và người mang khuẩn).",
          "**Bệnh nhân** là nguồn lây từ ==cuối thời kỳ nung bệnh== cho đến khi khỏi bệnh **2–3 tuần**, có khi hàng tháng, có trường hợp đến **64 tuần**.",
          "**Người mang khuẩn không triệu chứng** (==10–50% trong vụ dịch==) và **người mang khuẩn sau khi bị bệnh** → nguồn lây **rất nguy hiểm** do **khó kiểm soát**."
        ]},
        { t: "table", title: "Đường lây", head: ["Cách lây", "Phương thức"], rows: [
          ["**Chủ yếu – trực tiếp**", "Qua **đường hô hấp**: ho, hắt hơi, nói chuyện… – trực khuẩn có trong **dịch tiết mũi họng**"],
          ["**Gián tiếp**", "Qua **đồ dùng, quần áo, thức ăn**, nhất là ==sữa tươi nhiễm mầm bệnh=="]
        ]},
        { t: "list", title: "Cơ thể cảm thụ và miễn dịch", items: [
          "Dễ mắc: ==trẻ em dưới 15 tuổi==; chỉ số nhiễm bệnh **15–20%** ở trẻ chưa có miễn dịch.",
          "**Trẻ sơ sinh không mắc** nhờ **kháng thể thụ động từ mẹ**.",
          "Sau mắc bệnh có **miễn dịch bền vững**, nhưng ==tái phát 2–5%==. **Nhiễm khuẩn thể ẩn** cũng có miễn dịch như khi bị bệnh.",
          "Miễn dịch sau **tiêm giải độc tố** kéo dài nhưng ==giảm dần== → **không tiêm nhắc lại vẫn có thể mắc** (giải thích lỗ hổng miễn dịch ở thanh thiếu niên, người lớn)."
        ]}
      ]
    },

    {
      h: "4. Cơ chế bệnh sinh (tổng hợp để hiểu)",
      blocks: [
        { t: "note", kind: "gt", text: "Slide và giáo trình không có mục cơ chế riêng; sơ đồ dưới đây ghép các ý trong bài (màng giả, nhiễm độc, tim – thần kinh, SAD chỉ tác dụng với độc tố lưu hành) để dễ nhớ. Các ý “thêm để hiểu” là kiến thức nền, không có trong slide." },
        { t: "flow", title: "TỪ NIÊM MẠC → MÀNG GIẢ → ĐỘC TỐ VÀO MÁU → TIM, THẦN KINH", steps: [
          { h: "Trực khuẩn bám và nhân lên ở niêm mạc họng / thanh quản / mũi", d: ["Thêm để hiểu: VK **không xâm nhập sâu**, bệnh chủ yếu do **ngoại độc tố**"] },
          { h: "Độc tố gây hoại tử niêm mạc tại chỗ + xuất tiết fibrin", d: ["→ **MÀNG GIẢ** trắng xám, **bám chặt**, cạy ra **chảy máu**, **không tan trong nước**", "→ phù nề cổ (**cổ bạnh**), hạch cổ sưng"] },
          { h: "Màng giả lan xuống thanh quản", d: ["→ **chít hẹp đường thở**: khàn tiếng → khó thở → ngạt"] },
          { h: "Độc tố vào máu (lưu hành)", d: ["→ **nhiễm độc toàn thân nặng** dù **sốt nhẹ**", "→ ==SAD chỉ trung hoà được độc tố còn lưu hành trong máu== → phải dùng **sớm ngay khi nghi ngờ**"] },
          { h: "Độc tố gắn vào cơ quan đích", d: ["**Tim** → **viêm cơ tim** (hay gặp nhất, ngày 6–14)", "**Thần kinh** → liệt dây sọ (tuần 1–2), viêm đa dây thần kinh (tuần 4–6)", "**Thận** → protein niệu, trụ niệu"] }
        ]}
      ]
    },

    {
      h: "5. Lâm sàng",
      blocks: [
        { t: "table", title: "Phân chia thể lâm sàng", head: ["Tiêu chí", "Các thể"], rows: [
          ["**Vị trí** trực khuẩn xâm nhập", "**Họng**, **thanh quản**, **mũi**, nơi khác (da, kết mạc…)"],
          ["**Mức độ** (theo hội chứng nhiễm độc)", "**Nhẹ – vừa – nặng – ác tính** (GT: ác tính = độc tố)"]
        ]},
        { t: "list", title: "Bạch hầu họng – thể hay gặp nhất (40–70%)", items: [
          "**Nung bệnh**: thường **2–5 ngày**, có thể đến **10 ngày**.",
          { x: "**Toàn thân**:", sub: [
            "==Sốt nhẹ 37,5–38 °C nhưng mệt nhiều==",
            "Da xanh, mạch nhanh, kém ăn, bỏ bú, quấy khóc",
            "BC máu ngoại vi **tăng nhẹ**"
          ]},
          { x: "**Họng**:", sub: [
            "Viêm đỏ, hơi đau khi nuốt; **hai bên cổ phù nề làm cổ bạnh ra**; hạch cổ sưng nhẹ, hơi đau",
            "**Màng giả trên mặt amidan**: màu **trắng hay xám, ánh vàng**, nhiều bóng, **nổi gờ**",
            "==Bám chặt, hơi rắn, rất khó cạy, cạy ra thì chảy máu, cho vào nước không tan=="
          ]},
          "Điều trị kịp thời: màng giả **không lan**, **tan trong 3–4 ngày**.",
          { x: "**Thể khu trú**: màng giả **chỉ ở amidan**. **Thể lan toả**: màng giả lan **ra ngoài amidan** (cột trước, cột sau, vòm họng, thành sau họng, **lưỡi gà**…)." }
        ]},
        { t: "flow", title: "Bạch hầu thanh quản (20–30%) – 3 giai đoạn", steps: [
          { h: "Đa số THỨ PHÁT sau bạch hầu họng", d: ["Màng giả từ họng **lan xuống**"] },
          { h: "① Khàn tiếng", d: ["Giọng khàn, ==ho “ông ổng”==, sốt nhẹ, nhiễm độc toàn thân"] },
          { h: "② Khó thở", d: [
            "Thở khò khè, **thì thở vào có tiếng rít**, co kéo cơ hô hấp, **co rút trên và dưới ức**",
            "**Độ I**: khó thở **từng cơn**, tăng khi kích thích",
            "**Độ II**: khó thở **liên tục**, vật vã bứt rứt nhưng **còn tỉnh**",
            "**Độ III**: thở nhanh nông, **tím tái, lơ mơ, hôn mê**"
          ]},
          { h: "③ Ngạt thở và chết do chít hẹp thanh quản" }
        ]},
        { t: "list", title: "Bạch hầu mũi (4–10%)", items: [
          "Chảy dịch **trong hoặc lẫn máu, mủ**, thường ==một bên mũi==.",
          "**Ngoài lỗ mũi có loét và vết nứt**; bên trong lỗ mũi **có màng giả**.",
          "Hay gặp ở **trẻ em**."
        ]},
        { t: "list", title: "Bạch hầu ác tính", items: [
          "Thường do **bạch hầu họng** phát triển; diễn biến **rất nhanh, nặng**.",
          "**Toàn thân**: **sốt cao**, mạch nhanh, **HA giảm → truỵ tim mạch**, da xanh tái, mệt lả, **gan to**, nôn nhiều, **chảy máu cam, xuất huyết dưới da, tiêu hoá, tiết niệu**.",
          "**Tại chỗ**: giả mạc lan rộng ra vòm họng, thanh quản kèm **xuất huyết hoại tử** xung quanh; **hạch cổ sưng to, dính thành khối**; cổ sưng nề bạnh ra (==“cổ bò”==), phù nề có thể lan **đến xương đòn, xuống ngực**; **hơi thở hôi**.",
          "==Thường tử vong sau 24–48 giờ==, lâu nhất trong một tuần do biến chứng."
        ]}
      ]
    },

    {
      h: "6. Chẩn đoán",
      blocks: [
        { t: "table", title: "Chẩn đoán xác định", head: ["Căn cứ", "Nội dung"], rows: [
          ["**Lâm sàng**", "==Nhiễm độc toàn thân nặng, sốt nhẹ, tại chỗ có màng giả=="],
          ["**Cận lâm sàng**", "Tìm vi khuẩn bằng **nhuộm soi và nuôi cấy** (ngoáy họng/màng giả)"],
          ["**Dịch tễ**", "Hay gặp ở **trẻ nhỏ trong cùng lớp mẫu giáo, nhà trẻ, lớp học**"]
        ]},
        { t: "table", title: "Chẩn đoán phân biệt", head: ["Bệnh", "Điểm khác bạch hầu"], rows: [
          ["**Viêm họng do tụ cầu, liên cầu**", "Lớp màng phủ trắng nhưng ==mủn, dễ bóc, bóc không chảy máu, tan trong nước=="],
          ["**Viêm họng Plaut–Vincent**", "**Loét hoại tử một bên amidan**; nhiễm độc **nhẹ**; dịch họng có **B. fusiformis** và **Borrelia vincentii**"],
          ["Khác", "Tăng bạch cầu đơn nhân nhiễm khuẩn, giang mai, nấm **Candida**, **dị vật thanh quản**, áp xe thành sau họng, viêm thanh quản, co thắt thanh quản"]
        ]},
        { t: "note", kind: "tip", text: "Mẹo “màng giả bạch hầu” = **3 không – 2 có**: **không** dễ bóc, **không** tan trong nước, **không** mủn; **có** bám chặt, **có** chảy máu khi bóc." }
      ]
    },

    {
      h: "7. Biến chứng",
      blocks: [
        { t: "table", head: ["Biến chứng", "Thời điểm", "Biểu hiện"], rows: [
          ["**Viêm cơ tim**", "Sớm từ những ngày đầu, hoặc **muộn tuần 3–5** (đang hồi phục); ==thường gặp ngày 6–14==", "**Biến chứng hay gặp nhất**"],
          ["**Liệt dây thần kinh sọ** (sớm)", "**Tuần 1–2**", "Dây **III, IV, VI, VII, IX, X** → ==liệt màn khẩu cái== (nói giọng mũi, sặc), liệt cơ mắt, **liệt điều tiết**"],
          ["**Viêm đa dây thần kinh** (muộn)", "**Tuần 4–6**", "**Liệt mềm các chi**, liệt **cơ hoành, cơ liên sườn** → ==suy hô hấp=="],
          ["**Thận**", "—", "Protein niệu, trụ niệu, hồng cầu niệu"],
          ["Khác", "—", "**Bội nhiễm phổi**, **xuất huyết giảm tiểu cầu**"]
        ]},
        { t: "note", kind: "key", text: "Biến chứng có thể xuất hiện **khi bệnh đã hồi phục** (viêm cơ tim tuần 3–5, viêm đa dây thần kinh tuần 4–6) → ==theo dõi ngoại trú đủ 60–70 ngày==." }
      ]
    },

    {
      h: "8. Điều trị",
      blocks: [
        { t: "list", title: "Nguyên tắc (slide)", items: [
          "**Phát hiện sớm, cách ly** khi phát hiện ca bệnh.",
          "Dùng ==kháng độc tố (SAD) và kháng sinh ngay== (penicillin G, erythromycin, azithromycin) để ngăn biến chứng, giảm tử vong.",
          "Theo dõi, phát hiện sớm và xử lý kịp thời **biến chứng**.",
          "**Chăm sóc toàn diện**.",
          "[GT] Nghỉ ngơi tuyệt đối tại giường; chống bội nhiễm và tái phát; dinh dưỡng đầy đủ."
        ]},
        { t: "list", title: "Trung hoà độc tố – SAD (Serum Anti-Diphtheriae)", items: [
          "==Là biện pháp tốt nhất==.",
          "Dùng **sớm ngay từ khi nghi ngờ** (không chờ kết quả cấy) vì ==SAD chỉ tác dụng với độc tố còn lưu hành trong máu==.",
          "Sản xuất bằng **gây miễn dịch cho ngựa** → dễ dị ứng → **phải thử test nội bì hoặc test kết mạc** trước khi dùng.",
          "Liều ==phụ thuộc mức độ nặng, KHÔNG phụ thuộc tuổi và cân nặng==; test dương tính → **giải mẫn cảm (Besredka)**."
        ]},
        { t: "table", title: "Liều SAD", head: ["Thể bệnh", "Slide", "Giáo trình [GT]"], rows: [
          ["Họng hoặc thanh quản, **2 ngày đầu**", "**20.000–40.000 UI**", "20.000–40.000 đv (48 giờ đầu)"],
          ["**Mũi họng**", "**40.000–60.000 UI**", "40.000–60.000 đv"],
          ["**Ác tính**", "**80.000–100.000 UI**", "80.000–**120.000** đv (sau 3 ngày hoặc lan toả) [!]"]
        ]},
        { t: "list", items: [
          "Thể nặng: có thể **truyền TM**: pha toàn bộ SAD trong **250–500 ml NaCl 0,9%**, truyền **chậm 2–4 giờ**, theo dõi sát và sẵn sàng **cấp cứu phản vệ**."
        ]},
        { t: "flow", title: "Phương pháp Besredka", steps: [
          { h: "Tiêm 0,1 ml huyết thanh, đợi 15 phút" },
          { h: "Không phản ứng → tiêm thêm 0,25 ml, đợi 15 phút" },
          { h: "Không phản ứng → tiêm bắp hoặc TM phần còn lại" }
        ], note: "Nếu có biểu hiện nhạy cảm khi thử phản ứng → **không dùng toàn bộ liều**, giải mẫn cảm theo hướng dẫn Bộ Y tế." },
        { t: "table", title: "Kháng sinh (slide)", head: ["Thuốc", "Liều", "Thời gian"], rows: [
          ["**Penicillin G**", "**50.000–100.000 đv/kg/ngày** chia 2 lần, **tiêm bắp**", "**14 ngày** cho đến khi hết giả mạc"],
          ["**Erythromycin** uống", "Trẻ em **30–50 mg/kg/ngày**; người lớn **500 mg × 4 lần/ngày**", "**14 ngày**"],
          ["**Azithromycin**", "Trẻ em **10–12 mg/kg/ngày**; người lớn **500 mg/ngày**", "**14 ngày**"]
        ]},
        { t: "note", kind: "warn", text: "[!] Giáo trình: penicilin **25.000–50.000 UI/kg/ngày** (tiêm những ngày đầu, sau uống); kể thêm ampicilin, rifampicin, clindamycin, cephalosporin. Làm bài theo **slide**." },
        { t: "list", title: "Điều trị hỗ trợ, đề phòng và xử lý biến chứng", items: [
          "==Nghỉ ngơi tuyệt đối, tối thiểu 2–3 tuần== (phòng biến chứng tim).",
          "Trợ tim mạch, hô hấp, an thần.",
          "Dinh dưỡng đầy đủ, ăn nhẹ, dễ tiêu.",
          "**Viêm cơ tim**: ==prednisolon 1–1,5 mg/kg/24 giờ × 2 tuần== kèm lợi tiểu, trợ tim mạch.",
          "Theo dõi **khó thở thanh quản** để kịp thời ==mở khí quản==."
        ]},
        { t: "table", title: "Tiêu chuẩn ra viện", head: ["Slide", "Giáo trình [GT]"], rows: [
          ["Ổn định sau **2–3 tuần** điều trị", "Hết sốt, hết màng giả, lên cân, lại sức"],
          ["**Soi cấy kiểm tra 2 lần âm tính**, không biến chứng", "Hết biến chứng (nhất là tim mạch); **ngoáy họng cấy âm tính 2 lần, cách nhau ≥ 7 ngày**"],
          ["==Phải tiêm phòng bạch hầu sau khi xuất viện== (vì có thể tái phát 2–5%)", "—"],
          ["Theo dõi ngoại trú **đủ 60–70 ngày**", "—"]
        ]}
      ]
    },

    {
      h: "9. Phòng bệnh",
      blocks: [
        { t: "list", title: "Không đặc hiệu", items: [
          "**Phát hiện sớm, cách ly** BN nghi ngờ, điều trị sớm; buồng bệnh **khử trùng hằng ngày và lần cuối**.",
          "**Người tiếp xúc**: theo dõi, ==cấy nhầy họng==.",
          "**Người mang khuẩn**: ==uống erythromycin 7–10 ngày==."
        ]},
        { t: "table", title: "Phòng bệnh đặc hiệu – lịch tiêm (QĐ 3593/QĐ-BYT 2020)", head: ["Đối tượng", "Lịch"], rows: [
          ["**Trẻ < 1 tuổi** – 3 mũi cơ bản (vaccine **5 trong 1** hoặc **6 trong 1**, thành phần bạch hầu nguyên liều)", "Mũi 1: **2 tháng** · Mũi 2: **3 tháng** · Mũi 3: **4 tháng**"],
          ["Trẻ < 1 tuổi – **3 mũi nhắc**", "Mũi 4: **18–24 tháng** (nguyên liều) · Mũi 5: **4–7 tuổi** (giảm liều) · Mũi 6: **9–15 tuổi** (giảm liều)"],
          ["**Trẻ > 1 tuổi và người lớn** – 3 mũi cơ bản", "Mũi 1: **càng sớm càng tốt** · Mũi 2: cách mũi 1 **≥ 4 tuần** · Mũi 3: cách mũi 2 **≥ 6 tháng**"],
          ["Trẻ > 1 tuổi và người lớn – nhắc lại", "**2 mũi**, các mũi nhắc cách nhau **≥ 1 năm**"]
        ]},
        { t: "list", items: [
          "Vaccine **giải độc tố bạch hầu** thường phối hợp với **ho gà, uốn ván** (DTP); các chế phẩm trên slide: Boostrix, Hexaxim, Infanrix…"
        ]}
      ]
    }
  ],

  tam2: [
    { h: "Bản chất bệnh", d: [
      "**C. diphtheriae** (Klebs–Loeffler); lây **hô hấp** (trực tiếp) + gián tiếp qua **đồ dùng, sữa tươi**",
      "**Màng giả** + **nhiễm độc nặng** + **tim, thần kinh**",
      "Sống lâu trong **màng giả khô**, sữa 20 ngày; chết 50 °C/6 phút, 65 °C/2 phút"
    ]},
    { h: "Nguồn bệnh – cảm thụ", d: [
      "**Người duy nhất**; BN lây từ **cuối ủ bệnh → 2–3 tuần sau khỏi** (có khi 64 tuần)",
      "**Người mang khuẩn 10–50%** trong vụ dịch – khó kiểm soát",
      "Trẻ **< 15 tuổi**; sơ sinh có KT mẹ; tái phát **2–5%**; miễn dịch vaccine **giảm dần** → **phải nhắc lại**"
    ]},
    { h: "Bạch hầu họng (40–70%)", d: [
      "Ủ bệnh **2–5 ngày** (≤ 10)",
      "**Sốt nhẹ nhưng mệt nhiều**, da xanh, cổ bạnh",
      "Màng giả trắng xám, **bám chặt, cạy chảy máu, không tan trong nước**",
      "Điều trị kịp: tan **3–4 ngày**"
    ]},
    { h: "Thanh quản – mũi – ác tính", d: [
      "Thanh quản (20–30%, thứ phát): **khàn tiếng (ho ông ổng) → khó thở (độ I–III) → ngạt**",
      "Mũi (4–10%): dịch máu mủ **một bên**, loét lỗ mũi",
      "**Ác tính**: sốt cao, truỵ mạch, xuất huyết, **cổ bạnh lan xương đòn**, hạch dính khối, **chết 24–48 giờ**"
    ]},
    { h: "Biến chứng – mốc thời gian", d: [
      "**Viêm cơ tim** – hay gặp nhất, **ngày 6–14** (có thể tuần 3–5)",
      "**Liệt dây sọ tuần 1–2**: liệt màn khẩu cái, cơ mắt, điều tiết",
      "**Viêm đa dây TK tuần 4–6**: liệt chi, cơ hoành → suy hô hấp",
      "Thận, bội nhiễm phổi, xuất huyết giảm tiểu cầu"
    ]},
    { h: "Chẩn đoán & phân biệt", d: [
      "**Nhiễm độc nặng + sốt nhẹ + màng giả** + soi cấy + dịch tễ (lớp học, nhà trẻ)",
      "Tụ/liên cầu: màng **mủn, dễ bóc, không chảy máu, tan trong nước**",
      "Plaut–Vincent: **loét hoại tử một bên**, nhiễm độc nhẹ"
    ]},
    { h: "SAD – điểm thi", d: [
      "**Biện pháp tốt nhất**, dùng **ngay khi nghi ngờ** – chỉ trung hoà độc tố **lưu hành**",
      "Liều theo **mức độ nặng**, **không theo tuổi/cân nặng**",
      "Họng/thanh quản 2 ngày đầu **20–40 nghìn** · mũi họng **40–60 nghìn** · ác tính **80–100 nghìn UI**",
      "Huyết thanh ngựa → **test nội bì/kết mạc**; dương tính → **Besredka (0,1 → 0,25 ml → còn lại, cách 15 phút)**"
    ]},
    { h: "Kháng sinh – hỗ trợ – ra viện", d: [
      "**Penicillin G 50–100 nghìn đv/kg/ngày** chia 2 × 14 ngày · **Erythromycin** · **Azithromycin** – 14 ngày",
      "**Nghỉ tuyệt đối ≥ 2–3 tuần**; viêm cơ tim: **prednisolon 1–1,5 mg/kg × 2 tuần**; khó thở thanh quản → **mở khí quản**",
      "Ra viện: ổn định 2–3 tuần, **cấy 2 lần âm tính**, **tiêm phòng sau xuất viện**, theo dõi **60–70 ngày**"
    ]},
    { h: "Phòng bệnh", d: [
      "Tiếp xúc: **cấy nhầy họng**; mang khuẩn: **erythromycin 7–10 ngày**",
      "Trẻ < 1 tuổi: **2 – 3 – 4 tháng**; nhắc **18–24 tháng, 4–7 tuổi, 9–15 tuổi**",
      "> 1 tuổi/người lớn: mũi 2 cách **≥ 4 tuần**, mũi 3 cách **≥ 6 tháng**; nhắc **2 mũi cách ≥ 1 năm**"
    ]}
  ],

  the: [
    { q: "Định nghĩa bệnh bạch hầu?", a: "Bệnh truyền nhiễm cấp tính lây đường hô hấp do trực khuẩn bạch hầu; viêm niêm mạc có màng giả, nhiễm độc nặng, tổn thương thần kinh và tim mạch." },
    { q: "Tác nhân gây bạch hầu?", a: "Corynebacterium diphtheriae (trực khuẩn Klebs–Loeffler)." },
    { q: "Sức sống của trực khuẩn bạch hầu?", a: "Sống lâu ở nhiệt độ phòng, trong màng giả khô, đồ dùng; trong sữa 20 ngày; chết ở 50 °C/6 phút, 65 °C/2 phút; ánh sáng tự nhiên vài ngày." },
    { q: "Nguồn bệnh bạch hầu?", a: "Người là nguồn bệnh duy nhất: bệnh nhân và người mang khuẩn." },
    { q: "Bệnh nhân bạch hầu lây trong thời gian nào?", a: "Từ cuối thời kỳ nung bệnh đến khi khỏi bệnh 2–3 tuần, có khi hàng tháng, có trường hợp đến 64 tuần." },
    { q: "Tỷ lệ người mang khuẩn trong vụ dịch? Vì sao nguy hiểm?", a: "10–50%; không triệu chứng nên khó kiểm soát." },
    { q: "Đường lây bạch hầu?", a: "Chủ yếu qua hô hấp (ho, hắt hơi, nói chuyện); gián tiếp qua đồ dùng, quần áo, thức ăn, nhất là sữa tươi." },
    { q: "Lứa tuổi dễ mắc và vì sao trẻ sơ sinh ít mắc?", a: "Trẻ < 15 tuổi (chỉ số nhiễm 15–20% ở trẻ chưa có miễn dịch); sơ sinh có kháng thể thụ động từ mẹ." },
    { q: "Miễn dịch sau mắc bạch hầu và sau tiêm vaccine?", a: "Sau mắc bền vững nhưng tái phát 2–5%; sau tiêm giải độc tố kéo dài nhưng giảm dần → không nhắc lại vẫn có thể mắc." },
    { q: "Phân chia thể lâm sàng bạch hầu?", a: "Theo vị trí: họng, thanh quản, mũi, nơi khác. Theo mức độ nhiễm độc: nhẹ, vừa, nặng, ác tính." },
    { q: "Thể bạch hầu hay gặp nhất?", a: "Bạch hầu họng, 40–70%." },
    { q: "Thời gian nung bệnh bạch hầu họng?", a: "Thường 2–5 ngày, có thể đến 10 ngày." },
    { q: "Toàn thân trong bạch hầu họng?", a: "Sốt nhẹ 37,5–38 °C nhưng mệt nhiều, da xanh, mạch nhanh, kém ăn, bỏ bú, quấy khóc; BC tăng nhẹ." },
    { q: "Đặc điểm màng giả bạch hầu?", a: "Trắng hay xám ánh vàng, nhiều bóng, nổi gờ, bám chặt, hơi rắn, khó cạy, cạy ra chảy máu, cho vào nước không tan." },
    { q: "Màng giả tan sau bao lâu nếu điều trị kịp thời?", a: "3–4 ngày, không lan ra xung quanh." },
    { q: "Bạch hầu họng thể khu trú và lan toả?", a: "Khu trú: màng giả chỉ ở amidan. Lan toả: lan ra cột trước, cột sau, vòm họng, thành sau họng, lưỡi gà." },
    { q: "Tỷ lệ và nguồn gốc bạch hầu thanh quản?", a: "20–30%; đa số thứ phát sau bạch hầu họng do màng giả lan xuống." },
    { q: "3 giai đoạn bạch hầu thanh quản?", a: "Khàn tiếng (ho ông ổng) → khó thở → ngạt thở và chết do chít hẹp thanh quản." },
    { q: "3 độ khó thở thanh quản?", a: "Độ I: từng cơn, tăng khi kích thích; Độ II: liên tục, vật vã nhưng còn tỉnh; Độ III: thở nhanh nông, tím tái, lơ mơ, hôn mê." },
    { q: "Bạch hầu mũi?", a: "4–10%, hay ở trẻ em; chảy dịch trong hoặc máu mủ một bên, loét và nứt lỗ mũi, màng giả trong lỗ mũi." },
    { q: "Bạch hầu ác tính – toàn thân?", a: "Sốt cao, mạch nhanh, HA giảm → truỵ mạch, da xanh tái, gan to, nôn nhiều, chảy máu cam, xuất huyết dưới da, tiêu hoá, tiết niệu." },
    { q: "Bạch hầu ác tính – tại chỗ và tiên lượng?", a: "Giả mạc lan rộng kèm xuất huyết hoại tử, hạch cổ dính khối, cổ bạnh phù lan xương đòn, hơi thở hôi; tử vong sau 24–48 giờ, lâu nhất 1 tuần." },
    { q: "Chẩn đoán xác định bạch hầu?", a: "Lâm sàng: nhiễm độc nặng, sốt nhẹ, màng giả; cận lâm sàng: nhuộm soi, nuôi cấy; dịch tễ: trẻ cùng lớp, nhà trẻ." },
    { q: "Phân biệt bạch hầu với viêm họng tụ cầu, liên cầu?", a: "Màng phủ trắng nhưng mủn, dễ bóc, bóc không chảy máu, tan trong nước." },
    { q: "Viêm họng Plaut–Vincent?", a: "Loét hoại tử một bên amidan, nhiễm độc nhẹ, dịch họng có B. fusiformis và Borrelia vincentii." },
    { q: "Biến chứng hay gặp nhất của bạch hầu?", a: "Viêm cơ tim – có thể sớm hoặc muộn tuần 3–5, thường ngày 6–14." },
    { q: "Biến chứng thần kinh sớm (tuần 1–2)?", a: "Liệt dây sọ III, IV, VI, VII, IX, X: liệt màn khẩu cái, liệt cơ mắt, liệt điều tiết." },
    { q: "Biến chứng thần kinh muộn (tuần 4–6)?", a: "Viêm đa dây thần kinh: liệt mềm các chi, liệt cơ hoành, cơ liên sườn → suy hô hấp." },
    { q: "Biến chứng khác của bạch hầu?", a: "Thận (protein niệu, trụ niệu, HC niệu), bội nhiễm phổi, xuất huyết giảm tiểu cầu." },
    { q: "Nguyên tắc điều trị bạch hầu (slide)?", a: "Phát hiện sớm, cách ly; SAD + kháng sinh ngay; theo dõi, xử lý biến chứng; chăm sóc toàn diện." },
    { q: "Vì sao phải dùng SAD sớm ngay khi nghi ngờ?", a: "SAD chỉ có tác dụng với độc tố còn lưu hành trong máu." },
    { q: "Vì sao phải thử phản ứng trước khi tiêm SAD?", a: "SAD sản xuất từ ngựa nên dễ dị ứng – thử test nội bì hoặc kết mạc." },
    { q: "Liều SAD phụ thuộc vào gì?", a: "Mức độ nặng của bệnh, không phụ thuộc lứa tuổi và cân nặng." },
    { q: "Liều SAD theo thể (slide)?", a: "Họng/thanh quản 2 ngày đầu: 20.000–40.000 UI; mũi họng: 40.000–60.000 UI; ác tính: 80.000–100.000 UI." },
    { q: "Cách truyền SAD TM ở thể nặng?", a: "Pha toàn bộ SAD trong 250–500 ml NaCl 0,9%, truyền TM chậm 2–4 giờ, theo dõi và sẵn sàng cấp cứu phản vệ." },
    { q: "Phương pháp Besredka?", a: "Tiêm 0,1 ml, đợi 15 phút → 0,25 ml, đợi 15 phút → tiêm bắp/TM phần còn lại; nếu nhạy cảm thì giải mẫn cảm theo Bộ Y tế." },
    { q: "Kháng sinh điều trị bạch hầu (slide)?", a: "Penicillin G 50.000–100.000 đv/kg/ngày chia 2 tiêm bắp; hoặc erythromycin (TE 30–50 mg/kg/ngày, NL 500 mg × 4); hoặc azithromycin (TE 10–12 mg/kg/ngày, NL 500 mg/ngày) – 14 ngày đến hết giả mạc." },
    { q: "Nghỉ ngơi trong bạch hầu?", a: "Nghỉ ngơi tuyệt đối tối thiểu 2–3 tuần." },
    { q: "Điều trị viêm cơ tim do bạch hầu?", a: "Prednisolon 1–1,5 mg/kg/24 giờ trong 2 tuần kèm lợi tiểu, trợ tim mạch." },
    { q: "Khi nào mở khí quản?", a: "Khi có biến chứng khó thở thanh quản – theo dõi để mở kịp thời." },
    { q: "Tiêu chuẩn ra viện (slide)?", a: "Ổn định sau 2–3 tuần; soi cấy kiểm tra 2 lần âm tính, không biến chứng; tiêm phòng sau xuất viện; theo dõi ngoại trú 60–70 ngày." },
    { q: "Xử trí người tiếp xúc và người mang khuẩn?", a: "Người tiếp xúc: theo dõi, cấy nhầy họng. Người mang khuẩn: uống erythromycin 7–10 ngày." },
    { q: "Lịch tiêm bạch hầu cho trẻ < 1 tuổi?", a: "3 mũi cơ bản lúc 2, 3, 4 tháng; nhắc lúc 18–24 tháng (nguyên liều), 4–7 tuổi và 9–15 tuổi (giảm liều)." },
    { q: "Lịch tiêm cho trẻ > 1 tuổi và người lớn?", a: "Mũi 1 càng sớm càng tốt, mũi 2 cách ≥ 4 tuần, mũi 3 cách mũi 2 ≥ 6 tháng; nhắc 2 mũi cách nhau ≥ 1 năm." },
    { q: "Lỗ hổng miễn dịch bạch hầu ở Việt Nam?", a: "Nhóm 5–18 tuổi, < 30 tuổi, người lớn; mũi nhắc DTP4 < 70%; ca nặng và tử vong phần lớn do thiếu mũi nhắc." }
  ],

  tn: [
    { c: "Bé gái 6 tuổi ở vùng núi, chưa tiêm nhắc vaccine, sốt 37,8 °C nhưng mệt lả, da xanh, bỏ ăn. Khám họng: màng trắng xám ánh vàng bám chặt trên amidan phải, cạy ra chảy máu; cổ hai bên phù nề.",
      q: "Chẩn đoán nghĩ nhiều nhất?",
      o: [
        "Bạch hầu họng: sốt nhẹ, mệt nhiều, màng giả bám chặt, cạy ra chảy máu",
        "Viêm họng liên cầu: sốt cao, màng trắng mủn, dễ bóc, không chảy máu",
        "Viêm họng Plaut–Vincent: loét hoại tử một bên, nhiễm độc toàn thân nhẹ",
        "Viêm họng nấm Candida: mảng trắng dễ lau sạch, không có nhiễm độc gì"
      ], a: 0,
      g: "Bạch hầu họng: sốt nhẹ 37,5–38 °C nhưng mệt nhiều, da xanh; cổ phù nề bạnh; màng giả trắng/xám ánh vàng, bám chặt, khó cạy, cạy ra chảy máu, không tan trong nước." },

    { c: "Bác sĩ lấy mảnh màng trắng từ họng một bệnh nhi thả vào cốc nước: mảnh màng giữ nguyên, không tan. Vị trí bóc rỉ máu.",
      q: "Ý nghĩa của nghiệm pháp này?",
      o: [
        "Gợi ý màng giả bạch hầu, phân biệt với màng mủn tan trong nước của tụ/liên cầu",
        "Gợi ý viêm họng liên cầu, vì màng do liên cầu luôn bám chặt và không tan trong nước",
        "Gợi ý nấm Candida, vì mảng nấm không tan trong nước và luôn rỉ máu khi bóc ra",
        "Không có ý nghĩa, vì mọi loại màng trắng ở họng đều không tan trong nước"
      ], a: 0,
      g: "Màng giả bạch hầu bám chặt, khó cạy, cạy ra chảy máu, cho vào nước không tan. Viêm họng tụ cầu, liên cầu: màng mủn, dễ bóc, bóc không chảy máu, tan trong nước." },

    { c: "Một lớp mẫu giáo có 3 trẻ được chẩn đoán bạch hầu. Khi cấy nhầy họng các trẻ còn lại, nhiều trẻ khoẻ mạnh vẫn dương tính với C. diphtheriae.",
      q: "Nhận định và xử trí đúng?",
      o: [
        "Người mang khuẩn không triệu chứng (10–50% trong dịch) – uống erythromycin 7–10 ngày",
        "Kết quả dương tính giả vì trẻ khoẻ mạnh không thể mang khuẩn – không cần xử trí gì thêm",
        "Các trẻ này đã có miễn dịch bền vững suốt đời – chỉ cần tiêm SAD dự phòng 1 lần",
        "Các trẻ này đang ở giai đoạn ác tính tiềm ẩn – phải truyền SAD 100.000 UI ngay"
      ], a: 0,
      g: "Người mang khuẩn không triệu chứng chiếm 10–50% trong vụ dịch, là nguồn lây rất nguy hiểm do khó kiểm soát. Người tiếp xúc cần theo dõi cấy nhầy họng; người mang khuẩn uống erythromycin 7–10 ngày." },

    { c: "Nữ sinh 16 tuổi đã tiêm đủ 3 mũi vaccine lúc nhỏ nhưng không tiêm nhắc lại, nay mắc bạch hầu họng trong một ổ dịch.",
      q: "Giải thích phù hợp nhất?",
      o: [
        "Miễn dịch sau tiêm giải độc tố giảm dần, không tiêm nhắc lại vẫn có thể mắc bệnh",
        "Vaccine bạch hầu không tạo miễn dịch, nên người đã tiêm vẫn mắc như người chưa tiêm",
        "Trẻ trên 15 tuổi không bao giờ mắc bạch hầu, chắc chắn đây là bệnh viêm họng khác",
        "Miễn dịch từ mẹ truyền sang đã mất, nên cần tiêm SAD hằng năm để phòng bệnh"
      ], a: 0,
      g: "Miễn dịch sau tiêm giải độc tố kéo dài nhưng giảm dần, không tiêm nhắc lại vẫn có thể mắc. Lỗ hổng miễn dịch ở nhóm 5–18 tuổi, < 30 tuổi, người lớn; mũi nhắc DTP4 < 70%." },

    { c: "Bé trai 4 tuổi mắc bạch hầu họng 3 ngày, nay giọng khàn, ho “ông ổng”, thở rít thì hít vào, co rút hõm trên ức; khó thở liên tục, vật vã bứt rứt nhưng còn tỉnh.",
      q: "Chẩn đoán và xử trí cần chuẩn bị?",
      o: [
        "Bạch hầu thanh quản khó thở độ II – theo dõi sát, chuẩn bị sẵn sàng mở khí quản kịp thời",
        "Bạch hầu thanh quản khó thở độ I – chỉ cần dùng an thần, không bao giờ cần phải mở khí quản",
        "Bạch hầu thanh quản khó thở độ III – đã quá muộn, chỉ điều trị triệu chứng tại nhà",
        "Viêm thanh quản do virus đơn thuần – dùng kháng sinh uống, không cần dùng thêm SAD"
      ], a: 0,
      g: "Bạch hầu thanh quản (thường thứ phát sau họng): khàn tiếng (ho ông ổng) → khó thở → ngạt. Độ I: từng cơn; độ II: liên tục, vật vã nhưng còn tỉnh; độ III: tím tái, lơ mơ, hôn mê. Theo dõi khó thở thanh quản để kịp thời mở khí quản." },

    { c: "Bé 5 tuổi bạch hầu họng ngày 2: sốt cao 39,5 °C, mạch nhanh nhỏ, HA tụt, chảy máu cam, xuất huyết dưới da; giả mạc lan khắp vòm họng, xuất huyết hoại tử; cổ sưng nề lan tới xương đòn, hơi thở hôi.",
      q: "Thể bệnh và tiên lượng?",
      o: [
        "Bạch hầu ác tính – diễn biến rất nhanh, thường tử vong sau 24–48 giờ",
        "Bạch hầu họng thể khu trú – màng giả tự tan sau 3–4 ngày dù không điều trị",
        "Bạch hầu mũi – tiên lượng tốt vì chỉ tổn thương một bên lỗ mũi",
        "Viêm họng Plaut–Vincent – nhiễm độc nhẹ, tự khỏi không cần SAD"
      ], a: 0,
      g: "Bạch hầu ác tính thường do bạch hầu họng phát triển, rất nhanh, nặng: sốt cao, truỵ mạch, xuất huyết; giả mạc lan rộng kèm xuất huyết hoại tử, hạch cổ dính khối, phù lan xương đòn, hơi thở hôi; tử vong sau 24–48 giờ, lâu nhất 1 tuần." },

    { c: "Bé 3 tuổi chảy nước mũi lẫn máu mủ ở một bên lỗ mũi 4 ngày, quanh lỗ mũi có vết loét, nứt; soi thấy màng trắng trong lỗ mũi. Bé ít sốt.",
      q: "Chẩn đoán nghĩ đến nhiều nhất?",
      o: [
        "Bạch hầu mũi – hay gặp ở trẻ em, chảy dịch máu mủ một bên",
        "Dị vật mũi đơn thuần – không bao giờ có màng giả bên trong",
        "Viêm xoang cấp do virus – chảy dịch trong hai bên mũi đều",
        "Bạch hầu thanh quản – khởi đầu bằng chảy máu mũi một bên"
      ], a: 0,
      g: "Bạch hầu mũi (4–10%, hay gặp ở trẻ em): chảy dịch trong hoặc máu mủ thường một bên; ngoài lỗ mũi có loét, vết nứt; trong lỗ mũi có màng giả." },

    { c: "Bé 7 tuổi nghi bạch hầu họng, mẫu ngoáy họng đã gửi cấy nhưng phải 3 ngày mới có kết quả. Bác sĩ nội trú đề nghị chờ kết quả rồi mới dùng SAD để tránh dị ứng không cần thiết.",
      q: "Nhận xét đúng?",
      o: [
        "Không nên chờ: SAD phải dùng sớm ngay khi nghi ngờ vì chỉ trung hoà độc tố còn lưu hành",
        "Nên chờ: SAD chỉ có tác dụng khi đã có kết quả cấy dương tính xác định vi khuẩn bạch hầu",
        "Nên chờ: SAD trung hoà được cả độc tố đã gắn vào tim, nên dùng muộn vẫn hiệu quả như sớm",
        "Không cần dùng SAD: kháng sinh penicillin đã đủ trung hoà độc tố trong máu bệnh nhân"
      ], a: 0,
      g: "Trung hoà độc tố bằng SAD là biện pháp tốt nhất, cần dùng sớm ngay từ khi nghi ngờ vì SAD chỉ có tác dụng với độc tố còn lưu hành trong máu. Kháng sinh diệt vi khuẩn, không trung hoà độc tố." },

    { c: "Hai bệnh nhân bạch hầu họng mức độ như nhau, ngày thứ 2 của bệnh: một bé 3 tuổi nặng 13 kg và một người lớn 60 kg.",
      q: "Liều SAD đúng theo slide?",
      o: [
        "Cả hai đều 20.000–40.000 UI, vì liều phụ thuộc mức độ nặng, không theo tuổi hay cân nặng",
        "Bé 3 tuổi 5.000 UI, người lớn 40.000 UI, vì liều SAD luôn tính theo cân nặng từng người",
        "Bé 3 tuổi 100.000 UI, người lớn 20.000 UI, vì trẻ nhỏ nhạy cảm với độc tố hơn người lớn",
        "Cả hai đều 80.000–100.000 UI, vì mọi bạch hầu họng đều phải dùng liều tối đa ngay từ đầu"
      ], a: 0,
      g: "Liều SAD phụ thuộc mức độ nặng của bệnh, không phụ thuộc lứa tuổi và cân nặng. Họng/thanh quản 2 ngày đầu: 20.000–40.000 UI; mũi họng: 40.000–60.000 UI; ác tính: 80.000–100.000 UI." },

    { c: "Bệnh nhân bạch hầu ác tính cần SAD liều cao. Thử phản ứng nội bì cho kết quả âm tính.",
      q: "Liều và cách dùng phù hợp theo slide?",
      o: [
        "80.000–100.000 UI, có thể pha trong 250–500 ml NaCl 0,9% truyền TM chậm 2–4 giờ",
        "20.000 UI tiêm bắp một lần, vì liều thấp ít gây phản vệ hơn ở bệnh nhân ác tính",
        "200.000 UI tiêm TM nhanh trong 5 phút để trung hoà độc tố tức thời trong máu",
        "40.000 UI chia 4 lần tiêm dưới da mỗi 6 giờ để tránh hoàn toàn sốc phản vệ"
      ], a: 0,
      g: "Ác tính: 80.000–100.000 UI (GT: 80.000–120.000). Thể nặng có thể truyền TM: pha toàn bộ SAD trong 250–500 ml NaCl 0,9%, truyền chậm 2–4 giờ, theo dõi sát và sẵn sàng cấp cứu phản vệ." },

    { c: "Bệnh nhân bạch hầu cần dùng SAD; test nội bì có quầng đỏ nghi dương tính, nhưng vẫn bắt buộc phải dùng SAD.",
      q: "Cách tiến hành đúng?",
      o: [
        "Giải mẫn cảm Besredka: 0,1 ml → chờ 15 phút → 0,25 ml → chờ 15 phút → phần còn lại",
        "Bỏ hẳn SAD, chỉ dùng kháng sinh penicillin liều gấp đôi để thay thế trung hoà độc tố",
        "Tiêm toàn bộ liều SAD tĩnh mạch nhanh một lần để rút ngắn thời gian bị phản ứng",
        "Tiêm SAD dưới da 0,1 ml mỗi ngày trong 30 ngày cho đến khi hết hẳn phản ứng"
      ], a: 0,
      g: "Test dương tính → giải mẫn cảm Besredka: tiêm 0,1 ml, đợi 15 phút; không phản ứng tiêm 0,25 ml, đợi 15 phút; không phản ứng tiêm bắp/TM phần còn lại. Nếu nhạy cảm khi thử thì không dùng toàn bộ liều, giải mẫn cảm theo hướng dẫn Bộ Y tế." },

    { c: "Người lớn 35 tuổi mắc bạch hầu họng, dị ứng penicillin.",
      q: "Lựa chọn kháng sinh đúng theo slide?",
      o: [
        "Erythromycin 500 mg × 4 lần/ngày hoặc azithromycin 500 mg/ngày, dùng 14 ngày",
        "Erythromycin 500 mg × 1 lần/ngày trong 3 ngày là đủ diệt trực khuẩn bạch hầu",
        "Không dùng kháng sinh, chỉ dùng SAD vì bệnh hoàn toàn do độc tố gây ra mà thôi",
        "Penicillin G liều thấp kèm thuốc chống dị ứng, dùng 3 ngày cho đến khi hết sốt"
      ], a: 0,
      g: "Kháng sinh: penicillin G 50.000–100.000 đv/kg/ngày chia 2 tiêm bắp; hoặc erythromycin (người lớn 500 mg × 4 lần/ngày, trẻ em 30–50 mg/kg/ngày); hoặc azithromycin (người lớn 500 mg/ngày, trẻ em 10–12 mg/kg/ngày) – 14 ngày đến khi hết giả mạc." },

    { c: "Bé 8 tuổi mắc bạch hầu họng ngày 10, màng giả đã tan, hết sốt; bé đòi ra sân chạy nhảy. Đột nhiên bé mệt, mạch nhanh nhỏ, loạn nhịp, tiếng tim mờ.",
      q: "Biến chứng và điều trị phù hợp?",
      o: [
        "Viêm cơ tim (hay gặp nhất, ngày 6–14) – nghỉ tuyệt đối, prednisolon, lợi tiểu, trợ tim",
        "Viêm đa dây thần kinh – vật lý trị liệu tích cực và cho bé vận động nhiều hơn mỗi ngày nữa",
        "Liệt màn khẩu cái – cho ăn qua sonde dạ dày, không cần hạn chế vận động gì thêm",
        "Bội nhiễm phổi – đổi kháng sinh, cho bé ra viện vì màng giả đã tan hết hoàn toàn"
      ], a: 0,
      g: "Viêm cơ tim là biến chứng hay gặp nhất, thường ngày 6–14 (có thể muộn tuần 3–5 khi đã hồi phục). Nghỉ ngơi tuyệt đối tối thiểu 2–3 tuần; khi viêm cơ tim: prednisolon 1–1,5 mg/kg/24 giờ × 2 tuần kèm lợi tiểu, trợ tim mạch." },

    { c: "Bé 6 tuổi mắc bạch hầu họng ngày 10: nói giọng mũi, uống nước bị sặc lên mũi, nhìn đôi.",
      q: "Biến chứng nào và thuộc giai đoạn nào?",
      o: [
        "Liệt dây thần kinh sọ (màn khẩu cái, cơ mắt) – biến chứng sớm tuần 1–2",
        "Viêm đa dây thần kinh gây liệt chi, cơ hoành – biến chứng muộn tuần 4–6",
        "Bạch hầu thanh quản giai đoạn khàn tiếng – do màng giả lan xuống từ họng",
        "Viêm cơ tim – biểu hiện sớm nhất là nói giọng mũi và uống nước bị sặc"
      ], a: 0,
      g: "Viêm dây thần kinh ngoại biên: tuần 1–2 liệt dây sọ (III, IV, VI, VII, IX, X) → liệt màn khẩu cái (giọng mũi, sặc), liệt cơ mắt, liệt điều tiết; tuần 4–6 viêm đa dây thần kinh → liệt mềm chi, cơ hoành, cơ liên sườn." },

    { c: "Bệnh nhân bạch hầu đã ra viện 4 tuần. Nay yếu mềm hai chân rồi hai tay, thở yếu, nông, ho khạc kém.",
      q: "Nhận định đúng?",
      o: [
        "Viêm đa dây thần kinh tuần 4–6, liệt cơ hô hấp có thể gây suy hô hấp",
        "Liệt dây sọ sớm tuần 1–2, chỉ gây nói giọng mũi, không ảnh hưởng thở",
        "Tái nhiễm bạch hầu thanh quản, cần tiêm SAD liều ác tính 100.000 UI",
        "Bệnh bại liệt mới mắc, không liên quan gì tới đợt bạch hầu trước đó"
      ], a: 0,
      g: "Tuần 4–6: viêm đa dây thần kinh gây liệt mềm các chi, liệt cơ hoành, cơ liên sườn dẫn đến suy hô hấp. Biến chứng có thể xuất hiện khi đã hồi phục → theo dõi ngoại trú đủ 60–70 ngày." },

    { c: "Bé 9 tuổi bạch hầu họng điều trị 2 tuần: hết màng giả, hết sốt, tim mạch ổn. Cấy họng 1 lần âm tính. Gia đình muốn xin về ngay và hỏi có cần tiêm vaccine nữa không vì “đã mắc rồi thì miễn dịch”.",
      q: "Tư vấn đúng theo slide?",
      o: [
        "Cần soi cấy âm tính 2 lần; sau xuất viện vẫn phải tiêm phòng, theo dõi đủ 60–70 ngày",
        "Đủ tiêu chuẩn ra viện ngay; đã mắc bệnh thì miễn dịch suốt đời, không cần tiêm vaccine",
        "Phải nằm viện thêm 6 tháng và cấy họng mỗi tuần cho đến khi đủ 10 lần đều âm tính",
        "Cho ra viện ngay và tiêm SAD dự phòng mỗi tháng thay cho việc tiêm vaccine bạch hầu"
      ], a: 0,
      g: "Tiêu chuẩn ra viện: ổn định sau 2–3 tuần; soi cấy kiểm tra 2 lần âm tính, không biến chứng; phải tiêm phòng bạch hầu sau xuất viện (tái phát 2–5%); theo dõi ngoại trú đủ 60–70 ngày. GT: 2 lần cấy cách nhau ≥ 7 ngày." },

    { c: "Bệnh nhân 20 tuổi đau họng, có vết loét hoại tử ở một bên amidan trái, toàn thân mệt nhẹ, sốt nhẹ. Hơi thở hôi.",
      q: "Chẩn đoán phân biệt cần nghĩ tới và xét nghiệm hỗ trợ?",
      o: [
        "Viêm họng Plaut–Vincent – tìm B. fusiformis và Borrelia vincentii trong dịch họng",
        "Bạch hầu ác tính – chỉ riêng hơi thở hôi là đủ chẩn đoán, không cần xét nghiệm thêm gì",
        "Bạch hầu thanh quản – soi thanh quản thấy màng giả lan xuống từ amidan trái",
        "Viêm họng liên cầu – màng trắng mủn tan trong nước, cấy máu tìm liên cầu"
      ], a: 0,
      g: "Viêm họng Plaut–Vincent: loét hoại tử một bên amidan, toàn thân nhiễm độc nhẹ, dịch họng có B. fusiformis và Borrelia vincentii. Bạch hầu: màng giả bám chặt, nhiễm độc nặng." },

    { c: "Bé gái 2 tháng tuổi đến tiêm chủng lần đầu. Mẹ hỏi về lịch tiêm vaccine có thành phần bạch hầu.",
      q: "Lịch tiêm đúng theo QĐ 3593/QĐ-BYT trên slide?",
      o: [
        "Cơ bản lúc 2, 3, 4 tháng; nhắc lúc 18–24 tháng, 4–7 tuổi và 9–15 tuổi",
        "Cơ bản lúc 2, 4, 6 tháng; nhắc một lần duy nhất lúc 5 tuổi rồi dừng",
        "Chỉ tiêm 1 mũi lúc 2 tháng vì sau đó có miễn dịch bền vững suốt đời",
        "Cơ bản lúc 9, 12, 18 tháng; không cần tiêm nhắc lại ở tuổi học đường"
      ], a: 0,
      g: "Trẻ < 1 tuổi: 3 mũi cơ bản lúc 2, 3, 4 tháng (vaccine 5 trong 1 hoặc 6 trong 1); nhắc 3 mũi: 18–24 tháng (nguyên liều), 4–7 tuổi và 9–15 tuổi (giảm liều)." },

    { c: "Một người 25 tuổi chưa từng tiêm vaccine bạch hầu, sắp đến làm việc ở vùng có dịch.",
      q: "Lịch tiêm cơ bản đúng cho người lớn?",
      o: [
        "Mũi 1 càng sớm càng tốt, mũi 2 cách ≥ 4 tuần, mũi 3 cách mũi 2 ≥ 6 tháng",
        "Mũi 1 ngay, mũi 2 cách 1 ngày, mũi 3 cách 2 ngày để có miễn dịch nhanh nhất",
        "Chỉ cần 1 mũi duy nhất vì người lớn không có nguy cơ mắc bệnh bạch hầu",
        "Tiêm SAD 1.500 UI mỗi năm thay cho vaccine vì người lớn không đáp ứng vaccine"
      ], a: 0,
      g: "Trẻ > 1 tuổi và người lớn: 3 mũi cơ bản (mũi 1 càng sớm càng tốt; mũi 2 cách mũi 1 ≥ 4 tuần; mũi 3 cách mũi 2 ≥ 6 tháng); nhắc lại 2 mũi, các mũi nhắc cách nhau ≥ 1 năm. Người lớn là nhóm có lỗ hổng miễn dịch." },

    { c: "Trung tâm y tế huyện phân tích vì sao bạch hầu quay trở lại ở Việt Nam sau nhiều năm gần như không có ca.",
      q: "Lý giải phù hợp nhất với slide dịch tễ?",
      o: [
        "Lỗ hổng miễn dịch do thiếu mũi nhắc (DTP4 < 70%), sau COVID-19, chủ quan tiêm chủng",
        "Vi khuẩn bạch hầu đột biến thành chủng mới kháng hoàn toàn với mọi loại vaccine hiện có",
        "Trẻ sơ sinh mất miễn dịch thụ động từ mẹ nên là nhóm mắc bệnh và tử vong chủ yếu",
        "Bạch hầu lây chủ yếu qua muỗi, mùa mưa nhiều muỗi nên số ca bệnh tăng vọt mạnh"
      ], a: 0,
      g: "Slide: lỗ hổng miễn dịch ở 5–18 tuổi, < 30 tuổi, người lớn; mũi nhắc DTP4 < 70%; phần lớn ca nặng, tử vong do thiếu mũi nhắc; nguyên nhân gây dịch: sau COVID-19, sự chủ quan trong tiêm chủng. Trẻ sơ sinh có kháng thể từ mẹ." },

    { c: "Một gia đình có con mắc bạch hầu. Người mẹ hỏi có thể dùng chung cốc, uống chung bình sữa tươi chưa đun của cháu với anh chị không.",
      q: "Tư vấn đúng dựa trên đặc điểm mầm bệnh và đường lây?",
      o: [
        "Không: vi khuẩn sống lâu trên đồ dùng, trong sữa tới 20 ngày, lây gián tiếp được",
        "Được: bạch hầu chỉ lây qua giọt bắn, không bao giờ lây qua đồ dùng hay thức ăn uống",
        "Được: vi khuẩn bạch hầu chết ngay khi rời khỏi cơ thể người ở nhiệt độ phòng",
        "Không: vì bạch hầu lây chủ yếu qua đường máu khi dùng chung cốc có vết xước"
      ], a: 0,
      g: "Lây gián tiếp qua đồ dùng, quần áo, thức ăn, nhất là sữa tươi; trực khuẩn sống khá lâu ở nhiệt độ phòng, trong màng giả khô, trong sữa 20 ngày; chết ở 50 °C/6 phút, 65 °C/2 phút." },

    { c: "Bé 5 tuổi bạch hầu họng đang điều trị SAD và penicillin ngày thứ 4, tình trạng ổn. Người nhà muốn cho bé đi lại chơi trong khoa cho đỡ buồn.",
      q: "Lời khuyên đúng?",
      o: [
        "Nghỉ ngơi tuyệt đối tối thiểu 2–3 tuần vì nguy cơ viêm cơ tim, ăn nhẹ dễ tiêu",
        "Khuyến khích vận động nhiều để tăng sức đề kháng và giúp màng giả tan nhanh hơn",
        "Cho vận động tự do vì đã dùng SAD nên không còn nguy cơ biến chứng tim mạch",
        "Chỉ cần nghỉ ngơi 1–2 ngày rồi đi học lại vì bạch hầu họng là thể nhẹ nhất"
      ], a: 0,
      g: "Điều trị hỗ trợ: nghỉ ngơi tuyệt đối tối thiểu 2–3 tuần; trợ tim mạch, hô hấp, an thần; dinh dưỡng đầy đủ, ăn nhẹ dễ tiêu. Viêm cơ tim hay gặp ngày 6–14, có thể muộn tuần 3–5." }
  ]
});
