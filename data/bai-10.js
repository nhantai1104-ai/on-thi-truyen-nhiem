/* ============================================================
   BÀI 10 – BỆNH THƯƠNG HÀN (giáo trình: Bài 11)
   Nguồn chính: slide bộ môn (15 slide)
   Bổ sung: Giáo trình Truyền nhiễm ĐH KTYD Đà Nẵng 2020, tr. 63–68
   [GT] = ý lấy từ giáo trình · [!] = cần lưu ý
   ============================================================ */
addLesson({
  id: "bai-10",
  so: 10,
  ten: "Bệnh thương hàn",
  nguon: "Slide (15 slide) + Giáo trình tr. 63–68",
  mucTieu: [
    "Trình bày đặc điểm trực khuẩn Salmonella và nguyên lý lây truyền trong cộng đồng.",
    "Phân tích biểu hiện qua 4 thời kỳ và giá trị của các xét nghiệm.",
    "Xây dựng tiêu chuẩn chẩn đoán xác định và phân biệt với các hội chứng nhiễm trùng khác.",
    "Áp dụng phác đồ kháng sinh, xử trí biến chứng và chiến lược dự phòng."
  ],

  phan: [
    {
      h: "1. Đại cương và tác nhân gây bệnh",
      blocks: [
        { t: "list", items: [
          "Bệnh truyền nhiễm **cấp tính**, lây **đường tiêu hoá**.",
          "Gây ==hội chứng nhiễm khuẩn nhiễm độc toàn thân + tổn thương ruột đặc hiệu==.",
          "Tác nhân: **Salmonella typhi** (thương hàn) và **S. paratyphi A, B** (phó thương hàn).",
          "**Gram (−)**, **kỵ khí tuỳ nghi**, ==có lông, di động==, không sinh nha bào [GT]; lên men glucose, biến nitrat thành nitrit [GT]."
        ]},
        { t: "table", title: "3 kháng nguyên của S. typhi", head: ["Kháng nguyên", "Vị trí", "Vai trò"], rows: [
          ["**O**", "Thành", "==Nội độc tố lipopolysaccharide (LPS)== → **nhiễm độc toàn thân**"],
          ["**H**", "Lông", "Giúp vi khuẩn **di chuyển**"],
          ["**Vi**", "Vỏ", "**Bảo vệ** vi khuẩn"]
        ]},
        { t: "tree", root: "Sức đề kháng: RẤT TỐT", kids: [
          { h: "Sống lâu ngoài môi trường", d: ["**Đất, nước đá**: vài tháng (GT: nước đá 2–3 tháng)", "**Nước thường**: 2–3 tuần", "**Phân**: vài tuần"] },
          { h: "Bị diệt bởi", d: ["**100 °C / 5 phút** (GT thêm: 50 °C/1 giờ, 60 °C/10–20 phút)", "**Chloramin 3%**, phenol 5%"] }
        ]},
        { t: "note", kind: "gt", text: "[GT] Salmonella gây nhiều bệnh: thương hàn, viêm dạ dày ruột, nhiễm khuẩn huyết, viêm khu trú." }
      ]
    },

    {
      h: "2. Dịch tễ học",
      blocks: [
        { t: "list", title: "Nguồn bệnh – người là vật chủ duy nhất", items: [
          { x: "**Bệnh nhân**:", sub: [
            "Thải khuẩn qua **phân** là chủ yếu (GT: còn qua nước tiểu, đờm, chất nôn)",
            "Thải **từng đợt**, ở **mọi giai đoạn kể cả ủ bệnh** [GT]",
            "==Thải nhiều nhất tuần 2–3=="
          ]},
          { x: "**Người mang khuẩn mạn tính**:", sub: [
            "==3–5%== bệnh nhân sau khi khỏi lâm sàng vẫn mang khuẩn vài tháng – năm",
            "Vi khuẩn khu trú ở **túi mật / đường mật** (GT: và đường ruột)",
            "Không có biểu hiện lâm sàng → ==nguồn lây ngầm nguy hiểm nhất==",
            "[GT] Người có bệnh túi mật, đường mật dễ trở thành người mang mầm bệnh"
          ]}
        ]},
        { t: "table", title: "Đường lây: 2 cơ chế", head: ["Cách lây", "Phương thức", "Hệ quả"], rows: [
          ["**Gián tiếp (chính)**", "Ăn uống **nước, thực phẩm ô nhiễm**, không nấu chín", "==Dễ bùng phát dịch lớn== (GT: lây qua nước là quan trọng nhất)"],
          ["**Trực tiếp**", "Phân – miệng qua **tay, đồ dùng**, chất thải của BN, người mang trùng", "**Tản phát / dịch nhỏ**"]
        ]},
        { t: "list", title: "Phân bố và miễn dịch", items: [
          "Tỷ lệ mắc **0,5%** ở các nước đang phát triển (GT: chung 0,36%, ~12,5 triệu người/năm).",
          "Thường mắc nhất ở ==người < 30 tuổi== (Việt Nam). [GT] Nơi lưu hành: trẻ **1–5 tuổi** nguy cơ cao nhất (kháng thể mẹ giảm, chưa có miễn dịch mắc phải); nam = nữ.",
          "[GT] Việt Nam trước đây phổ biến ở **ĐBSCL**, duyên hải miền Trung, một số tỉnh miền Bắc; dịch 1995–1996; nay giảm rõ.",
          "==Miễn dịch lâu bền== (sau mắc bệnh hoặc tiêm chủng) nhưng **không có miễn dịch chéo** giữa các chủng."
        ]}
      ]
    },

    {
      h: "3. Cơ chế bệnh sinh (tổng hợp từ slide để hiểu)",
      blocks: [
        { t: "flow", title: "TỪ MIỆNG → MÁU → RUỘT → TÚI MẬT", steps: [
          { h: "Nuốt vi khuẩn qua nước, thức ăn ô nhiễm" },
          { h: "Ủ bệnh 10–14 ngày: vi khuẩn NHÂN LÊN", d: ["Không triệu chứng", "Độ dài phụ thuộc **lượng vi khuẩn** và **miễn dịch** người bệnh", "Thêm để hiểu: VK xuyên niêm mạc ruột non, nhân lên trong hệ bạch huyết (hạch mạc treo – siêu âm thấy nhiều hạch mạc treo [GT])"] },
          { h: "Khởi phát: vi khuẩn GIẢI PHÓNG VÀO MÁU", d: ["→ **sốt bậc thang** tăng dần", "→ ==cấy máu dương tính cao nhất tuần 1 (90%)=="] },
          { h: "Vi khuẩn chết giải phóng NỘI ĐỘC TỐ LPS (KN O)", d: ["→ **nhiễm độc thần kinh**: nhức đầu, mất ngủ, **trạng thái typhos**", "→ nhiễm độc tim mạch: **viêm cơ tim**, **truỵ mạch (sốc nội độc tố)**", "→ mạch nhiệt phân ly, HA thấp"] },
          { h: "Tổn thương RUỘT ĐẶC HIỆU", d: ["Thêm để hiểu: loét các mảng Peyer ở hồi tràng (vùng **hố chậu phải**)", "→ đau, óc ách, **Padalka (+)** hố chậu phải", "→ ==xuất huyết tiêu hoá, thủng ruột tuần 2–3=="] },
          { h: "Khu trú TÚI MẬT / đường mật", d: ["→ thải theo mật xuống phân → thải nhiều nhất tuần 2–3", "→ **3–5% mang khuẩn mạn tính**"] }
        ]},
        { t: "note", kind: "tip", text: "Liên hệ nhớ nhanh: **tuần 1 = máu** (cấy máu 90%) · **tuần 2 = độc tố** (sốt cao nguyên, typhos) · **tuần 2–3 = ruột** (xuất huyết, thủng, thải phân nhiều) · **sau khỏi = túi mật** (mang khuẩn)." }
      ]
    },

    {
      h: "4. Lâm sàng – thể thông thường điển hình",
      blocks: [
        { t: "flow", title: "4 THỜI KỲ", steps: [
          { h: "Ủ bệnh: 10–14 ngày", d: ["GT: có thể **3–21 ngày**", "Hoàn toàn **không triệu chứng**"] },
          { h: "Khởi phát: tuần 1", d: ["VK bắt đầu vào máu", "==Sốt bậc thang==: tăng dần trong 2–3 ngày, chạm 39–40 °C"] },
          { h: "Toàn phát: tuần 2 (kéo dài ~2 tuần)", d: ["==Sốt hình cao nguyên== 39–40 °C", "Trạng thái **typhos**", "Đào ban, lưỡi quay, Padalka, mạch nhiệt phân ly"] },
          { h: "Lui bệnh: tuần 3–4 → Hồi phục 2–3 tháng", d: ["==Cảnh báo: biến chứng nặng và tái phát dễ xảy ra nhất ở giai đoạn này, dù đã hết sốt=="] }
        ]},
        { t: "list", title: "Thời kỳ khởi phát (tuần 1)", items: [
          "**Sốt bậc thang**: tăng dần trong 2–3 ngày, đạt 39–40 °C.",
          "Hội chứng **không đặc hiệu**: nhức đầu, mệt mỏi, **ho khan**.",
          "**Tiêu hoá sớm**: buồn nôn, nôn, thường kèm ==táo bón==."
        ]},
        { t: "list", title: "Thời kỳ toàn phát (tuần 2)", items: [
          { x: "**Sốt** – triệu chứng ==quan trọng và hằng định nhất==:", sub: [
            "Sốt cao **liên tục** 39–40 °C, **hình cao nguyên**, sốt nóng là chủ yếu, kèm ớn lạnh",
            "Không điều trị kéo dài **2–4 tuần**"
          ]},
          { x: "**Nhiễm độc thần kinh** (do nội độc tố LPS) – triệu chứng nổi bật:", sub: [
            "Khởi điểm: **nhức đầu dữ dội**, mất ngủ, ác mộng, ù tai, (GT: nói ngọng), **tay run bắt chuồn chuồn**",
            "==Trạng thái typhos==: nằm **bất động**, vẻ mặt **vô cảm, thờ ơ**, mắt **đờ đẫn** nhưng **vẫn nhận biết kích thích**",
            "Nặng: li bì, mê sảng; **hôn mê ít gặp**"
          ]}
        ]},
        { t: "table", title: "Dấu hiệu toàn phát: nội tạng – ngoại biên", head: ["Hệ", "Dấu hiệu"], rows: [
          ["**Da – niêm mạc**", "==Đào ban (hồng ban)==: mọc **ngày 7–12**, ở **bụng, ngực, mạn sườn**; dát hồng **2–3 mm**, **số lượng ít (~10 nốt)** (GT: phó thương hàn nhiều hơn, mọc muộn hơn)"],
          ["**Lưỡi**", "==“Lưỡi quay”==: khô, **rìa đỏ**, giữa phủ rêu trắng/xám"],
          ["**Phân**", "Lỏng sệt, vàng nâu, **mùi rất khắm**, 5–6 lần/ngày, hoặc **xen kẽ táo bón**"],
          ["**Bụng**", "Chướng, đau nhẹ lan toả **hố chậu phải**; ==Padalka (+)==: **gõ đục, óc ách hố chậu phải**"],
          ["**Gan, lách**", "To **1–3 cm** dưới bờ sườn, **mềm**"],
          ["**Tim mạch**", "==Mạch nhiệt phân ly==: mạch **chậm tương đối** so với nhiệt độ; HA thấp, tiếng tim mờ"],
          ["**Hô hấp**", "Viêm phế quản, viêm phổi"]
        ]},
        { t: "list", title: "Lui bệnh và hồi phục", items: [
          "**Lui bệnh (tuần 3–4)**: sốt giảm dần, ý thức cải thiện, bụng hết chướng, BN thấy khoẻ hơn.",
          "**Hồi phục** kéo dài **2–3 tháng**: ==biến chứng nặng (xuất huyết, thủng ruột) và tái phát có nguy cơ cao nhất, dù BN đã hết sốt== (GT: hầu hết tái phát xảy ra ở giai đoạn này)."
        ]}
      ]
    },

    {
      h: "5. Cận lâm sàng",
      blocks: [
        { t: "list", title: "Huyết học – sinh hoá", items: [
          "==Bạch cầu giảm hoặc bình thường==; **neutrophil giảm**, ==eosinophil giảm/mất==.",
          "**Tiểu cầu giảm**; GT: thiếu máu nhẹ, VS tăng, **lympho tăng tương đối**, PT/APTT kéo dài nhẹ, fibrinogen giảm.",
          "**Men gan tăng nhẹ**; GT: bilirubin tăng nhẹ, Na⁺, K⁺ giảm nhẹ.",
          "[GT] **Siêu âm bụng**: nhiều **hạch mạc treo**."
        ]},
        { t: "table", title: "Giá trị xét nghiệm vi sinh theo thời gian", head: ["Xét nghiệm", "Tuần 1", "Tuần 3–4", "Ghi chú"], rows: [
          ["**Cấy tuỷ xương** (tiêu chuẩn vàng)", "**> 90%**", "**> 90%**", "Dương tính ==mọi thời điểm, kể cả sau 5 ngày dùng kháng sinh==; làm khi nghi thương hàn mà **cấy máu 2–3 lần âm tính** [GT]"],
          ["**Cấy máu**", "==90%==", "giảm còn **30%**", "**Bắt buộc lấy trước kháng sinh**, đủ số lượng; làm **kháng sinh đồ**"],
          ["Cấy phân, nước tiểu, dịch mật", "thấp", "thấp", "Tỷ lệ dương tính **thấp hơn**"],
          ["**Widal**", "lần 1 **cuối tuần 1**", "lần 2 cách **7–14 ngày**", "Dương tính khi hiệu giá lần 2 ==tăng gấp 4 lần=="]
        ]},
        { t: "note", kind: "gt", text: "[GT] Hiện có nhiều phương pháp huyết thanh nhanh, sớm, chính xác: IFA, ELISA, PCR, tìm kháng thể trong nước tiểu." }
      ]
    },

    {
      h: "6. Biến chứng",
      blocks: [
        { t: "table", title: "Tại ruột – “báo động đỏ” (tuần 2–3)", head: ["Biến chứng", "Tỷ lệ", "Biểu hiện"], rows: [
          ["**Xuất huyết tiêu hoá**", "**15%**", "Mạch nhanh nhỏ, HA tụt, ==nhiệt độ giảm đột ngột==, phân đen; vã mồ hôi, da xanh, HC, Hb giảm [GT]"],
          ["**Thủng ruột**", "**1–3%**", "Đau dữ dội **hố chậu phải**/toàn bụng, sốc tụt HA, co cứng thành bụng, gõ vang trước gan; X-quang ==liềm hơi dưới hoành=="]
        ]},
        { t: "list", title: "Thủng ruột – điểm bẫy [GT]", items: [
          "Xảy ra **tuần 2–3** hoặc **giai đoạn hồi phục**; kèm **nhiệt độ tụt** (do sốc).",
          "~**75%** có phản ứng phúc mạc, co cứng thành bụng (đặc biệt hố chậu phải).",
          "~**25%** ==khó chẩn đoán vì không điển hình== – đôi khi chỉ thấy **dịch tự do ổ bụng**."
        ]},
        { t: "tree", root: "Ngoài ruột – “cảnh báo vàng”", kids: [
          { h: "Tim mạch (nguyên nhân tử vong cao)", d: [
            "**Viêm cơ tim 1–5%**: đau ngực, mạch nhanh, tiếng tim mờ, loạn nhịp, HA thấp; ECG T dẹt/âm, ST đảo [GT]",
            "**Truỵ tim mạch** = sốc nội độc tố",
            "GT: ECG thay đổi không đặc hiệu 10–15%"
          ]},
          { h: "Gan mật", d: ["**Viêm túi mật** (1–2%): đau hạ sườn phải, vàng da, ==Murphy (+)==", "**Viêm gan**: vàng da, gan to, men gan tăng"] },
          { h: "Thần kinh (2–40%)", d: ["**Viêm màng não**", "**Hội chứng Guillain-Barré**", "Viêm dây thần kinh, rối loạn tâm thần"] },
          { h: "Hiếm [GT]", d: ["DIC, viêm tuỵ, áp xe gan lách, viêm cầu thận, viêm phổi"] }
        ]}
      ]
    },

    {
      h: "7. Chẩn đoán",
      blocks: [
        { t: "table", title: "Chẩn đoán xác định – bộ ba", head: ["Tiêu chuẩn", "Nội dung"], rows: [
          ["**Lâm sàng**", "**Sốt kéo dài**, rối loạn tiêu hoá, **gan lách to**, **trạng thái typhos**"],
          ["**Dịch tễ**", "Sống/đến **vùng dịch**, ăn uống không an toàn; tản phát hoặc thành dịch"],
          ["**Cận lâm sàng**", "==Cấy máu / cấy tuỷ (+)==, **Widal (+)**, **eosinophil giảm/mất**"]
        ]},
        { t: "table", title: "Chẩn đoán phân biệt – chìa khoá quyết định", head: ["Bệnh", "Điểm khác", "Quyết định"], rows: [
          ["**Nhiễm khuẩn huyết Gram (−)**", "Sốt có **cơn rét run**, nhiệt độ **dao động mạnh**, mạch nhanh, HC giảm rõ; ban **dát sẩn dạng sởi**; có **ổ nhiễm khuẩn tiên phát** (và thứ phát)", "==Cấy máu=="],
          ["**Sốt rét tiên phát**", "Lúc đầu sốt liên tục rồi **chuyển dần thành cơn sốt rét điển hình** (rét run – sốt nóng – vã mồ hôi); HC giảm rõ", "==KST sốt rét trong máu (+)==, dịch tễ sốt rét"]
        ]}
      ]
    },

    {
      h: "8. Điều trị",
      blocks: [
        { t: "list", title: "Nguyên tắc", items: [
          "==Kháng sinh sớm== (giúp ngăn biến chứng nặng, **giảm tử vong < 1%**).",
          "Điều trị **triệu chứng theo cơ chế bệnh sinh**.",
          "**Nâng cao sức đề kháng**."
        ]},
        { t: "table", title: "Kháng sinh", head: ["Nhóm", "Thuốc – liều", "Ghi chú"], rows: [
          ["**Cổ điển – hạn chế**", "**Chloramphenicol** (từ 1948; GT: 0,03–0,05 g/kg/ngày đến khi hết sốt 10 ngày)", "**Ức chế tuỷ xương, giảm bạch cầu**; tỷ lệ kháng hiện ==rất cao=="],
          ["**Hiện đại – ưu tiên**", "**Fluoroquinolon**: ciprofloxacin (GT: 500 mg, 2–3 viên/ngày), ofloxacin 200 mg × 2, pefloxacin 400 mg × 2 – **uống 5–7 ngày**", "==Khỏi 98%, tái phát và mang khuẩn < 2%=="],
          ["**Hiện đại – ưu tiên**", "**Cephalosporin thế hệ 3**: **ceftriaxone 2–3 g/ngày**, cefotaxime 2–3 g/ngày – **tiêm TM 5–7 ngày**", "Đặc biệt cho ==vùng kháng fluoroquinolon=="]
        ]},
        { t: "list", title: "Corticoid (dexamethason)", items: [
          "**Chỉ định**: ca nặng – ==choáng nội độc tố, viêm cơ tim==.",
          "Dùng **sớm, liều cao** giúp **giảm tử vong**; ==không làm tăng nguy cơ thủng ruột hay tái phát== (GT: không tăng biến chứng, không tăng mang mầm bệnh).",
          "Liều khởi đầu **3 mg/kg** TM/uống (GT: sau 8 giờ 1 mg/kg, rồi mỗi 6 giờ)."
        ]},
        { t: "table", title: "Can thiệp cấp cứu biến chứng", head: ["Biến chứng", "Xử trí"], rows: [
          ["**Thủng ruột**", "**Chống sốc** + ==can thiệp ngoại khoa khẩn cấp==; **phải đổi kháng sinh**"],
          ["**Xuất huyết tiêu hoá**", "**Bất động, chườm lạnh, cầm máu, truyền máu tươi**"],
          ["Có biến chứng khi đang dùng chloramphenicol [GT]", "Ngừng/giảm liều, chuyển kháng sinh nhóm mới"]
        ]},
        { t: "list", title: "Hỗ trợ và dinh dưỡng", items: [
          "**Bù nước, điện giải**, thăng bằng kiềm toan; GT: trợ tim mạch, an thần, sinh tố.",
          "Dinh dưỡng ==dạng lỏng, mềm== – **tối quan trọng để phòng ngừa thủng ruột**."
        ]}
      ]
    },

    {
      h: "9. Dự phòng",
      blocks: [
        { t: "table", head: ["Cấp độ", "Biện pháp"], rows: [
          ["**Môi trường (cộng đồng)**", "Kiểm soát an toàn **nguồn nước**, quản lý **chất thải, cống rãnh**; **ăn chín, uống sôi**"],
          ["**Quản lý mầm bệnh (lâm sàng)**", "**Cách ly** bệnh nhân, xử lý triệt để chất thải y tế; ==đặc biệt quan trọng: điều trị dứt điểm người lành mang trùng (3–5%)=="],
          ["**Đặc hiệu (cá nhân)**", "**Vaccine TAB (tiêm)** hoặc **vaccine sống giảm độc lực (uống)** cho đối tượng **nguy cơ cao** hoặc **vùng dịch lưu hành**"]
        ]}
      ]
    }
  ],

  tam2: [
    { h: "Vi khuẩn – 3 kháng nguyên", d: [
      "S. typhi, S. paratyphi A, B; Gram (−), **có lông**, kỵ khí tuỳ nghi",
      "**O = nội độc tố LPS** (nhiễm độc) · **H = lông** (di động) · **Vi = vỏ** (bảo vệ)",
      "Sức đề kháng tốt: đất/nước đá vài tháng, nước 2–3 tuần; chết 100 °C/5 phút, chloramin 3%"
    ]},
    { h: "Dịch tễ", d: [
      "**Người là vật chủ duy nhất**; thải phân nhiều nhất **tuần 2–3**",
      "**Mang khuẩn mạn 3–5%** ở **túi mật** = nguồn lây ngầm nguy hiểm nhất",
      "Lây **gián tiếp qua nước/thực phẩm** (dịch lớn) > trực tiếp (tản phát)",
      "< 30 tuổi; miễn dịch **lâu bền**, không chéo"
    ]},
    { h: "Theo tuần", d: [
      "Ủ bệnh **10–14 ngày** (3–21)",
      "Tuần 1: **sốt bậc thang**, táo bón, ho khan; **cấy máu 90%**",
      "Tuần 2: **sốt cao nguyên**, **typhos**, đào ban **ngày 7–12**",
      "Tuần 2–3: **xuất huyết 15%, thủng 1–3%**; tuần 3–4 lui bệnh; hồi phục 2–3 tháng = **tái phát, biến chứng**"
    ]},
    { h: "Dấu hiệu đặc trưng", d: [
      "**Typhos**: bất động, vô cảm, đờ đẫn, **vẫn nhận biết kích thích**",
      "**Lưỡi quay**: khô, rìa đỏ, giữa rêu trắng/xám",
      "**Padalka (+)**: gõ đục, óc ách **hố chậu phải**",
      "**Mạch nhiệt phân ly**; gan lách to mềm 1–3 cm; đào ban **~10 nốt** 2–3 mm ở bụng, ngực, mạn sườn"
    ]},
    { h: "Xét nghiệm", d: [
      "CTM: **BC giảm/bình thường**, **eosinophil giảm/mất**, tiểu cầu giảm",
      "**Cấy tuỷ xương = tiêu chuẩn vàng > 90% mọi lúc**, kể cả sau 5 ngày KS",
      "Cấy máu **90% tuần 1 → 30% tuần 3–4**, lấy **trước KS**",
      "**Widal**: 2 lần (cuối tuần 1 + cách 7–14 ngày), **tăng 4 lần**"
    ]},
    { h: "Biến chứng", d: [
      "**Xuất huyết**: HA tụt, **nhiệt độ hạ đột ngột**, phân đen → bất động, chườm lạnh, cầm máu, máu tươi",
      "**Thủng**: đau hố chậu phải, sốc, **liềm hơi** → chống sốc + **mổ khẩn**, đổi KS; 25% không điển hình",
      "**Viêm cơ tim 1–5%** (tử vong cao), sốc nội độc tố; viêm túi mật **Murphy (+)**; Guillain-Barré"
    ]},
    { h: "Điều trị", d: [
      "**Fluoroquinolon uống 5–7 ngày** (khỏi 98%, tái phát < 2%)",
      "**Ceftriaxone 2–3 g/ngày TM 5–7 ngày** – vùng kháng FQ",
      "Chloramphenicol: **ức chế tuỷ**, kháng cao → hạn chế",
      "**Dexamethason 3 mg/kg** khi **choáng nội độc tố, viêm cơ tim** – không tăng thủng/tái phát",
      "Ăn **lỏng, mềm** để phòng thủng ruột"
    ]},
    { h: "Phân biệt – phòng bệnh", d: [
      "NKH Gram (−): **rét run, sốt dao động**, ổ tiên phát → **cấy máu**",
      "Sốt rét tiên phát: chuyển thành **cơn sốt rét** → **KST sốt rét**",
      "Phòng: **ăn chín uống sôi**, nước sạch, **điều trị người lành mang trùng**, vaccine **TAB (tiêm)/sống (uống)**"
    ]}
  ],

  the: [
    { q: "Tác nhân gây thương hàn và phó thương hàn?", a: "Salmonella typhi (thương hàn) và S. paratyphi A, B (phó thương hàn)." },
    { q: "Đặc điểm vi sinh Salmonella typhi?", a: "Trực khuẩn Gram (−), kỵ khí tuỳ nghi, có lông di động, không sinh nha bào." },
    { q: "3 kháng nguyên của S. typhi và vai trò?", a: "O (thành) – nội độc tố LPS gây nhiễm độc toàn thân; H (lông) – di chuyển; Vi (vỏ) – bảo vệ vi khuẩn." },
    { q: "Sức đề kháng của S. typhi?", a: "Rất tốt: đất/nước đá vài tháng, nước 2–3 tuần, phân vài tuần; chết ở 100 °C/5 phút hoặc chloramin 3%." },
    { q: "Nguồn bệnh thương hàn?", a: "Người là vật chủ duy nhất: bệnh nhân (thải phân nhiều nhất tuần 2–3) và người mang khuẩn mạn tính." },
    { q: "Người mang khuẩn mạn tính thương hàn?", a: "3–5% BN sau khỏi lâm sàng, VK khu trú túi mật/đường mật; không triệu chứng – nguồn lây ngầm nguy hiểm nhất." },
    { q: "Hai cách lây thương hàn?", a: "Gián tiếp (chính) qua nước/thực phẩm ô nhiễm – dễ gây dịch lớn; trực tiếp phân – miệng qua tay, đồ dùng – tản phát, dịch nhỏ." },
    { q: "Lứa tuổi hay mắc và miễn dịch?", a: "Thường < 30 tuổi (VN); nơi lưu hành trẻ 1–5 tuổi nguy cơ cao (GT). Miễn dịch lâu bền, không có miễn dịch chéo giữa các chủng." },
    { q: "Thời kỳ ủ bệnh thương hàn?", a: "10–14 ngày (GT: 3–21 ngày), không triệu chứng, phụ thuộc lượng VK và miễn dịch." },
    { q: "Đặc điểm sốt thời kỳ khởi phát?", a: "Sốt bậc thang: tăng dần trong 2–3 ngày, đạt 39–40 °C." },
    { q: "Triệu chứng tiêu hoá sớm (tuần 1)?", a: "Buồn nôn, nôn, thường kèm táo bón; kèm nhức đầu, mệt, ho khan." },
    { q: "Sốt thời kỳ toàn phát?", a: "Triệu chứng quan trọng và hằng định nhất: sốt cao liên tục 39–40 °C hình cao nguyên, kèm ớn lạnh, kéo dài 2–4 tuần nếu không điều trị." },
    { q: "Trạng thái typhos là gì?", a: "Nằm bất động, vẻ mặt vô cảm, thờ ơ, mắt đờ đẫn nhưng vẫn nhận biết kích thích – do nội độc tố LPS." },
    { q: "Biểu hiện nhiễm độc thần kinh khởi điểm?", a: "Nhức đầu dữ dội, mất ngủ, ác mộng, ù tai, tay run bắt chuồn chuồn." },
    { q: "Đào ban thương hàn?", a: "Dát hồng 2–3 mm, ~10 nốt, mọc ngày 7–12 ở bụng, ngực, mạn sườn; phó thương hàn nhiều hơn, muộn hơn." },
    { q: "Lưỡi quay?", a: "Lưỡi khô, rìa đỏ, giữa phủ rêu trắng/xám." },
    { q: "Dấu hiệu Padalka?", a: "Gõ đục, óc ách hố chậu phải (dương tính trong thương hàn)." },
    { q: "Tính chất phân thương hàn?", a: "Lỏng sệt, vàng nâu, mùi rất khắm, 5–6 lần/ngày hoặc xen kẽ táo bón." },
    { q: "Mạch nhiệt phân ly?", a: "Mạch chậm tương đối so với nhiệt độ tăng; kèm HA thấp, tiếng tim mờ." },
    { q: "Gan lách trong thương hàn?", a: "To 1–3 cm dưới bờ sườn, mật độ mềm." },
    { q: "Thời kỳ lui bệnh và hồi phục?", a: "Lui bệnh tuần 3–4: sốt giảm, ý thức cải thiện; hồi phục 2–3 tháng – biến chứng nặng và tái phát dễ xảy ra nhất dù đã hết sốt." },
    { q: "Công thức máu thương hàn?", a: "BC giảm/bình thường, neutrophil giảm, eosinophil giảm/mất, tiểu cầu giảm." },
    { q: "Tiêu chuẩn vàng chẩn đoán thương hàn?", a: "Cấy tuỷ xương: dương tính > 90% ở mọi thời điểm, kể cả sau 5 ngày dùng kháng sinh." },
    { q: "Tỷ lệ cấy máu dương tính theo tuần?", a: "Tuần 1: 90%; tuần 3–4: giảm còn 30%. Bắt buộc lấy trước kháng sinh." },
    { q: "Khi nào chỉ định cấy tuỷ xương (GT)?", a: "Lâm sàng nghi thương hàn nhưng cấy máu 2–3 lần âm tính (hoặc đã dùng KS)." },
    { q: "Phản ứng Widal?", a: "Làm 2 lần: cuối tuần 1 và cách 7–14 ngày; dương tính khi hiệu giá lần 2 tăng gấp 4 lần." },
    { q: "Xuất huyết tiêu hoá trong thương hàn?", a: "~15%, tuần 2–3: mạch nhanh nhỏ, HA tụt, nhiệt độ giảm đột ngột, phân đen." },
    { q: "Thủng ruột thương hàn?", a: "1–3%, tuần 2–3 hoặc hồi phục: đau dữ dội hố chậu phải/toàn bụng, sốc, co cứng thành bụng, X-quang liềm hơi dưới hoành." },
    { q: "Vì sao thủng ruột thương hàn dễ bỏ sót (GT)?", a: "~25% không điển hình, đôi khi chỉ phát hiện dịch tự do ổ bụng." },
    { q: "Biến chứng tim mạch thương hàn?", a: "Viêm cơ tim (1–5%, nguyên nhân tử vong cao), truỵ tim mạch (sốc nội độc tố)." },
    { q: "Biến chứng gan mật và thần kinh?", a: "Viêm túi mật (Murphy +), viêm gan (vàng da, men gan tăng); viêm màng não, Guillain-Barré (2–40%)." },
    { q: "Bộ ba chẩn đoán xác định thương hàn?", a: "Lâm sàng (sốt kéo dài, RL tiêu hoá, gan lách to, typhos) + dịch tễ + cận lâm sàng (cấy máu/tuỷ +, Widal +, eosinophil giảm/mất)." },
    { q: "Phân biệt thương hàn với NKH Gram (−)?", a: "NKH: sốt rét run dao động mạnh, ban dát sẩn dạng sởi, có ổ nhiễm khuẩn tiên phát. Quyết định: cấy máu." },
    { q: "Phân biệt với sốt rét tiên phát?", a: "Sốt rét chuyển dần thành cơn điển hình (rét run – sốt nóng – vã mồ hôi); quyết định: KST sốt rét (+), dịch tễ." },
    { q: "Nguyên tắc điều trị thương hàn?", a: "Kháng sinh sớm (tử vong < 1%), điều trị triệu chứng theo cơ chế bệnh sinh, nâng cao sức đề kháng." },
    { q: "Vì sao hạn chế chloramphenicol?", a: "Ức chế tuỷ xương, giảm bạch cầu; tỷ lệ vi khuẩn kháng rất cao." },
    { q: "Kháng sinh ưu tiên điều trị thương hàn?", a: "Fluoroquinolon (cipro, oflo, peflo) uống 5–7 ngày (khỏi 98%, tái phát < 2%); ceftriaxone 2–3 g/ngày TM 5–7 ngày (vùng kháng FQ)." },
    { q: "Chỉ định và liều dexamethason?", a: "Ca nặng: choáng nội độc tố, viêm cơ tim; khởi đầu 3 mg/kg TM/uống; không làm tăng thủng ruột hay tái phát." },
    { q: "Xử trí thủng ruột thương hàn?", a: "Chống sốc, can thiệp ngoại khoa khẩn cấp, đổi kháng sinh." },
    { q: "Xử trí xuất huyết tiêu hoá thương hàn?", a: "Bất động, chườm lạnh, cầm máu, truyền máu tươi." },
    { q: "Chế độ ăn trong thương hàn?", a: "Dạng lỏng, mềm – tối quan trọng để phòng ngừa thủng ruột." },
    { q: "Biện pháp quan trọng nhất trong quản lý mầm bệnh?", a: "Cách ly BN, xử lý chất thải và điều trị dứt điểm người lành mang trùng (3–5%)." },
    { q: "Vaccine thương hàn?", a: "Vaccine TAB (tiêm) hoặc vaccine sống giảm độc lực (uống) cho người nguy cơ cao/vùng lưu hành." }
  ],

  tn: [
    { c: "Một vụ dịch thương hàn bùng phát ở 3 xã cùng dùng một trạm cấp nước; điều tra cho thấy đường ống bị rò rỉ nước thải.",
      q: "Nhận định dịch tễ đúng nhất?",
      o: [
        "Lây gián tiếp qua nước ô nhiễm là đường lây chính, dễ gây dịch lớn",
        "Lây trực tiếp qua tay là đường chính, thường gây các vụ dịch rất lớn",
        "Lây qua đường hô hấp do hít hơi nước nhiễm khuẩn từ đường ống rò rỉ",
        "Lây qua vật trung gian muỗi đốt, vì vùng nước đọng có nhiều muỗi"
      ], a: 0,
      g: "Đường lây gián tiếp (chính) qua nước/thực phẩm ô nhiễm – dễ bùng phát dịch lớn; lây trực tiếp phân – miệng qua tay, đồ dùng gây tản phát, dịch nhỏ." },

    { c: "Sau một vụ dịch, đội y tế thấy các ca mới vẫn rải rác xuất hiện quanh một bếp ăn. Người đầu bếp từng mắc thương hàn cách đây 1 năm, hiện hoàn toàn khoẻ.",
      q: "Giải thích và hướng xử trí phù hợp?",
      o: [
        "Người mang khuẩn mạn tính (vi khuẩn khu trú túi mật) – cần phát hiện và điều trị dứt điểm",
        "Người đã khỏi bệnh có miễn dịch lâu bền nên không thể mang hay thải vi khuẩn ra ngoài",
        "Vi khuẩn từ gia súc trong bếp là vật chủ chính, cần tiêu huỷ toàn bộ gia súc quanh đó",
        "Người đầu bếp đang trong thời kỳ ủ bệnh lần hai nên chỉ cần theo dõi thêm 21 ngày"
      ], a: 0,
      g: "3–5% BN sau khỏi lâm sàng vẫn mang khuẩn vài tháng – năm (VK khu trú túi mật/đường mật) – nguồn lây ngầm nguy hiểm nhất; người là vật chủ duy nhất. Dự phòng: điều trị dứt điểm người lành mang trùng." },

    { c: "Nam 25 tuổi, sốt ngày thứ 4, nhiệt độ tăng dần mỗi ngày (37,8 → 38,6 → 39,4 °C), nhức đầu, mệt, ho khan, buồn nôn, táo bón. Chưa có đào ban.",
      q: "Bệnh nhân đang ở giai đoạn nào và xét nghiệm có giá trị nhất lúc này?",
      o: [
        "Khởi phát (tuần 1) – cấy máu trước kháng sinh, tỷ lệ dương tính khoảng 90%",
        "Toàn phát (tuần 2) – phản ứng Widal 1 lần duy nhất là đủ để chẩn đoán xác định",
        "Lui bệnh (tuần 3–4) – cấy phân vì lúc này vi khuẩn thải qua phân nhiều nhất",
        "Ủ bệnh – chưa cần xét nghiệm gì vì vi khuẩn chưa vào máu, chỉ cần theo dõi thêm"
      ], a: 0,
      g: "Khởi phát (tuần 1): VK bắt đầu giải phóng vào máu, sốt bậc thang tăng dần 2–3 ngày, nhức đầu, ho khan, buồn nôn, táo bón. Cấy máu tuần 1 dương tính 90%, bắt buộc lấy trước KS. Widal cần 2 lần." },

    { c: "Bệnh nhân sốt ngày 10, nằm bất động, vẻ mặt vô cảm, mắt đờ đẫn, hỏi vẫn trả lời chậm chạp. Nhiệt độ 39,8 °C nhưng mạch chỉ 88 lần/phút.",
      q: "Cơ chế nào giải thích các dấu hiệu này?",
      o: [
        "Nội độc tố LPS (kháng nguyên O) gây nhiễm độc thần kinh – tim mạch: typhos, mạch nhiệt phân ly",
        "Kháng nguyên Vi ở vỏ gây viêm não trực tiếp, nên bệnh nhân hôn mê sâu và mất hoàn toàn ý thức",
        "Kháng nguyên H ở lông gây tổn thương nút xoang, nên tim đập chậm hằng định ở mọi giai đoạn",
        "Vi khuẩn xâm nhập trực tiếp vào não gây áp xe, nên bệnh nhân thờ ơ và có mạch chậm tuyệt đối"
      ], a: 0,
      g: "Kháng nguyên O = nội độc tố LPS gây nhiễm độc toàn thân: nhiễm độc thần kinh (trạng thái typhos – bất động, vô cảm, đờ đẫn nhưng vẫn nhận biết kích thích) và tim mạch (mạch chậm tương đối so với nhiệt độ – mạch nhiệt phân ly)." },

    { c: "Nữ 22 tuổi sốt cao liên tục 39,5–40 °C đã 9 ngày. Khám: vài dát hồng 2–3 mm ở bụng, lưỡi khô rìa đỏ giữa phủ rêu trắng, gõ đục và óc ách hố chậu phải, lách mấp mé bờ sườn.",
      q: "Chẩn đoán nghĩ đến nhiều nhất là:",
      o: [
        "Thương hàn thời kỳ toàn phát: sốt cao nguyên, đào ban, lưỡi quay, Padalka (+)",
        "Sốt rét tiên phát: sốt liên tục, lách to, ban xuất huyết và lưỡi khô rêu trắng",
        "Nhiễm khuẩn huyết Gram âm: sốt dao động, ban dạng sởi, có ổ nhiễm khuẩn tiên phát",
        "Viêm ruột thừa cấp: sốt cao 9 ngày, gõ đục hố chậu phải, ban dát hồng ở vùng bụng"
      ], a: 0,
      g: "Toàn phát (tuần 2): sốt cao nguyên 39–40 °C; đào ban dát hồng 2–3 mm, ~10 nốt ở bụng, ngực, mạn sườn (ngày 7–12); lưỡi quay; Padalka (+) gõ đục, óc ách hố chậu phải; gan lách to mềm." },

    { c: "Bệnh nhân nghi thương hàn sốt ngày 8. Công thức máu: bạch cầu 3,8 G/L, đa nhân trung tính giảm, bạch cầu ái toan 0%, tiểu cầu 110 G/L.",
      q: "Nhận định đúng về kết quả này?",
      o: [
        "Phù hợp thương hàn: bạch cầu giảm, đa nhân giảm, ái toan giảm/mất, tiểu cầu giảm",
        "Loại trừ thương hàn: vì thương hàn luôn có bạch cầu đa nhân trung tính tăng rất cao",
        "Gợi ý nhiễm ký sinh trùng: vì ái toan 0% là dấu hiệu đặc trưng của giun sán đường ruột",
        "Gợi ý nhiễm khuẩn huyết Gram dương: bạch cầu giảm luôn gặp trong tụ cầu vàng nặng"
      ], a: 0,
      g: "Huyết học thương hàn: WBC giảm/bình thường, neutrophil giảm, eosinophil giảm/mất, tiểu cầu giảm, men gan tăng nhẹ. Eosinophil giảm/mất là một tiêu chuẩn cận lâm sàng trong bộ ba chẩn đoán." },

    { c: "Bệnh nhân sốt kéo dài 3 tuần, đã tự uống ciprofloxacin 6 ngày ở nhà. Hai lần cấy máu ở bệnh viện đều âm tính nhưng lâm sàng vẫn rất nghi thương hàn.",
      q: "Xét nghiệm tiếp theo có giá trị nhất?",
      o: [
        "Cấy tuỷ xương – dương tính > 90% mọi thời điểm, kể cả sau 5 ngày dùng kháng sinh",
        "Cấy máu lần thứ 3 – vì tuần 3–4 tỷ lệ cấy máu dương tính tăng lên trên mức 95%",
        "Widal 1 lần duy nhất – hiệu giá bất kỳ dương tính đều cho phép chẩn đoán xác định",
        "Cấy nước tiểu – vì vi khuẩn thải qua nước tiểu nhiều nhất sau khi dùng kháng sinh"
      ], a: 0,
      g: "Cấy tuỷ xương là tiêu chuẩn vàng: dương tính > 90% ở mọi thời điểm, kể cả sau 5 ngày dùng KS; chỉ định khi nghi thương hàn mà cấy máu 2–3 lần âm tính. Cấy máu tuần 3–4 giảm còn 30%." },

    { c: "Phản ứng Widal của một bệnh nhân sốt: lần 1 (ngày 7) hiệu giá O 1/80; lần 2 (ngày 18) hiệu giá O 1/320.",
      q: "Đánh giá kết quả?",
      o: [
        "Dương tính: hai lần cách nhau 7–14 ngày, hiệu giá lần 2 tăng gấp 4 lần",
        "Âm tính: vì Widal chỉ dương tính khi lần 2 tăng ít nhất gấp 10 lần lần 1",
        "Không đánh giá được: vì lần 1 phải làm vào ngày đầu tiên khi mới sốt",
        "Âm tính: vì lần 2 phải làm cách lần 1 tối thiểu 30 ngày mới có giá trị"
      ], a: 0,
      g: "Widal làm 2 lần: lần 1 cuối tuần 1, lần 2 cách 7–14 ngày; dương tính khi hiệu giá lần 2 tăng gấp 4 lần so với lần 1 (1/80 → 1/320)." },

    { c: "Bệnh nhân thương hàn ngày 16 đang sốt 39,5 °C, đột ngột vã mồ hôi, da xanh, mạch 130 lần/phút nhỏ, HA 80/50 mmHg, nhiệt độ tụt xuống 36,5 °C; đi ngoài phân đen.",
      q: "Biến chứng và xử trí đúng?",
      o: [
        "Xuất huyết tiêu hoá: bất động, chườm lạnh, thuốc cầm máu, truyền máu tươi",
        "Lui bệnh bình thường: nhiệt độ hạ là dấu hiệu tốt, cho bệnh nhân ra viện sớm",
        "Sốc nội độc tố đơn thuần: chỉ cần dexamethason, không cần truyền máu gì thêm",
        "Thủng ruột: mổ ngay mà không cần chống sốc hay đánh giá thêm bất kỳ điều gì"
      ], a: 0,
      g: "Xuất huyết tiêu hoá (~15%, tuần 2–3): mạch nhanh nhỏ, HA tụt, nhiệt độ giảm đột ngột, phân đen. Xử trí: bất động, chườm lạnh, cầm máu, truyền máu tươi. Nhiệt độ hạ đột ngột ở tuần 2–3 là dấu hiệu báo động, không phải lui bệnh." },

    { c: "Bệnh nhân thương hàn tuần 3, đã hết sốt 2 ngày, đột ngột đau dữ dội hố chậu phải rồi lan khắp bụng, bụng co cứng, mạch nhanh nhỏ, HA tụt; X-quang có liềm hơi dưới hoành.",
      q: "Xử trí đúng nhất?",
      o: [
        "Thủng ruột: chống sốc, can thiệp ngoại khoa khẩn cấp và đổi kháng sinh",
        "Xuất huyết tiêu hoá: bất động, chườm lạnh, truyền máu tươi, theo dõi nội khoa",
        "Viêm túi mật: kháng sinh và giảm đau, không cần can thiệp ngoại khoa sớm",
        "Tái phát thương hàn: dùng lại kháng sinh cũ thêm 7 ngày, không cần phẫu thuật"
      ], a: 0,
      g: "Thủng ruột (1–3%, tuần 2–3 hoặc hồi phục): đau dữ dội hố chậu phải/toàn bụng, sốc, co cứng thành bụng, liềm hơi dưới hoành. Xử trí: chống sốc + ngoại khoa khẩn cấp, phải đổi kháng sinh. Hết sốt không loại trừ biến chứng." },

    { c: "Bệnh nhân thương hàn tuần 2 bỗng đau ngực, mạch nhanh, tiếng tim mờ, loạn nhịp, HA thấp; điện tim có sóng T dẹt và âm.",
      q: "Biến chứng và hướng điều trị bổ sung?",
      o: [
        "Viêm cơ tim do nhiễm độc – dùng dexamethason sớm, liều cao kèm hồi sức tim mạch",
        "Nhồi máu cơ tim do xơ vữa – chụp mạch vành can thiệp ngay, ngừng kháng sinh",
        "Viêm màng ngoài tim mủ – chọc tháo dịch màng tim, không cần dùng corticoid",
        "Rối loạn nhịp lành tính – không cần xử trí gì, chỉ theo dõi điện tim mỗi tuần"
      ], a: 0,
      g: "Viêm cơ tim (1–5%) là nguyên nhân tử vong cao: đau ngực, mạch nhanh, tiếng tim mờ, loạn nhịp, HA thấp; ECG T dẹt/âm, ST đảo. Corticoid (dexamethason) chỉ định ở ca nặng: choáng nội độc tố, viêm cơ tim." },

    { c: "Bệnh nhân thương hàn nặng có sốc nội độc tố. Bác sĩ trẻ ngần ngại dùng corticoid vì sợ “làm tăng thủng ruột và tái phát”.",
      q: "Nhận định đúng theo slide?",
      o: [
        "Dexamethason sớm, liều cao giảm tử vong, không làm tăng thủng ruột hay tái phát",
        "Corticoid chống chỉ định tuyệt đối vì luôn gây thủng ruột ở bệnh nhân thương hàn",
        "Corticoid chỉ dùng cho thể nhẹ để hạ sốt nhanh, không dùng khi có sốc nội độc tố",
        "Corticoid chỉ có tác dụng ngừa tái phát, không ảnh hưởng gì tới tỷ lệ tử vong"
      ], a: 0,
      g: "Corticoid (dexamethason) chỉ định ca nặng (choáng nội độc tố, viêm cơ tim); dùng sớm liều cao giúp giảm tử vong; không làm tăng nguy cơ thủng ruột hay tái phát; liều khởi đầu 3 mg/kg TM/uống." },

    { c: "Bệnh nhân thương hàn sốt ngày 7 nhập viện ở vùng có nhiều báo cáo Salmonella typhi kháng chloramphenicol nhưng còn nhạy fluoroquinolon. Bệnh nhân uống được.",
      q: "Kháng sinh phù hợp nhất theo slide?",
      o: [
        "Ciprofloxacin uống 5–7 ngày – tỷ lệ khỏi khoảng 98%, tái phát dưới 2%",
        "Chloramphenicol uống đến khi hết sốt 10 ngày – rẻ và an toàn với tuỷ xương",
        "Ampicillin uống 3 ngày – đủ diệt khuẩn vì thương hàn là bệnh tự giới hạn",
        "Không dùng kháng sinh – chỉ bù dịch, dinh dưỡng, chờ bệnh lui sau 4 tuần"
      ], a: 0,
      g: "Kháng sinh hiện đại ưu tiên: fluoroquinolon (cipro, oflo, peflo) uống 5–7 ngày, khỏi 98%, tái phát < 2%. Chloramphenicol hạn chế vì ức chế tuỷ xương và kháng rất cao. Kháng sinh sớm giúp giảm tử vong < 1%." },

    { c: "Bệnh nhân thương hàn tại vùng ghi nhận nhiều chủng kháng fluoroquinolon; bệnh nhân nôn nhiều, không uống được.",
      q: "Lựa chọn kháng sinh hợp lý?",
      o: [
        "Ceftriaxone 2–3 g/ngày tiêm tĩnh mạch trong 5–7 ngày",
        "Ciprofloxacin uống liều gấp đôi trong 14 ngày liên tục",
        "Chloramphenicol tiêm tĩnh mạch liên tục đến hết sốt 30 ngày",
        "Metronidazole truyền tĩnh mạch 7 ngày kết hợp bù dịch"
      ], a: 0,
      g: "Cephalosporin thế hệ 3 (ceftriaxone 2–3 g/ngày, cefotaxime) tiêm TM 5–7 ngày – đặc biệt cho vùng kháng fluoroquinolon." },

    { c: "Bệnh nhân thương hàn ngày 12 đang dùng kháng sinh, hết sốt dần. Người nhà mang cơm nắm, xôi, thịt nướng vào bồi dưỡng cho “mau lại sức”.",
      q: "Lời khuyên đúng về dinh dưỡng?",
      o: [
        "Ăn dạng lỏng, mềm, đủ chất – rất quan trọng để phòng ngừa thủng ruột",
        "Ăn thức ăn cứng nhiều đạm để nhanh hồi phục vì đã qua giai đoạn nguy hiểm",
        "Nhịn ăn hoàn toàn đến khi xét nghiệm phân âm tính để ruột được nghỉ ngơi",
        "Ăn uống tuỳ ý vì kháng sinh đã diệt hết vi khuẩn, không còn nguy cơ gì nữa"
      ], a: 0,
      g: "Dinh dưỡng dạng lỏng, mềm – tối quan trọng để phòng ngừa thủng ruột. Biến chứng xuất huyết, thủng ruột hay xảy ra tuần 2–3 và cả giai đoạn hồi phục dù đã hết sốt." },

    { c: "Bệnh nhân sốt cao 10 ngày, có từng cơn rét run, nhiệt độ dao động mạnh trong ngày, ban dát sẩn dạng sởi, có ổ áp xe ở cẳng chân; hồng cầu giảm rõ.",
      q: "Chẩn đoán nghĩ đến nhiều hơn và xét nghiệm quyết định?",
      o: [
        "Nhiễm khuẩn huyết – cấy máu tìm vi khuẩn gây bệnh",
        "Thương hàn – phản ứng Widal một lần là đủ chẩn đoán",
        "Sốt rét tiên phát – cấy tuỷ xương tìm Salmonella typhi",
        "Thương hàn – siêu âm bụng thấy hạch mạc treo là đủ"
      ], a: 0,
      g: "Nhiễm khuẩn huyết Gram (−): sốt có cơn rét run, nhiệt độ dao động mạnh, mạch nhanh, HC giảm rõ, ban dát sẩn dạng sởi, có ổ nhiễm khuẩn tiên phát. Quyết định: cấy máu." },

    { c: "Nam 30 tuổi làm rẫy ở vùng rừng núi, sốt liên tục 5 ngày, sau đó dần xuất hiện từng cơn rét run – sốt nóng – vã mồ hôi; hồng cầu giảm rõ.",
      q: "Xét nghiệm quyết định để phân biệt với thương hàn?",
      o: [
        "Tìm ký sinh trùng sốt rét trong máu, kết hợp yếu tố dịch tễ",
        "Cấy tuỷ xương tìm Salmonella typhi vì đây là tiêu chuẩn vàng",
        "Phản ứng Widal 2 lần để đánh giá hiệu giá kháng thể tăng",
        "Siêu âm bụng tìm hạch mạc treo và đo kích thước lá lách"
      ], a: 0,
      g: "Sốt rét tiên phát: lúc đầu sốt liên tục, sau chuyển dần thành cơn sốt rét điển hình (rét run – sốt nóng – vã mồ hôi), HC giảm rõ. Quyết định: KST sốt rét trong máu (+), dịch tễ sốt rét." },

    { c: "Bệnh nhân thương hàn đã hết sốt ở tuần 4, ra viện. Ba tuần sau, ở nhà, bệnh nhân sốt lại và đau bụng.",
      q: "Giải thích phù hợp nhất?",
      o: [
        "Giai đoạn hồi phục 2–3 tháng là lúc tái phát và biến chứng dễ xảy ra dù đã hết sốt",
        "Thương hàn không bao giờ tái phát, chắc chắn bệnh nhân đã nhiễm một bệnh khác",
        "Đây là thời kỳ ủ bệnh lần hai do miễn dịch sau thương hàn chỉ tồn tại vài ngày",
        "Đây là dấu hiệu bệnh nhân trở thành người mang khuẩn mạn tính trong túi mật"
      ], a: 0,
      g: "Thời kỳ hồi phục kéo dài 2–3 tháng; biến chứng nặng (xuất huyết, thủng ruột) và tái phát có nguy cơ cao nhất, dù BN đã hết sốt. Người mang khuẩn mạn tính không có biểu hiện lâm sàng." },

    { c: "Bệnh nhân thương hàn tuần 3 xuất hiện đau hạ sườn phải, vàng da; ấn điểm túi mật làm bệnh nhân ngừng thở.",
      q: "Biến chứng nào và ý nghĩa dịch tễ liên quan?",
      o: [
        "Viêm túi mật (Murphy +); túi mật cũng là nơi vi khuẩn khu trú gây mang khuẩn mạn",
        "Thủng ruột thể không điển hình; cần mổ ngay vì đau hạ sườn phải là đặc hiệu",
        "Viêm cơ tim nhiễm độc; Murphy dương tính phản ánh tổn thương cơ tim thất phải",
        "Viêm màng não; vàng da là biểu hiện của tăng áp lực nội sọ do nội độc tố"
      ], a: 0,
      g: "Viêm túi mật (1–2%): đau hạ sườn phải, vàng da, điểm túi mật đau, Murphy (+). Vi khuẩn khu trú túi mật/đường mật là cơ sở của 3–5% người mang khuẩn mạn tính sau khỏi bệnh." },

    { c: "Bé 4 tuổi ở vùng lưu hành thương hàn; mẹ hỏi tại sao các bé 1–5 tuổi trong xóm mắc nhiều hơn trẻ sơ sinh.",
      q: "Giải thích theo giáo trình?",
      o: [
        "Kháng thể từ mẹ đã giảm trong khi trẻ chưa có miễn dịch mắc phải nên nguy cơ cao nhất",
        "Trẻ 1–5 tuổi có túi mật lớn hơn nên vi khuẩn khu trú dễ hơn và gây bệnh nhiều hơn",
        "Trẻ sơ sinh không bao giờ uống nước nên tuyệt đối không thể bị lây bệnh thương hàn",
        "Trẻ 1–5 tuổi chỉ mắc phó thương hàn, không mắc thương hàn do S. typhi gây ra"
      ], a: 0,
      g: "GT: ở nơi lưu hành, trẻ 1–5 tuổi có nguy cơ mắc cao nhất khi kháng thể từ mẹ giảm và chưa có miễn dịch mắc phải. Ở nước ta đa số bệnh nhân < 30 tuổi." },

    { c: "Trung tâm y tế huyện lập kế hoạch phòng chống thương hàn sau vụ dịch ở vùng thường xuyên ngập lụt.",
      q: "Gói biện pháp đúng và đầy đủ nhất?",
      o: [
        "Nước sạch, quản lý chất thải, ăn chín uống sôi, điều trị người lành mang trùng, vaccine",
        "Uống kháng sinh dự phòng đại trà cho toàn huyện, không cần xử lý nguồn nước và chất thải",
        "Phun thuốc diệt muỗi toàn huyện vì muỗi là vật trung gian truyền bệnh thương hàn chính",
        "Tiêu huỷ gia cầm, gia súc trong vùng dịch vì động vật là ổ chứa chính của S. typhi"
      ], a: 0,
      g: "Dự phòng: môi trường (an toàn nguồn nước, chất thải, cống rãnh, ăn chín uống sôi); quản lý mầm bệnh (cách ly BN, xử lý chất thải, điều trị dứt điểm người lành mang trùng 3–5%); đặc hiệu: vaccine TAB (tiêm) hoặc sống giảm độc lực (uống). Người là vật chủ duy nhất." },

    { c: "Sinh viên được hỏi vì sao biến chứng xuất huyết và thủng ruột thương hàn hay xảy ra ở hố chậu phải, vào tuần 2–3.",
      q: "Giải thích phù hợp nhất?",
      o: [
        "Tổn thương ruột đặc hiệu ở hồi tràng (vùng hố chậu phải) nặng dần, loét sâu vào tuần 2–3",
        "Vi khuẩn chỉ khu trú ở dạ dày, đến tuần 2–3 thì lan dần xuống đại tràng trái gây loét",
        "Nội độc tố làm co thắt cơ hoành, gây đau lan xuống hố chậu phải ngay từ tuần đầu tiên",
        "Thuốc kháng sinh gây loét ruột, nên biến chứng chỉ xảy ra khi đã dùng kháng sinh lâu"
      ], a: 0,
      g: "Thương hàn gây tổn thương ruột đặc hiệu; vùng hố chậu phải (hồi tràng – thêm để hiểu: mảng Peyer) đau, Padalka (+). Xuất huyết (15%) và thủng (1–3%) hay xảy ra tuần 2–3, khi tổn thương nặng và thải khuẩn nhiều nhất." }
  ]
});
