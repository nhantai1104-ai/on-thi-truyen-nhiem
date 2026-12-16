/* ============================================================
   BÀI 20 – VIÊM MÀNG NÃO MỦ (giáo trình: Bài 22)
   Nguồn chính: slide ThS.BSNT. Lê Ngọc Khánh Linh (64 slide, OneNote)
   Bổ sung: Giáo trình Truyền nhiễm ĐH KTYD Đà Nẵng 2020, tr. 139–143
   [GT] = ý lấy từ giáo trình · [!] = slide và giáo trình khác nhau
   ============================================================ */
addLesson({
  id: "bai-20",
  so: 20,
  ten: "Viêm màng não mủ",
  nguon: "Slide (64 slide) + Giáo trình tr. 139–143",
  mucTieu: [
    "Trình bày được nguyên nhân, triệu chứng lâm sàng và biến chứng của viêm màng não mủ.",
    "Giải thích được chẩn đoán và điều trị bệnh viêm màng não mủ."
  ],

  phan: [
    {
      h: "1. Định nghĩa",
      blocks: [
        { t: "list", items: [
          "Giải phẫu màng não (từ ngoài vào): **màng cứng → màng nhện → (khoang dưới nhện chứa DNT) → màng mềm** → não.",
          "**VMN mủ**: tình trạng ==viêm của màng não và khoang dưới nhện==, biểu hiện bằng ==tăng BC đa nhân trung tính trong DNT==, do **vi khuẩn sinh mủ** gây ra.",
          "Diễn tiến ==cấp tính, vài giờ đến vài ngày==.",
          "==VMN là một cấp cứu nội khoa==: chẩn đoán và điều trị sớm vô cùng quan trọng."
        ]}
      ]
    },

    {
      h: "2. Tác nhân gây bệnh",
      blocks: [
        { t: "list", items: [
          "**Trước đây**: HI, phế cầu, não mô cầu.",
          "**Hiện nay**: ==phế cầu, liên cầu lợn, não mô cầu, HI, Listeria monocytogenes==.",
          "[GT] Thường gặp: não mô cầu, HI, phế cầu; ít gặp: E. coli, tụ cầu, liên cầu; hiếm: Proteus, trực khuẩn mủ xanh, Salmonella, Listeria, Klebsiella."
        ]},
        { t: "table", title: "Đặc điểm từng tác nhân", head: ["Tác nhân", "Đặc điểm (slide)"], rows: [
          ["**Phế cầu** (S. pneumoniae)", "==Thường trú vùng mũi họng== người khoẻ: **60% trẻ lớn, 30% người lớn** (người lành mang phế cầu) → lan xoang, khí quản…"],
          ["**Não mô cầu** (N. meningitidis)", "==60% tác nhân VMN mủ ở tuổi 2–20==; **song cầu Gram (−)**; ==thể duy nhất có thể gây DỊCH==; xâm nhập qua **mũi hầu**; **ban xuất huyết** hoại tử"],
          ["**Liên cầu lợn** (S. suis)", "**Cầu khuẩn Gram (+)**, gây bệnh cho heo; biểu hiện **VMN mủ hoặc nhiễm khuẩn huyết** (ban xuất huyết); ==di chứng điếc cao (30–40%)==; do **ăn thịt heo sống, tiết canh**, tiếp xúc thịt heo"],
          ["**Listeria monocytogenes**", "Lây qua **thức ăn** (sữa, chế phẩm sữa, rau không nấu chín); trên ==cơ địa đặc biệt==: **SGMD, ghép tạng, chạy thận, phụ nữ có thai, trẻ sơ sinh** (người già)"],
          ["**H. influenzae**", "Hiện **ít** (nhờ vaccine)"],
          ["**Tụ cầu vàng**", "Sau **phẫu thuật thần kinh**"],
          ["**Vi khuẩn Gram (−) đường ruột**", "Cơ địa **bệnh mạn tính, giảm miễn dịch**, **phẫu thuật mở hộp sọ**"]
        ]},
        { t: "table", title: "Tác nhân theo tuổi [GT]", head: ["Tuổi", "Vi khuẩn thường gặp"], rows: [
          ["Sơ sinh (< 2 tháng)", "**E. coli**, **Streptococcus nhóm B**, **Listeria**"],
          ["2 tháng – 18 tuổi", "HI, não mô cầu, phế cầu, E. coli, tụ cầu"],
          ["18 – 50 tuổi", "**Não mô cầu, phế cầu**"],
          ["> 50 tuổi", "**Phế cầu, Listeria**"]
        ]},
        { t: "table", title: "Tác nhân theo cơ địa [GT]", head: ["Cơ địa", "Vi khuẩn"], rows: [
          ["Nghiện rượu", "Phế cầu, Listeria"],
          ["Đái tháo đường", "Phế cầu, Listeria, S. aureus"],
          ["Viêm tai giữa", "Phế cầu, TK đường ruột, S. aureus"],
          ["Giảm miễn dịch", "Listeria"],
          ["Sau cắt lách", "Listeria, HI (vi khuẩn có vỏ)"],
          ["Sau chấn thương, vết thương sọ não", "Phế cầu, TK đường ruột, S. aureus, HI"],
          ["Sau phẫu thuật thần kinh", "**S. aureus, TK đường ruột**"],
          ["Bệnh van hai lá", "S. epidermidis, S. aureus"]
        ]}
      ]
    },

    {
      h: "3. Sinh bệnh học",
      blocks: [
        { t: "flow", title: "TỪ HẦU HỌNG → MÁU → KHOANG DƯỚI NHỆN → TĂNG ÁP LỰC NỘI SỌ", steps: [
          { h: "① VK xâm nhập niêm mạc hầu họng", d: [
            "**Bám vào các thụ thể đặc biệt**",
            "**Ức chế hoạt động tiêm mao**",
            "**Tiết IgA protease** (phá IgA tiết bảo vệ niêm mạc)",
            "→ vào **máu** (bacteremia)"
          ]},
          { h: "② Xâm nhập màng não", d: [
            "Phụ thuộc ==nồng độ vi khuẩn== trong máu",
            "**Lipopolysaccharide** → **cytokine viêm (IL-1, TNF)** → ==tăng tính thấm hàng rào máu não== → VK vào **khoang dưới nhện**",
            "Trong DNT ít bổ thể, ít kháng thể → VK **nhân lên nhanh**"
          ]},
          { h: "③ Tăng áp lực nội sọ", d: [
            "Hậu quả của **phù não**",
            "**Tăng tính thấm hàng rào máu não** (phù vận mạch)",
            "**VK phóng thích độc tố** (phù độc tế bào)",
            "**Tắc nghẽn lưu lượng tuần hoàn DNT** (phù kẽ, não úng thuỷ)"
          ]},
          { h: "Phù não → giảm lưu lượng máu não → chuyển hoá yếm khí", d: ["→ ==tăng lactat, giảm glucose== (DNT)", "→ **suy chức năng thần kinh**"] }
        ]},
        { t: "list", title: "Các đường xâm nhập khác vào màng não", items: [
          "**Thứ phát sau nhiễm trùng huyết** (ổ xa: viêm phổi, viêm nội tâm mạc, nhiễm khuẩn tiết niệu, đinh râu…).",
          "**Ổ nhiễm trùng kế cận**: viêm tai giữa, xương chũm, **viêm xoang**, rò DNT.",
          "**Sau chấn thương sọ não hở**.",
          "**Sau phẫu thuật thần kinh** (GT: cả thủ thuật chọc ống sống)."
        ]},
        { t: "note", kind: "gt", text: "[GT] **VMN mủ nguyên phát**: não mô cầu hoặc HI xâm nhập trực tiếp vào màng não **qua xương sàng**. **Thứ phát**: từ ổ viêm gần màng não, ổ viêm xa qua nhiễm khuẩn huyết, hoặc do vết thương/phẫu thuật/thủ thuật." },
        { t: "list", title: "Sơ đồ tóm tắt cơ chế (slide)", items: [
          "VK nhân lên trong khoang dưới nhện → kích hoạt **đại thực bào, BC trung tính** → tiết **TNF, prostaglandin** → **phản ứng viêm, viêm các mạch máu**.",
          "VK **tiết nội độc tố** → **phù não**.",
          "**Tăng lympho, tăng Ig trong DNT** → **rối loạn bài tiết và lưu thông DNT** → **tăng áp lực nội sọ**.",
          "Tất cả → ==giảm lưu lượng máu não== → các biểu hiện lâm sàng."
        ]}
      ]
    },

    {
      h: "4. Lâm sàng",
      blocks: [
        { t: "list", title: "1. Hội chứng nhiễm trùng", items: [
          "**Sốt cao đột ngột / từ từ**; ==có khi sốt rất kín đáo== (người già, SGMD, đã dùng kháng sinh).",
          "[GT] Sốt cao liên tục, gai rét; nhiễm khuẩn huyết: sốt dao động, rét run, gan lách to; có thể **sốc nội độc tố**, truỵ mạch, tiểu ít.",
          "CTM: ==BC tăng, ưu thế đa nhân trung tính==."
        ]},
        { t: "tree", root: "2. HỘI CHỨNG MÀNG NÃO", kids: [
          { h: "Cơ năng – tam chứng màng não (cổ điển)", d: [
            "**Nhức đầu dữ dội**, kéo dài, ==không giảm với thuốc giảm đau==, **sợ ánh sáng**",
            "**Buồn nôn, nôn vọt**",
            "**Táo bón** (người lớn) / ==tiêu chảy (trẻ em)=="
          ]},
          { h: "Thực thể – dấu màng não bị kích thích", d: [
            "**Cứng cổ (cứng gáy)**, **Kernig (+)**, **Brudzinski (+)**",
            "BN nằm ==tư thế cò súng==",
            "**Vạch màng não (+)**",
            "**Tăng phản xạ gân xương**, **tăng cảm giác da**",
            "[GT] Trẻ nhỏ: **thóp phồng**, sợ ánh sáng, tiếng động"
          ]}
        ]},
        { t: "note", kind: "key", text: "==TAM CHỨNG MÀNG NÃO (cải tiến): Sốt + đau đầu + cứng cổ ± rối loạn tri giác== → **độ đặc hiệu cao**." },
        { t: "table", title: "Biểu hiện lâm sàng ở người lớn (Mandell)", head: ["Triệu chứng", "Tần số (%)"], rows: [
          ["**Nhức đầu**", "**≥ 85**"],
          ["**Sốt**", "≥ 80"],
          ["**Dấu kích thích màng não**", "≥ 80"],
          ["**Thay đổi ý thức**", "≥ 75"],
          ["Nôn ói", "≈ 35"],
          ["Co giật", "≈ 30"],
          ["Dấu thần kinh khu trú", "10–35"],
          ["**Phù gai thị**", "==< 5==" ]
        ]},
        { t: "list", title: "Dấu hiệu gợi ý tác nhân", items: [
          "==Ban xuất huyết hoại tử== lan nhanh (tứ chi, thân) → **não mô cầu** hoặc **liên cầu lợn**.",
          "Ăn **tiết canh, thịt heo sống** + VMN + **điếc** → **liên cầu lợn**.",
          "Có **ổ nhiễm khuẩn tiên phát** (viêm tai, xương chũm, xoang, viêm phổi…) → phế cầu, HI…"
        ]}
      ]
    },

    {
      h: "5. Biến chứng – di chứng [GT]",
      blocks: [
        { t: "note", kind: "gt", text: "Slide không có mục biến chứng riêng; nội dung lấy từ giáo trình. Tiên lượng (slide): **HI, phế cầu dễ gây biến chứng**." },
        { t: "list", title: "Biến chứng", items: [
          "**Tổn thương dây thần kinh sọ**: II, III, IV, VI, VII, ==VIII (điếc)==.",
          "**Áp xe não**, áp xe dưới màng cứng, tụ mủ, viêm tắc tĩnh mạch, viêm quanh mạch máu não.",
          "**Tắc nghẽn DNT, dày dính màng não** → ==não úng thuỷ (não nước)==.",
          "Ngoài thần kinh: **sốc độc tố, xuất huyết phủ tạng** (não mô cầu), viêm khớp, viêm nội/ngoại tâm mạc, viêm thận, viêm phổi."
        ]},
        { t: "list", title: "Di chứng (nhất là chẩn đoán, điều trị muộn)", items: [
          "**Lác, điếc, câm, mù**, não úng thuỷ.",
          "Liệt khu trú (1 chi, nửa người, 2 chi dưới, dây sọ).",
          "Giảm trí nhớ, sa sút trí tuệ, rối loạn tâm thần; **động kinh**."
        ]}
      ]
    },

    {
      h: "6. Cận lâm sàng",
      blocks: [
        { t: "list", title: "Cấy máu", items: [
          "==Thường dương tính và rất hữu ích==: **50–90%** VMN mủ có cấy máu (+).",
          "Nên cấy ==ít nhất 2 lần TRƯỚC khi dùng kháng sinh== cho mọi BN nghi VMN mủ."
        ]},
        { t: "list", title: "Xét nghiệm khác", items: [
          "**CTM**: BC tăng, ưu thế đa nhân trung tính.",
          "**X-quang xoang, ống tai – xương chũm** (tìm ổ nguyên phát).",
          "**Chức năng gan, thận**; **đông máu, tiểu cầu**.",
          "**Tìm ổ nhiễm trùng tiên phát**."
        ]},
        { t: "list", title: "Chọc dò DNT – chống chỉ định", items: [
          "==Khối choán chỗ nội sọ== (u não, áp xe não, tụ máu dưới/ngoài màng cứng).",
          "**Tăng áp lực nội sọ** (nguy cơ tụt kẹt).",
          "**Rối loạn đông máu nặng**.",
          "**Nhiễm trùng da, mô mềm** tại vị trí chọc.",
          "**Rối loạn huyết động**."
        ]},
        { t: "table", title: "DNT điển hình của VMN mủ", head: ["Chỉ số", "Kết quả"], rows: [
          ["**Màu sắc**", "==Đục==" ],
          ["**Áp lực mở**", "**Tăng** (200–500 mmH₂O)"],
          ["**Bạch cầu**", "**1000–5000/mm³** (từ < 100 đến > 10.000), ==chủ yếu đa nhân trung tính=="],
          ["**Protein**", "==> 1 g/L== (100–500 mg/dL)"],
          ["**Glucose**", "==Giảm mạnh, đôi khi chỉ còn vết==; ==glucose DNT/máu cùng thời điểm < 50%== (< 40 mg/dL)"],
          ["**Nhuộm Gram**", "Dương tính **60–90%**"],
          ["**Cấy**", "Dương tính **70–85%**"]
        ]},
        { t: "table", title: "Biện luận DNT", head: ["", "VMN mủ", "VMN virus", "Lao màng não", "VMN nấm", "VMN do KST"], rows: [
          ["**Màu**", "==Đục==", "Trong", "==Vàng mờ / trong==", "Trong / mờ", "Trong / mờ"],
          ["**Áp lực**", "↑↑", "Bình thường / ↑ nhẹ", "↑↑", "==↑↑↑==", "↑"],
          ["**Tế bào**", "==BC ↑↑↑ đa nhân==", "BC ↑ đơn nhân", "BC ↑↑ đơn nhân", "BC ↑ đơn nhân", "==BC ↑ ái toan=="],
          ["**Đường DNT/máu**", "==↓==", "==Bình thường==", "↓", "↓ / bình thường", "Bình thường"],
          ["**Đạm**", "↑↑", "Bình thường / ↑", "↑↑", "↑", "↑"],
          ["**Vi sinh**", "Nhuộm Gram, cấy, PCR, kháng nguyên", "PCR, nuôi cấy", "Nhuộm **ZN**, cấy, PCR", "==Nhuộm mực tàu==, cấy, kháng nguyên", "Huyết thanh chẩn đoán"]
        ]},
        { t: "table", title: "So sánh VMN vi khuẩn – virus", head: ["Thông số DNT", "Vi khuẩn", "Virus"], rows: [
          ["Áp lực mở", "200–500 mmH₂O", "≤ 250 mmH₂O"],
          ["Bạch cầu", "1000–5000/mm³", "50–1000/mm³"],
          ["Loại BC", "**Đa nhân trung tính**", "**Lympho**"],
          ["Glucose", "**< 40 mg/dL**", "> 45 mg/dL"],
          ["Protein", "100–500 mg/dL", "< 200 mg/dL"],
          ["Gram / cấy", "(+) 60–90% / 70–85%", "Âm tính"]
        ]},
        { t: "table", title: "Phân tích DNT theo từng thông số", head: ["Thông số", "Rất hay gặp", "Ít gặp hơn"], rows: [
          ["Glucose **< 10** mg/dL", "VMN mủ", "Lao, nấm"],
          ["Glucose 10–45", "VMN mủ", "Giang mai TK, VMN virus"],
          ["Protein **> 250** mg/dL", "VMN mủ", "Lao"],
          ["Protein 50–250", "VMN virus, Lyme, giang mai TK", "—"],
          ["BC **> 1000**", "VMN mủ", "VMN virus"],
          ["BC 100–1000", "VMN mủ, virus, lao", "Viêm não"],
          ["BC 5–100", "VMN mủ giai đoạn sớm, virus, lao, giang mai TK", "Viêm não"]
        ]}
      ]
    },

    {
      h: "7. Tiếp cận chẩn đoán – chọc dò hay CT trước?",
      blocks: [
        { t: "list", title: "Lâm sàng nghi ngờ khối choán chỗ nội sọ", items: [
          "**Tuổi > 60**.",
          "**Suy giảm miễn dịch**.",
          "**Co giật**.",
          "**Rối loạn tri giác**.",
          "**Liệt dây thần kinh**; **liệt ½ người**.",
          "**Bất thường vận ngôn**.",
          "**Tiền sử bệnh lý TKTW**."
        ]},
        { t: "flow", title: "SỐT + ĐAU ĐẦU + CỨNG CỔ ± RỐI LOẠN TRI GIÁC", steps: [
          { h: "Có nghi khối choán chỗ nội sọ?" },
          { h: "KHÔNG → Cấy máu → CHỌC DNT (rồi kháng sinh)" },
          { h: "CÓ → Cấy máu → KHÁNG SINH NGAY → CT/MRI sọ não", d: [
            "==Không trì hoãn kháng sinh để chờ CT==",
            "CT **(+)** u não, áp xe não, tụ máu, xuất huyết não → xử trí theo nguyên nhân",
            "CT **(−)** → chọc DNT"
          ]}
        ]},
        { t: "list", title: "Chẩn đoán phân biệt – ngoài ra", items: [
          "**VMN do lao**: thường có ==tiền sử lao phổi==; bệnh cảnh **viêm não + màng não**, rối loạn ý thức, trầm cảm; DNT **trong, vàng chanh**, giống VMN nước trong nhưng ==protein rất tăng==, nguy cơ **dày dính màng não**.",
          "**VMN do nấm (Cryptococcus neoformans)**: cơ địa ==SGMD==; thường biến chứng **thị giác**; nhuộm **mực tàu**.",
          "==VMN mủ “mất đầu”==: VMN mủ **đã điều trị kháng sinh trước** → DNT có thể **trong**, ==lympho ưu thế== (GT: đang phục hồi; phân biệt VMN nước trong).",
          "[GT] DNT **có máu**: VMN mủ có xuất huyết (não mô cầu) – phân biệt **xuất huyết dưới nhện**, lỗi kỹ thuật chọc dò."
        ]}
      ]
    },

    {
      h: "8. Điều trị",
      blocks: [
        { t: "list", title: "Các nội dung", items: [
          "**Kháng sinh**.",
          { x: "**Điều trị hỗ trợ** (BN có thể có rối loạn khác kèm):", sub: [
            "Cân bằng **nước, điện giải**; **nuôi dưỡng**",
            "**Xử trí cấp cứu** (ABC, sốc)",
            "**Chống co giật**",
            "**Corticoide**"
          ]}
        ]},
        { t: "list", title: "Nguyên tắc điều trị kháng sinh", items: [
          "==Sử dụng sớm, ngay khi nghi ngờ chẩn đoán==.",
          "Lựa chọn **theo kinh nghiệm**, phù hợp **độ nhạy** của vi khuẩn.",
          "KS có tính ==diệt khuẩn, thấm tốt qua hàng rào máu não==.",
          "KS ==tĩnh mạch liều cao, không giảm liều== trong quá trình điều trị (khi màng não hết viêm, thuốc thấm kém đi).",
          "Nên **làm lại DNT sau 24–48 giờ** dùng KS."
        ]},
        { t: "table", title: "Kháng sinh kinh nghiệm theo tuổi", head: ["Tuổi", "Tác nhân thường gặp", "Kháng sinh"], rows: [
          ["**< 4 tuần**", "S. agalactiae, E. coli, **L. monocytogenes**, Klebsiella", "==Ampi + cefotaxim=="],
          ["**1–23 tháng**", "S. pneumoniae, N. meningitidis, S. agalactiae, E. coli, H. influenzae", "**Vanco + cefa 3**"],
          ["**2–50 tuổi**", "N. meningitidis, S. pneumoniae", "**Vanco + cefa 3**"],
          ["**> 50 tuổi**", "S. pneumoniae, N. meningitidis, TT Gram (−), **L. monocytogenes**", "==Vanco + cefa 3 + ampi=="]
        ]},
        { t: "table", title: "Kháng sinh kinh nghiệm theo yếu tố nguy cơ", head: ["Yếu tố nguy cơ", "Tác nhân", "Kháng sinh"], rows: [
          ["**CT đầu gây nứt sàn sọ**", "S. pneumoniae, H. influenzae, liên cầu tan huyết β nhóm A", "**Vanco + cefa 3**"],
          ["**CT đầu có vết thương xuyên thấu**", "Staphylococcus spp, TT Gram (−) (P. aeruginosa)", "Vanco + **cefepim / ceftazidim / meropenem**"],
          ["**Sau phẫu thuật thần kinh**", "TT Gram (−) (P. aeruginosa), Staphylococcus spp", "Vanco + **cefepim / ceftazidim / meropenem**"],
          ["**Suy giảm miễn dịch**", "S. pneumoniae, N. meningitidis, TT Gram (−) (P. aeruginosa), **Listeria**", "==Vanco + cefepim + ampi== hoặc Vanco + mero + ampi"]
        ]},
        { t: "note", kind: "tip", text: "Logic: **Vancomycin** phủ **phế cầu kháng thuốc** và tụ cầu; **cefa 3** phủ phế cầu, não mô cầu, HI, Gram (−); thêm **ampicillin** khi nghi ==Listeria== (sơ sinh, > 50 tuổi, SGMD, thai) vì ==Listeria kháng tự nhiên cephalosporin==; nghi **P. aeruginosa** (chấn thương xuyên thấu, sau mổ) → cefepim/ceftazidim/meropenem." },
        { t: "table", title: "Điều trị theo tác nhân (Acute Bacterial Meningitis)", head: ["Vi khuẩn", "Kháng sinh", "Thời gian"], rows: [
          ["**S. pneumoniae**", "Penicillin G, ampicillin; cefotaxim, ceftriaxon; chloramphenicol; cefepim, meropenem; vancomycin, moxifloxacin", "**10–14 ngày**"],
          ["**H. influenzae**", "Ampicillin, cefotaxim; ceftriaxon, cefepim; chloramphenicol, fluoroquinolon; aztreonam, meropenem", "7 ngày"],
          ["**N. meningitidis**", "Penicillin G, ampicillin; cefotaxim, ceftriaxon; chloramphenicol, fluoroquinolon; cefepim, meropenem", "==7 ngày=="],
          ["**Listeria monocytogenes**", "==Ampicillin, penicillin G==; TMP-SMX", "==14–21 ngày=="]
        ]},
        { t: "table", title: "Liều lượng kháng sinh (slide)", head: ["Thuốc", "Liều"], rows: [
          ["**Ampicillin**", "100 mg/kg/ngày (slide), tối đa ==12 g/ngày chia 6 lần=="],
          ["**Ceftriaxon**", "==100 mg/kg/ngày, 4 g/ngày chia 2 lần=="],
          ["**Cefotaxim**", "200 mg/kg/ngày"],
          ["**Vancomycin**", "**3 g/ngày chia 3 lần**"],
          ["**Meropenem**", "**6 g/ngày chia 3 lần**"]
        ]},
        { t: "note", kind: "warn", text: "[!] Giáo trình (Greenwood 2000): ceftriaxon người lớn **2–4 g/ngày** (không rõ mầm bệnh 5 g/ngày); penicillin G não mô cầu 2 triệu UI × 4, phế cầu 4 triệu UI × 4; chloramphenicol 25 mg/kg × 4 (trẻ). Slide (mới): **ceftriaxon 4 g/ngày chia 2 lần**, phác đồ kinh nghiệm có **vancomycin**. Làm bài theo **slide**." }
      ]
    },

    {
      h: "9. Corticoid (Dexamethasone)",
      blocks: [
        { t: "flow", title: "VÌ SAO DÙNG DEXAMETHASONE", steps: [
          { h: "KS diệt VK → giải phóng thành phần vách (LPS…) → bùng cytokine (TNF, IL)" },
          { h: "Dexamethasone ức chế quá trình viêm, giảm hoạt động BC", d: [
            "**Giảm tổng hợp cytokine (TNF, IL)**",
            "**Giảm viêm DNT**",
            "**Giảm phù não**",
            "==Giảm biến chứng thần kinh== (điếc…) – hiệu quả chứng minh với ==phế cầu, liên cầu lợn, HI=="
          ]}
        ]},
        { t: "list", title: "CHỈ HỮU ÍCH NẾU", items: [
          "Dùng ==sớm==.",
          "Do **phế cầu** (S. pneumoniae), có thể vi khuẩn khác.",
          "==Chưa sử dụng kháng sinh==.",
          "**Có đủ kháng sinh** (phù hợp).",
          "==Loại trừ==: người **suy giảm miễn dịch, nhiễm HIV, suy dinh dưỡng**."
        ]},
        { t: "table", head: ["Thời điểm", "Liều"], rows: [
          ["==Trước kháng sinh 15–20 phút, hoặc cùng lúc==", "==0,4 mg/kg mỗi 12 giờ × 4 ngày=="]
        ]},
        { t: "note", kind: "gt", text: "[GT] Khi **sốc nội độc tố** (não mô cầu) dùng corticoid (prednisolon, dexamethason) liều cao, ngắn ngày TM." }
      ]
    },

    {
      h: "10. Điều trị hỗ trợ, theo dõi, tiên lượng",
      blocks: [
        { t: "list", title: "Điều trị triệu chứng [GT]", items: [
          "**Chống phù não**: ==mannitol 15–20%== truyền TM nhanh, hoặc magie sulfat.",
          "**An thần, chống co giật**: diazepam, phenobarbital.",
          "**Chống sốc, truỵ mạch**: truyền dịch, vận mạch.",
          "**Chống suy thở**: tư thế dẫn lưu, hút đờm dãi, thở oxy.",
          "**Hạ sốt** (trẻ em phòng co giật): chườm mát, paracetamol.",
          "Nuôi dưỡng tốt, chống loét."
        ]},
        { t: "list", title: "Đánh giá đáp ứng điều trị", items: [
          "==Chọc dò lại DNT sau 48–72 giờ== (slide nguyên tắc KS: 24–48 giờ).",
          "**Đáp ứng lâm sàng** của BN."
        ]},
        { t: "list", title: "Tiên lượng", items: [
          "**Tuổi**.",
          "**Tác nhân**: ==HI, S. pneumoniae dễ gây biến chứng==.",
          "**Cơ địa, bệnh kèm**.",
          "==Thời gian mắc bệnh trước khi dùng KS== (càng muộn càng xấu)."
        ]}
      ]
    },

    {
      h: "11. Phòng bệnh",
      blocks: [
        { t: "list", items: [
          "**Điều trị tích cực các ổ nhiễm trùng tiên phát** (tai, xoang, phổi…).",
          { x: "**Vaccine**:", sub: [
            "**HI**: vaccine phối hợp 5 trong 1 / 6 trong 1 (ComBE Five, Quinvaxem, Pentaxim, **Hexaxim, Infanrix hexa**) – ==hiệu quả > 90%==",
            "**Phế cầu**: **Synflorix**",
            "**Não mô cầu B, C**: **VA-Mengoc-BC** (tiêm bắp 0,5 ml)"
          ]},
          "Không ăn **tiết canh, thịt heo sống**; bảo hộ khi tiếp xúc heo bệnh (liên cầu lợn) – thêm để hiểu."
        ]},
        { t: "table", title: "Dự phòng cho người phơi nhiễm não mô cầu", head: ["Thuốc", "Liều"], rows: [
          ["**Rifampicin**", "==600 mg × 2 lần/ngày × 2 ngày=="],
          ["**Ciprofloxacin**", "==500 mg liều duy nhất=="]
        ]}
      ]
    }
  ],

  tam2: [
    { h: "Định nghĩa – tác nhân", d: [
      "Viêm màng não + **khoang dưới nhện**, **DNT tăng BC đa nhân**, do VK sinh mủ; cấp tính – **cấp cứu nội khoa**",
      "Hiện nay: **phế cầu, liên cầu lợn, não mô cầu, HI, Listeria**",
      "**Não mô cầu**: 60% ở tuổi 2–20, song cầu Gram (−), **duy nhất gây dịch**, ban xuất huyết",
      "**Liên cầu lợn**: tiết canh, thịt heo sống; **điếc 30–40%**",
      "**Listeria**: thức ăn (sữa, rau sống); **sơ sinh, thai, SGMD, ghép tạng, chạy thận**"
    ]},
    { h: "Sinh bệnh học", d: [
      "Hầu họng: **bám thụ thể, ức chế tiêm mao, tiết IgA protease** → máu",
      "**LPS → IL-1, TNF → tăng thấm hàng rào máu não** → khoang dưới nhện",
      "**Tăng ALNS**: phù não, tăng thấm, độc tố, **tắc lưu thông DNT**",
      "Phù não → **yếm khí → lactat tăng, glucose giảm**"
    ]},
    { h: "Lâm sàng", d: [
      "**Nhiễm trùng** (có khi kín đáo)",
      "**Tam chứng**: nhức đầu không giảm với giảm đau, **nôn vọt**, táo bón (NL) / **tiêu chảy (trẻ)**",
      "Thực thể: **cứng cổ, Kernig, Brudzinski, cò súng, vạch màng não**; thóp phồng",
      "**Sốt + đau đầu + cứng cổ ± RL tri giác: đặc hiệu cao**; phù gai thị **< 5%**"
    ]},
    { h: "DNT", d: [
      "**Đục, áp lực tăng**",
      "BC **1000–5000**, **đa nhân**",
      "Protein **> 1 g/L**; glucose **DNT/máu < 50%** (< 40 mg/dL)",
      "**Gram (+) 60–90%; cấy (+) 70–85%**; cấy máu (+) **50–90%** → cấy ≥ 2 lần **trước KS**"
    ]},
    { h: "Phân biệt", d: [
      "Virus: **trong, lympho, đường bình thường**",
      "**Lao**: vàng chanh, **protein rất tăng**, đường giảm, tiền sử lao, ZN",
      "**Nấm** Cryptococcus: SGMD, **mực tàu**, áp lực rất cao, thị giác",
      "**Mất đầu**: đã dùng KS → DNT trong, **lympho**; KST: **ái toan**"
    ]},
    { h: "CT hay chọc dò trước", d: [
      "Nghi **khối choán chỗ**: > 60 tuổi, SGMD, co giật, RL tri giác, liệt dây TK, liệt ½ người, RL vận ngôn, tiền sử TKTW",
      "Có → **cấy máu → KS ngay → CT/MRI** → không khối mới chọc",
      "Không → cấy máu → **chọc DNT**",
      "CCĐ chọc: khối choán chỗ, **tăng ALNS**, RL đông máu nặng, nhiễm trùng da vùng chọc, RL huyết động"
    ]},
    { h: "Kháng sinh", d: [
      "**Sớm, diệt khuẩn, thấm màng não, TM liều cao, không giảm liều**; chọc lại DNT 24–48 (48–72) giờ",
      "< 4 tuần: **ampi + cefotaxim**; 1 tháng – 50 tuổi: **vanco + cefa 3**; > 50 tuổi: **+ ampi**",
      "Nứt sàn sọ: vanco + cefa 3; **vết thương xuyên thấu/sau mổ**: vanco + **cefepim/ceftaz/mero**; SGMD: vanco + cefepim/mero + **ampi**",
      "Thời gian: **NMC 7**, HI 7, **phế cầu 10–14**, **Listeria 14–21** ngày",
      "Ceftriaxon **4 g/ngày chia 2**; vanco **3 g/ngày chia 3**; mero **6 g/ngày chia 3**; ampi **12 g/ngày chia 6**"
    ]},
    { h: "Dexamethasone – phòng", d: [
      "**0,4 mg/kg/12 giờ × 4 ngày**, **trước KS 15–20 phút** hoặc cùng lúc",
      "Hữu ích: **sớm, phế cầu, chưa dùng KS**, đủ KS; **loại trừ SGMD, HIV, SDD**",
      "Giảm cytokine, phù não, **biến chứng thần kinh (điếc)** – phế cầu, liên cầu lợn, HI",
      "Phơi nhiễm NMC: **rifampicin 600 mg × 2/ngày × 2 ngày** hoặc **cipro 500 mg 1 liều**; vaccine HI (> 90%), phế cầu, NMC BC"
    ]}
  ],

  the: [
    { q: "Định nghĩa viêm màng não mủ?", a: "Viêm màng não và khoang dưới nhện, biểu hiện tăng BC đa nhân trung tính trong DNT, do vi khuẩn sinh mủ; diễn tiến cấp tính vài giờ – vài ngày." },
    { q: "Thứ tự các lớp màng não từ ngoài vào?", a: "Màng cứng → màng nhện → khoang dưới nhện (DNT) → màng mềm → não." },
    { q: "Tác nhân VMN mủ trước đây và hiện nay?", a: "Trước đây: HI, phế cầu, não mô cầu. Hiện nay: phế cầu, liên cầu lợn, não mô cầu, HI, Listeria monocytogenes." },
    { q: "Đặc điểm phế cầu liên quan VMN?", a: "Thường trú mũi họng người khoẻ (60% trẻ lớn, 30% người lớn)." },
    { q: "Đặc điểm não mô cầu?", a: "Song cầu Gram (−), 60% VMN mủ tuổi 2–20, xâm nhập qua mũi hầu, là tác nhân duy nhất gây dịch; ban xuất huyết hoại tử." },
    { q: "Đặc điểm liên cầu lợn (S. suis)?", a: "Cầu khuẩn Gram (+) gây bệnh cho heo; VMN mủ hoặc nhiễm khuẩn huyết; do ăn thịt heo sống, tiết canh, tiếp xúc thịt heo; di chứng điếc 30–40%." },
    { q: "Listeria monocytogenes – đường lây và cơ địa?", a: "Qua thức ăn (sữa, chế phẩm sữa, rau sống); SGMD, ghép tạng, chạy thận, phụ nữ có thai, trẻ sơ sinh." },
    { q: "VMN do tụ cầu vàng và Gram (−) đường ruột gặp ở ai?", a: "Tụ cầu: sau phẫu thuật thần kinh. Gram (−) đường ruột: bệnh mạn tính, giảm miễn dịch, phẫu thuật mở hộp sọ." },
    { q: "Tác nhân VMN mủ theo tuổi (GT)?", a: "< 2 tháng: E. coli, liên cầu B, Listeria; 2 tháng – 18 tuổi: HI, NMC, phế cầu; 18–50: NMC, phế cầu; > 50: phế cầu, Listeria." },
    { q: "Bước 1 sinh bệnh học VMN mủ?", a: "VK xâm nhập niêm mạc hầu họng: bám thụ thể đặc biệt, ức chế hoạt động tiêm mao, tiết IgA protease → vào máu." },
    { q: "Cơ chế VK qua hàng rào máu não?", a: "Phụ thuộc nồng độ VK; lipopolysaccharide → cytokine viêm (IL-1, TNF) → tăng tính thấm hàng rào máu não → khoang dưới nhện." },
    { q: "Cơ chế tăng áp lực nội sọ trong VMN mủ?", a: "Phù não; tăng tính thấm hàng rào máu não; VK phóng thích độc tố; tắc nghẽn lưu thông DNT." },
    { q: "Vì sao glucose DNT giảm, lactat tăng?", a: "Phù não → giảm lưu lượng máu não → chuyển hoá yếm khí → tăng lactat, giảm glucose, suy chức năng thần kinh." },
    { q: "Các đường khác vào màng não?", a: "Thứ phát sau nhiễm trùng huyết, ổ nhiễm trùng kế cận (tai, xoang), sau chấn thương sọ não hở, sau phẫu thuật thần kinh." },
    { q: "VMN mủ nguyên phát (GT)?", a: "Não mô cầu hoặc HI xâm nhập trực tiếp vào màng não qua xương sàng." },
    { q: "Hội chứng nhiễm trùng trong VMN mủ?", a: "Sốt cao đột ngột hoặc từ từ, có khi rất kín đáo; BC tăng đa nhân trung tính; có thể sốc nội độc tố." },
    { q: "Tam chứng màng não cổ điển?", a: "Nhức đầu dữ dội không giảm với thuốc giảm đau, sợ ánh sáng; nôn vọt; táo bón (người lớn) hoặc tiêu chảy (trẻ em)." },
    { q: "Dấu thực thể màng não bị kích thích?", a: "Cứng cổ, Kernig (+), Brudzinski (+), tư thế cò súng, vạch màng não (+), tăng PXGX, tăng cảm giác da; trẻ nhỏ thóp phồng." },
    { q: "Tam chứng màng não cải tiến?", a: "Sốt + đau đầu + cứng cổ ± rối loạn tri giác – độ đặc hiệu cao." },
    { q: "Tần suất triệu chứng VMN ở người lớn?", a: "Nhức đầu ≥ 85%, sốt ≥ 80%, dấu màng não ≥ 80%, thay đổi ý thức ≥ 75%, nôn ~35%, co giật ~30%, TK khu trú 10–35%, phù gai thị < 5%." },
    { q: "Biến chứng VMN mủ (GT)?", a: "Tổn thương dây sọ (II, III, IV, VI, VII, VIII), áp xe não/dưới màng cứng, viêm tắc tĩnh mạch, dày dính màng não → não úng thuỷ; ngoài TK: sốc, xuất huyết phủ tạng, viêm khớp, viêm nội tâm mạc." },
    { q: "Di chứng VMN mủ?", a: "Lác, điếc, câm, mù, não úng thuỷ, liệt khu trú, giảm trí nhớ, sa sút trí tuệ, rối loạn tâm thần, động kinh." },
    { q: "Cấy máu trong VMN mủ?", a: "Thường dương tính (50–90%), rất hữu ích; cấy ít nhất 2 lần trước khi dùng kháng sinh." },
    { q: "Xét nghiệm khác trong VMN mủ?", a: "CTM (BC tăng đa nhân), X-quang xoang, xương chũm, chức năng gan thận, đông máu, tiểu cầu, tìm ổ nhiễm trùng tiên phát." },
    { q: "Chống chỉ định chọc dò DNT?", a: "Khối choán chỗ nội sọ (u, áp xe, tụ máu), tăng áp lực nội sọ, rối loạn đông máu nặng, nhiễm trùng da mô mềm vùng chọc, rối loạn huyết động." },
    { q: "DNT điển hình VMN mủ?", a: "Đục, áp lực tăng, BC 1000–5000/mm³ đa nhân trung tính, protein > 1 g/L, glucose giảm mạnh (DNT/máu < 50%), Gram (+) 60–90%, cấy (+) 70–85%." },
    { q: "DNT VMN virus khác VMN mủ thế nào?", a: "Trong, áp lực bình thường/tăng nhẹ, BC 50–1000 lympho, glucose bình thường (> 45 mg/dL), protein < 200 mg/dL, Gram/cấy âm tính." },
    { q: "DNT lao màng não?", a: "Vàng chanh/mờ, áp lực ↑↑, BC ↑↑ đơn nhân, đường giảm, đạm rất tăng; nhuộm ZN, cấy, PCR; nguy cơ dày dính màng não." },
    { q: "DNT viêm màng não do nấm Cryptococcus?", a: "Trong/mờ, áp lực tăng rất cao, BC tăng đơn nhân, đường giảm/bình thường; nhuộm mực tàu, cấy, kháng nguyên; cơ địa SGMD, biến chứng thị giác." },
    { q: "DNT viêm màng não do ký sinh trùng?", a: "BC tăng ái toan, đường bình thường; chẩn đoán bằng huyết thanh." },
    { q: "VMN mủ “mất đầu” là gì?", a: "VMN mủ đã được điều trị kháng sinh trước; DNT có thể trong, lympho ưu thế – dễ nhầm VMN nước trong." },
    { q: "Dấu hiệu gợi ý khối choán chỗ nội sọ trước chọc dò?", a: "Tuổi > 60, SGMD, co giật, rối loạn tri giác, liệt dây thần kinh, liệt ½ người, bất thường vận ngôn, tiền sử bệnh TKTW." },
    { q: "Lưu đồ khi nghi khối choán chỗ nội sọ?", a: "Cấy máu → kháng sinh ngay → CT/MRI; không có khối mới chọc DNT; có khối (u, áp xe, tụ máu, xuất huyết) → xử trí nguyên nhân." },
    { q: "Nguyên tắc điều trị kháng sinh VMN mủ?", a: "Dùng sớm ngay khi nghi ngờ; theo kinh nghiệm, phù hợp độ nhạy; diệt khuẩn, thấm tốt qua hàng rào máu não; TM liều cao, không giảm liều; làm lại DNT sau 24–48 giờ." },
    { q: "Kháng sinh kinh nghiệm VMN mủ theo tuổi?", a: "< 4 tuần: ampi + cefotaxim; 1–23 tháng và 2–50 tuổi: vanco + cefa 3; > 50 tuổi: vanco + cefa 3 + ampi." },
    { q: "Kháng sinh VMN sau chấn thương xuyên thấu/phẫu thuật thần kinh?", a: "Vanco + cefepim hoặc ceftazidim hoặc meropenem (phủ tụ cầu và P. aeruginosa)." },
    { q: "Kháng sinh VMN ở người suy giảm miễn dịch?", a: "Vanco + cefepim + ampi hoặc vanco + mero + ampi (thêm ampi phủ Listeria)." },
    { q: "Vì sao thêm ampicillin ở sơ sinh, > 50 tuổi, SGMD?", a: "Để phủ Listeria monocytogenes – vi khuẩn không bị cephalosporin tác dụng." },
    { q: "Thời gian điều trị theo tác nhân?", a: "Não mô cầu 7 ngày, HI 7 ngày, phế cầu 10–14 ngày, Listeria 14–21 ngày." },
    { q: "Kháng sinh điều trị Listeria?", a: "Ampicillin hoặc penicillin G; thay thế TMP-SMX; 14–21 ngày." },
    { q: "Liều ceftriaxon, vancomycin, meropenem trong VMN mủ?", a: "Ceftriaxon 100 mg/kg/ngày (4 g/ngày chia 2); vancomycin 3 g/ngày chia 3; meropenem 6 g/ngày chia 3." },
    { q: "Liều ampicillin, cefotaxim?", a: "Ampicillin tối đa 12 g/ngày chia 6 lần; cefotaxim 200 mg/kg/ngày." },
    { q: "Tác dụng của dexamethasone trong VMN mủ?", a: "Giảm tổng hợp cytokine (TNF, IL), giảm viêm DNT, giảm phù não, giảm biến chứng thần kinh – chứng minh với phế cầu, liên cầu lợn, HI." },
    { q: "Dexamethasone chỉ hữu ích khi nào?", a: "Dùng sớm; do phế cầu (có thể VK khác); chưa dùng KS; có đủ KS; loại trừ SGMD, HIV, suy dinh dưỡng." },
    { q: "Liều và thời điểm dexamethasone?", a: "0,4 mg/kg mỗi 12 giờ × 4 ngày; trước kháng sinh 15–20 phút hoặc cùng lúc." },
    { q: "Điều trị hỗ trợ VMN mủ?", a: "Cân bằng nước điện giải, nuôi dưỡng, xử trí cấp cứu, chống co giật, corticoid; chống phù não bằng mannitol (GT)." },
    { q: "Đánh giá đáp ứng điều trị VMN mủ?", a: "Chọc dò lại DNT sau 48–72 giờ và đánh giá đáp ứng lâm sàng." },
    { q: "Yếu tố tiên lượng VMN mủ?", a: "Tuổi; tác nhân (HI, phế cầu dễ biến chứng); cơ địa, bệnh kèm; thời gian mắc bệnh trước khi dùng KS." },
    { q: "Dự phòng cho người phơi nhiễm não mô cầu?", a: "Rifampicin 600 mg × 2 lần/ngày × 2 ngày hoặc ciprofloxacin 500 mg liều duy nhất." },
    { q: "Vaccine phòng VMN mủ?", a: "HI (5 trong 1/6 trong 1, hiệu quả > 90%), phế cầu (Synflorix), não mô cầu B, C (VA-Mengoc-BC); điều trị tích cực ổ nhiễm trùng tiên phát." }
  ],

  tn: [
    { c: "Nam 35 tuổi sốt 39,5 °C, nhức đầu dữ dội 1 ngày, nôn vọt, cổ cứng, Kernig (+), lơ mơ. Không co giật, không yếu liệt, không SGMD. DNT: đục, BC 3.200/mm³ (90% đa nhân), protein 2,1 g/L, glucose DNT 1,1 mmol/L (máu 7 mmol/L).",
      q: "Chẩn đoán phù hợp nhất?",
      o: [
        "VMN mủ: DNT đục, BC đa nhân tăng rất cao, đạm > 1 g/L, glucose DNT/máu < 50%",
        "VMN virus: DNT tăng tế bào nhưng glucose DNT/máu bình thường, đạm tăng ít",
        "Lao màng não: DNT vàng chanh, đơn nhân ưu thế, đạm rất tăng, diễn tiến chậm",
        "VMN do nấm: SGMD, DNT trong, nhuộm mực tàu dương tính, áp lực DNT rất cao"
      ], a: 0,
      g: "DNT điển hình VMN mủ: đục, áp lực tăng, BC 1000–5000 chủ yếu đa nhân, protein > 1 g/L, glucose giảm mạnh, tỷ lệ glucose DNT/máu < 50% (ở đây ~16%)." },

    { c: "Nam 68 tuổi sốt, đau đầu, cứng cổ, lú lẫn; khám thấy yếu nửa người phải. Bác sĩ trực định chọc dò DNT ngay.",
      q: "Thứ tự xử trí đúng?",
      o: [
        "Cấy máu → kháng sinh ngay → CT/MRI sọ não → không có khối mới chọc DNT",
        "Chọc DNT ngay để xác định tác nhân rồi mới dùng kháng sinh theo kết quả nhuộm Gram",
        "Chụp CT sọ não trước, chờ có kết quả rồi chọc DNT, sau cùng mới cho kháng sinh",
        "Cho kháng sinh uống và theo dõi 48 giờ, nếu không đỡ mới làm cấy máu và chọc DNT"
      ], a: 0,
      g: "Tuổi > 60, rối loạn tri giác, liệt ½ người là dấu hiệu nghi khối choán chỗ nội sọ → cấy máu, kháng sinh ngay, rồi CT/MRI; CT không có u, áp xe, tụ máu, xuất huyết mới chọc DNT. Không trì hoãn kháng sinh." },

    { c: "Sinh viên thắc mắc vì sao trong VMN mủ, glucose DNT giảm và lactat DNT tăng.",
      q: "Giải thích đúng theo sinh bệnh học?",
      o: [
        "Phù não giảm lưu lượng máu não → chuyển hoá yếm khí → tăng lactat, giảm glucose",
        "Vi khuẩn tiết insulin vào DNT làm glucose bị chuyển hết thành glycogen dự trữ",
        "Gan giảm tạo glucose do nhiễm trùng nên cả glucose máu và DNT đều giảm như nhau",
        "Hàng rào máu não bị đóng chặt nên glucose không thể đi từ máu vào được khoang DNT"
      ], a: 0,
      g: "Tăng áp lực nội sọ do phù não → giảm lưu lượng máu não → chuyển hoá yếm khí → tăng lactat, giảm glucose, suy chức năng thần kinh. Hàng rào máu não thực ra tăng tính thấm (LPS → IL-1, TNF)." },

    { c: "Một sinh viên trình bày con đường vi khuẩn vào khoang dưới nhện trong VMN mủ do phế cầu.",
      q: "Chuỗi cơ chế đúng?",
      o: [
        "Bám hầu họng, tiết IgA protease → máu → LPS kích IL-1, TNF tăng thấm hàng rào máu não",
        "Vi khuẩn đi ngược dây thần kinh khứu giác lên não, hoàn toàn không qua hệ tuần hoàn máu",
        "Vi khuẩn được nuốt vào ruột, nhân lên ở mảng Peyer rồi theo bạch huyết lên thẳng màng não",
        "Vi khuẩn xâm nhập qua da tổn thương, theo dây thần kinh ngoại biên đi vào tuỷ sống"
      ], a: 0,
      g: "Sinh bệnh học: (1) VK xâm nhập niêm mạc hầu họng – bám thụ thể, ức chế tiêm mao, tiết IgA protease → máu; (2) xâm nhập màng não phụ thuộc nồng độ VK, LPS → cytokine (IL-1, TNF) → tăng thấm hàng rào máu não → khoang dưới nhện." },

    { c: "Sinh viên 19 tuổi ở ký túc xá sốt cao đột ngột, đau đầu, cứng cổ, vài giờ sau xuất hiện nhiều mảng ban xuất huyết hoại tử lan nhanh ở chân, HA 80/50 mmHg. Không ăn tiết canh.",
      q: "Tác nhân nghĩ nhiều nhất và ý nghĩa?",
      o: [
        "Não mô cầu – song cầu Gram (−), có thể gây dịch; dự phòng người tiếp xúc gần",
        "Listeria – lây qua sữa, chỉ gặp ở người già, không cần dự phòng người tiếp xúc",
        "Liên cầu lợn – chỉ gặp sau ăn tiết canh, không bao giờ gây ban xuất huyết da",
        "Lao màng não – khởi phát cấp vài giờ, ban xuất huyết là dấu hiệu điển hình nhất"
      ], a: 0,
      g: "Não mô cầu: 60% VMN mủ ở tuổi 2–20, song cầu Gram (−), là thể duy nhất có thể gây dịch, xâm nhập mũi hầu; ban xuất huyết hoại tử, sốc. Người phơi nhiễm: rifampicin 600 mg × 2 × 2 ngày hoặc cipro 500 mg 1 liều." },

    { c: "Bạn cùng phòng của bệnh nhân VMN do não mô cầu, 20 tuổi, khoẻ mạnh, không có thai, đến hỏi cách dự phòng.",
      q: "Phác đồ dự phòng theo slide?",
      o: [
        "Ciprofloxacin 500 mg liều duy nhất (hoặc rifampicin 600 mg × 2 lần/ngày × 2 ngày)",
        "Ceftriaxon 2 g tiêm tĩnh mạch mỗi ngày trong 7 ngày giống hệt phác đồ điều trị",
        "Dexamethasone 0,4 mg/kg mỗi 12 giờ trong 4 ngày để ngăn vi khuẩn xâm nhập màng não",
        "Không cần dự phòng vì não mô cầu chỉ lây qua thức ăn chứ không lây giữa người với người"
      ], a: 0,
      g: "Người phơi nhiễm não mô cầu: rifampicin 600 mg × 2 lần/ngày × 2 ngày hoặc ciprofloxacin 500 mg liều duy nhất. Não mô cầu lây qua đường mũi hầu và có thể gây dịch." },

    { c: "Nam 52 tuổi ở nông thôn, 2 ngày trước ăn tiết canh heo. Nay sốt cao, đau đầu, cứng cổ, ban xuất huyết ở chi, nghe kém hai tai. Cấy máu: cầu khuẩn Gram (+).",
      q: "Tác nhân và điều cần lưu ý?",
      o: [
        "Liên cầu lợn – nguy cơ di chứng điếc 30–40%; dexamethasone giúp giảm biến chứng",
        "Não mô cầu – song cầu Gram (−), di chứng điếc rất hiếm, không cần corticoid",
        "Listeria – trực khuẩn lây qua sữa, cần thêm ampicillin, không liên quan tiết canh",
        "Tụ cầu vàng – chỉ gặp sau phẫu thuật thần kinh, cần vancomycin và mổ dẫn lưu"
      ], a: 0,
      g: "S. suis: cầu khuẩn Gram (+) gây bệnh cho heo; VMN mủ hoặc nhiễm khuẩn huyết; ăn thịt heo sống, tiết canh; di chứng điếc 30–40%. Dexamethasone giảm biến chứng thần kinh, hiệu quả với phế cầu, liên cầu lợn, HI." },

    { c: "Sản phụ 30 tuổi mang thai 32 tuần, hay ăn phô mai mềm và rau sống, nay sốt, đau đầu, cứng cổ. DNT đục, nhuộm Gram thấy trực khuẩn Gram (+).",
      q: "Kháng sinh cần có trong phác đồ?",
      o: [
        "Ampicillin (hoặc penicillin G) vì nghĩ Listeria – không đáp ứng cephalosporin",
        "Chỉ ceftriaxon đơn độc vì cephalosporin thế hệ 3 diệt được mọi vi khuẩn gây VMN",
        "Chỉ vancomycin đơn độc vì đây là tụ cầu vàng kháng methicillin mắc phải trong cộng đồng",
        "Ciprofloxacin liều duy nhất 500 mg như phác đồ dự phòng cho người phơi nhiễm não mô cầu"
      ], a: 0,
      g: "Listeria lây qua thức ăn (sữa, chế phẩm sữa, rau không nấu chín), gặp ở phụ nữ có thai, sơ sinh, SGMD, ghép tạng, chạy thận. Điều trị ampicillin, penicillin G (thay thế TMP-SMX), 14–21 ngày. Phác đồ kinh nghiệm thêm ampi khi nghi Listeria." },

    { c: "Bệnh nhân 58 tuổi, không có yếu tố nguy cơ đặc biệt, chẩn đoán VMN mủ, chưa có kết quả cấy.",
      q: "Phác đồ kháng sinh kinh nghiệm phù hợp theo slide?",
      o: [
        "Vancomycin + cefa 3 + ampicillin",
        "Ampicillin + cefotaxim đơn thuần",
        "Vancomycin + cefa 3, không thêm",
        "Penicillin G đơn độc liều cao"
      ], a: 0,
      g: "> 50 tuổi: S. pneumoniae, N. meningitidis, TT Gram (−), L. monocytogenes → vanco + cefa 3 + ampi. 2–50 tuổi: vanco + cefa 3. < 4 tuần: ampi + cefotaxim." },

    { c: "Trẻ sơ sinh 15 ngày tuổi sốt, bỏ bú, thóp phồng; DNT đục, đa nhân ưu thế.",
      q: "Kháng sinh kinh nghiệm phù hợp?",
      o: [
        "Ampicillin + cefotaxim (phủ S. agalactiae, E. coli, Listeria)",
        "Vancomycin + ceftriaxon như trẻ 1–23 tháng tuổi, không cần ampicillin",
        "Rifampicin uống 2 ngày như phác đồ dự phòng não mô cầu cho trẻ nhỏ",
        "Chloramphenicol đơn độc vì đây là thuốc thấm màng não tốt nhất ở sơ sinh"
      ], a: 0,
      g: "< 4 tuần: S. agalactiae, E. coli, L. monocytogenes, Klebsiella → ampi + cefotaxim. Trẻ nhỏ: tiêu chảy thay táo bón, thóp phồng." },

    { c: "Nam 40 tuổi sau mổ u não 5 ngày, sốt cao, cứng cổ, vết mổ rỉ dịch. DNT đục, đa nhân ưu thế.",
      q: "Phác đồ kháng sinh kinh nghiệm hợp lý?",
      o: [
        "Vancomycin + cefepim (hoặc ceftazidim/meropenem) phủ tụ cầu, P. aeruginosa",
        "Ampicillin + cefotaxim vì tác nhân chủ yếu là Listeria và liên cầu nhóm B",
        "Penicillin G đơn độc vì tác nhân chủ yếu là não mô cầu từ vùng mũi họng",
        "Rifampicin 600 mg × 2 lần/ngày × 2 ngày vì đây là nhiễm khuẩn mắc phải nhẹ"
      ], a: 0,
      g: "Sau phẫu thuật thần kinh: TT Gram (−) (P. aeruginosa), Staphylococcus spp → vanco + cefepim / ceftazidim / meropenem. Tụ cầu vàng hay gặp sau phẫu thuật thần kinh." },

    { c: "Bệnh nhân bị chấn thương sọ não có nứt sàn sọ, chảy dịch trong ở mũi; 1 tuần sau sốt, đau đầu, cứng cổ.",
      q: "Tác nhân nghĩ đến và kháng sinh kinh nghiệm?",
      o: [
        "Phế cầu, HI, liên cầu nhóm A từ mũi họng qua chỗ rò DNT – vanco + cefa 3",
        "Pseudomonas từ da qua vết thương xuyên thấu – vanco + meropenem bắt buộc",
        "Listeria do ăn uống trong thời gian nằm viện – ampicillin + gentamicin",
        "Não mô cầu lây từ người nhà – chỉ cần ciprofloxacin 500 mg liều duy nhất"
      ], a: 0,
      g: "CT đầu gây nứt sàn sọ: S. pneumoniae, H. influenzae, liên cầu tan huyết β nhóm A → vanco + cefa 3. Vết thương xuyên thấu/sau PTTK mới nghĩ Staphylococcus, P. aeruginosa." },

    { c: "Nam 30 tuổi, VMN mủ, nhuộm Gram DNT thấy song cầu Gram (+) hình ngọn nến, chưa dùng kháng sinh, không nhiễm HIV.",
      q: "Về dexamethasone, quyết định đúng?",
      o: [
        "Dùng 0,4 mg/kg mỗi 12 giờ × 4 ngày, trước KS 15–20 phút hoặc cùng lúc",
        "Không dùng vì corticoid làm tăng nhân lên của phế cầu ở khoang dưới nhện",
        "Dùng sau khi hoàn tất 7 ngày kháng sinh để làm giảm di chứng về thính lực",
        "Dùng liều cao 10 mg/kg/ngày kéo dài 2 tuần để chống phù não thật hiệu quả"
      ], a: 0,
      g: "Dexamethasone hữu ích nếu dùng sớm, do phế cầu, chưa dùng KS, có đủ KS, loại trừ SGMD/HIV/SDD; liều 0,4 mg/kg/12 giờ × 4 ngày, trước KS 15–20 phút hoặc cùng lúc. Giảm cytokine, phù não, biến chứng thần kinh." },

    { c: "Bệnh nhân nhiễm HIV giai đoạn AIDS, đau đầu tăng dần 2 tuần, nhìn mờ. DNT: trong, áp lực mở rất cao, BC 40/mm³ đơn nhân, glucose giảm nhẹ.",
      q: "Xét nghiệm DNT nên làm và lưu ý về corticoid?",
      o: [
        "Nhuộm mực tàu tìm Cryptococcus; không dùng dexamethasone như VMN mủ ở người HIV",
        "Nhuộm Gram tìm não mô cầu; dùng ngay dexamethasone 0,4 mg/kg mỗi 12 giờ × 4 ngày",
        "Không cần xét nghiệm thêm vì DNT trong chứng tỏ hoàn toàn không có nhiễm trùng",
        "Nhuộm Ziehl-Neelsen là đủ, kết quả âm tính sẽ loại trừ mọi viêm màng não khác"
      ], a: 0,
      g: "VMN do nấm Cryptococcus neoformans: cơ địa SGMD, thường biến chứng thị giác; DNT trong/mờ, áp lực ↑↑↑, BC tăng đơn nhân; nhuộm mực tàu, cấy, kháng nguyên. Dexamethasone: loại trừ SGMD, HIV, SDD." },

    { c: "Bệnh nhân 45 tuổi, tiền sử lao phổi, 3 tuần nay sốt nhẹ, đau đầu, thay đổi tính tình, lơ mơ. DNT: vàng chanh, BC 300/mm³ lympho ưu thế, protein 3,5 g/L, glucose giảm.",
      q: "Chẩn đoán nghĩ nhiều nhất?",
      o: [
        "Lao màng não: tiền sử lao, DNT vàng chanh, lympho, đạm rất tăng, đường giảm",
        "VMN mủ điển hình: DNT đục, đa nhân chiếm ưu thế, khởi phát cấp trong vài giờ",
        "VMN virus: DNT trong, lympho, đạm tăng nhẹ và glucose DNT hoàn toàn bình thường",
        "VMN do ký sinh trùng: tế bào ái toan chiếm ưu thế, đường DNT bình thường"
      ], a: 0,
      g: "VMN do lao: thường có tiền sử lao phổi, bệnh cảnh viêm não + màng não, rối loạn ý thức; DNT trong/vàng chanh, giống VMN nước trong nhưng protein rất tăng, đường giảm, nguy cơ dày dính màng não; nhuộm ZN, cấy, PCR." },

    { c: "Bé 3 tuổi sốt, nôn, cứng cổ 4 ngày, đã uống amoxicillin ở nhà 3 ngày. DNT: hơi mờ, BC 350/mm³ với 70% lympho, protein 1,2 g/L, glucose DNT/máu 0,35; Gram âm tính.",
      q: "Nhận định phù hợp nhất?",
      o: [
        "Nghĩ VMN mủ “mất đầu” do đã dùng kháng sinh: lympho ưu thế, glucose vẫn giảm",
        "Chắc chắn VMN virus vì lympho chiếm ưu thế, có thể ngừng mọi kháng sinh",
        "Loại trừ VMN mủ vì Gram âm tính, chỉ cần hạ sốt và theo dõi tại nhà",
        "Chắc chắn VMN do nấm vì BC lympho và glucose giảm, cần nhuộm mực tàu ngay"
      ], a: 0,
      g: "VMN mủ mất đầu: VMN mủ đã có điều trị trước, DNT lympho ưu thế, có thể trong; glucose giảm (DNT/máu < 50%) và protein tăng vẫn gợi ý vi khuẩn. Gram âm tính không loại trừ (Gram (+) chỉ 60–90%)." },

    { c: "Bệnh nhân VMN mủ có kết quả cấy DNT mọc Neisseria meningitidis nhạy cảm.",
      q: "Thời gian điều trị kháng sinh theo bảng?",
      o: [
        "7 ngày liên tục",
        "3 ngày liên tục",
        "14–21 ngày liền",
        "6 tuần liên tục"
      ], a: 0,
      g: "Thời gian điều trị: N. meningitidis 7 ngày, H. influenzae 7 ngày, S. pneumoniae 10–14 ngày, Listeria 14–21 ngày." },

    { c: "Bệnh nhân VMN mủ ngày 3 đang dùng ceftriaxon, lâm sàng cải thiện. Bác sĩ trẻ đề nghị giảm liều ceftriaxon xuống một nửa vì bệnh nhân đã hết sốt.",
      q: "Nhận xét đúng?",
      o: [
        "Không giảm liều: màng não bớt viêm thì thuốc thấm kém, cần giữ liều cao",
        "Nên giảm liều để tránh độc tính vì vi khuẩn đã bị tiêu diệt hoàn toàn",
        "Nên chuyển sang kháng sinh uống liều thấp để bệnh nhân sớm ra viện",
        "Nên ngừng hẳn kháng sinh vì hết sốt chứng tỏ DNT đã trở về bình thường"
      ], a: 0,
      g: "Nguyên tắc: KS TM liều cao, không giảm liều trong quá trình điều trị (khi hàng rào máu não phục hồi, thuốc thấm kém đi). Đánh giá đáp ứng bằng chọc lại DNT và lâm sàng." },

    { c: "Bệnh nhân nghi VMN mủ có rối loạn đông máu nặng (tiểu cầu 15.000/mm³) do nhiễm khuẩn huyết não mô cầu, HA 75/40 mmHg.",
      q: "Xử trí phù hợp?",
      o: [
        "Hoãn chọc dò (RL đông máu, huyết động); cấy máu, cho kháng sinh ngay, hồi sức",
        "Chọc dò DNT ngay để có chẩn đoán xác định trước khi bắt đầu dùng kháng sinh",
        "Truyền tiểu cầu rồi chờ ổn định hẳn vài ngày mới cho kháng sinh đường tĩnh mạch",
        "Chỉ dùng dexamethasone đơn độc vì sốc nhiễm khuẩn không cần dùng kháng sinh"
      ], a: 0,
      g: "CCĐ chọc DNT: khối choán chỗ, rối loạn đông máu nặng, nhiễm trùng da vùng chọc, rối loạn huyết động, tăng áp lực nội sọ. Cấy máu (dương tính 50–90%) trước KS rồi dùng KS ngay; xử trí cấp cứu, chống sốc." },

    { c: "Hai bệnh nhân VMN mủ cùng tuổi: A do phế cầu, đến viện sau 4 ngày sốt; B do não mô cầu, dùng kháng sinh sau 6 giờ khởi bệnh.",
      q: "Nhận định về tiên lượng?",
      o: [
        "A tiên lượng xấu hơn: phế cầu dễ biến chứng và dùng KS muộn",
        "B tiên lượng xấu hơn vì não mô cầu luôn nặng hơn mọi tác nhân",
        "Hai bệnh nhân tiên lượng như nhau vì cùng tuổi và cùng bệnh",
        "Tiên lượng chỉ phụ thuộc tuổi, không liên quan đến tác nhân"
      ], a: 0,
      g: "Tiên lượng: tuổi; tác nhân (HI, S. pneumoniae dễ gây biến chứng); cơ địa, bệnh kèm; thời gian mắc bệnh trước khi dùng KS." },

    { c: "Bé 18 tháng tuổi chưa được tiêm chủng đầy đủ, mẹ hỏi vaccine nào giúp phòng VMN mủ do HI.",
      q: "Tư vấn phù hợp theo slide?",
      o: [
        "Vaccine phối hợp có thành phần HI (5 trong 1, 6 trong 1), hiệu quả > 90%",
        "Vaccine VA-Mengoc-BC vì phòng được tất cả các tác nhân gây VMN mủ",
        "Không có vaccine phòng HI, chỉ có thể uống kháng sinh dự phòng kéo dài",
        "Vaccine BCG vì cũng tạo miễn dịch chéo với vi khuẩn HI ở màng não"
      ], a: 0,
      g: "Vaccine phòng HI: vaccine phối hợp 5 trong 1/6 trong 1 (ComBE Five, Quinvaxem, Pentaxim, Hexaxim, Infanrix hexa) – hiệu quả > 90%. VA-Mengoc-BC phòng não mô cầu B, C; Synflorix phòng phế cầu." },

    { c: "Người lớn nhập viện với sốt, đau đầu, cứng cổ, lơ mơ. Người nhà hỏi các triệu chứng nào giúp nghĩ ngay đến viêm màng não.",
      q: "Nhận định đúng về giá trị các triệu chứng?",
      o: [
        "Sốt + đau đầu + cứng cổ ± RL tri giác có độ đặc hiệu cao; phù gai thị chỉ < 5%",
        "Phù gai thị là dấu hiệu hay gặp nhất (> 80%) nên luôn cần soi đáy mắt để chẩn đoán",
        "Co giật gặp ở > 90% người lớn VMN mủ nên không co giật thì loại trừ được bệnh",
        "Nôn ói gặp ở mọi bệnh nhân nên là triệu chứng đặc hiệu nhất của viêm màng não"
      ], a: 0,
      g: "Người lớn: nhức đầu ≥ 85%, sốt ≥ 80%, dấu màng não ≥ 80%, thay đổi ý thức ≥ 75%, nôn ~35%, co giật ~30%, TK khu trú 10–35%, phù gai thị < 5%. Tam chứng cải tiến có độ đặc hiệu cao." }
  ]
});
