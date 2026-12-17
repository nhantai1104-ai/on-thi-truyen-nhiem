/* ============================================================
   BÀI 3 – SỐC NHIỄM KHUẨN
   Nguồn chính: slide "Nhiễm khuẩn huyết và sốc nhiễm khuẩn" – ThS.BSNT. Lê Ngọc Khánh Linh (68 slide, OneNote)
   Bổ sung: Giáo trình Truyền nhiễm ĐH KTYD Đà Nẵng 2020, tr. 13–17
   [GT] = ý lấy từ giáo trình · [!] = slide và giáo trình khác nhau
   Khái niệm, SOFA/qSOFA, bệnh sinh, tổn thương cơ quan → xem Bài 2.
   ============================================================ */
addLesson({
  id: "bai-03",
  so: 3,
  ten: "Sốc nhiễm khuẩn",
  nguon: "Slide NKH – sốc NK (68 slide) + Giáo trình tr. 13–17",
  mucTieu: [
    "Nêu tác nhân gây sốc nhiễm khuẩn thường gặp ở Việt Nam.",
    "Trình bày các triệu chứng lâm sàng và biến chứng của sốc nhiễm khuẩn.",
    "Nêu tiêu chuẩn chẩn đoán, phương pháp điều trị và phòng bệnh sốc nhiễm khuẩn."
  ],

  phan: [
    {
      h: "1. Định nghĩa",
      blocks: [
        { t: "note", kind: "key", text: "**Sốc nhiễm khuẩn (Sepsis-3)**: là ==nhiễm khuẩn huyết kèm huyết áp thấp kéo dài==, ==đòi hỏi thuốc vận mạch để duy trì MAP ≥ 65 mmHg== **và** có ==lactate huyết thanh > 2 mmol/L (18 mg/dL)== **mặc dù đã bù dịch đủ**. Với tiêu chuẩn này, ==tử vong bệnh viện > 40%==." },
        { t: "flow", title: "Chẩn đoán sốc NK theo Sepsis-3", steps: [
          { h: "Nhiễm khuẩn huyết", d: ["Nhiễm trùng + SOFA tăng ≥ 2"] },
          { h: "Đã bù đủ dịch", d: ["Vẫn tụt HA"] },
          { h: "Cần vận mạch", d: ["Để giữ ==MAP ≥ 65 mmHg=="] },
          { h: "Lactate > 2 mmol/L", d: ["→ **Sốc nhiễm khuẩn** (thiếu 1 trong 2 → chưa đủ)"] }
        ]},
        { t: "list", items: [
          { x: "[GT] **Định nghĩa cũ** – sốc nhiễm trùng gồm", sub: [
            "Nhiễm trùng có biểu hiện toàn thân (sepsis).",
            "**Hạ HA**: HATT < 90 mmHg hoặc giảm > 40 mmHg so với bình thường (hoặc đo HA động mạch xâm lấn); không có lý do khác gây hạ HA.",
            "Hạ HA kéo dài **≥ 1 giờ dù bù đủ dịch**, hoặc phải dùng vận mạch mới giữ HATT ≥ 90 / HATB ≥ 70 mmHg."
          ]},
          "[GT] Sốc NK là ==cấp cứu nội khoa==, tử vong ==40–70%== nếu không xử lý kịp.",
          "[GT] Ranh giới giữa NKH nặng và sốc rất mong manh → ==điều trị tích cực NKH nặng là cách phòng sốc==.",
          "[GT] **Bản chất ban đầu là sốc giảm thể tích**; không bù dịch kịp + điều trị nhiễm trùng không thích đáng → ==sốc lạnh (sốc giảm động – hypokinetic)== → giảm tưới máu mô → toan máu, thiểu niệu, rối loạn ý thức."
        ]}
      ]
    },

    {
      h: "2. Tác nhân và yếu tố nguy cơ",
      blocks: [
        { t: "table", title: "Ổ nhiễm khuẩn → vi khuẩn (slide)", head: ["Ổ nhiễm khuẩn", "Vi khuẩn"], rows: [
          ["Hô hấp dưới", "Phế cầu, Klebsiella pneumoniae, tụ cầu vàng, E. coli, Haemophilus, Gram âm, kỵ khí"],
          ["Tiết niệu", "E. coli, Proteus, Klebsiella, Pseudomonas"],
          ["Mô mềm", "Tụ cầu vàng, tụ cầu trắng, liên cầu, Gram âm, kỵ khí"],
          ["Tiêu hoá", "E. coli, Streptococcus faecalis, Acinetobacter, Enterobacter, Salmonella"],
          ["Cơ quan sinh dục", "Lậu cầu, trực khuẩn Gram âm, Streptococci, kỵ khí"]
        ]},
        { t: "list", items: [
          "Tác nhân gây sốc kèm **ban xuất huyết** hay gặp ở Việt Nam: ==não mô cầu==, ==liên cầu lợn (S. suis)==.",
          "Các nhóm có trong bảng KS kinh nghiệm của slide: ==Enterobacteriaceae (kể cả sinh ESBL)==, ==P. aeruginosa==, ==Burkholderia pseudomallei== (bệnh Whitmore).",
          "Ổ nhiễm tiên phát hay gặp: **viêm phổi, NK tiêu hoá, NK tiết niệu, NK da – vết mổ – dụng cụ xâm lấn**."
        ]},
        { t: "flow", title: "[GT] Bệnh nguyên – cơ chế sốc", steps: [
          { h: "Yếu tố khởi đầu", d: ["Mảnh vách VK (==peptidoglycan, acid teichoic==), ngoại – nội độc tố; ==LPS với lõi lipid A== được nghiên cứu nhiều nhất"] },
          { h: "Đích tác động", d: ["**Thể dịch**: hoạt hoá bổ thể (C3a, C5a), yếu tố XII", "**Tế bào**: hoạt hoá đại thực bào, đơn nhân → cytokin (TNF, IL-1, IL-6, IL-8)"] },
          { h: "Hậu quả", d: ["Hoạt hoá đông máu (theo độ nặng); BC trung tính dính nhau và dính nội mạc → ==ARDS==; acid arachidonic, gốc tự do, men tiêu thể → tổn thương nội mô → ==tăng thấm + dãn mạch== (biểu hiện sốc giảm thể tích)"] },
          { h: "Cường độ, vị trí chất trung gian", d: ["Giải thích giai đoạn LS, tiến triển, khả năng hồi phục"] }
        ]},
        { t: "tree", root: "[GT] Suy tuần hoàn cấp – 3 cơ chế", kids: [
          { h: "Giảm thể tích tuyệt đối", d: ["Dịch thoát ra ngoài lòng mạch"] },
          { h: "Giảm thể tích tương đối", d: ["==Liệt mạch== do giảm trương lực mạch máu"] },
          { h: "Tim không bù trừ nổi", d: ["Tác dụng ==inotrope (−)== của nhiều chất trong máu"] }
        ]},
        { t: "tree", root: "Yếu tố nguy cơ sốc NK – “SEPSIS”", kids: [
          { h: "S – Suppressed immune system", d: ["Suy giảm miễn dịch"] },
          { h: "E – Extreme age", d: ["Tuổi quá nhỏ (nhũ nhi) hoặc quá lớn (người già)"] },
          { h: "P – People with organ transplant", d: ["Người ghép tạng"] },
          { h: "S – Surgical procedure", d: ["Phẫu thuật/thủ thuật xâm lấn bất kỳ"] },
          { h: "I – Indwelling devices", d: ["Dụng cụ lưu: sonde tiểu, đường truyền trung tâm, mở khí quản…"] },
          { h: "S – Sickness (chronic)", d: ["Bệnh mạn: ĐTĐ, nghiện rượu, suy thận, suy gan"] }
        ]}
      ]
    },

    {
      h: "3. Lâm sàng",
      blocks: [
        { t: "list", items: [
          "Gồm 3 nhóm (như NKH): **triệu chứng ổ nhiễm tiên phát**, **thay đổi sinh hiệu + tổn thương cơ quan**, **triệu chứng bệnh nền** → chi tiết Bài 2.",
          "**Hạ HA**: HATT < 90 mmHg, HATB < 70 mmHg, hoặc giảm > 40 mmHg so với nền.",
          "Rối loạn tuần hoàn chính trong sốc NK: ==dãn động mạch, tĩnh mạch, mao mạch==; cung lượng tim giảm + dãn mạch → hạ HA và sốc."
        ]},
        { t: "flow", title: "[GT] Dấu hiệu suy tuần hoàn cấp trên da", steps: [
          { h: "Sốc nóng (cường hoạt tính)", d: ["Giải phóng histamin → ==giãn mạch==: da ==khô, nóng==, đầu chi ấm, màu sắc bình thường"] },
          { h: "Sốc lạnh (giảm hoạt tính)", d: ["==Co mạch ngoại biên==: đầu chi, da lạnh; móng tay, mũi, tai tím; ==mảng tím ở đầu gối và chi=="] },
          { h: "Nặng", d: ["Hoại tử da; ấn da màu không hồi phục ngay (==thời gian làm đầy mao mạch kéo dài==) → mảng xám"] }
        ]},
        { t: "table", title: "[GT] Phân biệt sốc nóng và sốc lạnh", head: ["Triệu chứng", "Sốc nóng (hyperkinetic)", "Sốc lạnh (hypokinetic)"], rows: [
          ["Nhịp tim", "↑, ==mạch nảy mạnh==", "↑, ==mạch yếu=="],
          ["Huyết áp", "Bình thường, ==hiệu áp rộng==", "↓, ==hiệu áp kẹp=="],
          ["Dấu vằn hổ (marbrure) ở đầu gối", "−", "+"],
          ["Suy tim trên lâm sàng", "−", "+"],
          ["Đầu chi", "Nóng, khô, tưới máu tốt", "Lạnh, vân tím"],
          ["Nước tiểu (đặt sonde theo dõi)", "Bình thường hoặc giảm", "==< 20 mL/giờ=="]
        ]},
        { t: "list", items: [
          "[GT] **Hạ HA xuất hiện chậm** vì giai đoạn đầu cơ thể còn bù trừ; mạch nhỏ, bất định, lúc nhanh lúc chậm, tứ chi lạnh.",
          "[GT] Nước tiểu ==< 20 mL/giờ== là vô niệu → suy thận cấp.",
          "[GT] Khi sốc xuất hiện, **nhiệt độ giảm**, có khi tụt thấp.",
          "[GT] BN thường ==tỉnh, chỉ vật vã, lo lắng, thở nhanh==.",
          "[GT] ==Sốc + hôn mê → phải tìm kỹ nguyên nhân khác==, vì sốc NK ít khi gây hôn mê (trừ khi xử trí quá muộn, thiếu oxy não lâu).",
          "[GT] Đau cơ dữ dội, chuột rút lan toả (thiếu oxy tổ chức); tử ban, bầm tím lan toả.",
          "Tưới máu (slide): đầu – da nóng đỏ bừng; sau – da mát, tím, nổi bông, tinh thần thay đổi, thiểu niệu; muộn – giảm/mất nhu động ruột."
        ]},
        { t: "table", title: "Biến chứng", head: ["Biến chứng", "Tỷ lệ BN"], rows: [
          ["Hội chứng ARDS", "20–30%"],
          ["Suy thận cấp", "40–50% (RL thận gặp 50% BN sốc NK, tăng tử vong ×6)"],
          ["CIVD (DIC)", "30–40%"],
          ["MODS", "Rối loạn ≥ 2 cơ quan → tử vong"]
        ]}
      ]
    },

    {
      h: "4. Chẩn đoán",
      blocks: [
        { t: "list", items: [
          "[GT] **Giai đoạn sớm rất khó chẩn đoán** (tương ứng sốc nóng): chú ý triệu chứng nhẹ không đặc hiệu — ==mệt đột ngột, kiệt sức, lo lắng, thay đổi hành vi, buồn nôn, thở nhanh==; ==huyết áp== báo động hay xác định sốc.",
          "[GT] Có trường hợp sốc **đột ngột, nhiễm độc nặng ngay từ đầu** (==tử ban ác tính do não mô cầu==) với co mạch mạnh (sốc lạnh); ==bù dịch kịp và đủ thường hồi phục nhanh, không qua giai đoạn suy tim==.",
          "==Lactate máu== dùng để nghi ngờ thiếu oxy cơ quan, là chỉ số chẩn đoán NKH nặng và sốc NK; lactate càng cao sốc càng nặng."
        ]},
        { t: "flow", title: "[GT] Các bước chẩn đoán", steps: [
          { h: "Xác định bản chất sốc", d: ["Tìm triệu chứng nhiễm trùng (hội chứng NK nặng, ảnh hưởng phủ tạng, đường vào). Sốt/hạ nhiệt, tăng/giảm BC ==nếu là dấu duy nhất thì không đặc hiệu=="] },
          { h: "Đánh giá hậu quả – LS", d: ["Mức hạ HA, tuần hoàn ngoại vi, thận (vô niệu → lọc máu), phổi (ARDS → thở máy), thần kinh, tiêu hoá (chảy máu, tắc ruột, viêm đại tràng thiếu máu)"] },
          { h: "Đánh giá hậu quả – CLS", d: ["==Lactate > 2 mmol/L==, điện giải, creatinin; gan (ứ mật, tiêu tế bào, suy gan); đông – cầm máu (DIC, tiêu sợi huyết)"] },
          { h: "Xác định nguyên nhân", d: ["==Cấy máu==; tìm VK ở đường vào, ổ di bệnh (nhuộm soi, cấy bệnh phẩm)"] }
        ]},
        { t: "table", title: "[GT] Chẩn đoán phân biệt – sốc không do nhiễm trùng", head: ["Cơ chế", "Nguyên nhân", "Lâm sàng", "Cận lâm sàng"], rows: [
          ["Nghẽn mạch máu về tim", "Thuyên tắc phổi", "Đau ngực, suy tim phải, viêm TM", "ECG, X quang, khí máu, xạ hình/chụp mạch phổi"],
          ["Suy tim", "Chèn ép do tràn dịch màng tim", "==Mạch nghịch lý==, suy tim phải hay toàn bộ", "ECG, siêu âm"],
          ["Suy tim", "Nhồi máu cơ tim, loạn nhịp", "Đau ngực, suy tim toàn bộ", "ECG, troponin, siêu âm"],
          ["Giảm thể tích thật/tương đối", "Chảy máu", "Xanh, chảy máu ra ngoài", "Công thức máu"],
          ["Giảm thể tích thật/tương đối", "Phản vệ", "Đỏ da, phù Quincke", ""],
          ["Giảm thể tích thật/tương đối", "Viêm tuỵ cấp", "Đau bụng", "Amylase máu ↑"]
        ]}
      ]
    },

    {
      h: "5. Nguyên tắc điều trị – gói 1 giờ",
      blocks: [
        { t: "tree", root: "Điều trị sốc nhiễm khuẩn – 3 trụ cột", kids: [
          { h: "Bù thể tích", d: ["Truyền dịch sớm, nhanh, đủ"] },
          { h: "Thuốc vận mạch", d: ["Duy trì MAP ≥ 65 mmHg"] },
          { h: "Kiểm soát nhiễm khuẩn", d: ["Kháng sinh sớm + xử trí ổ nhiễm"] }
        ]},
        { t: "flow", title: "Surviving Sepsis Campaign – gói 1 giờ (bắt đầu trong 1 giờ)", steps: [
          { h: "Đo lactate", d: ["==Đo lại nếu lactate ban đầu > 2 mmol/L== (khuyến cáo yếu, bằng chứng thấp)"] },
          { h: "Cấy máu", d: ["==Trước khi dùng kháng sinh== (best practice)"] },
          { h: "Kháng sinh phổ rộng", d: ["Khuyến cáo mạnh, bằng chứng trung bình"] },
          { h: "Truyền nhanh 30 mL/kg dịch tinh thể", d: ["Khi ==tụt HA hoặc lactate ≥ 4 mmol/L== (khuyến cáo mạnh, bằng chứng thấp)"] },
          { h: "Vận mạch", d: ["Nếu tụt HA ==trong hoặc sau bù dịch== để giữ ==MAP ≥ 65 mmHg== (khuyến cáo mạnh, bằng chứng trung bình)"] }
        ]},
        { t: "list", items: [
          "Bằng chứng mới (BMJ 2016): vận mạch sớm (1–6 giờ), ==kháng sinh sớm==, vài lít dịch ban đầu, nuôi ăn đường ruột, liệu pháp insulin, an thần, ==thông khí bảo vệ phổi==, liệu pháp đích phân tử; ==EGDT (liệu pháp theo mục tiêu sớm) đã bị bác bỏ==."
        ]}
      ]
    },

    {
      h: "6. Bù dịch",
      blocks: [
        { t: "note", kind: "key", text: "==QUAN TRỌNG HÀNG ĐẦU: TRUYỀN DỊCH SỚM.==" },
        { t: "list", items: [
          "Tỷ lệ và lượng dịch tuỳ ==thể tích máu và tình trạng tim mạch==.",
          "Truyền ==30 mL/kg trong 3 giờ đầu==, điều chỉnh theo ==nhịp tim, lượng tiểu, huyết áp==.",
          "Tiếp tục bù đến khi đạt mục tiêu dựa vào thông số lâm sàng hoặc ==CVP 8–12 cmH₂O==.",
          "Dung dịch: ==NaCl 0,9%, Ringer lactat==; dung dịch ==albumin==.",
          "**Dấu thừa dịch**: ==khó thở, tăng CVP, ran phổi, phù phổi== trên X quang và lâm sàng → dừng/giảm dịch."
        ]},
        { t: "note", kind: "warn", text: "[!] **GT**: bù dịch trong 20 phút theo CVP, có thể dùng ==dung dịch keo 500 mL (người lớn) hay 20 mL/kg (trẻ)==, chưa đáp ứng thì bù lần 2. **Slide** (Surviving Sepsis): ==tinh thể 30 mL/kg trong 3 giờ đầu==. ==Làm bài theo slide.==" }
      ]
    },

    {
      h: "7. Thuốc vận mạch và corticoid",
      blocks: [
        { t: "list", items: [
          "Mục tiêu: ==duy trì MAP > 65 mmHg== (1C).",
          "==Norepinephrin và dopamin: chọn đầu tiên== (1C).",
          "==Epinephrin hoặc vasopressin== dùng thay thế khi sốc NK ==không đáp ứng norepinephrin hoặc dopamin== (2B)."
        ]},
        { t: "table", title: "Thuốc vận mạch – liều và tác dụng", head: ["Thuốc", "Liều", "Tần số tim", "Co bóp", "Co mạch (SVR)"], rows: [
          ["**Norepinephrin**", "0,05–0,5 µg/kg/phút", "++", "++", "==+++=="],
          ["**Dopamin**", "5–20 µg/kg/phút", "++", "++", "++"],
          ["**Epinephrin**", "0,05–2 µg/kg/phút", "==+++==", "+++", "++"],
          ["**Phenylephrin**", "2–10 µg/kg/phút", "==0==", "0", "+++"],
          ["**Vasopressin**", "0,04 đơn vị/phút", "0", "0", "Co mạch"],
          ["**Dobutamin** (inotrope)", "2,5–10 µg/kg/phút", "+", "==+++==", "==− (dãn mạch)=="]
        ]},
        { t: "note", kind: "tip", text: "Thêm để hiểu: dobutamin **tăng co bóp nhưng dãn mạch** → dùng khi có **rối loạn chức năng tim**, không dùng đơn độc để nâng HA. Phenylephrin **co mạch thuần**, không tăng nhịp tim." },
        { t: "note", kind: "warn", text: "[!] **GT** (phác đồ cũ): **dopamin 10–20 µg/kg/phút** (tăng dần 2–5 µg/kg/phút mỗi 10 phút) là thuốc đầu tay; suy tim → dopamin 20 + **dobutamin 5–15**; không cải thiện → **adrenalin 0,5–5 µg/kg/phút**; người lớn đặt **Swan-Ganz** theo dõi áp lực ĐM phổi bít; trẻ liệt mạch → **noradrenalin 0,5–5** ± dobutamin, hoặc adrenalin đơn độc. **Slide**: ==norepinephrin hoặc dopamin chọn đầu==, epinephrin/vasopressin thay thế. ==Làm bài theo slide.==" },
        { t: "list", items: [
          { x: "**Corticoid**", sub: [
            "==Hydrocortison chỉ dùng trong sốc NK ở người lớn khi HA đáp ứng kém với truyền dịch và vận mạch== (2C).",
            "==Không quá 200 mg/ngày== (1A) — ví dụ 50 mg mỗi 6 giờ (± fludrocortison 50 µg/ngày).",
            "==Không dùng dexamethason nếu có sẵn hydrocortison== (2B).",
            "Hydrocortison nên ==truyền liên tục, không tiêm bolus lặp lại== (2D).",
            "Lợi ích corticoid giới hạn ở ==sốc phụ thuộc vận mạch dù đã bù đủ dịch==."
          ]}
        ]}
      ]
    },

    {
      h: "8. Kiểm soát nhiễm khuẩn",
      blocks: [
        { t: "list", items: [
          { x: "**Kháng sinh**", sub: [
            "Chỉ định ==càng sớm càng tốt ngay sau khi cấy máu== hoặc dịch cơ thể khác.",
            "Chưa có KQ: chọn KS theo ==ổ nhiễm tiên phát và dự đoán VK==.",
            "Đường ==TM, liều cao==; chú ý ==chức năng thận==; biết đề kháng ở bệnh viện, cộng đồng.",
            "Có KQ cấy máu: điều trị theo ==kháng sinh đồ== hoặc tuỳ diễn tiến LS.",
            "[GT] Điều trị ngay lập tức, ==không chờ kết quả xét nghiệm==."
          ]}
        ]},
        { t: "table", title: "Bảng II.10 – Kháng sinh kinh nghiệm theo vi khuẩn", head: ["Vi khuẩn", "Lựa chọn", "Thay thế"], rows: [
          ["Gram âm đường ruột họ **Enterobacteriaceae**", "Ciprofloxacin 400 mg × 2–3 lần/ngày (tối đa 1.200 mg/ngày) TM; ==ceftriaxon 2 g TM chậm mỗi 12 giờ==", "Cephalosporin thế hệ 3, 4 khác; fluoroquinolon khác"],
          ["Enterobacteriaceae ==sinh ESBL==", "==Ertapenem 1 g/ngày==, truyền TM 3–4 giờ", "Imipenem-cilastatin 500 mg mỗi 6 giờ; meropenem 1 g mỗi 8 giờ; doripenem 500 mg mỗi 8 giờ"],
          ["**P. aeruginosa**", "==Ceftazidim 2 g TM, cefepim 2 g TM chậm mỗi 8 giờ, piperacillin-tazobactam 4,5 g mỗi 6 giờ==", "Ciprofloxacin 400–1.200 mg/ngày; imipenem 1 g mỗi 6–8 giờ; meropenem 1 g mỗi 8 giờ"],
          ["**Burkholderia pseudomallei**", "==Ceftazidim 2 g TM chậm mỗi 8 giờ==", "Imipenem 1 g mỗi 8 giờ; meropenem 1 g mỗi 8 giờ"]
        ]},
        { t: "table", title: "Kháng sinh kinh nghiệm theo loại nhiễm trùng (BN nặng, chức năng thận bình thường – liều đầu STAT)", head: ["Nhiễm trùng", "Ví dụ phác đồ"], rows: [
          ["Viêm phổi cộng đồng", "Ceftriaxon 2 g/ngày + azithromycin 500 mg/ngày (± phủ MRSA); dị ứng penicillin: aztreonam + moxifloxacin"],
          ["Viêm phổi cộng đồng có nguy cơ P. aeruginosa", "β-lactam chống Pseudomonas + azithromycin + tobramycin 7 mg/kg/ngày (± MRSA)"],
          ["Viêm phổi liên quan chăm sóc y tế, nguy cơ đa kháng", "β-lactam/carbapenem chống Pseudomonas (± MRSA); ==xuống thang sau 3–5 ngày nếu cải thiện=="],
          ["Phủ MRSA", "Vancomycin 20 mg/kg mỗi 12 giờ hoặc linezolid 600 mg mỗi 12 giờ"],
          ["Viêm màng não cộng đồng", "Ceftriaxon 2 g mỗi 12 giờ + vancomycin 20 mg/kg mỗi 12 giờ + dexamethason 10 mg mỗi 6 giờ × 4 ngày"],
          ["VMN > 50 tuổi, nghiện rượu, suy giảm MD, HIV", "Thêm ==ampicillin== (phủ Listeria)"]
        ]},
        { t: "list", items: [
          { x: "**Xử trí ổ nhiễm khuẩn**", sub: [
            "Xác định ổ NK (viêm cơ hoại tử, viêm phúc mạc, viêm đường mật, nhồi máu mạc treo) ==trong 6 giờ đầu nhập viện==.",
            "**Dẫn lưu**: áp xe ổ bụng, mủ lồng ngực, viêm khớp NK.",
            "**Lấy bỏ dụng cụ NK**: catheter TM, ống thông tiểu.",
            "**Giải quyết dứt điểm**: cắt TM hoại tử, ==cắt cụt khi viêm cơ hoại tử do Clostridium==."
          ]},
          "Phối hợp KS: ==β-lactam + aminoglycosid hiệp lực==; β-lactam + kìm khuẩn (tetracyclin, macrolid, sulfamid…) ==đối kháng== (xem Bài 2)."
        ]}
      ]
    },

    {
      h: "9. Kết luận và phòng bệnh",
      blocks: [
        { t: "list", items: [
          "Cần ==phát hiện sớm NKH nặng và sốc nhiễm khuẩn==.",
          "Tiếp cận điều trị ==sớm, hướng đến mục tiêu==.",
          { x: "Nắm thông tin cập nhật trong chẩn đoán và điều trị", sub: [
            "Dùng ==dịch truyền sớm, tốc độ nhanh và đủ==.",
            "Dùng ==thuốc vận mạch hợp lý==.",
            "Dùng ==kháng sinh đúng cách==.",
            "Dùng các ==biện pháp hỗ trợ khác phù hợp==."
          ]},
          "**Phòng bệnh**: tiêm vaccine (cúm, viêm phổi); làm sạch vết thương; rửa tay; ==điều trị tích cực NKH nặng để phòng sốc== [GT]; nhận biết sớm theo “IT'S ABOUT TIME” (nhiệt độ bất thường, nhiễm trùng, suy giảm tinh thần, cảm giác rất nặng)."
        ]}
      ]
    }
  ],

  tam2: [
    { h: "Sốc NK = NKH + vận mạch giữ MAP ≥ 65 + lactate > 2 dù bù đủ dịch", d: ["Thiếu 1 trong 2 (vận mạch, lactate) → chưa đủ. Tử vong bệnh viện > 40%."] },
    { h: "Gói 1 giờ: lactate → cấy máu → KS phổ rộng → 30 mL/kg → vận mạch", d: ["Cấy máu trước KS; 30 mL/kg khi tụt HA hoặc lactate ≥ 4; đo lại lactate nếu > 2."] },
    { h: "Dịch tinh thể 30 mL/kg/3 giờ, CVP 8–12 cmH₂O", d: ["NaCl 0,9%, Ringer lactat, albumin. Thừa dịch: khó thở, CVP tăng, ran phổi, phù phổi."] },
    { h: "Vận mạch: norepinephrin/dopamin đầu tay; epinephrin/vasopressin thay thế", d: ["Mục tiêu MAP > 65. Dobutamin tăng co bóp, dãn mạch → khi suy tim."] },
    { h: "Hydrocortison ≤ 200 mg/ngày, truyền liên tục", d: ["Chỉ khi HA đáp ứng kém với dịch + vận mạch; không dexamethason nếu có hydrocortison."] },
    { h: "Kiểm soát ổ NK trong 6 giờ đầu", d: ["Dẫn lưu, rút dụng cụ, cắt bỏ (cắt cụt viêm cơ hoại tử Clostridium)."] },
    { h: "Sốc nóng vs sốc lạnh", d: ["Nóng: chi ấm, mạch nảy, hiệu áp rộng", "Lạnh: chi lạnh, vân tím, hiệu áp kẹp, nước tiểu < 20 mL/giờ."] },
    { h: "Sốc + hôn mê → tìm nguyên nhân khác", d: ["Sốc NK BN thường tỉnh, vật vã; hôn mê chỉ khi xử trí quá muộn."] },
    { h: "KS kinh nghiệm theo VK", d: ["ESBL → ertapenem/carbapenem", "Pseudomonas → ceftazidim/cefepim/pip-tazo", "Whitmore → ceftazidim."] }
  ],

  the: [
    { q: "Định nghĩa sốc NK theo Sepsis-3?", a: "NKH + hạ HA kéo dài cần vận mạch để giữ MAP ≥ 65 mmHg và lactate > 2 mmol/L dù đã bù đủ dịch." },
    { q: "Tử vong bệnh viện của sốc NK (Sepsis-3)?", a: "> 40%." },
    { q: "Định nghĩa hạ HA trong sốc NK?", a: "HATT < 90, HATB < 70 mmHg hoặc giảm > 40 mmHg so với nền." },
    { q: "Sốc NK theo định nghĩa cũ (GT)?", a: "Sepsis + hạ HA kéo dài ≥ 1 giờ dù bù đủ dịch, hoặc cần vận mạch để giữ HATT ≥ 90 / HATB ≥ 70." },
    { q: "Bản chất ban đầu của sốc NK? [GT]", a: "Sốc giảm thể tích; không bù dịch kịp → sốc lạnh (giảm động)." },
    { q: "3 cơ chế suy tuần hoàn cấp? [GT]", a: "Giảm thể tích tuyệt đối (thoát dịch), tương đối (liệt mạch), tim không bù trừ (inotrope âm)." },
    { q: "Yếu tố khởi đầu sốc NK? [GT]", a: "Mảnh vách VK (peptidoglycan, acid teichoic), ngoại – nội độc tố; LPS lõi lipid A." },
    { q: "Đích tác động thể dịch và tế bào? [GT]", a: "Thể dịch: bổ thể C3a, C5a, yếu tố XII. Tế bào: đại thực bào, đơn nhân → TNF, IL-1, 6, 8." },
    { q: "Vì sao sốc NK gây ARDS? [GT]", a: "BC trung tính hoạt hoá dính vào nhau và vào nội mạc mao mạch phổi." },
    { q: "Yếu tố nguy cơ “SEPSIS”?", a: "Suy giảm MD, tuổi cực trị, ghép tạng, phẫu thuật, dụng cụ lưu, bệnh mạn (ĐTĐ, rượu, suy thận, suy gan)." },
    { q: "Sốc nóng – đặc điểm?", a: "Histamin dãn mạch: da khô nóng, chi ấm, mạch nảy mạnh, HA bình thường hiệu áp rộng, không marbrure." },
    { q: "Sốc lạnh – đặc điểm?", a: "Co mạch: chi lạnh, tím, vân tím đầu gối, mạch yếu, hiệu áp kẹp, suy tim, nước tiểu < 20 mL/giờ." },
    { q: "Vì sao hạ HA xuất hiện chậm? [GT]", a: "Giai đoạn đầu cơ thể còn bù trừ." },
    { q: "Tri giác BN sốc NK thường thế nào? [GT]", a: "Tỉnh, vật vã, lo lắng, thở nhanh; hôn mê → tìm nguyên nhân khác." },
    { q: "Biến chứng sốc NK – tỷ lệ?", a: "ARDS 20–30%, suy thận cấp 40–50%, DIC 30–40%." },
    { q: "Dấu hiệu sớm khó nhận ra của sốc? [GT]", a: "Mệt đột ngột, kiệt sức, lo lắng, thay đổi hành vi, buồn nôn, thở nhanh." },
    { q: "Sốc tối cấp do não mô cầu? [GT]", a: "Sốc lạnh ngay từ đầu; bù dịch kịp và đủ thường hồi phục nhanh, không qua suy tim." },
    { q: "Chẩn đoán phân biệt sốc có mạch nghịch lý?", a: "Chèn ép tim do tràn dịch màng tim." },
    { q: "Sốc kèm đỏ da, phù Quincke?", a: "Sốc phản vệ." },
    { q: "3 trụ cột điều trị sốc NK?", a: "Bù thể tích, thuốc vận mạch, kiểm soát nhiễm khuẩn." },
    { q: "5 thành phần gói 1 giờ?", a: "Đo lactate (lại nếu > 2), cấy máu trước KS, KS phổ rộng, 30 mL/kg tinh thể nếu tụt HA/lactate ≥ 4, vận mạch giữ MAP ≥ 65." },
    { q: "Lượng dịch ban đầu?", a: "30 mL/kg trong 3 giờ đầu, chỉnh theo nhịp tim, lượng tiểu, HA." },
    { q: "Mục tiêu CVP khi bù dịch?", a: "8–12 cmH₂O." },
    { q: "Loại dịch dùng?", a: "NaCl 0,9%, Ringer lactat; albumin." },
    { q: "Dấu thừa dịch?", a: "Khó thở, tăng CVP, ran phổi, phù phổi trên X quang và LS." },
    { q: "Bù dịch theo GT?", a: "Trong 20 phút theo CVP; keo 500 mL (người lớn), 20 mL/kg (trẻ); chưa đáp ứng bù lần 2." },
    { q: "Mục tiêu vận mạch?", a: "MAP > 65 mmHg." },
    { q: "Vận mạch đầu tay theo slide?", a: "Norepinephrin và dopamin (1C)." },
    { q: "Khi không đáp ứng norepinephrin/dopamin?", a: "Thay bằng epinephrin hoặc vasopressin (2B)." },
    { q: "Liều norepinephrin?", a: "0,05–0,5 µg/kg/phút." },
    { q: "Liều vasopressin?", a: "0,04 đơn vị/phút." },
    { q: "Thuốc tăng co bóp mạnh nhưng dãn mạch?", a: "Dobutamin (2,5–10 µg/kg/phút)." },
    { q: "Thuốc co mạch thuần, không tăng nhịp tim?", a: "Phenylephrin." },
    { q: "Chỉ định hydrocortison?", a: "Sốc NK người lớn khi HA đáp ứng kém với truyền dịch và vận mạch." },
    { q: "Liều tối đa hydrocortison?", a: "≤ 200 mg/ngày (ví dụ 50 mg mỗi 6 giờ ± fludrocortison 50 µg/ngày)." },
    { q: "Cách dùng hydrocortison?", a: "Truyền liên tục, không bolus lặp lại; không dùng dexamethason nếu có hydrocortison." },
    { q: "KS kinh nghiệm cho Enterobacteriaceae sinh ESBL?", a: "Ertapenem 1 g/ngày; thay thế imipenem, meropenem, doripenem." },
    { q: "KS kinh nghiệm cho P. aeruginosa?", a: "Ceftazidim, cefepim hoặc piperacillin-tazobactam; thay thế ciprofloxacin, imipenem, meropenem." },
    { q: "KS kinh nghiệm cho Burkholderia pseudomallei?", a: "Ceftazidim 2 g TM mỗi 8 giờ; thay thế imipenem/meropenem." },
    { q: "Phủ MRSA?", a: "Vancomycin 20 mg/kg mỗi 12 giờ hoặc linezolid 600 mg mỗi 12 giờ." },
    { q: "Xuống thang KS viêm phổi đa kháng?", a: "Sau 3–5 ngày nếu cải thiện." },
    { q: "Thời hạn kiểm soát ổ NK?", a: "Trong 6 giờ đầu nhập viện." },
    { q: "Viêm cơ hoại tử do Clostridium?", a: "Giải quyết dứt điểm: cắt cụt." },
    { q: "4 ý kết luận điều trị sốc NK?", a: "Dịch sớm, nhanh, đủ; vận mạch hợp lý; KS đúng cách; hỗ trợ khác phù hợp." }
  ],

  tn: [
    { c: "Nam 62 tuổi viêm phổi, đã truyền 30 mL/kg dịch tinh thể. HA vẫn 80/45 mmHg, phải dùng norepinephrin 0,2 µg/kg/phút để giữ MAP 66 mmHg. Lactate 3,4 mmol/L.",
      q: "Chẩn đoán theo Sepsis-3?",
      o: [
        "Sốc nhiễm khuẩn: cần vận mạch giữ MAP ≥ 65 và lactate > 2 dù đã bù đủ dịch",
        "Nhiễm khuẩn huyết nặng: có tụt HA và tăng lactate nhưng chưa có suy cơ quan",
        "Sốc giảm thể tích đơn thuần: cần tiếp tục bù dịch đến khi lactate về bình thường",
        "Nhiễm khuẩn huyết: chỉ gọi là sốc khi lactate > 4 mmol/L kèm SOFA tăng ≥ 2"
      ], a: 0,
      g: "Sepsis-3: sốc NK = NKH + cần vận mạch giữ MAP ≥ 65 và lactate > 2 mmol/L dù bù đủ dịch. “NKH nặng” không còn trong Sepsis-3." },

    { c: "Nữ 58 tuổi NKH tiết niệu, đã bù đủ dịch, cần norepinephrin liều thấp giữ MAP 65 mmHg, nhưng lactate đo lại 1,4 mmol/L.",
      q: "Nhận định đúng theo Sepsis-3?",
      o: [
        "Chưa đủ tiêu chuẩn sốc NK vì thiếu lactate > 2, dù vẫn là NKH cần vận mạch",
        "Đủ tiêu chuẩn sốc NK vì chỉ cần phải dùng vận mạch để duy trì MAP ≥ 65 mmHg",
        "Đủ tiêu chuẩn sốc NK vì hạ HA kéo dài trên 1 giờ dù đã bù đủ lượng dịch",
        "Chưa phải NKH vì lactate bình thường chứng tỏ chưa có rối loạn tưới máu mô"
      ], a: 0,
      g: "Sốc NK (Sepsis-3) cần cả 2: vận mạch giữ MAP ≥ 65 VÀ lactate > 2 mmol/L. Tiêu chuẩn “hạ HA ≥ 1 giờ” là định nghĩa cũ (GT)." },

    { c: "Bệnh nhân nữ 70 kg nghi NKH từ viêm thận – bể thận, HA 82/50 mmHg, lactate 4,6 mmol/L. Bác sĩ bắt đầu gói 1 giờ.",
      q: "Thứ tự và nội dung xử trí đúng?",
      o: [
        "Cấy máu rồi KS phổ rộng ngay, truyền ~2.100 mL tinh thể, vận mạch nếu MAP < 65",
        "KS phổ rộng ngay rồi mới cấy máu, truyền 500 mL dịch keo, chờ lactate về dưới 2",
        "Truyền 30 mL/kg trước, chờ đủ 3 giờ đánh giá rồi mới cấy máu và dùng kháng sinh",
        "Dùng vận mạch ngay trước dịch, cấy máu sau 24 giờ, kháng sinh theo kháng sinh đồ"
      ], a: 0,
      g: "Gói 1 giờ: lactate (đo lại nếu > 2), cấy máu TRƯỚC KS, KS phổ rộng, 30 mL/kg tinh thể khi tụt HA/lactate ≥ 4 (70 kg → 2.100 mL), vận mạch giữ MAP ≥ 65." },

    { c: "BN sốc NK đã truyền 3 lít dịch. Hiện khó thở tăng, ran ẩm 2 đáy phổi, CVP 16 cmH₂O, X quang phổi mờ 2 rốn phổi hình cánh bướm. HA 85/50 mmHg.",
      q: "Hướng xử trí tiếp theo hợp lý?",
      o: [
        "Có dấu thừa dịch → ngừng bù dịch, dùng/tăng vận mạch để đạt mục tiêu MAP > 65",
        "HA còn thấp → tiếp tục truyền nhanh thêm 30 mL/kg tinh thể đến khi HA bình thường",
        "CVP cao chứng tỏ suy thượng thận → tiêm dexamethason bolus thay cho vận mạch",
        "Phù phổi do kháng sinh → ngừng kháng sinh, chuyển sang albumin truyền nhanh"
      ], a: 0,
      g: "Mục tiêu CVP 8–12 cmH₂O. Dấu thừa dịch: khó thở, tăng CVP, ran phổi, phù phổi → dừng dịch, dùng vận mạch giữ MAP > 65." },

    { c: "BN sốc NK sau bù đủ dịch vẫn MAP 55 mmHg. Bác sĩ nội trú hỏi chọn thuốc vận mạch đầu tiên theo khuyến cáo trong bài.",
      q: "Lựa chọn đúng?",
      o: [
        "Norepinephrin (hoặc dopamin) là lựa chọn đầu tiên để đạt mục tiêu MAP > 65 mmHg",
        "Dobutamin là lựa chọn đầu tiên vì tăng co bóp mạnh và dãn mạch, giúp tưới máu",
        "Vasopressin là lựa chọn đầu tiên vì co mạch thuần và không làm tăng nhịp tim",
        "Phenylephrin là lựa chọn đầu tiên vì tăng co bóp, nhịp tim và co mạch mạnh nhất"
      ], a: 0,
      g: "Slide: norepinephrin và dopamin chọn đầu (1C); epinephrin/vasopressin thay thế khi không đáp ứng (2B). Dobutamin dãn mạch, không dùng nâng HA." },

    { c: "BN sốc NK đang dùng norepinephrin 0,5 µg/kg/phút (liều tối đa thường dùng) nhưng MAP vẫn 58 mmHg dù đã bù đủ dịch.",
      q: "Bước thuốc tiếp theo theo khuyến cáo?",
      o: [
        "Dùng epinephrin hoặc vasopressin 0,04 đơn vị/phút thay thế/hỗ trợ norepinephrin",
        "Ngừng norepinephrin, chuyển sang dobutamin đơn độc để tăng cung lượng tim tối đa",
        "Tiếp tục truyền thêm 30 mL/kg dịch keo vì vận mạch chỉ hiệu quả khi đủ thể tích",
        "Tiêm dexamethason bolus 10 mg vì corticoid là thuốc vận mạch thay thế đầu tiên"
      ], a: 0,
      g: "Không đáp ứng norepinephrin/dopamin → epinephrin hoặc vasopressin (2B). Corticoid chọn hydrocortison, không phải dexamethason." },

    { c: "Bệnh nhân sốc NK do viêm phúc mạc, siêu âm tim EF 25% (giảm co bóp nặng), chi lạnh, lactate tăng dù MAP đã đạt 66 mmHg với norepinephrin.",
      q: "Thuốc phù hợp để thêm vào dựa trên tác dụng dược lý?",
      o: [
        "Dobutamin: tăng co bóp mạnh (+++), tăng nhịp tim ít, có tác dụng dãn mạch nhẹ",
        "Phenylephrin: co mạch mạnh (+++), không tăng co bóp và không tăng nhịp tim",
        "Vasopressin: co mạch thuần túy, giúp giảm liều norepinephrin và nâng hậu gánh",
        "Dopamin liều cao: tăng co mạch mạnh nhất (+++) và tăng thêm nhiều hậu gánh tim"
      ], a: 0,
      g: "Dobutamin (inotrope): co bóp +++, nhịp tim +, dãn mạch → dùng khi rối loạn chức năng tim. Phenylephrin co mạch thuần, không giúp co bóp." },

    { c: "BN sốc NK đã bù đủ dịch, dùng norepinephrin và epinephrin liều cao vẫn tụt HA. Bác sĩ định dùng corticoid.",
      q: "Cách dùng corticoid đúng?",
      o: [
        "Hydrocortison ≤ 200 mg/ngày truyền liên tục; không thay bằng dexamethason",
        "Dexamethason 10 mg tiêm bolus mỗi 6 giờ vì tác dụng kháng viêm mạnh, kéo dài",
        "Hydrocortison 100 mg tiêm bolus mỗi 4 giờ (600 mg/ngày) để nâng HA nhanh hơn",
        "Methylprednisolon liều xung 1 g/ngày trong 3 ngày để ức chế cơn bão cytokin"
      ], a: 0,
      g: "Hydrocortison chỉ khi HA đáp ứng kém với dịch + vận mạch (2C); ≤ 200 mg/ngày (1A); không dexamethason nếu có hydrocortison (2B); truyền liên tục, không bolus lặp (2D)." },

    { c: "Bác sĩ trẻ định dùng hydrocortison cho mọi BN sốc NK ngay khi nhập viện, trước cả khi bù dịch, để “phòng suy thượng thận”.",
      q: "Nhận xét đúng?",
      o: [
        "Không đúng: lợi ích chỉ ở sốc phụ thuộc vận mạch dù đã bù dịch đầy đủ",
        "Đúng: corticoid sớm giảm tử vong ở mọi mức độ NKH kể cả chưa tụt HA",
        "Đúng: corticoid thay thế được bù dịch ở BN suy tim hoặc suy thận nặng",
        "Không đúng: corticoid chỉ dùng cho trẻ em sốc NK, chống chỉ định người lớn"
      ], a: 0,
      g: "Lợi ích corticoid giới hạn ở BN sốc NK phụ thuộc vận mạch dù đã bù đủ dịch; hydrocortison dùng ở người lớn khi HA đáp ứng kém với dịch và vận mạch." },

    { c: "Nam 45 tuổi đái tháo đường, nghiện rượu, sốt cao, sốc. CT: viêm cơ hoại tử đùi trái lan nhanh, có khí trong mô; nhuộm Gram trực khuẩn Gram dương lớn.",
      q: "Biện pháp kiểm soát ổ nhiễm quyết định?",
      o: [
        "Giải quyết dứt điểm: cắt lọc rộng/cắt cụt chi, trong 6 giờ đầu nhập viện",
        "Chỉ cần kháng sinh liều cao đường TM, phẫu thuật khi đã hết sốc sau vài ngày",
        "Chọc hút dẫn lưu kín dưới siêu âm, giữ chi và theo dõi đáp ứng sau 72 giờ",
        "Liệu pháp oxy cao áp đơn thuần, phẫu thuật chỉ khi cấy máu ra Clostridium"
      ], a: 0,
      g: "Xác định ổ NK trong 6 giờ đầu; giải quyết dứt điểm: cắt TM hoại tử, cắt cụt khi viêm cơ hoại tử do Clostridium." },

    { c: "Nữ 35 tuổi NKH sau sẩy thai. HA 90/60, mạch 120 nảy mạnh, đầu chi ấm, khô, da hồng, hiệu áp rộng, nước tiểu 40 mL/giờ.",
      q: "Giai đoạn sốc theo phân loại cổ điển?",
      o: [
        "Sốc nóng: dãn mạch, chi ấm, mạch nảy mạnh, hiệu áp rộng, nước tiểu còn",
        "Sốc lạnh (giảm động): co mạch, chi lạnh, mạch yếu, hiệu áp kẹp, vô niệu sớm",
        "Sốc không hồi phục: hạ HA > 1 giờ, không đáp ứng cả bù dịch và vận mạch",
        "Chưa có sốc: HA còn 90/60 và nước tiểu bình thường nên chưa cần bù dịch"
      ], a: 0,
      g: "Sốc nóng: histamin dãn mạch → da khô nóng, chi ấm, mạch nảy mạnh, HA bình thường/hiệu áp rộng, không marbrure, nước tiểu bình thường hoặc giảm." },

    { c: "Nam 68 tuổi viêm đường mật, nhập viện muộn. HA 70/55 mmHg, mạch 130 nhẹ, đầu chi lạnh, vân tím ở đầu gối, nước tiểu qua sonde 12 mL/giờ, có dấu suy tim.",
      q: "Nhận định phù hợp?",
      o: [
        "Sốc lạnh: co mạch ngoại biên, hiệu áp kẹp, marbrure (+), nước tiểu < 20 mL/giờ",
        "Sốc nóng: dãn mạch do histamin, hiệu áp rộng, marbrure (−), tưới máu chi tốt",
        "Sốc tim đơn thuần: chỉ cần dobutamin, không cần kháng sinh và kiểm soát ổ NK",
        "Sốc phản vệ: vân tím đầu gối là biểu hiện dị ứng, cần adrenalin tiêm bắp ngay"
      ], a: 0,
      g: "Sốc lạnh: mạch yếu, hiệu áp kẹp, vằn hổ (marbrure) đầu gối, suy tim, chi lạnh, nước tiểu < 20 mL/giờ (vô niệu → suy thận cấp)." },

    { c: "Nam 50 tuổi sốc NK do viêm phổi, HA 80/50 mmHg; BN hôn mê sâu Glasgow 6 ngay khi vào viện, đồng tử 2 bên không đều.",
      q: "Nhận định và hướng xử trí đúng?",
      o: [
        "Sốc NK ít khi gây hôn mê → phải tìm kỹ nguyên nhân khác (TK, chuyển hoá…)",
        "Hôn mê là biểu hiện thường gặp nhất của sốc NK nên chỉ cần bù dịch và vận mạch",
        "Hôn mê chứng tỏ sốc NK không hồi phục, nên chuyển sang điều trị giảm nhẹ ngay",
        "Hôn mê do kháng sinh thấm qua não, cần ngừng kháng sinh và lọc máu cấp cứu"
      ], a: 0,
      g: "GT: BN sốc NK thường tỉnh, vật vã, lo lắng; sốc + hôn mê → tìm kỹ nguyên nhân khác, trừ khi xử trí quá muộn gây thiếu oxy não lâu." },

    { c: "Bé gái 8 tuổi sốt cao đột ngột 6 giờ, ban xuất huyết hoại tử lan nhanh, chi lạnh, mạch nhanh nhỏ, HA kẹp. Bác sĩ được hỏi về tiên lượng nếu xử trí kịp.",
      q: "Đặc điểm của thể sốc này theo giáo trình?",
      o: [
        "Sốc lạnh ngay từ đầu do co mạch mạnh; bù dịch kịp và đủ thường hồi phục nhanh",
        "Luôn qua giai đoạn sốc nóng kéo dài vài ngày rồi mới sang sốc lạnh và suy tim",
        "Không đáp ứng với bù dịch, chỉ đáp ứng khi dùng corticoid liều cao ngay từ đầu",
        "Sốc nhẹ, hiếm khi tử vong, có thể theo dõi ngoại trú với kháng sinh đường uống"
      ], a: 0,
      g: "GT: có sốc đột ngột, nhiễm độc nặng ngay từ đầu (tử ban ác tính do não mô cầu) với co mạch mạnh (sốc lạnh); bù kịp và đủ dịch thường hồi phục nhanh, không qua suy tim." },

    { c: "Nữ 64 tuổi tụt HA 75/40 mmHg, sốt nhẹ, tĩnh mạch cổ nổi, mạch nghịch lý, tiếng tim mờ. Đang được nghĩ sốc NK.",
      q: "Chẩn đoán phân biệt cần loại trừ ngay?",
      o: [
        "Chèn ép tim do tràn dịch màng tim: mạch nghịch lý, suy tim phải, làm siêu âm",
        "Sốc phản vệ: đỏ da, phù Quincke, khó thở thanh quản sau tiếp xúc dị nguyên",
        "Viêm tuỵ cấp: đau bụng thượng vị dữ dội, amylase máu tăng cao gấp 3 lần",
        "Sốc mất máu: da xanh, chảy máu ra ngoài, công thức máu thấy Hb giảm nhiều"
      ], a: 0,
      g: "Bảng chẩn đoán phân biệt (GT): chèn ép do tràn dịch → mạch nghịch lý, suy tim phải hay toàn bộ → ECG, siêu âm." },

    { c: "Nam 55 tuổi tiền sử nhiều lần nhập viện, sốc NK do viêm thận – bể thận. Kết quả cũ: E. coli sinh ESBL. Chức năng thận bình thường.",
      q: "Kháng sinh kinh nghiệm phù hợp theo bảng của bài?",
      o: [
        "Ertapenem 1 g/ngày truyền TM 3–4 giờ; thay thế imipenem, meropenem, doripenem",
        "Ceftriaxon 2 g TM chậm mỗi 12 giờ vì là lựa chọn đầu tay cho Enterobacteriaceae",
        "Ciprofloxacin 400 mg TM 2–3 lần/ngày vì fluoroquinolon luôn bền với men ESBL",
        "Ceftazidim 2 g TM mỗi 8 giờ vì cephalosporin thế hệ 3 diệt được VK sinh ESBL"
      ], a: 0,
      g: "Enterobacteriaceae sinh ESBL: ertapenem 1 g/ngày; thay thế imipenem-cilastatin, meropenem, doripenem. Cephalosporin bị ESBL phá huỷ." },

    { c: "Nông dân 52 tuổi ở miền Trung, đái tháo đường, làm ruộng lúa mùa mưa; sốt cao, viêm phổi hoại tử, áp xe gan – lách nhiều ổ, sốc. Cấy máu: trực khuẩn Gram âm hình kim băng.",
      q: "Kháng sinh kinh nghiệm phù hợp?",
      o: [
        "Ceftazidim 2 g TM chậm mỗi 8 giờ; thay thế imipenem hoặc meropenem 1 g mỗi 8 giờ",
        "Ceftriaxon 2 g TM mỗi 12 giờ phối hợp azithromycin 500 mg mỗi ngày trong 7 ngày",
        "Vancomycin 20 mg/kg mỗi 12 giờ vì tác nhân thường là tụ cầu vàng kháng methicilin",
        "Ertapenem 1 g mỗi ngày vì tác nhân nhiều khả năng là E. coli sinh men ESBL"
      ], a: 0,
      g: "Bối cảnh Whitmore (Burkholderia pseudomallei): ceftazidim 2 g TM chậm mỗi 8 giờ; thay thế imipenem/meropenem 1 g mỗi 8 giờ." },

    { c: "BN thở máy 10 ngày tại ICU, sốc NK do viêm phổi bệnh viện, cấy đờm P. aeruginosa đang chờ kháng sinh đồ.",
      q: "Phác đồ kinh nghiệm phù hợp theo bảng?",
      o: [
        "Ceftazidim, cefepim hoặc piperacillin-tazobactam; thay thế imipenem, meropenem",
        "Ceftriaxon 2 g/ngày kèm azithromycin như phác đồ viêm phổi cộng đồng thông thường",
        "Ertapenem 1 g/ngày vì là carbapenem phủ tốt nhất đối với trực khuẩn mủ xanh",
        "Vancomycin đơn độc vì viêm phổi bệnh viện chủ yếu do tụ cầu vàng kháng methicilin"
      ], a: 0,
      g: "P. aeruginosa: ceftazidim, cefepim, piperacillin-tazobactam; thay thế ciprofloxacin, imipenem, meropenem. Ertapenem không phủ Pseudomonas (thêm để hiểu)." },

    { c: "Nam 75 tuổi ghép thận, dùng thuốc ức chế miễn dịch, đặt sonde tiểu lưu, đái tháo đường. Bác sĩ đánh giá nguy cơ sốc NK theo “SEPSIS”.",
      q: "Những yếu tố nguy cơ có ở BN này?",
      o: [
        "Suy giảm MD, tuổi cao, ghép tạng, dụng cụ lưu, bệnh mạn – đủ nhiều yếu tố nguy cơ",
        "Chỉ có tuổi cao vì ghép tạng và đái tháo đường không làm tăng nguy cơ sốc NK",
        "Chỉ có sonde tiểu lưu vì thuốc ức chế miễn dịch làm giảm phản ứng viêm có hại",
        "Không có yếu tố nào vì SEPSIS chỉ áp dụng cho trẻ sơ sinh và nhũ nhi dưới 1 tuổi"
      ], a: 0,
      g: "SEPSIS: Suppressed immune system, Extreme age, People with organ transplant, Surgical procedure, Indwelling devices, Sickness (chronic: ĐTĐ, rượu, suy thận, suy gan)." },

    { c: "BN sốc NK 3 ngày: PaO₂/FiO₂ 120, phim phổi thâm nhiễm lan toả 2 bên, áp lực nhĩ trái bình thường.",
      q: "Cơ chế gây biến chứng này theo giáo trình?",
      o: [
        "BC trung tính hoạt hoá dính nhau, dính nội mạc mao mạch phổi → tăng thấm, ARDS",
        "Quá tải dịch do bù 30 mL/kg gây phù phổi huyết động với áp lực nhĩ trái tăng",
        "Viêm phổi bệnh viện do thở máy là nguyên nhân duy nhất của tổn thương 2 phổi",
        "Thuyên tắc phổi do DIC gây tắc động mạch phổi lớn, phim phổi thường bình thường"
      ], a: 0,
      g: "GT: hoạt hoá BC trung tính, dính vào nhau và vào tế bào nội mạc → ARDS ở phổi. Slide: tổn thương mao mạch phổi, tăng thấm, phù phế nang và kẽ; ARDS 20–30%." }
  ]
});
