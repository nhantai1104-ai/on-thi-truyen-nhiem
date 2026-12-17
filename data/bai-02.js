/* ============================================================
   BÀI 2 – NHIỄM KHUẨN HUYẾT
   Nguồn chính: slide "Nhiễm khuẩn huyết và sốc nhiễm khuẩn" – ThS.BSNT. Lê Ngọc Khánh Linh (68 slide, OneNote)
   Bổ sung: Giáo trình Truyền nhiễm ĐH KTYD Đà Nẵng 2020, tr. 5–12
   [GT] = ý lấy từ giáo trình · [!] = slide và giáo trình khác nhau
   Phần điều trị sốc (bù dịch, vận mạch, corticoid) → xem Bài 3.
   ============================================================ */
addLesson({
  id: "bai-02",
  so: 2,
  ten: "Nhiễm khuẩn huyết",
  nguon: "Slide NKH – sốc NK (68 slide) + Giáo trình tr. 5–12",
  mucTieu: [
    "Phân biệt được các khái niệm liên quan đến nhiễm trùng.",
    "Trình bày các triệu chứng lâm sàng của nhiễm khuẩn huyết (và sốc nhiễm khuẩn).",
    "Nắm được phương pháp điều trị và phòng bệnh."
  ],

  phan: [
    {
      h: "1. Dịch tễ",
      blocks: [
        { t: "list", items: [
          "**Gánh nặng toàn cầu 2017**: ==48,9 triệu ca==, ==11 triệu ca tử vong (19,7%)==.",
          "BN **> 65 tuổi chiếm phần lớn (60–85%)**.",
          "Gần ==2/3 NKH xảy ra ở BN có bệnh nền đáng kể== trước đó.",
          "Tỷ lệ NKH và tử vong ==tăng theo tuổi và bệnh nền==: mắc bệnh càng lâu, càng nhiều bệnh nền → tử vong càng cao."
        ]},
        { t: "tree", root: "Yếu tố liên quan làm NKH tăng", kids: [
          { h: "Tuổi thọ dân số tăng", d: ["Nhiều người già, đáp ứng miễn dịch kém"] },
          { h: "HIV/AIDS", d: ["Suy giảm miễn dịch"] },
          { h: "Bệnh mạn tính kéo dài", d: ["Thời gian mắc bệnh mạn tính dài"] },
          { h: "Dụng cụ y tế can thiệp", d: ["Catheter, nội khí quản, sonde tiểu… ngày càng phổ biến"] }
        ]}
      ]
    },

    {
      h: "2. Các khái niệm liên quan đến nhiễm trùng",
      blocks: [
        { t: "note", kind: "gt", text: "[GT] Quy ước Hội nghị 8 Bộ môn Truyền nhiễm (Hạ Long 2004): **“nhiễm trùng”** = nhiễm bất kỳ VSV nào (virus → ký sinh trùng); **“vi trùng”** đổi thành **“vi khuẩn”** cho khỏi nhầm." },
        { t: "flow", title: "Mức độ tương tác VSV – cơ thể (nhẹ → nặng)", steps: [
          { h: "Mang trùng", d: ["VSV ==dính trên bề mặt da/niêm mạc==, chưa qua biểu bì, ==không gây phản ứng bất lợi=="] },
          { h: "Nhiễm trùng không (chưa) triệu chứng", d: ["VSV đã vào ==nội môi== nhưng ==không gây phản ứng nào== của vật chủ (tại chỗ/toàn thân, trước mắt/lâu dài)"] },
          { h: "Nhiễm trùng có triệu chứng (mắc bệnh)", d: ["VSV vào nội môi → chuỗi phản ứng vật chủ – VSV → ==rối loạn nội môi== (cấp/mạn, tại chỗ/toàn thân)"] },
          { h: "Vãng khuẩn huyết", d: ["Có VSV trong máu (cấy máu/kéo lam máu +) nhưng ==không có biểu hiện lâm sàng=="] },
          { h: "Nhiễm khuẩn huyết", d: ["Có ==VSV hoặc độc tố== trong máu ==kèm rối loạn nội môi==, biểu hiện trên LS hoặc CLS"] }
        ]},
        { t: "list", items: [
          { x: "**Mang trùng** [GT ví dụ]", sub: [
            "Tụ cầu ở da, niêm mạc mũi; E. coli trong ống tiêu hoá.",
            "VSV phải **bám dính** được và **đề kháng** chất sát trùng tại chỗ (axit mồ hôi, lipid, IgA tiết).",
            "Tụ cầu bám dính mạnh cả trên **nhựa, kim loại** → nhiễm trùng catheter, ống sonde.",
            "Có thể thành **cộng sinh**: khuẩn chí ruột/âm đạo ngăn VK gây bệnh; VK đại tràng tạo vitamin K.",
            "==Chỉ bám bề mặt nhưng gây phản ứng bất lợi vẫn là nhiễm trùng== (ví dụ: **vi khuẩn tả** ở ruột)."
          ]},
          { x: "**Nhiễm trùng xảy ra khi** (1 trong 2)", sub: [
            "**VSV có khả năng xâm nhập đặc hiệu** qua da/niêm mạc nhờ ==độc lực== (ví dụ HIV qua niêm mạc mắt, âm đạo, trực tràng nguyên vẹn).",
            "**Hàng rào da – niêm mạc bị thay đổi**: cơ học (xây xát, kim tiêm, chấn thương), hoá học (bỏng hoá chất), nhiệt (bỏng), sinh học (nhiễm lạnh → biểu mô hô hấp thay đổi → VSV xuống dưới biểu mô)."
          ]},
          { x: "**Nhiễm trùng không/chưa triệu chứng** [GT]", sub: [
            "**Không triệu chứng**: dùng cho VSV gây bệnh cấp → giải thích có kháng thể đặc hiệu mà không có tiền sử bệnh (ví dụ thương hàn không triệu chứng). Hữu ích cho dịch tễ hơn lâm sàng.",
            "**Chưa triệu chứng**: VSV gây bệnh mạn, nay chưa có rối loạn LS/CLS nhưng sau này có thể có (ví dụ HBV chưa triệu chứng)."
          ]},
          "[GT] Hậu quả tương tác vật chủ – VSV có thể **có lợi** (diệt VSV, tạo miễn dịch) hoặc **có hại** (diệt chính tế bào cơ thể, tổn thương do viêm/miễn dịch)."
        ]}
      ]
    },

    {
      h: "3. Định nghĩa trước 2016 (Hội nghị đồng thuận 1992)",
      blocks: [
        { t: "flow", title: "Bậc thang cổ điển", steps: [
          { h: "SIRS", d: ["Hội chứng đáp ứng viêm toàn thân: **≥ 2 tiêu chuẩn**"] },
          { h: "Sepsis", d: ["==SIRS + nhiễm khuẩn== (nghi ngờ hoặc xác định)"] },
          { h: "Severe sepsis", d: ["Sepsis + ==tổn thương/rối loạn chức năng cơ quan== (suy thận, RL đông máu, suy hô hấp, lactate > 4 mmol/L…)"] },
          { h: "Septic shock", d: ["Severe sepsis + ==hạ huyết áp== (trụy mạch không đáp ứng truyền dịch)"] }
        ]},
        { t: "table", title: "Tiêu chuẩn SIRS (≥ 2/4)", head: ["Thông số", "Ngưỡng"], rows: [
          ["Thân nhiệt", "> 38 °C hoặc < 36 °C"],
          ["Tần số thở", "> 20 lần/phút hoặc PaCO₂ < 32 mmHg"],
          ["Nhịp tim", "> 90 lần/phút"],
          ["Bạch cầu", "> 12.000/mm³ hoặc < 4.000/mm³ hoặc BC bình thường nhưng ==> 10% BC chưa trưởng thành (band)=="]
        ]},
        { t: "note", kind: "warn", text: "[!] **GT** ghi tiêu chuẩn thở nhanh là **> 24 lần/phút** và không nêu tiêu chuẩn nhịp tim; **slide** (theo đồng thuận 1992): **> 20 lần/phút** + nhịp tim > 90. ==Làm bài theo slide.==" },
        { t: "list", items: [
          "SIRS có thể do **nhiễm trùng** (vi khuẩn, nấm, ký sinh trùng, virus…) hoặc **không nhiễm trùng** (==chấn thương, bỏng, viêm tuỵ==…). Vùng giao giữa nhiễm trùng và SIRS = sepsis.",
          "Vãng khuẩn huyết là 1 phần của nhiễm trùng, không đồng nghĩa với sepsis.",
          { x: "**Nhược điểm của SIRS**", sub: [
            "==Bỏ sót 1/8 BN== nhiễm trùng nặng, suy đa cơ quan và tử vong.",
            "Độ nhạy ==77%==, độ đặc hiệu ==79%==."
          ]}
        ]},
        { t: "table", title: "[GT] Rối loạn chức năng cơ quan trong “sepsis nặng” (định nghĩa cũ)", head: ["Cơ quan", "Tiêu chuẩn"], rows: [
          ["Tim mạch", "HATT ≤ 90 mmHg hoặc HATB ≤ 70 mmHg, **đáp ứng truyền dịch**"],
          ["Thận", "Nước tiểu < 0,5 mL/kg/giờ trong 1 giờ dù có truyền dịch"],
          ["Hô hấp", "PaO₂/FiO₂ ≤ 250 (≤ 200 nếu chỉ phổi tổn thương)"],
          ["Huyết học", "Tiểu cầu ≤ 80.000/mm³ hoặc giảm 50% so với chỉ số cao nhất trong 3 ngày"],
          ["Chuyển hoá", "Toan chuyển hoá không giải thích được: pH ≤ 7,3 hoặc kiềm thiếu ≥ 5 mEq/L hoặc lactate ≥ 1,5 lần giới hạn trên"],
          ["Bù dịch đủ", "CVP ≥ 8 mmHg hoặc áp lực ĐM phổi bít ≥ 12 mmHg"]
        ]},
        { t: "list", items: [
          "[GT] **Sốc nhiễm trùng (cũ)**: sepsis + hạ HA kéo dài **≥ 1 giờ dù bù đủ dịch**, hoặc chỉ giữ HATT ≥ 90 / HATB ≥ 70 mmHg khi có thuốc vận mạch. (Hạ HA = HATT ≤ 90 hoặc giảm > 40 mmHg so với nền.)",
          "[GT] **Sốc nhiễm trùng không hồi phục**: hạ HA > 1 giờ, ==không đáp ứng bù dịch lẫn vận mạch==.",
          "**MODS** (hội chứng rối loạn chức năng đa cơ quan): rối loạn chức năng ==từ 2 cơ quan trở lên==, ==cần can thiệp mới duy trì được cân bằng nội môi==."
        ]}
      ]
    },

    {
      h: "4. Định nghĩa Sepsis-3 (2016)",
      blocks: [
        { t: "note", kind: "key", text: "**Nhiễm khuẩn huyết** là ==rối loạn chức năng cơ quan đe doạ tính mạng==, gây ra bởi ==đáp ứng bất thường (mất điều hoà) của vật chủ đối với nhiễm trùng==. **Rối loạn chức năng cơ quan** = ==thay đổi cấp tính tổng điểm SOFA ≥ 2== do hậu quả nhiễm trùng." },
        { t: "table", title: "So sánh định nghĩa truyền thống và Sepsis-3", head: ["", "Truyền thống", "Sepsis-3"], rows: [
          ["Nhiễm khuẩn huyết", "Nghi ngờ/đã xác định nhiễm khuẩn + ≥ 2 tiêu chuẩn SIRS", "Nghi ngờ/đã xác định nhiễm khuẩn + ==tăng ≥ 2 điểm SOFA=="],
          ["NKH nặng", "NKH + suy tạng", "==Không còn phân loại này=="],
          ["Sốc nhiễm khuẩn", "NKH + tụt HA kháng trị sau bù đủ dịch hoặc cần vận mạch", "NKH + ==thuốc vận mạch (MAP ≥ 65) và lactate > 2 mmol/L== dù đã bù đủ dịch"]
        ]},
        { t: "table", title: "Thang điểm SOFA (Sequential Organ Failure Assessment)", head: ["Cơ quan", "0", "1", "2", "3", "4"], rows: [
          ["Hô hấp: PaO₂/FiO₂ mmHg (kPa)", "≥ 400 (53,3)", "< 400 (53,3)", "< 300 (40)", "< 200 (26,7) + hỗ trợ hô hấp", "< 100 (13,3) + hỗ trợ hô hấp"],
          ["Đông máu: tiểu cầu ×10³/µL", "≥ 150", "< 150", "< 100", "< 50", "< 20"],
          ["Gan: bilirubin mg/dL (µmol/L)", "< 1,2 (20)", "1,2–1,9 (20–32)", "2,0–5,9 (33–101)", "6,0–11,9 (102–204)", "> 12 (204)"],
          ["Tim mạch: MAP (mmHg) / vận mạch (µg/kg/phút)", "MAP ≥ 70", "MAP < 70", "Dopamin < 5 **hoặc** dobutamin liều bất kỳ", "Dopamin 5–15 hoặc epinephrin ≤ 0,1 hoặc norepinephrin ≤ 0,1", "Dopamin > 15 hoặc epinephrin > 0,1 hoặc norepinephrin > 0,1"],
          ["Thần kinh: Glasgow", "15", "13–14", "10–12", "6–9", "< 6"],
          ["Thận: creatinin mg/dL (µmol/L) / nước tiểu", "< 1,2 (110)", "1,2–1,9 (110–170)", "2,0–3,4 (171–299)", "3,5–4,9 (300–440) hoặc < 500 mL/24 h", "> 5 (440) hoặc < 200 mL/24 h"]
        ]},
        { t: "list", items: [
          "Đánh giá SOFA ==24 giờ sau nhập ICU== và ==cứ mỗi 48 giờ== sau đó.",
          "Đánh giá lại: ==SOFA tăng 30% so với nền → tỷ lệ tử vong tăng lên 50–95%==.",
          "SOFA **< 9**: tử vong ==33%== · SOFA **> 11**: tử vong ==95%==.",
          "Không biết bệnh nền → coi SOFA nền = 0 (Thêm để hiểu)."
        ]},
        { t: "tree", root: "quick SOFA (qSOFA): ≥ 2/3 dấu hiệu", kids: [
          { h: "Tần số thở ≥ 22 lần/phút", d: ["Respiratory rate"] },
          { h: "Rối loạn tri giác: Glasgow < 13", d: ["Altered mentation"] },
          { h: "HA tâm thu ≤ 100 mmHg", d: ["Systolic BP"] }
        ]},
        { t: "list", items: [
          "qSOFA: ==đánh giá nhanh, chỉ dựa vào lâm sàng==, phù hợp ==tuyến dưới==, dùng ==sàng lọc== BN nhiễm trùng nặng và có nguy cơ diễn tiến xấu nhanh.",
          "Dự đoán tỷ lệ tử vong chung (khi đạt tiêu chuẩn): ==~10%==.",
          "Sơ đồ Venn: **Nhiễm trùng ∩ qSOFA = Sepsis**; **sốc nhiễm khuẩn** nằm bên trong sepsis.",
          "Tiêu chuẩn LS nhiễm trùng huyết = **nhiễm trùng + suy cơ quan (SOFA)**: thay đổi PaO₂/FiO₂, Glasgow, MAP/hạ HA, tiểu cầu, bilirubin, creatinin."
        ]}
      ]
    },

    {
      h: "5. Nguyên nhân – ổ nhiễm khuẩn và vi khuẩn",
      blocks: [
        { t: "table", title: "Ổ nhiễm khuẩn tiên phát → vi khuẩn thường gặp", head: ["Ổ nhiễm khuẩn", "Vi khuẩn"], rows: [
          ["Hô hấp dưới", "Phế cầu, ==Klebsiella pneumoniae==, tụ cầu vàng, E. coli, Haemophilus, VK Gram âm, VK kỵ khí"],
          ["Tiết niệu", "==E. coli==, Proteus, Klebsiella, Pseudomonas…"],
          ["Mô mềm", "==Tụ cầu vàng==, tụ cầu trắng, liên cầu, VK Gram âm, VK kỵ khí"],
          ["Tiêu hoá", "E. coli, Streptococcus faecalis, Acinetobacter, Enterobacter, Salmonella"],
          ["Cơ quan sinh dục", "Lậu cầu, trực khuẩn Gram âm, Streptococci, VK kỵ khí"]
        ]},
        { t: "list", items: [
          "[GT] Tác nhân: **bất kỳ VSV** (vi khuẩn, nấm, ký sinh trùng…). VSV trong máu ==không nhất thiết, cũng không đủ== để gây nhiễm trùng toàn thân; ==chỉ cần phân tử/độc tố== của VSV cũng gây đáp ứng toàn thân.",
          "[GT] Chỉ phát hiện VK/nấm trong ==24–40%== ca nhiễm trùng toàn thân nặng và ==40–70%== ca sốc nhiễm trùng.",
          "[GT] Đa số là **vi khuẩn (Gram âm hoặc dương) 75–80%**; còn lại nhiễm nấm huyết hoặc hỗn hợp nhiều VK.",
          "[GT] Cấy máu âm tính → thường tìm thấy tác nhân **tại chỗ**; có ca sốc rõ mà vẫn không tìm ra VK."
        ]}
      ]
    },

    {
      h: "6. Cơ chế bệnh sinh",
      blocks: [
        { t: "list", items: [
          "[GT] Thường bắt đầu khi VSV lan từ **đường tiêu hoá hay da** vào mô lân cận → nhiễm trùng tại chỗ → vãng khuẩn/nhiễm khuẩn huyết; hoặc VSV vào máu **trực tiếp qua tiêm chích**. Nhiều ca không tìm thấy ổ tiên phát.",
          "[GT] Nhiễm trùng xảy ra khi VSV vượt qua đề kháng tự nhiên/miễn dịch; yếu tố thuận lợi: thiếu kháng thể, bổ thể, miễn dịch trung gian tế bào."
        ]},
        { t: "flow", title: "Từ nội độc tố đến tử vong (sơ đồ slide 22)", steps: [
          { h: "Nội độc tố (LPS) của VK Gram âm", d: ["Gắn **protein gắn LPS (LBP)** của cơ thể"] },
          { h: "Thụ thể CD14", d: ["Trên ==tế bào đơn nhân, đại thực bào, BC đa nhân trung tính=="] },
          { h: "TNF-α", d: ["==Khuếch đại tín hiệu LPS== đến mô và tế bào khác → thêm TNF, IL-1, 2, 6, 8, 12, IFN-γ, PAF"] },
          { h: "3 đích", d: ["**Vùng dưới đồi** → sốt, nhịp nhanh, thở nhanh", "**Nội mô mao mạch** → tập trung BC, kết dính tiểu cầu, DIC (huyết khối/xuất huyết), mất thể tích nội mạch", "**Thành mạch** → tổng hợp NO → ==dãn mạch=="] },
          { h: "Thiếu oxy tế bào + giảm sức cản mạch hệ thống", d: ["→ ==toan lactic== → tử vong"] }
        ]},
        { t: "list", items: [
          "[GT] **CD14 hoà tan** trong huyết tương gắn LPS rồi chuyển đến ==tế bào nội mô (vốn không có CD14 trên màng)==.",
          "[GT] VK **Gram dương** kích thích tương tự qua **peptidoglycan, acid lipoteichoic**, một số polysaccharid, enzym ngoại bào, độc tố → CD14 là thụ thể nhận nhiều tín hiệu VK.",
          { x: "**Cơ chế tự nhận biết khác của cơ thể**", sub: [
            "Hệ thống **bổ thể** (thường hoạt hoá qua ==đường properdin==)",
            "**Protein gắn mannose**",
            "**Protein C phản ứng (CRP)**"
          ]}
        ]},
        { t: "tree", root: "Các cytokin (TNF-α, IL-1β, 2, 6, 8, 12, IFN-γ)", kids: [
          { h: "Kích thích BC và tế bào nội mô", d: ["→ tiết **cytokin khác và cả chính nó** (feedback dương), trình diện ==phân tử kết dính==, tăng chuyển hoá **acid arachidonic**"] },
          { h: "Qua vùng dưới đồi", d: ["Sốt, tim nhanh, thở nhanh, tăng BC, đau cơ (GT: ngủ gà)"] },
          { h: "Hoạt hoá", d: ["Tiểu cầu, các yếu tố đông máu, tế bào nội mô mạch máu"] }
        ]},
        { t: "list", items: [
          "[GT] BN nhiễm trùng nặng có **TNF-α rất cao**; truyền TNF-α thực nghiệm tái tạo được triệu chứng; liều cao → sốc, DIC, chết; chất đối kháng TNF-α giảm phản ứng ở động vật tiêm LPS.",
          "[GT] **IL-1β** tác dụng tương tự TNF-α, ==càng quan trọng khi nhiễm trùng càng nặng==. Sốc có > 30 phân tử gây viêm; ngăn được bằng trung hoà 1 cytokin chỉ khi còn sớm.",
          "**Cytokin → tế bào nội mô** → ==tăng tạo NO== + ==tổn thương liên kết giữa các tế bào nội mô== → **giãn mạch, tăng tính thấm**."
        ]},
        { t: "tree", root: "[GT] Chất trung gian từ phospholipid màng", kids: [
          { h: "Phospholipase A₂ → acid arachidonic → cyclooxygenase", d: ["**Prostaglandin E₂, prostacyclin**: dãn mạch ngoại biên", "**Thromboxan**: co mạch, kích thích ngưng tập tiểu cầu"] },
          { h: "PAF (yếu tố hoạt hoá tiểu cầu)", d: ["Kích thích mạnh **tập trung BC đa nhân** + phóng thích chất trong hạt → ==ngưng tập tiểu cầu==, có thể ==tổn thương mô== (slide)"] }
        ]},
        { t: "flow", title: "Rối loạn đông máu → DIC (slide + GT)", steps: [
          { h: "Cytokin viêm/TNF-α", d: ["BC đơn nhân ==biểu lộ yếu tố mô (tissue factor)==, vi hạt (microparticles)"] },
          { h: "Yếu tố mô + VIIa", d: ["[GT] Phức hợp hoạt hoá **X và XI** → khởi động đông máu nội sinh lẫn ngoại sinh → fibrin"] },
          { h: "Suy giảm cơ chế chống đông", d: ["[GT] ==Protein C và protein S== bị tổn thương"] },
          { h: "Ức chế tiêu sợi huyết", d: ["==PAI-1 (chất ức chế hoạt hoá plasminogen) tăng== → thải fibrin không đủ"] },
          { h: "Lắng đọng fibrin nội mạch", d: ["→ **vi huyết khối** + chảy máu = ==DIC== (đặc điểm quan trọng của đáp ứng nhiễm trùng)"] }
        ]},
        { t: "list", items: [
          "[GT] Hoạt hoá **hệ thống tiếp xúc** lòng mạch gây ==hạ HA== hơn là DIC.",
          "[GT] **Bổ thể – C5a**: hoá ứng động, tập trung, vỡ hạt BC đa nhân, tạo gốc oxy tự do; thực nghiệm → hạ HA, co mạch phổi, giảm BC, tăng tính thấm mao mạch.",
          { x: "[GT] **Hoạt hoá tế bào nội mô** – vai trò chủ yếu trong tổn thương mô", sub: [
            "Thấm dịch ra ngoài + vi huyết khối → cản trở cung cấp oxy và cơ chất cho tế bào.",
            "Nội mô tiết cytokin, yếu tố tiền đông, PAF, NO; tăng phân tử kết dính → BC bám thành mạch.",
            "Có lợi (tăng thực bào) nhưng gây **tăng thấm, vi huyết khối, DIC, hạ HA**; elastase BC + gốc oxy → xuất huyết cục bộ.",
            "Kháng thể đơn dòng chống **ICAM-1** ngăn hoại tử mô ở động vật tiêm nội độc tố."
          ]}
        ]}
      ]
    },

    {
      h: "7. Lâm sàng – 3 nhóm triệu chứng",
      blocks: [
        { t: "tree", root: "Biểu hiện lâm sàng NKH", kids: [
          { h: "1. Ổ nhiễm trùng tiên phát", d: ["**Viêm phổi**, NT **tiêu hoá**, NT **tiết niệu**, NT **da, vết mổ, dụng cụ xâm lấn**"] },
          { h: "2. Thay đổi sinh hiệu + tổn thương cơ quan", d: ["Sốt/hạ nhiệt, mạch nhanh, thở nhanh, hạ HA, tưới máu kém, MODS"] },
          { h: "3. Triệu chứng bệnh nền", d: ["ĐTĐ, xơ gan, suy thận, ung thư, suy giảm miễn dịch…"] }
        ]},
        { t: "list", items: [
          "[GT] Thường khởi đầu bằng ổ nhiễm tiên phát, ==có khi rõ== (nhọt da, viêm đường mật cấp, viêm thận – bể thận) ==có khi rất kín đáo==.",
          "[GT] Gợi ý: **sốt, lạnh run, mệt mỏi toàn thân**. Hiếm hơn: hạ nhiệt, suy tuần hoàn cấp, lú lẫn/mê sảng/rối loạn tâm thần, vàng da không giải thích được — ==thường gặp ở người lớn tuổi==."
        ]},
        { t: "table", title: "Biểu hiện da gợi ý tác nhân", head: ["Tổn thương da", "Gợi ý"], rows: [
          ["**Ban xuất huyết dưới da**", "==N. meningitidis (não mô cầu), S. suis (liên cầu lợn)==; hiếm hơn H. influenzae"],
          ["**Hoại tử rộng trên da** (ecthyma gangrenosum)", "==P. aeruginosa== ở BN ==giảm BC hạt=="],
          ["**Da đỏ lan rộng**", "==Hội chứng sốc độc tố== do S. aureus hoặc S. pyogenes"]
        ]},
        { t: "list", items: [
          { x: "**Thay đổi sinh hiệu**", sub: [
            "**Hạ HA**: HATT < 90 mmHg, HATB < 70 mmHg, hoặc ==giảm > 40 mmHg so với HA nền==.",
            "Tăng hoặc hạ thân nhiệt.",
            "Nhịp thở > 20 lần/phút; nhịp tim > 90 lần/phút."
          ]}
        ]},
        { t: "timeline", items: [
          { k: "Giai đoạn đầu", v: "Da ==nóng, đỏ bừng==" },
          { k: "Giai đoạn sau", v: "Da ==mát, tím tái, nổi bông==; tinh thần thay đổi (khó chịu, mệt, bồn chồn); ==thiểu niệu==" },
          { k: "Giai đoạn muộn", v: "==Giảm/mất nhu động ruột==" }
        ]},
        { t: "flow", title: "Liên quan NKH → NKH nặng → sốc NK", steps: [
          { h: "Sepsis", d: ["Nhiễm trùng + đáp ứng toàn thân"] },
          { h: "Severe sepsis", d: ["Rối loạn chức năng cơ quan, giảm tưới máu, hạ HA"] },
          { h: "Septic shock", d: ["Hạ HA do sepsis kháng trị"] },
          { h: "MODS", d: ["Rối loạn ≥ 2 cơ quan, cần can thiệp"] },
          { h: "Tử vong", d: [] }
        ]}
      ]
    },

    {
      h: "8. Tổn thương từng cơ quan",
      blocks: [
        { t: "table", title: "Tỷ lệ cơ quan bị ảnh hưởng trong sepsis", head: ["Cơ quan", "Tỷ lệ"], rows: [
          ["Gan", "==40–100%=="],
          ["Tuần hoàn", "40–80%"],
          ["Thần kinh trung ương", "9–71%"],
          ["Thận", "30–70%"],
          ["Phổi", "25–50%"],
          ["Tim", "10–40%"],
          ["Tiêu hoá", "25%"],
          ["DIC", "16–38%"],
          ["Bệnh đa dây thần kinh / bệnh cơ do bệnh nặng", "70% / 50%"]
        ]},
        { t: "list", items: [
          { x: "**Rối loạn chức năng tim**", sub: [
            "Xuất hiện ==3 ngày đầu==; ==hồi phục sau 7–10 ngày== hoặc không.",
            "Tăng men tim; siêu âm: ==giảm chức năng tâm thu và tâm trương==.",
            "Cơ chế: chất trung gian gây viêm ==giảm co bóp cơ tim, giảm dẫn truyền tín hiệu trong tim==."
          ]},
          { x: "**Rối loạn tuần hoàn** (chính trong sốc NK)", sub: [
            "Do ==dãn động mạch, tĩnh mạch, mao mạch==.",
            "Cung lượng tim giảm + dãn mạch → hạ HA và sốc."
          ]},
          { x: "**Rối loạn hô hấp**", sub: [
            "Khoảng ==40% nhiễm khuẩn nặng== gây thương tổn phổi cấp.",
            "Thương tổn mao mạch phổi → rối loạn dòng máu + ==tăng tính thấm== → ==phù phế nang và kẽ==.",
            "→ **Hội chứng suy hô hấp cấp (ARDS)**."
          ]},
          { x: "**Rối loạn chức năng thận**", sub: [
            "Gặp ở ==25% BN NKH, 50% BN sốc NK==; ==tăng tử vong gấp 6 lần==.",
            "Suy thận cấp do ==hoại tử ống thận==: giảm tưới máu thận, co mạch thận, độc tố VK, cytokin, thuốc.",
            "Giảm thể tích nước tiểu; tăng creatinin máu."
          ]},
          { x: "**Rối loạn thần kinh**", sub: [
            "Do VSV, độc tố, chất trung gian gây viêm; gặp ở ==70% BN==.",
            "Mất định hướng không gian – thời gian, lơ mơ, ==bệnh não (encephalopathy)==.",
            "Thường ở ==người lớn tuổi hoặc có tổn thương tâm thần kinh trước đó==.",
            "==Dấu thần kinh khu trú ít gặp==."
          ]},
          { x: "**Rối loạn tiêu hoá**", sub: [
            "Rối loạn chức năng gan do độc tố, cytokin → ==giảm đào thải VK==, thúc đẩy rối loạn cơ quan khác.",
            "Loét dạ dày – tá tràng, xuất huyết tiêu hoá (nguyên nhân: **stress**).",
            "Giảm/mất nhu động ruột."
          ]},
          { x: "**Rối loạn đông máu**", sub: [
            "Từ nhẹ → nặng.",
            "==Giảm tiểu cầu, kéo dài PT, APTT, tăng D-dimer==.",
            "**DIC** → suy chức năng đa cơ quan và tử vong."
          ]}
        ]},
        { t: "flow", title: "Rối loạn nội tiết – chuyển hoá", steps: [
          { h: "Kháng insulin + tăng glucagon, epinephrin, cytokin, corticoid", d: [] },
          { h: "Tăng glucose máu", d: [] },
          { h: "Hậu quả", d: ["==Chậm lành vết thương==, rối loạn chức năng mạch máu – nội mô, ==tăng phân giải protein=="] }
        ]}
      ]
    },

    {
      h: "9. Cận lâm sàng",
      blocks: [
        { t: "list", items: [
          { x: "**Huyết học**", sub: [
            "Công thức BC: BC > 12.000/mm³ hoặc đa nhân trung tính tăng; [GT] chủ yếu ==đa nhân trung tính==.",
            "Xét nghiệm đông máu toàn bộ."
          ]},
          { x: "**Sinh hoá**", sub: [
            "Điện giải đồ, đường máu, ==khí máu động mạch==.",
            "==Lactate máu== đánh giá tưới máu: tăng lactate = giảm tưới máu; ==lactate càng cao sốc càng nặng==.",
            "Thận: urê, creatinin, tổng phân tích nước tiểu.",
            "Gan: bilirubin, phosphatase kiềm, ALT, AST, albumin máu."
          ]},
          { x: "**Cấy máu** [GT]", sub: [
            "Lấy khi BN đang ở ==cao điểm cơn sốt hoặc đang lạnh run==.",
            "Lặp lại ==ít nhất 3 lần trước khi cho kháng sinh== theo kinh nghiệm.",
            "Cấy máu dương tính khẳng định chẩn đoán."
          ]},
          "[GT] Xét nghiệm VK tại ổ nhiễm tiên phát/thứ phát; hình ảnh (siêu âm, X quang, CT) tìm ổ nhiễm."
        ]},
        { t: "table", title: "Biến chứng", head: ["Biến chứng", "Tỷ lệ BN"], rows: [
          ["Hội chứng ARDS", "20–30%"],
          ["Suy thận cấp", "==40–50%=="],
          ["CIVD (DIC)", "30–40%"]
        ]}
      ]
    },

    {
      h: "10. Xử trí nhiễm khuẩn huyết",
      blocks: [
        { t: "flow", title: "[GT] Xử trí ban đầu", steps: [
          { h: "Nhận diện", d: ["Triệu chứng gợi ý + CTM + **cấy máu (≥ 3 lần, trước kháng sinh)**"] },
          { h: "Khám toàn diện", d: ["Tìm **đường vào** (da, tiểu, mật, tiêu hoá, phổi, TMH; nghi NK bệnh viện → đường truyền, ống thông tiểu/hô hấp/da) và **ổ thứ phát**"] },
          { h: "Đánh giá độ nặng", d: ["Cơ địa (già, bệnh sẵn có, suy giảm MD), bản chất đường vào và ổ thứ phát, ==huyết động, ý thức=="] },
          { h: "Điều trị ban đầu", d: ["==Bắt buộc nhập viện==; điều trị triệu chứng, bệnh nền; phòng và điều chỉnh giảm thể tích; **KS theo kinh nghiệm** (bối cảnh, phổ, nhạy cảm tại địa phương); ==xử lý đường vào== (rút sonde, thay catheter, dẫn lưu mủ)"] }
        ]},
        { t: "list", items: [
          { x: "**Kháng sinh** (slide)", sub: [
            "Chỉ định KS ==càng sớm càng tốt ngay sau khi cấy máu== hoặc cấy các dịch cơ thể khác.",
            "Chưa có KQ cấy máu: chọn KS dựa vào ==ổ nhiễm tiên phát và dự đoán VK gây bệnh==.",
            "Dùng KS ==đường tĩnh mạch, liều cao==; chú ý ==chức năng thận==.",
            "Biết tình trạng ==đề kháng KS ở bệnh viện và cộng đồng==.",
            "Có KQ cấy máu: có thể chỉ điều trị theo ==kháng sinh đồ== hoặc tuỳ diễn tiến LS."
          ]},
          { x: "**Xử trí ổ nhiễm khuẩn** (slide)", sub: [
            "Xác định vị trí ổ NK (viêm cơ hoại tử, viêm phúc mạc, viêm đường mật, nhồi máu mạc treo) ==càng nhanh càng tốt, trong 6 giờ đầu nhập viện==.",
            "**Dẫn lưu**: áp xe ổ bụng, mủ lồng ngực, viêm khớp NK…",
            "**Lấy bỏ dụng cụ nhiễm khuẩn**: catheter TM, ống thông tiểu…",
            "**Giải quyết dứt điểm**: cắt TM hoại tử, ==cắt cụt khi viêm cơ hoại tử do Clostridium==."
          ]}
        ]},
        { t: "tree", root: "Phối hợp kháng sinh (slide 61)", kids: [
          { h: "Diệt khuẩn – giai đoạn sinh sản", d: ["**β-lactam**"] },
          { h: "Diệt khuẩn – giai đoạn yên nghỉ", d: ["**Aminoglycosid, polypeptid, quinolon**"] },
          { h: "Kìm khuẩn nhóm 1", d: ["**Tetracyclin, phenicol, macrolid, lincosamid, pleuromutilin**"] },
          { h: "Kìm khuẩn nhóm 2", d: ["**Sulfamid, trimethoprim**"] }
        ]},
        { t: "table", title: "Hiệp lực – đối kháng", head: ["Cặp phối hợp", "Kết quả"], rows: [
          ["β-lactam + diệt khuẩn yên nghỉ (aminoglycosid…)", "==Hiệp lực=="],
          ["Diệt khuẩn yên nghỉ + kìm khuẩn (tetracyclin…)", "Hiệp lực"],
          ["Kìm khuẩn (tetracyclin…) + sulfamid/trimethoprim", "Hiệp lực"],
          ["β-lactam + kìm khuẩn (tetracyclin, macrolid…)", "==Đối kháng=="],
          ["β-lactam + sulfamid/trimethoprim", "==Đối kháng=="]
        ]},
        { t: "note", kind: "tip", text: "Thêm để hiểu: β-lactam chỉ diệt VK **đang nhân lên**; thuốc kìm khuẩn làm VK ngừng nhân lên → β-lactam mất tác dụng → đối kháng." },
        { t: "flow", title: "[GT] Khi có kết quả – sốt vẫn kéo dài sau 3 ngày → cấy máu lại", steps: [
          { h: "Cấy máu vẫn như lần trước", d: ["==Sai lầm dùng thuốc== (liều thấp, thuốc không thấm vào ổ, tương tác) hoặc ổ chưa diệt được sau 3 ngày (==viêm nội tâm mạc==)"] },
          { h: "Cùng VK nhưng kháng sinh đồ khác", d: ["==VK đột biến kháng thuốc== — hay gặp khi **đơn trị** (fluoroquinolon, fosfomycin, rifampicin, acid fusidic, cephalosporin thế hệ 3) và với tụ cầu, P. aeruginosa, Enterobacter, Serratia, Citrobacter"] },
          { h: "VK khác lần đầu", d: ["==Bội nhiễm=="] },
          { h: "Cấy máu âm tính", d: ["==Ổ nhiễm sâu chưa dẫn lưu==, viêm TM vùng tiêm truyền, NK bệnh viện kèm, dị ứng thuốc, huyết khối TM sâu…"] }
        ]},
        { t: "list", items: [
          "[GT] Đánh giá hiệu quả: tình trạng toàn thân, nhiệt độ, BC máu, các ổ nhiễm thứ phát; đánh giá lại KS theo VK và kháng sinh đồ.",
          "Điều trị sốc (bù dịch, vận mạch, corticoid) và bảng KS kinh nghiệm → **Bài 3 – Sốc nhiễm khuẩn**."
        ]}
      ]
    },

    {
      h: "11. Phòng bệnh",
      blocks: [
        { t: "list", items: [
          "**Tiêm vaccine** phòng cúm, viêm phổi và các nhiễm trùng khác có thể dẫn đến NKH.",
          "**Phòng nhiễm trùng**: làm sạch vết trầy xước, vết thương; vệ sinh tốt (==rửa tay==).",
          "**Thời gian là quan trọng**: khi nhiễm trùng nặng, tìm dấu hiệu run, sốt hoặc rất lạnh, đau/khó chịu dữ dội, da ẩm lạnh/vã mồ hôi, lú lẫn, khó thở, thở nhanh, tim nhanh → đi khám ngay."
        ]},
        { t: "tree", root: "“IT’S ABOUT TIME” (Sepsis Alliance)", kids: [
          { h: "T – Temperature", d: ["Nhiệt độ cao hơn hoặc thấp hơn bình thường"] },
          { h: "I – Infection", d: ["Có dấu hiệu, triệu chứng nhiễm trùng"] },
          { h: "M – Mental decline", d: ["Lú lẫn, ngủ gà, khó đánh thức"] },
          { h: "E – Extremely ill", d: ["“Cảm thấy như sắp chết”, đau/khó chịu dữ dội"] }
        ]}
      ]
    }
  ],

  tam2: [
    { h: "Sepsis-3 = nhiễm trùng + SOFA tăng ≥ 2", d: ["Rối loạn chức năng cơ quan đe doạ tính mạng do đáp ứng mất điều hoà của vật chủ. Không còn “severe sepsis”."] },
    { h: "qSOFA ≥ 2/3: thở ≥ 22, Glasgow < 13, HATT ≤ 100", d: ["Sàng lọc nhanh tại giường/tuyến dưới, dự đoán tử vong ~10%; không thay SOFA để chẩn đoán."] },
    { h: "SIRS ≥ 2/4: T > 38/< 36, M > 90, thở > 20, BC > 12k/< 4k/band > 10%", d: ["Nhược điểm: bỏ sót 1/8, Se 77%, Sp 79%. GT ghi thở > 24 [!]."] },
    { h: "Vãng khuẩn huyết ≠ NKH", d: ["VSV trong máu không triệu chứng vs VSV/độc tố + rối loạn nội môi."] },
    { h: "LPS → LBP → CD14 → TNF-α khuếch đại", d: ["Dưới đồi (sốt, nhanh), nội mô (DIC, thoát dịch), thành mạch (NO → dãn mạch) → thiếu oxy → toan lactic."] },
    { h: "DIC: yếu tố mô + VIIa, protein C/S giảm, PAI-1 tăng", d: ["Giảm TC, PT/APTT kéo dài, D-dimer tăng → suy đa cơ quan."] },
    { h: "Da gợi ý tác nhân", d: ["Ban XH: não mô cầu, liên cầu lợn", "Ecthyma: P. aeruginosa/giảm BC hạt", "Đỏ lan rộng: sốc độc tố tụ cầu/liên cầu."] },
    { h: "Cấy máu trước KS, KS TM liều cao càng sớm càng tốt", d: ["Chọn theo ổ tiên phát; xử trí ổ NK trong 6 giờ đầu (dẫn lưu, rút dụng cụ, cắt bỏ)."] },
    { h: "Thận: 25% NKH, 50% sốc, tử vong ×6", d: ["Biến chứng: ARDS 20–30%, suy thận cấp 40–50%, DIC 30–40%."] },
    { h: "β-lactam + aminoglycosid hiệp lực; + kìm khuẩn đối kháng", d: ["Sốt > 3 ngày → cấy lại: cùng VK (thuốc sai/ổ sâu), KSĐ khác (đột biến), VK khác (bội nhiễm), âm tính (ổ chưa dẫn lưu)."] }
  ],

  the: [
    { q: "Gánh nặng NKH toàn cầu 2017?", a: "48,9 triệu ca, 11 triệu tử vong (19,7%); > 65 tuổi chiếm 60–85%." },
    { q: "Bao nhiêu NKH xảy ra trên BN có bệnh nền?", a: "Gần 2/3." },
    { q: "4 yếu tố liên quan làm tăng NKH?", a: "Tuổi thọ tăng, HIV/AIDS, bệnh mạn tính kéo dài, dụng cụ y tế can thiệp (catheter, NKQ, sonde tiểu)." },
    { q: "Mang trùng là gì?", a: "VSV dính trên bề mặt da/niêm mạc, không gây phản ứng bất lợi." },
    { q: "Vi khuẩn tả chỉ bám niêm mạc ruột – mang trùng hay nhiễm trùng?", a: "Nhiễm trùng, vì gây phản ứng bất lợi cho cơ thể." },
    { q: "2 điều kiện để xảy ra nhiễm trùng?", a: "VSV có khả năng xâm nhập đặc hiệu (độc lực) hoặc hàng rào da – niêm mạc bị thay đổi." },
    { q: "Nhiễm trùng không triệu chứng vs chưa triệu chứng? [GT]", a: "Không TC: VSV gây bệnh cấp, chỉ có kháng thể (thương hàn). Chưa TC: VSV gây bệnh mạn, sau này có thể có (HBV)." },
    { q: "Vãng khuẩn huyết?", a: "Có VSV trong máu (cấy/lam máu +) nhưng không có biểu hiện lâm sàng." },
    { q: "Nhiễm khuẩn huyết (khái niệm)?", a: "Có VSV hoặc độc tố trong máu + rối loạn nội môi, biểu hiện trên LS và CLS." },
    { q: "4 tiêu chuẩn SIRS?", a: "T > 38 hoặc < 36 °C; thở > 20/phút hoặc PaCO₂ < 32; tim > 90; BC > 12.000 hoặc < 4.000 hoặc > 10% band." },
    { q: "Nhược điểm SIRS?", a: "Bỏ sót 1/8 BN nặng/suy đa cơ quan/tử vong; độ nhạy 77%, đặc hiệu 79%." },
    { q: "Nguyên nhân SIRS không nhiễm trùng?", a: "Chấn thương, bỏng, viêm tuỵ…" },
    { q: "Bậc thang định nghĩa trước 2016?", a: "SIRS → sepsis (SIRS + NK) → severe sepsis (+ tổn thương cơ quan) → septic shock (+ hạ HA)." },
    { q: "Định nghĩa NKH theo Sepsis-3?", a: "Rối loạn chức năng cơ quan đe doạ tính mạng do đáp ứng bất thường của vật chủ với nhiễm trùng; SOFA tăng cấp ≥ 2." },
    { q: "“Severe sepsis” trong Sepsis-3?", a: "Không còn phân loại này." },
    { q: "6 hệ cơ quan của SOFA?", a: "Hô hấp (PaO₂/FiO₂), đông máu (tiểu cầu), gan (bilirubin), tim mạch (MAP/vận mạch), thần kinh (Glasgow), thận (creatinin/nước tiểu)." },
    { q: "SOFA tim mạch 2 điểm?", a: "Dopamin < 5 µg/kg/phút hoặc dobutamin liều bất kỳ." },
    { q: "SOFA tiểu cầu 3 điểm?", a: "< 50 ×10³/µL." },
    { q: "Khi nào đánh giá SOFA?", a: "24 giờ sau nhập ICU và cứ mỗi 48 giờ sau đó." },
    { q: "SOFA tăng 30% so với nền?", a: "Tử vong tăng lên 50–95%." },
    { q: "Tử vong theo SOFA < 9 và > 11?", a: "< 9: 33%; > 11: 95%." },
    { q: "qSOFA gồm?", a: "≥ 2/3: thở ≥ 22/phút, Glasgow < 13, HATT ≤ 100 mmHg." },
    { q: "Vai trò qSOFA?", a: "Đánh giá nhanh chỉ bằng lâm sàng, phù hợp tuyến dưới, sàng lọc BN nặng/diễn tiến xấu; dự đoán tử vong ~10%." },
    { q: "NK tiết niệu → VK thường gặp?", a: "E. coli, Proteus, Klebsiella, Pseudomonas." },
    { q: "NK mô mềm → VK thường gặp?", a: "Tụ cầu vàng, tụ cầu trắng, liên cầu, Gram âm, kỵ khí." },
    { q: "Tỷ lệ phân lập được VK/nấm? [GT]", a: "24–40% nhiễm trùng toàn thân nặng; 40–70% sốc NK; vi khuẩn chiếm 75–80%." },
    { q: "LPS được nhận diện thế nào?", a: "Gắn protein gắn LPS → chuyển cho CD14 trên đơn nhân, đại thực bào, BC đa nhân → TNF-α." },
    { q: "Tế bào nội mô không có CD14 – nhận LPS thế nào? [GT]", a: "Qua CD14 hoà tan trong huyết tương." },
    { q: "Cơ chế nhận biết VSV khác của cơ thể?", a: "Bổ thể (đường properdin), protein gắn mannose, CRP." },
    { q: "Cytokin tác động qua vùng dưới đồi gây gì?", a: "Sốt, tim nhanh, thở nhanh, tăng BC, đau cơ." },
    { q: "Cơ chế giãn mạch, tăng tính thấm?", a: "Cytokin → nội mô tăng tạo NO + tổn thương liên kết nội mô." },
    { q: "Tác dụng PAF?", a: "Tập trung BC đa nhân, phóng thích chất trong hạt → ngưng tập tiểu cầu, tổn thương mô." },
    { q: "Prostaglandin E₂/prostacyclin vs thromboxan? [GT]", a: "PGE₂, prostacyclin dãn mạch; thromboxan co mạch, ngưng tập tiểu cầu." },
    { q: "Cơ chế DIC trong sepsis?", a: "Đơn nhân biểu lộ yếu tố mô (+VIIa → X, XI); protein C/S tổn thương; PAI-1 tăng ức chế tiêu sợi huyết → lắng fibrin." },
    { q: "3 nhóm triệu chứng LS NKH?", a: "Ổ nhiễm tiên phát; thay đổi sinh hiệu và tổn thương cơ quan; triệu chứng bệnh nền." },
    { q: "Ban xuất huyết dưới da gợi ý?", a: "Não mô cầu, S. suis; hiếm hơn H. influenzae." },
    { q: "Hoại tử da rộng (ecthyma gangrenosum)?", a: "P. aeruginosa ở BN giảm BC hạt." },
    { q: "Da đỏ lan rộng?", a: "Hội chứng sốc độc tố do S. aureus hoặc S. pyogenes." },
    { q: "Tưới máu da theo giai đoạn?", a: "Đầu: nóng, đỏ bừng; sau: mát, tím, nổi bông, thiểu niệu; muộn: giảm/mất nhu động ruột." },
    { q: "Rối loạn chức năng tim trong NKH?", a: "3 ngày đầu, hồi phục 7–10 ngày hoặc không; tăng men tim; giảm tâm thu + tâm trương." },
    { q: "Rối loạn thận: tỷ lệ và ảnh hưởng tử vong?", a: "25% NKH, 50% sốc NK; tăng tử vong 6 lần; do hoại tử ống thận." },
    { q: "Rối loạn thần kinh trong NKH?", a: "70% BN; mất định hướng, lơ mơ, bệnh não; người già; dấu khu trú ít gặp." },
    { q: "Rối loạn hô hấp?", a: "~40% NK nặng tổn thương phổi cấp; tăng thấm mao mạch → phù phế nang/kẽ → ARDS." },
    { q: "Rối loạn nội tiết?", a: "Kháng insulin, tăng glucagon/epinephrin/cytokin/corticoid → tăng đường máu → chậm lành vết thương, tăng dị hoá protein." },
    { q: "MODS?", a: "Rối loạn chức năng ≥ 2 cơ quan, cần can thiệp để duy trì nội môi." },
    { q: "Ý nghĩa lactate máu?", a: "Đánh giá tưới máu; tăng = giảm tưới máu; càng cao sốc càng nặng." },
    { q: "Cấy máu: thời điểm, số lần? [GT]", a: "Lúc cao điểm sốt/lạnh run; ít nhất 3 lần trước KS." },
    { q: "Tỷ lệ biến chứng NKH?", a: "ARDS 20–30%, suy thận cấp 40–50%, DIC 30–40%." },
    { q: "Nguyên tắc KS trong NKH?", a: "Càng sớm càng tốt sau cấy; theo ổ tiên phát; TM liều cao, chỉnh theo thận; biết đề kháng; có KQ → theo KSĐ." },
    { q: "Thời hạn xác định ổ NK?", a: "Càng nhanh càng tốt, trong 6 giờ đầu nhập viện." },
    { q: "3 cách giải quyết ổ NK?", a: "Dẫn lưu; lấy bỏ dụng cụ NK; giải quyết dứt điểm (cắt TM hoại tử, cắt cụt viêm cơ hoại tử Clostridium)." },
    { q: "Phối hợp KS đối kháng?", a: "β-lactam với kìm khuẩn (tetracyclin, phenicol, macrolid…) và với sulfamid/trimethoprim." },
    { q: "Sốt > 3 ngày, cấy lại cùng VK nhưng KSĐ khác? [GT]", a: "VK đột biến kháng thuốc, hay gặp khi đơn trị." },
    { q: "Sốt > 3 ngày, cấy máu âm tính? [GT]", a: "Ổ sâu chưa dẫn lưu, viêm TM chỗ truyền, NK bệnh viện, dị ứng thuốc, huyết khối TM sâu." },
    { q: "“IT'S ABOUT TIME” gồm?", a: "Temperature, Infection, Mental decline, Extremely ill." }
  ],

  tn: [
    { c: "Nam 30 tuổi vừa nhổ răng khôn 1 giờ trước, được lấy máu trong nghiên cứu: cấy máu mọc liên cầu viridans. Không sốt, mạch 76, HA 120/80 mmHg, không triệu chứng gì.",
      q: "Tình trạng này được gọi là gì?",
      o: [
        "Vãng khuẩn huyết: VSV có mặt trong máu nhưng không gây biểu hiện lâm sàng",
        "Nhiễm khuẩn huyết: VSV có trong máu kèm rối loạn nội môi trên cận lâm sàng",
        "Mang trùng: VSV chỉ bám trên niêm mạc miệng, chưa vượt qua lớp biểu mô",
        "Nhiễm trùng chưa triệu chứng: VSV gây bệnh mạn, sau này sẽ có biểu hiện"
      ], a: 0,
      g: "Có VSV trong máu (cấy dương) mà không có biểu hiện lâm sàng = vãng khuẩn huyết. NKH cần rối loạn nội môi; mang trùng là VSV chỉ ở bề mặt." },

    { c: "Bệnh nhân tiêu chảy cấp do Vibrio cholerae. Sinh viên lập luận: “VK tả chỉ bám vào bề mặt niêm mạc ruột, không xâm nhập qua biểu mô nên đây là mang trùng”.",
      q: "Nhận định đúng về lập luận này?",
      o: [
        "Sai: chỉ bám bề mặt nhưng gây phản ứng bất lợi thì vẫn gọi là nhiễm trùng",
        "Đúng: VK chưa vượt qua hàng rào biểu mô nên chỉ được xem là mang trùng",
        "Sai: VK tả luôn xâm nhập dưới niêm mạc ruột nên gây nhiễm trùng xâm lấn",
        "Đúng: mang trùng có thể gây tiêu chảy nếu độc tố được hấp thu vào máu"
      ], a: 0,
      g: "Theo GT: VSV chỉ bám da/niêm mạc nhưng gây phản ứng bất lợi (như tả) vẫn xem là nhiễm trùng. Mang trùng là không gây phản ứng bất lợi." },

    { c: "Nữ 45 tuổi viêm thận – bể thận: T 38,6 °C, mạch 96 lần/phút, nhịp thở 18 lần/phút, BC 9.000/mm³ với 12% bạch cầu đũa (band).",
      q: "Theo tiêu chuẩn trước 2016, BN có bao nhiêu tiêu chuẩn SIRS và kết luận gì?",
      o: [
        "3 tiêu chuẩn (sốt, mạch, band > 10%) → SIRS, kèm nhiễm khuẩn = sepsis",
        "2 tiêu chuẩn (sốt, mạch) → đủ SIRS vì BC 9.000/mm³ vẫn trong giới hạn",
        "1 tiêu chuẩn (sốt) → chưa đủ SIRS vì mạch và nhịp thở chưa vượt ngưỡng",
        "4 tiêu chuẩn (sốt, mạch, thở, BC) → đủ SIRS và đã là sepsis nặng (severe)"
      ], a: 0,
      g: "Sốt > 38, mạch > 90, BC bình thường nhưng band > 10% → 3/4 tiêu chuẩn; thở 18 chưa > 20. SIRS + nhiễm khuẩn = sepsis (định nghĩa cũ)." },

    { c: "Nam 60 tuổi viêm phổi, trước đó khỏe (SOFA nền 0). Hiện: PaO₂/FiO₂ 260 mmHg (thở oxy qua mask), tiểu cầu 130.000/µL, bilirubin 1,0 mg/dL, MAP 72 mmHg, Glasgow 15, creatinin 1,0 mg/dL.",
      q: "Đánh giá theo Sepsis-3?",
      o: [
        "SOFA = 3 (hô hấp 2, đông máu 1) → tăng ≥ 2 điểm, đủ tiêu chuẩn chẩn đoán NKH",
        "SOFA = 1 (chỉ đông máu 1 điểm) → chưa đủ tiêu chuẩn chẩn đoán nhiễm khuẩn huyết",
        "SOFA = 2 (hô hấp 1, tim mạch 1) → vừa đủ tiêu chuẩn chẩn đoán nhiễm khuẩn huyết",
        "SOFA = 5 (hô hấp 3, đông máu 2) → đã đủ tiêu chuẩn chẩn đoán sốc nhiễm khuẩn"
      ], a: 0,
      g: "PaO₂/FiO₂ < 300 = 2 điểm; tiểu cầu < 150 = 1 điểm; MAP ≥ 70 = 0. Tổng 3, tăng ≥ 2 so với nền + nhiễm trùng → NKH (Sepsis-3)." },

    { c: "Tại trạm y tế xã, BN nữ 70 tuổi sốt, tiểu buốt 2 ngày. Nhịp thở 24 lần/phút, lơ mơ (Glasgow 13), HA 95/60 mmHg. Không có xét nghiệm.",
      q: "Công cụ đánh giá phù hợp và kết luận?",
      o: [
        "qSOFA đạt 2/3 (thở ≥ 22, HATT ≤ 100) → nguy cơ cao, cần chuyển và đánh giá SOFA",
        "qSOFA đạt 3/3 (thở, tri giác, HATT) → chẩn đoán xác định sốc nhiễm khuẩn tại chỗ",
        "SIRS đạt 2/4 (sốt, thở nhanh) → đủ chẩn đoán nhiễm khuẩn huyết theo Sepsis-3",
        "SOFA đạt 2 (thần kinh, tim mạch) → chẩn đoán NKH mà không cần xét nghiệm thêm"
      ], a: 0,
      g: "Tuyến dưới không có xét nghiệm → qSOFA. Glasgow 13 chưa < 13 nên không tính tri giác; thở 24 ≥ 22 và HATT 95 ≤ 100 → 2/3. qSOFA là sàng lọc, không thay SOFA." },

    { c: "BN được chẩn đoán NKH tại ICU. Ngày đầu SOFA 6; 48 giờ sau đánh giá lại SOFA 8.",
      q: "Ý nghĩa tiên lượng của diễn tiến này?",
      o: [
        "SOFA tăng > 30% so với nền → tỷ lệ tử vong tăng lên khoảng 50–95%",
        "SOFA vẫn < 9 nên tỷ lệ tử vong ổn định khoảng 10% như qSOFA dự đoán",
        "SOFA tăng 2 điểm nên chỉ cần đánh giá lại sau mỗi 24 giờ để theo dõi",
        "SOFA chưa > 11 nên tiên lượng tốt, có thể chuyển khỏi ICU sau 48 giờ"
      ], a: 0,
      g: "Tăng 2/6 = 33% > 30% → TLTV tăng 50–95%. SOFA đánh giá 24 giờ sau nhập ICU và mỗi 48 giờ. SOFA < 9: 33%; > 11: 95%." },

    { c: "Bệnh nhân viêm tuỵ cấp do rượu: T 38,3 °C, mạch 110, thở 26 lần/phút, BC 15.000/mm³; cấy máu, cấy nước tiểu, X quang phổi đều âm tính.",
      q: "Nhận định đúng nhất?",
      o: [
        "Có SIRS nhưng chưa đủ sepsis vì không có bằng chứng hay nghi ngờ nhiễm trùng",
        "Có sepsis vì đã đủ 4 tiêu chuẩn SIRS, không cần bằng chứng về nhiễm trùng",
        "Có nhiễm khuẩn huyết theo Sepsis-3 vì có sốt, BC tăng và nhịp tim nhanh",
        "Có vãng khuẩn huyết vì đáp ứng viêm toàn thân luôn do VSV trong máu gây ra"
      ], a: 0,
      g: "SIRS có thể do không nhiễm trùng: chấn thương, bỏng, viêm tuỵ. Sepsis = SIRS + nhiễm khuẩn (nghi ngờ/xác định)." },

    { c: "Nữ 55 tuổi viêm đường mật cấp do E. coli, sốt rét run, mạch nhanh, sau đó tụt HA. Sinh viên hỏi khởi đầu chuỗi phản ứng viêm toàn thân trong ca này là gì.",
      q: "Trình tự khởi phát đúng?",
      o: [
        "LPS gắn protein gắn LPS → CD14 trên đại thực bào → tiết TNF-α khuếch đại",
        "Ngoại độc tố gắn trực tiếp thụ thể nội mô → tiết NO → dãn mạch rồi mới tiết TNF-α",
        "Peptidoglycan gắn CD14 hoà tan → hoạt hoá bổ thể đường cổ điển → tiết TNF-α",
        "LPS hoạt hoá trực tiếp tiểu cầu → tiết PAF → kích thích đại thực bào tiết IL-1"
      ], a: 0,
      g: "E. coli Gram âm → nội độc tố LPS → gắn LBP → chuyển cho CD14 trên đơn nhân/đại thực bào/BC đa nhân → TNF-α khuếch đại đến mô khác." },

    { c: "BN sốc NK do viêm phúc mạc: da ấm, mạch nảy, HA 78/38 mmHg, sức cản mạch hệ thống giảm.",
      q: "Cơ chế chính gây dãn mạch, tăng tính thấm ở BN này?",
      o: [
        "Cytokin hoạt hoá nội mô → tăng tạo NO và tổn thương liên kết tế bào nội mô",
        "Thromboxan tăng → co mạch ngoại biên, thoát dịch qua mao mạch do tăng áp lực",
        "Catecholamin nội sinh giảm → mất trương lực giao cảm, mạch máu dãn thụ động",
        "Histamin từ dưỡng bào tăng → dãn mạch kéo dài, không phụ thuộc vào cytokin"
      ], a: 0,
      g: "Cytokin viêm → tế bào nội mô tăng tạo NO (dãn mạch) + tổn thương liên kết nội mô (tăng thấm). Thromboxan gây co mạch." },

    { c: "BN NKH ngày 3: chảy máu chỗ tiêm, tiểu cầu 40.000/µL, PT và APTT kéo dài, D-dimer tăng cao, có mảng tím hoại tử đầu chi.",
      q: "Cơ chế bệnh sinh phù hợp?",
      o: [
        "Đơn nhân biểu lộ yếu tố mô, protein C/S giảm, PAI-1 tăng → lắng đọng fibrin",
        "Gan giảm tổng hợp yếu tố đông máu đơn thuần, tiểu cầu bị phá hủy tại lách",
        "Kháng thể kháng tiểu cầu do thuốc kháng sinh gây giảm tiểu cầu và xuất huyết",
        "Tiêu sợi huyết tăng hoạt quá mức do PAI-1 giảm, fibrin bị phân hủy nhanh"
      ], a: 0,
      g: "DIC trong sepsis: TNF-α → đơn nhân biểu lộ yếu tố mô (+VIIa hoạt hoá X, XI), chống đông protein C/S tổn thương, PAI-1 cao ức chế tiêu sợi huyết → vi huyết khối + chảy máu." },

    { c: "Nam 48 tuổi nuôi heo, 2 ngày trước ăn tiết canh. Sốt cao, sốc, nổi ban xuất huyết hoại tử lan rộng ở chi, sau đó điếc 2 tai.",
      q: "Tác nhân gây NKH nghĩ đến nhiều nhất?",
      o: [
        "Streptococcus suis (liên cầu lợn): ban xuất huyết dưới da, sốc, biến chứng điếc",
        "Pseudomonas aeruginosa: hoại tử da rộng dạng ecthyma ở BN giảm bạch cầu hạt",
        "Staphylococcus aureus: da đỏ lan rộng của hội chứng sốc độc tố do độc tố ruột",
        "Haemophilus influenzae: ban xuất huyết thường gặp nhất ở người lớn khỏe mạnh"
      ], a: 0,
      g: "Ban xuất huyết dưới da gợi ý não mô cầu, S. suis (hiếm hơn HI). Tiếp xúc heo/ăn tiết canh + điếc → liên cầu lợn." },

    { c: "Nữ 40 tuổi đang hoá trị bệnh bạch cầu cấp, BC hạt 200/mm³. Sốt cao, tụt HA, xuất hiện mảng hoại tử đen trung tâm, viền đỏ ở vùng mông, lan rộng.",
      q: "Tác nhân nghĩ đến đầu tiên?",
      o: [
        "Pseudomonas aeruginosa: tổn thương hoại tử da (ecthyma) ở BN giảm BC hạt",
        "Neisseria meningitidis: ban xuất huyết hoại tử lan nhanh ở người trẻ tuổi",
        "Streptococcus pyogenes: da đỏ lan rộng toàn thân của hội chứng sốc độc tố",
        "Streptococcus suis: ban xuất huyết hoại tử sau ăn tiết canh hoặc giết mổ heo"
      ], a: 0,
      g: "Tổn thương hoại tử rộng trên da ở BN giảm BC hạt → P. aeruginosa (ecthyma gangrenosum)." },

    { c: "Nữ 22 tuổi đang hành kinh dùng tampon, sốt 40 °C, tụt HA, nôn, tiêu chảy, đỏ da lan toả toàn thân như bỏng nắng.",
      q: "Chẩn đoán gợi ý từ biểu hiện da?",
      o: [
        "Hội chứng sốc độc tố do S. aureus/S. pyogenes: da đỏ lan rộng toàn thân",
        "NKH não mô cầu: ban xuất huyết hoại tử, sốc tối cấp ở người trẻ khỏe mạnh",
        "NKH P. aeruginosa: ecthyma hoại tử rộng thường gặp ở BN giảm bạch cầu hạt",
        "NKH liên cầu lợn: ban xuất huyết dưới da kèm điếc sau tiếp xúc với thịt heo"
      ], a: 0,
      g: "Da đỏ lan rộng gợi ý hội chứng sốc độc tố do S. aureus hoặc S. pyogenes (tampon là bối cảnh kinh điển của tụ cầu)." },

    { c: "Nam 65 tuổi đái tháo đường, sốt, đau hông lưng phải, tiểu đục; siêu âm thận ứ nước nhẹ. Chưa có kết quả cấy.",
      q: "Vi khuẩn cần nhắm tới khi chọn kháng sinh kinh nghiệm?",
      o: [
        "E. coli, Proteus, Klebsiella, Pseudomonas – hay gặp ở NK tiết niệu",
        "Tụ cầu vàng, tụ cầu trắng, liên cầu – nhóm thường gặp ở NK da, mô mềm",
        "Lậu cầu, Streptococci, kỵ khí – nhóm thường gặp ở NK cơ quan sinh dục",
        "Phế cầu, Haemophilus, Klebsiella – nhóm thường gặp ở NK hô hấp dưới"
      ], a: 0,
      g: "Chưa có cấy máu → chọn KS theo ổ tiên phát và dự đoán VK. Tiết niệu: E. coli, Proteus, Klebsiella, Pseudomonas." },

    { c: "Nam 78 tuổi viêm phổi nặng, xuất hiện lú lẫn, mất định hướng thời gian, lơ mơ; khám không có dấu thần kinh khu trú, không cổ cứng.",
      q: "Giải thích phù hợp nhất cho biểu hiện thần kinh?",
      o: [
        "Bệnh não do NKH (độc tố, chất trung gian): hay ở người già, ít dấu khu trú",
        "Nhồi máu não cấp do DIC, vì NKH thường gây dấu thần kinh khu trú ở người già",
        "Viêm màng não mủ kèm theo, vì rối loạn tri giác trong NKH chỉ gặp khi có VMN",
        "Hạ đường huyết do kháng insulin, vì NKH luôn làm giảm glucose máu ở người già"
      ], a: 0,
      g: "RL thần kinh gặp ở 70% BN, do VSV/độc tố/chất trung gian: mất định hướng, lơ mơ, bệnh não; thường ở người già; dấu khu trú ít gặp. NKH gây tăng (không giảm) glucose." },

    { c: "Nữ 60 tuổi không tiền sử đái tháo đường, NKH do áp xe gan. Đường máu 14 mmol/L, vết mổ dẫn lưu chậm lành.",
      q: "Cơ chế tăng đường huyết ở BN này?",
      o: [
        "Kháng insulin + tăng glucagon, epinephrin, cytokin, corticoid do stress nặng",
        "Tuỵ bị phá hủy trực tiếp bởi nội độc tố nên mất hoàn toàn tiết insulin nội sinh",
        "Gan giảm tân tạo glucose nên glucose tích tụ lại trong máu do không được dùng",
        "Truyền dung dịch Ringer lactat với thể tích lớn gây tăng đường huyết giả tạo"
      ], a: 0,
      g: "Rối loạn nội tiết trong NKH: kháng insulin, tăng hormon đối kháng → tăng glucose → chậm lành vết thương, RL nội mô, tăng phân giải protein." },

    { c: "BN NKH ngày 2: troponin tăng nhẹ, siêu âm tim giảm cả chức năng tâm thu và tâm trương, không có bệnh mạch vành trước đó.",
      q: "Nhận định đúng về rối loạn chức năng tim này?",
      o: [
        "Do chất trung gian viêm giảm co bóp; xuất hiện 3 ngày đầu, hồi phục sau 7–10 ngày",
        "Do nhồi máu cơ tim cấp; cần can thiệp mạch vành ngay vì không có khả năng hồi phục",
        "Do viêm nội tâm mạc nhiễm khuẩn; luôn đi kèm sùi van và cấy máu ra tụ cầu vàng",
        "Do tăng hậu gánh vì co mạch ngoại biên mạnh; hồi phục ngay sau khi dùng vận mạch"
      ], a: 0,
      g: "RL chức năng tim trong NKH: 3 ngày đầu, hồi phục 7–10 ngày hoặc không; tăng men tim; giảm tâm thu, tâm trương; do chất trung gian viêm giảm co bóp và dẫn truyền." },

    { c: "BN NKH nước tiểu giảm còn 300 mL/24 giờ, creatinin tăng từ 1,0 lên 3,8 mg/dL. Người nhà hỏi tình trạng thận ảnh hưởng thế nào đến tiên lượng.",
      q: "Thông tin chính xác cần giải thích?",
      o: [
        "Suy thận cấp do hoại tử ống thận, làm tăng tỷ lệ tử vong lên khoảng 6 lần",
        "Suy thận cấp trước thận đơn thuần, không ảnh hưởng tử vong nếu bù đủ dịch",
        "Suy thận do viêm cầu thận miễn dịch, làm tăng tỷ lệ tử vong lên khoảng 2 lần",
        "Suy thận mạn tiềm ẩn bộc lộ, chỉ ảnh hưởng tiên lượng sau khi đã xuất viện"
      ], a: 0,
      g: "RL thận gặp 25% NKH, 50% sốc NK, tăng tử vong 6 lần; suy thận cấp do hoại tử ống thận (giảm tưới máu, co mạch thận, độc tố, cytokin, thuốc)." },

    { c: "BN nghi NKH nhập cấp cứu lúc 2 giờ sáng, đang sốt 39,8 °C, lạnh run. Bác sĩ trực định tiêm ceftriaxon ngay rồi sáng mai mới cấy máu.",
      q: "Xử trí đúng về cấy máu và kháng sinh?",
      o: [
        "Cấy máu ngay lúc sốt/lạnh run, nhiều mẫu, rồi cho kháng sinh càng sớm càng tốt",
        "Tiêm kháng sinh ngay, cấy máu sáng mai vẫn đủ giá trị vì VK chưa bị diệt hết",
        "Chờ kết quả cấy máu (48–72 giờ) rồi mới dùng kháng sinh theo kháng sinh đồ",
        "Chỉ cấy máu khi đã hết sốt để tránh nhiễm bẩn, kháng sinh dùng đường uống"
      ], a: 0,
      g: "Cấy máu lúc cao điểm sốt/lạnh run, lặp ≥ 3 lần trước KS (GT); KS càng sớm càng tốt ngay sau cấy, đường TM liều cao." },

    { c: "Nam 50 tuổi nằm hồi sức 10 ngày, sốt cao, rét run; catheter TM trung tâm đặt 9 ngày, vị trí đặt đỏ, có mủ. Cấy máu và đầu catheter đều mọc tụ cầu.",
      q: "Biện pháp kiểm soát ổ nhiễm quan trọng nhất?",
      o: [
        "Rút bỏ catheter nhiễm khuẩn càng sớm càng tốt, phối hợp KS theo kháng sinh đồ",
        "Giữ catheter, tăng liều kháng sinh và sát khuẩn chân catheter mỗi ngày hai lần",
        "Giữ catheter, khoá catheter bằng kháng sinh và chờ kết quả cấy máu lần hai",
        "Thay catheter mới qua dây dẫn ở cùng vị trí, tiếp tục kháng sinh kinh nghiệm"
      ], a: 0,
      g: "Xử trí ổ NK trong 6 giờ đầu: dẫn lưu, lấy bỏ dụng cụ nhiễm khuẩn (catheter, ống thông tiểu), giải quyết dứt điểm." },

    { c: "BN NKH được dùng ceftriaxon. Bác sĩ muốn phối hợp thêm một kháng sinh để tăng hiệu quả diệt khuẩn.",
      q: "Lựa chọn phối hợp hợp lý theo nguyên tắc hiệp lực – đối kháng?",
      o: [
        "Thêm aminoglycosid (diệt khuẩn giai đoạn yên nghỉ) → hiệp lực với β-lactam",
        "Thêm tetracyclin (kìm khuẩn) → hiệp lực vì cùng ức chế tổng hợp protein VK",
        "Thêm trimethoprim-sulfamid (kìm khuẩn) → hiệp lực vì khác vị trí tác động",
        "Thêm macrolid (kìm khuẩn) → hiệp lực vì cùng tác động lên VK đang sinh sản"
      ], a: 0,
      g: "β-lactam (diệt khuẩn giai đoạn sinh sản) + aminoglycosid/quinolon/polypeptid (diệt khuẩn giai đoạn yên nghỉ) = hiệp lực; β-lactam + kìm khuẩn = đối kháng." },

    { c: "BN NKH tụ cầu vàng, dùng đơn trị ciprofloxacin. Ngày 4 vẫn sốt; cấy máu lại vẫn tụ cầu vàng nhưng kháng sinh đồ nay kháng ciprofloxacin.",
      q: "Giải thích phù hợp nhất?",
      o: [
        "VK đột biến kháng thuốc, hay gặp khi đơn trị fluoroquinolon với tụ cầu",
        "Bội nhiễm một chủng VK mới khác hoàn toàn, thường gặp sau 3 ngày nằm viện",
        "Ổ nhiễm sâu chưa dẫn lưu, vì kháng sinh đồ không thay đổi giữa hai lần cấy",
        "Sai sót liều thuốc đơn thuần, vì VK không thể đổi kháng sinh đồ trong 4 ngày"
      ], a: 0,
      g: "Cùng VK nhưng KSĐ khác → VK đột biến kháng thuốc, thường khi đơn trị (fluoroquinolon, fosfomycin, rifampicin, acid fusidic, C3G) với tụ cầu, P. aeruginosa, Enterobacter…" },

    { c: "BN NKH E. coli điều trị đúng kháng sinh đồ 4 ngày vẫn sốt; cấy máu lại âm tính. CT bụng phát hiện ổ áp xe gan 6 cm.",
      q: "Nguyên nhân sốt kéo dài và hướng xử trí?",
      o: [
        "Ổ nhiễm sâu chưa dẫn lưu → cần dẫn lưu áp xe, kháng sinh đơn thuần không đủ",
        "VK đột biến kháng thuốc → đổi sang carbapenem, không cần can thiệp ổ áp xe",
        "Bội nhiễm VK mới → thêm vancomycin, theo dõi kích thước ổ áp xe sau 2 tuần",
        "Sốt do thuốc → ngừng toàn bộ kháng sinh và theo dõi nhiệt độ thêm 3 ngày nữa"
      ], a: 0,
      g: "Cấy máu âm tính mà vẫn sốt → ổ nhiễm sâu chưa dẫn lưu, viêm TM chỗ truyền, NK bệnh viện, dị ứng thuốc, huyết khối TM sâu. Áp xe → dẫn lưu." },

    { c: "Một chiến dịch truyền thông cộng đồng về NKH dùng khẩu hiệu “IT'S ABOUT TIME”.",
      q: "Nhóm dấu hiệu khuyến cáo người dân nhận biết để đi khám ngay?",
      o: [
        "Nhiệt độ bất thường, dấu nhiễm trùng, suy giảm tinh thần, cảm giác rất nặng",
        "Ho kéo dài, sụt cân, đổ mồ hôi đêm, sốt về chiều trên hai tuần liên tiếp",
        "Đau đầu, cổ cứng, sợ ánh sáng, nôn vọt kèm theo sốt cao đột ngột vài giờ",
        "Tiểu buốt, tiểu rắt, đau hông lưng, nước tiểu đục kèm sốt nhẹ về buổi chiều"
      ], a: 0,
      g: "TIME: Temperature (cao/thấp), Infection, Mental decline (lú lẫn, ngủ gà), Extremely ill. Kèm phòng bệnh: vaccine, vệ sinh vết thương, rửa tay." }
  ]
});
