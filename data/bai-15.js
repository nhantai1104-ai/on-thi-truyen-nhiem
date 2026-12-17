/* ============================================================
   BÀI 15 – VIÊM GAN VIRUS CẤP (giáo trình: Bài 16)
   Nguồn chính: slide ThS.BSNT. Lê Ngọc Khánh Linh (66 slide, OneNote)
   Bổ sung: Giáo trình Truyền nhiễm ĐH KTYD Đà Nẵng 2020, tr. 101–106
   [GT] = ý lấy từ giáo trình · [!] = slide và giáo trình khác nhau
   ============================================================ */
addLesson({
  id: "bai-15",
  so: 15,
  ten: "Viêm gan virus cấp",
  nguon: "Slide (66 slide) + Giáo trình tr. 101–106",
  mucTieu: [
    "Trình bày nguyên nhân, đường lây, triệu chứng lâm sàng và biến chứng của bệnh viêm gan virus cấp.",
    "Chẩn đoán được bệnh viêm gan virus cấp.",
    "Vận dụng được các phương pháp điều trị và phòng bệnh viêm gan virus cấp."
  ],

  phan: [
    {
      h: "1. Đại cương",
      blocks: [
        { t: "list", items: [
          "**Viêm gan siêu vi (VGSV) cấp**: bệnh nhiễm trùng gây ==tổn thương gan nguyên phát cấp tính== do các siêu vi có **ái tính với gan**.",
          "Mức độ từ ==nhẹ, không triệu chứng== đến ==nặng, tử vong==.",
          "[GT] Đặc điểm chung: **nhiễm độc** làm BN mệt nhiều, **gan to, vàng da – niêm mạc**, hoại tử tế bào gan → **tăng AST, ALT**.",
          "WHO 2017: **257 triệu** người nhiễm HBV mạn, gần **900.000** tử vong; ~**95%** người bệnh viêm gan virus ==không biết mình bị nhiễm==; **> 90%** viêm gan C có thể điều trị khỏi trong 3–6 tháng."
        ]},
        { t: "table", title: "Phân nhóm virus viêm gan theo đường lây", head: ["Nhóm", "Virus", "Đặc điểm"], rows: [
          ["**Lây đường tiêu hoá (phân – miệng)**", "==HAV, HEV==", "Tiến triển **cấp tính**, ==không có mạn tính== (trừ HEV ở người SGMD)"],
          ["**Lây đường máu, dịch tiết**", "==HBV, HCV, HDV==", "Tiến triển **cấp tính và mạn tính**"]
        ]},
        { t: "timeline", title: "Lịch sử [GT]", items: [
          { k: "1964", v: "**Blumberg** phát hiện **HBsAg** (kháng nguyên bề mặt HBV)." },
          { k: "1973", v: "**Feinstone** phát hiện **HAV**." },
          { k: "1975", v: "**Dane** tìm ra “tiểu thể Dane” = virus HBV." },
          { k: "1977", v: "**Rizzetto** phát hiện virus delta (**HDV**)." },
          { k: "1989", v: "**Chou** phát hiện virus viêm gan sau truyền máu = **HCV**." },
          { k: "1991", v: "Tìm thấy **HEV** lây đường tiêu hoá." }
        ]}
      ]
    },

    {
      h: "2. So sánh 5 virus viêm gan (bảng củng cố)",
      blocks: [
        { t: "table", head: ["", "HAV", "HBV", "HCV", "HDV", "HEV"], rows: [
          ["**Cấu trúc di truyền**", "RNA", "==DNA==", "RNA", "RNA", "RNA"],
          ["**Họ**", "Picornaviridae", "Hepadnaviridae", "Flaviviridae", "Deltaviridae", "Hepeviridae"],
          ["**Ủ bệnh (ngày)**", "15–45", "30–180", "15–150", "30–180", "15–60"],
          ["**Lây truyền**", "Phân – miệng", "Máu, QHTD, mẹ – con", "Máu", "Máu, QHTD", "Phân – miệng"],
          ["**Dấu ấn nhiễm cấp**", "==IgM anti-HAV==", "==HBsAg, IgM anti-HBc==", "==HCV Ag, HCV RNA==; anti-HCV (sau 8–12 tuần)", "IgM anti-HDV", "IgM anti-HEV"],
          ["**Chuyển mạn**", "==Không==", "Có", "Có", "Có", "Có (SGMD)"],
          ["**Biến chứng**", "Có", "Có", "Không", "Có", "Có"],
          ["**Vaccine**", "==Có==", "==Có==", "==Không==", "Không (phòng gián tiếp bằng vaccine HBV)", "Có (Trung Quốc)"]
        ]},
        { t: "table", title: "Thời kỳ ủ bệnh (bảng lâm sàng của slide = GT)", head: ["A", "B", "C", "D", "E"], rows: [
          ["**1–6 tuần** (15–45 ngày)", "**1–6 tháng** (30–120 ngày)", "**1–6 tháng** (30–150 ngày)", "**1–3 tháng** (20–90 ngày)", "**1–2 tháng** (20–50 ngày)"]
        ]},
        { t: "note", kind: "warn", text: "[!] Slide có 2 bảng ủ bệnh lệch nhau (HBV 30–180 vs 30–120; HDV, HEV); slide chẩn đoán HAV còn ghi 7–28 ngày. Giáo trình (cũ) xếp HEV vào họ **Caliciviridae** – nay là **Hepeviridae**. Nhớ theo **bảng lâm sàng** (trùng giáo trình): **A 15–45, B 30–120, C 30–150, D 20–90, E 20–50 ngày**." },
        { t: "note", kind: "key", text: "Mẹo: **A, E** = “**Ăn**” (tiêu hoá), **không mạn** (trừ E ở SGMD), gây **dịch**. **B, C, D** = **máu**, có **mạn → xơ gan, ung thư gan**. **D** chỉ gây bệnh khi có **HBV** (đồng nhiễm/bội nhiễm) → vaccine HBV phòng luôn HDV (thêm để hiểu)." }
      ]
    },

    {
      h: "3. Sinh lý bệnh",
      blocks: [
        { t: "flow", title: "ĐƯỜNG VÀO: TIÊU HOÁ, MÁU → ĐÁP ỨNG MIỄN DỊCH TẾ BÀO + DỊCH THỂ", steps: [
          { h: "Virus vào gan, nhân lên trong tế bào gan" },
          { h: "Miễn dịch tế bào và miễn dịch dịch thể đáp ứng" }
        ]},
        { t: "tree", root: "TỔN THƯƠNG", kids: [
          { h: "TẠI GAN", d: [
            "**Thâm nhiễm tế bào đơn nhân** vào tiểu thuỳ gan",
            "==Hoại tử tế bào gan== → ALT, AST tăng",
            "**Tăng sinh tế bào Kupffer**",
            "==Ứ mật== → vàng da, bilirubin trực tiếp tăng, phosphatase kiềm tăng"
          ]},
          { h: "TẠI CƠ QUAN KHÁC", d: [
            "**Phức hợp kháng nguyên – kháng thể**",
            "**Hoạt hoá bổ thể, giảm nồng độ bổ thể**",
            "==Viêm cầu thận, hội chứng thận hư, viêm nút quanh động mạch==",
            "(Giải thích **đau khớp, ban** ở giai đoạn trước vàng da – thêm để hiểu)"
          ]}
        ]},
        { t: "note", kind: "tip", text: "Thêm để hiểu: tổn thương tế bào gan chủ yếu do ==chính đáp ứng miễn dịch (tế bào T độc) tiêu diệt tế bào gan nhiễm virus==, không phải virus trực tiếp → đáp ứng miễn dịch **mạnh** → viêm gan cấp rõ, dễ **thải trừ** virus; đáp ứng **yếu** (sơ sinh) → ít triệu chứng nhưng dễ **mạn tính**." }
      ]
    },

    {
      h: "4. Lâm sàng chung",
      blocks: [
        { t: "list", title: "3 thể lâm sàng chính", items: [
          "==Không triệu chứng: hay gặp nhất==.",
          "**Có triệu chứng ± vàng da**.",
          "**Viêm gan tối cấp**.",
          "[GT] Phân loại khác: theo virus; theo vàng da (vàng da/điển hình, không vàng da, ít triệu chứng, ẩn); theo tiến triển (==cấp < 3 tháng, kéo dài 3–6 tháng, mạn > 6 tháng==); theo mức độ (nhẹ, vừa, nặng, ác tính)."
        ]},
        { t: "flow", title: "THỂ ĐIỂN HÌNH – 4 THỜI KỲ", steps: [
          { h: "Ủ BỆNH", d: ["Chưa có triệu chứng; thời gian tuỳ loại virus"] },
          { h: "KHỞI PHÁT (TRƯỚC VÀNG DA)", d: [
            "**Sốt nhẹ hoặc vừa** vài ngày đến 1 tuần, hoặc không sốt, ==nhưng mệt nhiều==",
            "**Đau tức hạ sườn phải**, ==gan lớn (90–95%)==, **nước tiểu vàng đậm**",
            "**Rối loạn tiêu hoá**: chán ăn, ==sợ mỡ==, buồn nôn, nôn, đau bụng, đôi khi rối loạn đại tiện",
            "[GT] Có thể **đau khớp** (không biến dạng), sổ mũi, đau họng; urobilinogen niệu (+)"
          ]},
          { h: "TOÀN PHÁT (VÀNG DA)", d: [
            "==Hết sốt, dễ chịu hẳn lên, ăn được== (vàng da xuất hiện thì BN đỡ)",
            "Vàng da phát triển **rất nhanh**, tối đa trong **2–5 ngày**, giữ nguyên vài ngày – vài tuần (thường **2–4 tuần**)",
            "==Phân trắng như phân cò==, nước tiểu ít, **sẫm như nước chè đặc**, **ngứa**",
            "CLS: ==ALT >> AST==, bilirubin TP tăng (**chủ yếu trực tiếp**), phosphatase kiềm tăng (tắc mật); **CTM ít biến đổi**"
          ]},
          { h: "THOÁI LUI VÀ HỒI PHỤC", d: [
            "Dễ chịu, triệu chứng mất dần, ăn ngủ được, **nước tiểu trong**, gan giảm kích thước",
            "Men gan, bilirubin dần trở về bình thường; [GT] mệt, tức vùng gan có thể kéo dài"
          ]}
        ]}
      ]
    },

    {
      h: "5. Viêm gan tối cấp (fulminant hepatitis)",
      blocks: [
        { t: "list", items: [
          "Hậu quả của ==sự chết và hoại tử tế bào gan → suy chức năng gan nặng==.",
          "==Bệnh não – gan== (hepatoencephalopathy): **rối loạn tâm thần kinh, mất ngủ**; **mất định hướng không gian, thời gian**; rối loạn tâm thần cấp, **mê sảng, kích thích vận động → hôn mê**.",
          "**Buồn nôn, nôn**.",
          "==Xuất huyết== do **giảm prothrombin, fibrinogen, vitamin K**.",
          "Hơi thở có ==mùi NH₃==: dấu hiệu **đặc trưng** của hoại tử gan cấp.",
          "==Teo gan== (gan nhỏ lại).",
          "==Tỷ prothrombin giảm (thường < 40%)==; **NH₃ thường tăng**."
        ]},
        { t: "note", kind: "warn", text: "Lưu ý: ở viêm gan cấp thông thường **gan to**; nếu thấy **gan teo nhỏ + lơ mơ + xuất huyết + PT < 40%** → **tối cấp**. [GT] Viêm gan **E ở phụ nữ có thai** dễ thành **ác tính, tử vong cao**." }
      ]
    },

    {
      h: "6. Viêm gan virus A",
      blocks: [
        { t: "list", items: [
          "Họ ==Picornaviridae==, RNA.",
          "==Có thể gây dịch==; thế giới **1,4 triệu** ca/năm (WHO 2022).",
          "Tuổi mắc: **trẻ em và người trẻ tuổi**; thường xảy ra ở **trường học, mẫu giáo, trại lính**.",
          "Đường lây: **phân – miệng**."
        ]},
        { t: "note", kind: "key", text: "VIÊM GAN A – “3 KHÔNG”: ① ==không tiến triển mạn tính==; ② ==không gây xơ gan, K gan==; ③ ==không lây truyền mẹ – con==." },
        { t: "list", title: "Chẩn đoán viêm gan A", items: [
          { x: "**3 dấu ấn huyết thanh (kháng thể)**:", sub: [
            "Anti-HAV **toàn phần** (IgG và IgM)",
            "==IgM anti-HAV== → **nhiễm cấp**",
            "**IgG anti-HAV** → đã nhiễm/đã miễn dịch"
          ]},
          "Xét nghiệm có từ **1978**; ==không có xét nghiệm tìm kháng nguyên==.",
          "Đáp ứng kháng thể **giống nhau** sau tiêm vaccine hoặc nhiễm tự nhiên.",
          "Diễn tiến huyết thanh: **virus trong phân xuất hiện trước triệu chứng** (đỉnh lây trước khi vàng da); ALT tăng vọt ~tháng 1–2; **IgM anti-HAV** xuất hiện cùng triệu chứng, mất sau ~**3–6 tháng**; **anti-HAV toàn phần (IgG) tồn tại lâu dài**."
        ]},
        { t: "list", title: "Dự phòng viêm gan A", items: [
          "**Ăn uống hợp vệ sinh**, ==ăn chín uống sôi==, **xử lý nguồn nước sạch**; [GT] quản lý, khử trùng phân BN.",
          "**Vaccine** (VD Avaxim – bất hoạt): ==mũi 1: 12–24 tháng; mũi 2: sau đó 6–12 tháng==.",
          "[GT] Phòng khẩn cấp bằng **gamma globulin** (bảo vệ 4–6 tháng)."
        ]}
      ]
    },

    {
      h: "7. Viêm gan virus E",
      blocks: [
        { t: "list", items: [
          "Đặc tính ==tương tự HAV== (lây phân – miệng, gây dịch).",
          "Có thể gây ==viêm gan tối cấp ở phụ nữ có thai==.",
          "Có thể ==tiến triển mạn tính ở người suy giảm miễn dịch, ghép tạng==.",
          "**Chưa có vaccine dự phòng** (bảng củng cố: có vaccine ở **Trung Quốc**)."
        ]}
      ]
    },

    {
      h: "8. Viêm gan virus B – virus và dịch tễ",
      blocks: [
        { t: "list", title: "Cấu trúc HBV (Hepadnaviridae, DNA)", items: [
          "**Vỏ (envelope)**: ==HBsAg== – kháng nguyên bề mặt (small, middle, large surface antigen).",
          "**Nucleocapsid (lõi)**: ==HBcAg== (kháng nguyên lõi).",
          "**HBeAg**: kháng nguyên tiết, liên quan lõi – phản ánh **nhân lên**.",
          "**DNA bộ gen** + **DNA polymerase**."
        ]},
        { t: "list", title: "Dịch tễ", items: [
          "==> 2 tỷ người nhiễm HBV==; **> 400 triệu** nhiễm HBV mạn (WHO 2017: 257 triệu); **15–25%** người nhiễm mạn ==tử vong vì xơ gan/HCC==.",
          "Gần **một nửa dân số** thế giới sống ở vùng lưu hành cao.",
          "Phân bố: tỷ lệ nhiễm mạn ==> 8% (cao)== – đã từng nhiễm 40–90% – nhiễm ở **sơ sinh, trẻ nhỏ**; **2–7%** (trung bình) – trẻ nhỏ; **< 2%** (thấp) – người lớn.",
          "**Việt Nam**: HBsAg (+) ==10–12%==; anti-HBc (+) và anti-HBs (+) **40–50%** → thuộc vùng **lưu hành cao**."
        ]},
        { t: "tree", root: "ĐƯỜNG LÂY TRUYỀN HBV", kids: [
          { h: "CHIỀU DỌC", d: ["==Mẹ truyền sang con (20–85%)=="] },
          { h: "CHIỀU NGANG", d: ["**Lây trong gia đình**", "**Nhiều bạn tình**", "**Tiêm ma tuý**", "**Truyền máu** có nhiễm virus", "**Bị kim tiêm** có virus đâm"] }
        ]},
        { t: "flow", title: "DIỄN TIẾN TỰ NHIÊN VIÊM GAN B", steps: [
          { h: "Viêm gan cấp", d: [
            "==> 90% nhiễm từ nhỏ (sơ sinh) sẽ chuyển mạn tính==",
            "==< 5% nhiễm khi trưởng thành== chuyển mạn tính"
          ]},
          { h: "Viêm gan mạn", d: ["Có thể thành **nhiễm virus bất hoạt**", "**30%** → ==xơ gan==; **5–10%** → ==ung thư gan (HCC)=="] },
          { h: "Xơ gan", d: ["~**3%/năm** → HCC", "~**3%/năm** → **suy gan (gan mất bù)** – 23% trong 5 năm", "→ **ghép gan** (HBV: nguyên nhân thứ 6 gây ghép gan) hoặc **tử vong**"] }
        ]},
        { t: "note", kind: "key", text: "Tuổi nhiễm càng nhỏ → càng dễ mạn (miễn dịch sơ sinh **dung nạp** virus) → lý do ==tiêm vaccine HBV cho trẻ sơ sinh trong 24 giờ đầu== và chặn lây mẹ – con." }
      ]
    },

    {
      h: "9. Viêm gan virus B – xét nghiệm",
      blocks: [
        { t: "table", title: "Các dấu chỉ điểm huyết thanh HBV", head: ["Marker", "Ý nghĩa"], rows: [
          ["**HBsAg**", "==Chỉ điểm nhiễm HBV==; dấu xuất hiện **đầu tiên**; ==tồn tại > 6 tháng = nhiễm HBV mạn=="],
          ["**Anti-HBs**", "**Kháng thể trung hoà**; ==khỏi bệnh và/hoặc miễn dịch== với HBV; ==dấu duy nhất có sau tiêm vaccine HBV=="],
          ["**IgM anti-HBc**", "==Nhiễm HBV cấp== (dấu ấn chẩn đoán viêm gan B cấp; giảm dần, mất sau vài tháng)"],
          ["**Anti-HBc toàn phần**", "Đã từng nhiễm HBV (tồn tại lâu dài, **không có sau tiêm vaccine**)"],
          ["**HBeAg**", "Xuất hiện **sớm** khi nhiễm cấp; phản ánh ==HBV nhân lên mạnh và nguy cơ lây cao==; **âm tính** nếu có **đột biến tiền lõi/lõi**"],
          ["**Anti-HBe**", "Thường đi kèm **giảm HBV DNA, men gan** – chấm dứt giai đoạn nhân lên, giảm lây, lui bệnh; ==hoặc… có đột biến tiền lõi== (HBV DNA vẫn cao → viêm gan B mạn HBeAg âm)"],
          ["**HBV DNA**", "==Tải lượng virus== (IU/mL hoặc copies/mL): HBV đang nhân lên/hoạt động; **chỉ định điều trị** kháng virus; **theo dõi đáp ứng**; **tiên lượng** (tương quan tiến triển bệnh)"]
        ]},
        { t: "table", title: "Đồ thị huyết thanh HBV", head: ["Diễn tiến", "Đặc điểm"], rows: [
          ["**Cấp hồi phục**", "HBsAg xuất hiện tuần ~4, **mất trước tuần 24**; IgM anti-HBc đỉnh tuần ~12–16 rồi mất ~tuần 32; HBeAg → anti-HBe; ==anti-HBs xuất hiện sau khi HBsAg mất (“cửa sổ” chỉ còn anti-HBc)==; anti-HBc toàn phần tồn tại suốt"],
          ["**Chuyển mạn**", "==HBsAg tồn tại > 6 tháng==, **không xuất hiện anti-HBs**; HBeAg kéo dài nhiều năm rồi mới chuyển anti-HBe; IgM anti-HBc giảm dần"]
        ]},
        { t: "table", title: "Xét nghiệm sinh hoá và chức năng gan", head: ["Xét nghiệm", "Ý nghĩa"], rows: [
          ["**ALT**", "Xác định có viêm gan, ==mức độ viêm – hoại tử== tế bào gan; ==VG cấp: ALT > 5 lần GTBT==; VG mạn: > 2 lần (đợt cấp có thể cao hơn); ==ALT << AST: xơ gan, VG do rượu kèm=="],
          ["**PT kéo dài / INR > 1**", "Phản ánh tổng hợp yếu tố **II, V, VII, X** ở gan → ==chỉ điểm chức năng gan (nặng)=="],
          ["**Bilirubin**", "Tăng"],
          ["**Albumin**", "Giảm (suy chức năng tổng hợp)"]
        ]}
      ]
    },

    {
      h: "10. Viêm gan virus B – chẩn đoán, điều trị, theo dõi",
      blocks: [
        { t: "table", title: "Chẩn đoán viêm gan B cấp", head: ["Tiêu chí", "Nội dung"], rows: [
          ["**Tiền sử**", "==Không có tiền sử nhiễm HBV=="],
          ["**Lâm sàng**", "Thời kỳ **trước vàng da → thời kỳ vàng da**"],
          ["**Cận lâm sàng**", "==HBsAg (+)==; ==transaminase > 5 lần GTBT==; ==IgM anti-HBc (+)=="]
        ]},
        { t: "list", title: "Điều trị viêm gan B cấp", items: [
          "==Điều trị hỗ trợ==, giảm nhẹ triệu chứng.",
          "Phần lớn BN ==điều trị ngoại trú==.",
          "**Nhập viện** khi có biểu hiện nặng, ==tỷ prothrombin giảm==, vàng da nhiều.",
          "Nghỉ ngơi: ==tại giường nhưng không tuyệt đối==."
        ]},
        { t: "table", title: "Chỉ định thuốc kháng virus trong viêm gan B cấp", head: ["Thuốc", "Chỉ định"], rows: [
          ["==Entecavir hoặc tenofovir (TDF, TAF)==, dùng **đến khi mất HBsAg**", "① **VGVR B thể tối cấp**; ② VGVR B cấp kèm ==ít nhất 2 tiêu chí==: **bệnh não gan**; **bilirubin TP > 3 mg/dL (> 51 µmol/L)** hoặc bilirubin TT > 1,5 mg/dL (> 25 µmol/L); **INR > 1,5**; ③ ==bệnh kéo dài > 4 tuần với bilirubin có xu hướng tăng=="]
        ]},
        { t: "timeline", title: "Lịch sử thuốc điều trị HBV", items: [
          { k: "1990", v: "Interferon alfa-2b" },
          { k: "1998", v: "Lamivudine" },
          { k: "2002", v: "Adefovir" },
          { k: "2005", v: "Peginterferon alfa-2a, Entecavir" },
          { k: "2006", v: "Telbivudine" },
          { k: "2008", v: "Tenofovir (sau này TAF – Vemlidy 25 mg)" }
        ]},
        { t: "list", title: "Viêm gan B tối cấp (GT: suy gan cấp)", items: [
          "==Lactulose== (thải NH₃), **L-ornithin L-aspartat**; **rifaximin, metronidazole** (GT: neomycin) giảm vi khuẩn ruột sinh NH₃.",
          "**PPI, kháng H₂** phòng xuất huyết tiêu hoá (GT: pH dạ dày > 5).",
          "Chảy máu nhiều: ==truyền huyết tương lạnh, máu tươi==.",
          "Tăng áp nội sọ hoặc hôn mê gan độ III, IV: ==mannitol TM 1 g/kg==.",
          "[GT] Đường máu < 60 mg/dL → truyền glucose; bội nhiễm → KS không độc gan (amoxicillin); ghép gan.",
          "**Tử vong do**: suy gan tiến triển, chảy máu tiêu hoá, nhiễm trùng, rối loạn nhịp tim, truỵ mạch, ==suy thận & vô niệu==, ==hội chứng phổi – gan==."
        ]},
        { t: "list", title: "Theo dõi viêm gan B cấp", items: [
          "Triệu chứng: vàng da, vàng mắt, RL tiêu hoá, **xuất huyết, phù, cổ trướng, rối loạn tri giác**…",
          "==AST, ALT mỗi 1–2 tuần== đến khi **ALT < 2 lần ULN**, sau đó mỗi 4–12 tuần, ít nhất **24 tuần**.",
          "**INR, bilirubin** TP và TT mỗi 1–2 tuần đến khi bình thường.",
          "==HBsAg, anti-HBs ở tuần 12 và tuần 24==.",
          "==Hồi phục nếu mất HBsAg sau 6 tháng== → tư vấn **tiêm phòng nếu anti-HBs < 10 IU/L**.",
          "==HBsAg vẫn (+) sau 6 tháng → đã chuyển mạn=="
        ]},
        { t: "list", title: "Phòng bệnh viêm gan B", items: [
          { x: "**Tiêm vaccine HBV**:", sub: [
            "==Trẻ sơ sinh== (vì nhiễm càng sớm càng dễ mạn – > 90%; [GT] trong TCMR)",
            "**Người có nguy cơ** (nhân viên y tế, người nhà/bạn tình người nhiễm, chạy thận, tiêm chích, nhiều bạn tình…)"
          ]},
          { x: "**Dự phòng lây mẹ – con**:", sub: [
            "**Sàng lọc** phụ nữ nhiễm HBV – điều trị nếu có chỉ định",
            "**Điều trị thuốc kháng HBV** trong thời gian có thai (khi tải lượng cao)",
            "==Tiêm vaccine và HBIG trong 24 giờ sau sinh cho trẻ=="
          ]},
          "**Hành vi giảm nguy cơ**: không dùng chung kim tiêm, dao cạo, bàn chải; tình dục an toàn; sàng lọc máu; khử trùng dụng cụ."
        ]}
      ]
    },

    {
      h: "11. Viêm gan virus C",
      blocks: [
        { t: "list", title: "Dịch tễ – đường lây", items: [
          "Việt Nam: **cả nước 1–2%**; ==miền Nam 2–4%==; miền Bắc, Trung 1–2%.",
          { x: "**Lây qua**:", sub: [
            "==Truyền máu, sản phẩm máu không được sàng lọc==",
            "**Tiếp xúc với máu** nhiễm HCV",
            "Quan hệ tình dục không an toàn (==nguy cơ thấp==)",
            "Mẹ sang con: ==5–6%== (thấp hơn HBV nhiều)"
          ]},
          { x: "**Yếu tố nguy cơ**:", sub: [
            "Truyền máu, chế phẩm máu **trước 1992**",
            "==Tiêm chích ma tuý== (dùng chung bơm tiêm)",
            "==Chạy thận nhân tạo==",
            "Phơi nhiễm nghề nghiệp ở nhân viên y tế",
            "Ghép tạng/mô từ người HCV (+)"
          ]}
        ]},
        { t: "list", title: "Lâm sàng", items: [
          "Triệu chứng ==rất nhẹ==: mệt mỏi, giảm khả năng làm việc, ăn kém… từng đợt ngắn; ==phần lớn phát hiện tình cờ==.",
          "Đợt cấp: triệu chứng rõ hơn.",
          "Thống kê: **56% không triệu chứng**, 37% có triệu chứng, 7% đã xơ gan; triệu chứng hay gặp nhất là ==mệt mỏi==.",
          "Biểu hiện: mệt, sốt nhẹ, chán ăn, đau hạ sườn phải, RL tiêu hoá, đau khớp – cơ, **trầm cảm, lo âu**, bệnh lý **ngoài gan** của HCV."
        ]},
        { t: "flow", title: "DIỄN TIẾN TỰ NHIÊN VIÊM GAN C (không điều trị)", steps: [
          { h: "Nhiễm trùng cấp", d: ["==Khỏi tự nhiên ~20%=="] },
          { h: "Nhiễm trùng mạn tính ==~80% (75–85%)==", d: ["Sau 10–20 năm"] },
          { h: "Xơ gan ~20%", d: ["Diễn biến chậm ~75%; **mất bù ~20%**", "**HCC 1–4%/năm**; hôn mê gan 0,4%/năm; XH vỡ TM dãn 1,1%/năm; báng bụng 2,5%/năm"] }
        ], note: "Tiến triển **chậm** (≥ 30 năm) ở nữ, trẻ tuổi; **nhanh** (~20 năm) khi ==uống nhiều rượu, béo phì, đồng nhiễm HBV, HIV==." },
        { t: "table", title: "Chẩn đoán viêm gan C", head: ["Xét nghiệm", "Vai trò"], rows: [
          ["**Anti-HCV**", "**Test sàng lọc ban đầu**; trong VGC cấp ==xuất hiện rất chậm (8–12 tuần) → dễ chẩn đoán nhầm!==; khỏi bệnh vẫn ==tồn tại nhiều năm== (không phân biệt đang nhiễm hay đã khỏi)"],
          ["**HCV RNA**", "==Test khẳng định==; trong VGC cấp ==xuất hiện sớm== (vài ngày – 2 tuần) → chẩn đoán chính xác; **chỉ định điều trị**; **theo dõi kết quả điều trị**"]
        ]},
        { t: "list", title: "Điều trị viêm gan C", items: [
          "Chỉ định: ==tất cả BN có HCV RNA (+) ≥ 6 tháng== (theo slide).",
          "**Trước 2011**: Peg-Interferon + Ribavirin; 6–12 tháng; hiệu quả **thấp**.",
          "**Từ 2011**: ==thuốc kháng virus trực tiếp (DAA)==: **Sofosbuvir, Ledipasvir, Velpatasvir…**; ==2–3 tháng==; hiệu quả ==> 95%==.",
          "Không điều trị → biến chứng, tăng nguy cơ tử vong."
        ]},
        { t: "list", title: "Dự phòng viêm gan C", items: [
          "==Chưa có vaccine phòng HCV==.",
          "**Không dùng chung** bơm kim tiêm, dụng cụ cá nhân.",
          "**Sàng lọc máu** có nhiễm HCV.",
          "**Quan hệ tình dục an toàn**."
        ]}
      ]
    },

    {
      h: "12. Chẩn đoán phân biệt và điều trị chung",
      blocks: [
        { t: "list", title: "Chẩn đoán phân biệt", items: [
          "**Nguyên nhân viêm gan khác**: ==rượu, nhiễm độc (thuốc, hoá chất), tự miễn, bệnh Wilson==.",
          { x: "**Bệnh có vàng da**:", sub: [
            "Bệnh nhiễm khuẩn: ==Leptospira, sốt rét==",
            "==Tắc mật sau gan==: u đầu tuỵ, u đường mật, sỏi đường mật"
          ]},
          "[GT] Giai đoạn khởi phát có sốt: phân biệt **cúm**, nhiễm virus hô hấp; tiêu chảy, đau thượng vị: nhiễm độc thức ăn, viêm dạ dày; vàng da do **tan máu**."
        ]},
        { t: "list", title: "Nguyên tắc điều trị chung [GT]", items: [
          "Chủ yếu ==hỗ trợ==; dinh dưỡng có vai trò.",
          "**Nghỉ ngơi** tại giường thời kỳ khởi phát và toàn phát, sau đó hoạt động nhẹ.",
          "Ăn **giàu đạm, đường, vitamin**, giảm mỡ động vật (xào, rán); tăng hoa quả.",
          "==Kiêng rượu bia, hạn chế thuốc và hoá chất độc gan==.",
          "Triệu chứng: lợi mật, truyền dịch, lợi tiểu (ưu tiên kháng aldosteron) khi vàng da đậm/phù; **vitamin K** khi xuất huyết; vitamin B.",
          "Corticoid chỉ cân nhắc trong viêm gan ác tính/vàng da ứ mật kéo dài – ==dùng kéo dài làm virus phát triển mạnh hơn==."
        ]}
      ]
    }
  ],

  tam2: [
    { h: "5 virus – bảng nhớ nhanh", d: [
      "**HAV, HEV**: phân – miệng, gây dịch, **không mạn** (E mạn ở SGMD; E tối cấp ở **thai phụ**)",
      "**HBV (DNA)**: máu, QHTD, **mẹ – con 20–85%**; **HCV**: máu (mẹ – con 5–6%); **HDV**: cần HBV",
      "Ủ bệnh: **A 15–45, B 30–120, C 30–150, D 20–90, E 20–50 ngày**",
      "Dấu ấn cấp: **IgM anti-HAV; HBsAg + IgM anti-HBc; HCV RNA; IgM anti-HDV; IgM anti-HEV**",
      "Vaccine: **có A, B**; **không C**"
    ]},
    { h: "Sinh lý bệnh – lâm sàng", d: [
      "Tại gan: **thâm nhiễm đơn nhân, hoại tử TB gan, tăng sinh Kupffer, ứ mật**",
      "Ngoài gan: **phức hợp KN-KT, giảm bổ thể → viêm cầu thận, HCTH, viêm nút quanh ĐM**",
      "3 thể: **không triệu chứng (hay nhất)**, có triệu chứng ± vàng da, **tối cấp**",
      "Trước vàng da: sốt nhẹ, **mệt nhiều**, **sợ mỡ**, gan to 90–95%, tiểu vàng",
      "Vàng da: **hết sốt, dễ chịu**; vàng tối đa 2–5 ngày; **phân bạc màu, tiểu nước chè, ngứa**; ALT >> AST, bilirubin TT"
    ]},
    { h: "Tối cấp", d: [
      "**Bệnh não gan** (mất định hướng → hôn mê), **xuất huyết**, **hơi thở mùi NH₃**, **teo gan**",
      "**Tỷ prothrombin < 40%**, NH₃ tăng",
      "Xử trí: **lactulose, LOLA, rifaximin/metronidazole, PPI**, huyết tương; **mannitol 1 g/kg** khi tăng ALNS/hôn mê III–IV",
      "Tử vong: suy gan, XHTH, nhiễm trùng, loạn nhịp, truỵ mạch, **suy thận**, **HC phổi – gan**"
    ]},
    { h: "Viêm gan A", d: [
      "**3 KHÔNG**: không mạn, không xơ gan/K gan, **không lây mẹ – con**",
      "Dịch ở trường học, mẫu giáo, trại lính; trẻ và người trẻ",
      "**IgM anti-HAV** = cấp; **không có XN kháng nguyên**",
      "Vaccine: **12–24 tháng**, mũi 2 sau **6–12 tháng**; ăn chín uống sôi"
    ]},
    { h: "Viêm gan B – marker", d: [
      "**HBsAg**: nhiễm, xuất hiện đầu tiên, **> 6 tháng = mạn**",
      "**Anti-HBs**: khỏi/miễn dịch; **duy nhất sau vaccine**",
      "**IgM anti-HBc**: **cấp**; anti-HBc toàn phần: từng nhiễm",
      "**HBeAg**: nhân lên, lây cao; **anti-HBe**: ngừng nhân lên **hoặc đột biến tiền lõi**",
      "**HBV DNA**: tải lượng → chỉ định, theo dõi, tiên lượng"
    ]},
    { h: "Viêm gan B – diễn tiến, điều trị", d: [
      "**> 90% nhiễm sơ sinh → mạn; < 5% người lớn**; mạn → **xơ gan 30%, HCC 5–10%**",
      "VN HBsAg (+) **10–12%**",
      "Chẩn đoán cấp: **không tiền sử, HBsAg (+), ALT > 5 lần, IgM anti-HBc (+)**",
      "Điều trị **hỗ trợ, ngoại trú**; nghỉ **không tuyệt đối**",
      "**Entecavir/tenofovir** đến khi mất HBsAg nếu: **tối cấp**; ≥ 2 trong **não gan, bilirubin TP > 3 mg/dL, INR > 1,5**; **> 4 tuần bilirubin tăng**",
      "Theo dõi: **HBsAg, anti-HBs tuần 12, 24**; mất HBsAg sau 6 tháng = hồi phục (tiêm nếu anti-HBs < 10)"
    ]},
    { h: "Viêm gan C", d: [
      "VN 1–2%, **miền Nam 2–4%**; nguy cơ: **truyền máu trước 1992, tiêm chích, chạy thận**",
      "Lâm sàng **rất nhẹ**, phát hiện tình cờ; **~80% chuyển mạn**, xơ gan 20%",
      "**Anti-HCV** sàng lọc, xuất hiện **chậm 8–12 tuần**, tồn tại sau khỏi; **HCV RNA** khẳng định, **sớm**",
      "**DAA** (sofosbuvir, ledipasvir, velpatasvir) **2–3 tháng, > 95%**; **không có vaccine**"
    ]},
    { h: "Phòng – phân biệt", d: [
      "B: **vaccine sơ sinh + HBIG trong 24 giờ** nếu mẹ HBsAg (+); sàng lọc, điều trị thai phụ",
      "Phân biệt: **rượu, thuốc, tự miễn, Wilson**; **Leptospira, sốt rét**; **tắc mật** (u đầu tuỵ, sỏi)",
      "**Kiêng rượu**, tránh thuốc độc gan"
    ]}
  ],

  the: [
    { q: "Định nghĩa viêm gan siêu vi cấp?", a: "Bệnh nhiễm trùng gây tổn thương gan nguyên phát cấp tính do các siêu vi có ái tính với gan; từ nhẹ không triệu chứng đến nặng tử vong." },
    { q: "Virus viêm gan nào lây đường tiêu hoá? Đường máu?", a: "Tiêu hoá (phân – miệng): HAV, HEV – cấp, không mạn. Máu, dịch tiết: HBV, HCV, HDV – cấp và mạn." },
    { q: "Virus viêm gan nào có cấu trúc DNA?", a: "HBV (Hepadnaviridae); các virus còn lại là RNA." },
    { q: "Họ của 5 virus viêm gan?", a: "HAV Picornaviridae; HBV Hepadnaviridae; HCV Flaviviridae; HDV Deltaviridae; HEV Hepeviridae." },
    { q: "Thời gian ủ bệnh 5 loại viêm gan (bảng lâm sàng)?", a: "A 1–6 tuần (15–45 ngày); B 1–6 tháng (30–120); C 1–6 tháng (30–150); D 1–3 tháng (20–90); E 1–2 tháng (20–50)." },
    { q: "Dấu ấn nhiễm cấp của từng virus?", a: "IgM anti-HAV; HBsAg + IgM anti-HBc; HCV Ag/HCV RNA (anti-HCV sau 8–12 tuần); IgM anti-HDV; IgM anti-HEV." },
    { q: "Virus viêm gan nào có vaccine?", a: "Có: HAV, HBV (HEV có ở Trung Quốc). Không: HCV, HDV (phòng HDV gián tiếp bằng vaccine HBV)." },
    { q: "Tổn thương tại gan trong viêm gan virus?", a: "Thâm nhiễm TB đơn nhân vào tiểu thuỳ, hoại tử TB gan, tăng sinh TB Kupffer, ứ mật." },
    { q: "Tổn thương ngoài gan trong viêm gan virus?", a: "Phức hợp KN-KT, hoạt hoá và giảm bổ thể → viêm cầu thận, hội chứng thận hư, viêm nút quanh động mạch." },
    { q: "3 thể lâm sàng chính của viêm gan virus cấp?", a: "Không triệu chứng (hay gặp nhất); có triệu chứng ± vàng da; viêm gan tối cấp." },
    { q: "Phân loại theo tiến triển (GT)?", a: "Cấp < 3 tháng; kéo dài 3–6 tháng; mạn tính > 6 tháng." },
    { q: "Triệu chứng thời kỳ khởi phát (trước vàng da)?", a: "Sốt nhẹ/vừa hoặc không sốt nhưng mệt nhiều; đau tức hạ sườn phải, gan lớn 90–95%, nước tiểu vàng đậm; chán ăn, sợ mỡ, buồn nôn, nôn, đau bụng." },
    { q: "Triệu chứng thời kỳ toàn phát (vàng da)?", a: "Hết sốt, dễ chịu, ăn được; vàng da nhanh, tối đa 2–5 ngày, kéo dài 2–4 tuần; phân trắng như phân cò, nước tiểu sẫm như nước chè, ngứa." },
    { q: "Xét nghiệm thời kỳ vàng da?", a: "ALT >> AST, bilirubin TP tăng chủ yếu trực tiếp, phosphatase kiềm tăng (tắc mật); CTM ít biến đổi." },
    { q: "Viêm gan tối cấp là gì?", a: "Hậu quả chết và hoại tử tế bào gan → suy chức năng gan nặng: bệnh não – gan, xuất huyết, hơi thở mùi NH₃, teo gan, tỷ prothrombin < 40%, NH₃ tăng." },
    { q: "Biểu hiện bệnh não – gan?", a: "Rối loạn tâm thần kinh, mất ngủ, mất định hướng không gian – thời gian, rối loạn tâm thần cấp, mê sảng, kích thích vận động → hôn mê." },
    { q: "Vì sao viêm gan tối cấp gây xuất huyết?", a: "Giảm prothrombin, fibrinogen, vitamin K do gan mất chức năng tổng hợp." },
    { q: "Dấu hiệu đặc trưng của hoại tử gan cấp?", a: "Hơi thở có mùi NH₃." },
    { q: "Xử trí viêm gan B tối cấp?", a: "Lactulose, L-ornithin L-aspartat, rifaximin/metronidazole, PPI/kháng H₂; chảy máu: huyết tương lạnh, máu tươi; tăng ALNS/hôn mê III–IV: mannitol TM 1 g/kg." },
    { q: "Nguyên nhân tử vong của viêm gan tối cấp?", a: "Suy gan tiến triển, chảy máu tiêu hoá, nhiễm trùng, rối loạn nhịp tim, truỵ mạch, suy thận và vô niệu, hội chứng phổi – gan." },
    { q: "Viêm gan A “3 không”?", a: "Không tiến triển mạn tính; không gây xơ gan, K gan; không lây truyền mẹ – con." },
    { q: "Dịch tễ viêm gan A?", a: "Có thể gây dịch; 1,4 triệu ca/năm (WHO 2022); trẻ em và người trẻ; trường học, mẫu giáo, trại lính; lây phân – miệng." },
    { q: "Chẩn đoán viêm gan A?", a: "3 dấu ấn kháng thể: anti-HAV toàn phần, IgM anti-HAV (cấp), IgG anti-HAV; không có xét nghiệm kháng nguyên; đáp ứng KT như nhau sau vaccine hay nhiễm tự nhiên." },
    { q: "Dự phòng viêm gan A?", a: "Ăn uống hợp vệ sinh, ăn chín uống sôi, nước sạch; vaccine mũi 1 lúc 12–24 tháng, mũi 2 sau 6–12 tháng." },
    { q: "Đặc điểm viêm gan E?", a: "Tương tự HAV; gây viêm gan tối cấp ở phụ nữ có thai; mạn tính ở người SGMD, ghép tạng; chưa có vaccine (có ở Trung Quốc)." },
    { q: "Dịch tễ HBV thế giới và Việt Nam?", a: "> 2 tỷ người nhiễm, > 400 triệu mạn, 15–25% tử vong do xơ gan/HCC. VN: HBsAg (+) 10–12%; anti-HBc và anti-HBs (+) 40–50%." },
    { q: "Đường lây HBV?", a: "Chiều dọc: mẹ sang con (20–85%). Chiều ngang: trong gia đình, nhiều bạn tình, tiêm ma tuý, truyền máu, bị kim tiêm có virus đâm." },
    { q: "Tỷ lệ chuyển mạn của HBV theo tuổi nhiễm?", a: "> 90% nhiễm từ nhỏ (sơ sinh) chuyển mạn; < 5% nhiễm khi trưởng thành." },
    { q: "Diễn tiến viêm gan B mạn?", a: "30% → xơ gan; 5–10% → HCC; xơ gan ~3%/năm → HCC hoặc suy gan; HBV là nguyên nhân thứ 6 gây ghép gan." },
    { q: "Ý nghĩa HBsAg?", a: "Chỉ điểm nhiễm HBV, dấu xuất hiện đầu tiên; tồn tại > 6 tháng = nhiễm HBV mạn." },
    { q: "Ý nghĩa anti-HBs?", a: "Kháng thể trung hoà: khỏi bệnh và/hoặc miễn dịch với HBV; là dấu duy nhất có sau tiêm vaccine HBV." },
    { q: "Ý nghĩa IgM anti-HBc?", a: "Dấu ấn nhiễm HBV cấp – dùng chẩn đoán viêm gan B cấp." },
    { q: "Ý nghĩa HBeAg và anti-HBe?", a: "HBeAg: HBV nhân lên mạnh, nguy cơ lây cao. Anti-HBe: HBV ngừng nhân lên, giảm lây, lui bệnh – hoặc có đột biến tiền lõi/lõi." },
    { q: "Vai trò xét nghiệm HBV DNA?", a: "Cho biết tải lượng, HBV đang nhân lên; chỉ định điều trị kháng virus; theo dõi đáp ứng; tiên lượng." },
    { q: "Ý nghĩa ALT trong viêm gan?", a: "Xác định viêm gan và mức độ viêm hoại tử; VG cấp ALT > 5 lần GTBT; VG mạn > 2 lần; ALT << AST gợi ý xơ gan, VG rượu." },
    { q: "Dấu chỉ điểm chức năng gan?", a: "PT kéo dài/INR tăng (yếu tố II, V, VII, X do gan tổng hợp), bilirubin tăng, albumin giảm." },
    { q: "Tiêu chuẩn chẩn đoán viêm gan B cấp?", a: "Không có tiền sử nhiễm HBV; lâm sàng trước vàng da → vàng da; HBsAg (+), transaminase > 5 lần GTBT, IgM anti-HBc (+)." },
    { q: "Điều trị viêm gan B cấp thông thường?", a: "Hỗ trợ, giảm triệu chứng; phần lớn ngoại trú; nhập viện khi nặng, tỷ prothrombin giảm, vàng da nhiều; nghỉ tại giường không tuyệt đối." },
    { q: "Chỉ định thuốc kháng virus trong viêm gan B cấp?", a: "Entecavir hoặc tenofovir (TDF/TAF) đến khi mất HBsAg nếu: thể tối cấp; hoặc ≥ 2 tiêu chí (bệnh não gan, bilirubin TP > 3 mg/dL, INR > 1,5); hoặc kéo dài > 4 tuần với bilirubin tăng." },
    { q: "Theo dõi viêm gan B cấp?", a: "AST/ALT mỗi 1–2 tuần đến ALT < 2 lần ULN, rồi 4–12 tuần, ít nhất 24 tuần; INR, bilirubin mỗi 1–2 tuần; HBsAg, anti-HBs tuần 12 và 24." },
    { q: "Khi nào kết luận viêm gan B cấp hồi phục hay chuyển mạn?", a: "Mất HBsAg sau 6 tháng = hồi phục (tiêm phòng nếu anti-HBs < 10 IU/L); HBsAg vẫn (+) sau 6 tháng = chuyển mạn." },
    { q: "Phòng lây HBV mẹ – con?", a: "Sàng lọc thai phụ, điều trị nếu có chỉ định; thuốc kháng HBV trong thai kỳ; tiêm vaccine và HBIG trong 24 giờ sau sinh cho trẻ." },
    { q: "Vì sao ưu tiên tiêm vaccine HBV cho trẻ sơ sinh?", a: "Nhiễm từ sơ sinh > 90% chuyển mạn tính → xơ gan, ung thư gan." },
    { q: "Dịch tễ HCV ở Việt Nam?", a: "Cả nước 1–2%; miền Nam 2–4%; miền Bắc và Trung 1–2%." },
    { q: "Đường lây và yếu tố nguy cơ HCV?", a: "Truyền máu không sàng lọc (trước 1992), tiếp xúc máu, tiêm chích ma tuý, chạy thận nhân tạo, phơi nhiễm nghề nghiệp, ghép tạng; tình dục nguy cơ thấp; mẹ – con 5–6%." },
    { q: "Lâm sàng viêm gan C?", a: "Rất nhẹ (mệt mỏi, ăn kém từng đợt), phần lớn phát hiện tình cờ; 56% không triệu chứng; mệt mỏi là triệu chứng hay gặp nhất." },
    { q: "Diễn tiến tự nhiên viêm gan C?", a: "Khỏi tự nhiên ~20%; mạn tính ~80% (75–85%); xơ gan ~20% sau 10–20 năm; HCC 1–4%/năm; nhanh hơn khi rượu, béo phì, đồng nhiễm HBV/HIV." },
    { q: "Anti-HCV và HCV RNA khác nhau thế nào?", a: "Anti-HCV: sàng lọc, xuất hiện chậm 8–12 tuần (dễ nhầm trong VGC cấp), tồn tại nhiều năm sau khỏi. HCV RNA: khẳng định, xuất hiện sớm, chỉ định và theo dõi điều trị." },
    { q: "Điều trị viêm gan C hiện nay?", a: "DAA (sofosbuvir, ledipasvir, velpatasvir…), 2–3 tháng, hiệu quả > 95%; chỉ định mọi BN HCV RNA (+) ≥ 6 tháng (slide). Trước 2011 Peg-IFN + ribavirin 6–12 tháng, hiệu quả thấp." },
    { q: "Dự phòng viêm gan C?", a: "Chưa có vaccine; không dùng chung kim tiêm, dụng cụ; sàng lọc máu; quan hệ tình dục an toàn." },
    { q: "Chẩn đoán phân biệt viêm gan virus cấp?", a: "Viêm gan do rượu, thuốc/hoá chất, tự miễn, Wilson; bệnh có vàng da: Leptospira, sốt rét, tắc mật sau gan (u đầu tuỵ, u đường mật, sỏi mật)." }
  ],

  tn: [
    { c: "Nam 22 tuổi mệt nhiều, chán ăn, sợ mỡ, sốt nhẹ 5 ngày, nước tiểu vàng đậm. Hai ngày nay hết sốt, thấy dễ chịu nhưng vàng da, vàng mắt rõ, phân bạc màu, ngứa. ALT 1.250 U/L, AST 680 U/L, bilirubin TP 120 µmol/L (TT 90). Gan to 2 cm, mềm.",
      q: "Nhận định phù hợp nhất?",
      o: [
        "Viêm gan virus cấp điển hình, đang ở thời kỳ toàn phát (vàng da)",
        "Tắc mật do sỏi ống mật chủ: vàng da kèm phân bạc màu là đặc trưng",
        "Viêm gan do rượu: vì AST tăng rõ và vàng da xuất hiện khá nhanh",
        "Viêm gan tối cấp: vì vàng da tăng nhanh và bilirubin trực tiếp cao"
      ], a: 0,
      g: "Khởi phát: sốt nhẹ, mệt nhiều, chán ăn, sợ mỡ, tiểu vàng; toàn phát: hết sốt, dễ chịu, vàng da nhanh, phân bạc màu, tiểu sẫm, ngứa; ALT >> AST (> 5 lần), bilirubin chủ yếu trực tiếp. ALT << AST mới gợi ý rượu/xơ gan." },

    { c: "Bệnh nhân viêm gan virus cấp ngày 10, nay lơ mơ, nói lẫn lộn, không biết mình đang ở đâu, chảy máu chân răng; hơi thở có mùi khai; gan nhỏ lại khi gõ. Tỷ prothrombin 28%.",
      q: "Chẩn đoán và cơ chế đúng?",
      o: [
        "Viêm gan tối cấp: hoại tử TB gan ồ ạt → bệnh não gan, giảm yếu tố đông máu",
        "Viêm não do virus viêm gan xâm nhập trực tiếp vào não gây rối loạn ý thức",
        "Hạ đường huyết đơn thuần do bệnh nhân nhịn ăn kéo dài trong lúc vàng da",
        "Tắc mật hoàn toàn làm bilirubin ngấm vào não gây vàng da nhân ở người lớn"
      ], a: 0,
      g: "Viêm gan tối cấp: chết và hoại tử tế bào gan → suy chức năng gan nặng: bệnh não gan (mất định hướng → hôn mê), xuất huyết do giảm prothrombin, fibrinogen, vitamin K; hơi thở mùi NH₃; teo gan; tỷ prothrombin < 40%." },

    { c: "Bệnh nhân viêm gan B tối cấp hôn mê gan độ III, có dấu hiệu tăng áp lực nội sọ, xuất huyết tiêu hoá nhiều.",
      q: "Xử trí phù hợp nhất theo slide?",
      o: [
        "Mannitol TM 1 g/kg, huyết tương lạnh, lactulose, PPI, thuốc kháng virus",
        "Corticoid liều cao kéo dài để giảm viêm gan, không cần dùng thuốc kháng virus",
        "Truyền đạm liều cao để bù albumin, ăn nhiều đạm, không cần giảm NH₃ máu",
        "Chỉ cần nghỉ ngơi tại giường không tuyệt đối và theo dõi men gan mỗi tuần"
      ], a: 0,
      g: "Viêm gan B tối cấp: lactulose, LOLA, rifaximin/metronidazole, PPI/kháng H₂; chảy máu nhiều: huyết tương lạnh, máu tươi; tăng áp nội sọ hoặc hôn mê gan độ III–IV: mannitol TM 1 g/kg; thể tối cấp có chỉ định entecavir/tenofovir." },

    { c: "Sinh viên hỏi vì sao bệnh nhân viêm gan B cấp có lúc kèm đau khớp, ban da, thậm chí tiểu đạm.",
      q: "Giải thích dựa trên sinh lý bệnh?",
      o: [
        "Phức hợp KN-KT lắng đọng, hoạt hoá bổ thể → viêm cầu thận, HCTH, viêm mạch",
        "Virus HBV nhân lên trực tiếp trong tế bào khớp và cầu thận gây hoại tử",
        "Bilirubin trực tiếp tăng cao lắng đọng ở khớp và thận gây phản ứng viêm",
        "Thuốc giảm đau dùng trong viêm gan gây độc thận và phát ban dị ứng da"
      ], a: 0,
      g: "Sinh lý bệnh tại cơ quan khác: phức hợp kháng nguyên – kháng thể, hoạt hoá bổ thể, giảm nồng độ bổ thể → viêm cầu thận, hội chứng thận hư, viêm nút quanh động mạch." },

    { c: "Nhiều học sinh một trường nội trú cùng sốt, mệt, chán ăn rồi vàng da trong 2 tuần; nguồn nước giếng gần nhà vệ sinh. Một học sinh hỏi bệnh có thành mạn tính không.",
      q: "Tác nhân nghĩ nhiều nhất và tư vấn đúng?",
      o: [
        "HAV: phân – miệng, gây dịch; không mạn, không xơ gan/K gan, không lây mẹ – con",
        "HBV: lây đường máu nên dễ thành dịch ở trường học và > 90% sẽ chuyển mạn tính",
        "HCV: lây qua nước giếng, 80% chuyển mạn tính và cần dùng DAA trong 3 tháng",
        "HDV: lây qua ăn uống, chỉ gây bệnh khi đồng nhiễm HEV và thường gây tử vong"
      ], a: 0,
      g: "HAV: có thể gây dịch, ở trẻ em, người trẻ, trường học, mẫu giáo, trại lính; lây phân – miệng. 3 không: không mạn, không xơ gan/K gan, không lây mẹ – con." },

    { c: "Bệnh nhân vàng da cấp nghi viêm gan A. Bác sĩ muốn xác định nhiễm HAV cấp.",
      q: "Xét nghiệm phù hợp?",
      o: [
        "IgM anti-HAV (không có xét nghiệm kháng nguyên HAV)",
        "Kháng nguyên HAV trong máu bằng test nhanh tại giường",
        "Anti-HAV toàn phần (+) là đủ khẳng định nhiễm cấp",
        "HAV RNA trong máu là xét nghiệm thường quy đầu tay"
      ], a: 0,
      g: "Chẩn đoán viêm gan A: 3 dấu ấn kháng thể (anti-HAV toàn phần, IgM, IgG); không có xét nghiệm kháng nguyên; IgM anti-HAV là dấu ấn nhiễm cấp. Anti-HAV toàn phần (+) có thể do nhiễm cũ hoặc tiêm vaccine." },

    { c: "Thai phụ 30 tuần ở vùng lũ lụt, uống nước không đun sôi, sốt, vàng da 5 ngày, nay lơ mơ, xuất huyết dưới da, tỷ prothrombin 30%. HBsAg (−), IgM anti-HAV (−).",
      q: "Tác nhân cần nghĩ tới nhất?",
      o: [
        "HEV – lây phân – miệng, gây tối cấp ở phụ nữ có thai",
        "HCV – lây qua nước uống, gây viêm gan tối cấp ở mọi thai phụ",
        "HDV – lây qua nước uống, không cần có HBV để gây bệnh",
        "HAV – luôn gây tối cấp ở thai phụ dù IgM anti-HAV âm tính"
      ], a: 0,
      g: "HEV: đặc tính tương tự HAV (phân – miệng); có thể gây viêm gan tối cấp ở phụ nữ có thai (GT: tử vong cao); mạn ở người SGMD, ghép tạng. Dấu ấn cấp: IgM anti-HEV." },

    { c: "Nam 35 tuổi, không tiền sử viêm gan, sau quan hệ tình dục không an toàn 2 tháng xuất hiện mệt, chán ăn rồi vàng da. ALT 900 U/L (GTBT 40). HBsAg (+), IgM anti-HBc (+), HBeAg (+).",
      q: "Chẩn đoán đúng nhất?",
      o: [
        "Viêm gan B cấp: HBsAg (+), IgM anti-HBc (+), ALT > 5 lần GTBT",
        "Viêm gan B mạn đợt cấp: chỉ cần HBsAg (+) là đủ kết luận mạn",
        "Người lành mang HBsAg: vì HBeAg (+) chứng tỏ virus bất hoạt",
        "Đã miễn dịch với HBV: IgM anti-HBc là kháng thể bảo vệ lâu dài"
      ], a: 0,
      g: "Chẩn đoán viêm gan B cấp: không có tiền sử nhiễm HBV; trước vàng da → vàng da; HBsAg (+), transaminase > 5 lần GTBT, IgM anti-HBc (+). HBeAg (+) phản ánh nhân lên mạnh, lây cao." },

    { c: "Nhân viên y tế đã tiêm đủ vaccine viêm gan B, xét nghiệm sức khoẻ định kỳ: HBsAg (−), anti-HBs 150 mIU/mL, anti-HBc toàn phần (−).",
      q: "Diễn giải đúng?",
      o: [
        "Miễn dịch do vaccine: anti-HBs là dấu duy nhất có sau tiêm",
        "Đã từng nhiễm HBV và khỏi bệnh vì anti-HBs dương tính rất cao",
        "Đang nhiễm HBV cấp giai đoạn cửa sổ, cần làm ngay HBV DNA",
        "Nhiễm HBV mạn tính thể ẩn, cần điều trị tenofovir lâu dài"
      ], a: 0,
      g: "Anti-HBs: kháng thể trung hoà, khỏi bệnh và/hoặc miễn dịch; là dấu chỉ điểm duy nhất được phát hiện sau tiêm vaccine HBV. Đã từng nhiễm tự nhiên thì có thêm anti-HBc." },

    { c: "Bệnh nhân viêm gan B cấp được theo dõi: tuần 12 HBsAg (+); tuần 28 HBsAg (+), anti-HBs (−), ALT 85 U/L.",
      q: "Kết luận đúng?",
      o: [
        "Đã chuyển viêm gan B mạn vì HBsAg vẫn (+) sau 6 tháng",
        "Vẫn là viêm gan B cấp, chờ thêm 1 năm mới kết luận",
        "Đã khỏi bệnh vì ALT đã giảm gần về mức bình thường",
        "Nhiễm HBV bất hoạt không cần theo dõi thêm gì nữa"
      ], a: 0,
      g: "HBsAg tồn tại > 6 tháng = nhiễm HBV mạn. Theo dõi: HBsAg, anti-HBs ở tuần 12 và 24; mất HBsAg sau 6 tháng → hồi phục; HBsAg vẫn dương tính sau 6 tháng → đã chuyển sang giai đoạn mạn." },

    { c: "Bệnh nhân viêm gan B cấp tuần thứ 5: lơ mơ nhẹ (bệnh não gan độ I), bilirubin TP 140 µmol/L, INR 1,7.",
      q: "Quyết định điều trị đúng theo slide?",
      o: [
        "Entecavir hoặc tenofovir đến khi mất HBsAg vì có ≥ 2 tiêu chí nặng",
        "Chỉ điều trị hỗ trợ ngoại trú vì viêm gan B cấp không dùng kháng virus",
        "Dùng Peg-interferon kèm ribavirin trong 12 tháng như viêm gan C mạn",
        "Dùng corticoid liều cao kéo dài để giảm viêm, ngừng mọi thuốc khác"
      ], a: 0,
      g: "Chỉ định entecavir/tenofovir (TDF, TAF) đến khi mất HBsAg: thể tối cấp; hoặc VGVR B cấp kèm ≥ 2 tiêu chí: bệnh não gan, bilirubin TP > 3 mg/dL (> 51 µmol/L), INR > 1,5; hoặc kéo dài > 4 tuần với bilirubin tăng." },

    { c: "Bệnh nhân viêm gan B cấp: vàng da nhẹ, ăn uống được, tỉnh táo, INR 1,1, bilirubin TP 40 µmol/L, ALT 800 U/L.",
      q: "Hướng điều trị phù hợp?",
      o: [
        "Hỗ trợ, ngoại trú, nghỉ ngơi không tuyệt đối, kiêng rượu, theo dõi",
        "Nhập viện hồi sức ngay, dùng mannitol và lactulose vì ALT rất cao",
        "Bắt buộc dùng entecavir ngay khi có HBsAg (+) dù không có tiêu chí nặng",
        "Nằm bất động tuyệt đối tại giường suốt 3 tháng cho đến khi hết vàng da"
      ], a: 0,
      g: "Viêm gan B cấp: điều trị hỗ trợ, giảm triệu chứng; phần lớn ngoại trú; nhập viện khi nặng, tỷ prothrombin giảm, vàng da nhiều; nghỉ tại giường không tuyệt đối. ALT phản ánh viêm, không phải chức năng gan (PT/INR)." },

    { c: "Thai phụ HBsAg (+), HBeAg (+), tải lượng HBV DNA cao, sắp sinh.",
      q: "Biện pháp dự phòng lây cho con đúng?",
      o: [
        "Kháng HBV khi mang thai; trẻ tiêm vaccine HBV và HBIG trong 24 giờ",
        "Chỉ cần mổ lấy thai, trẻ không cần tiêm gì vì HBV không lây lúc sinh",
        "Tiêm vaccine HBV cho trẻ khi tròn 2 tháng tuổi cùng các vaccine khác",
        "Cho mẹ uống DAA trong 3 tháng cuối thai kỳ để loại sạch HBV khỏi máu"
      ], a: 0,
      g: "Dự phòng lây mẹ – con: sàng lọc, điều trị nếu có chỉ định; điều trị thuốc kháng HBV trong thời gian có thai; tiêm vaccine và HBIG trong 24 giờ sau sinh. Lây mẹ – con 20–85%; nhiễm từ nhỏ > 90% chuyển mạn." },

    { c: "Bệnh nhân viêm gan B mạn: HBeAg (−), anti-HBe (+), nhưng HBV DNA 10⁷ IU/mL và ALT tăng kéo dài.",
      q: "Diễn giải phù hợp nhất?",
      o: [
        "Có thể đột biến tiền lõi/lõi: không tiết HBeAg nhưng virus vẫn nhân lên",
        "Virus đã ngừng nhân lên hoàn toàn vì anti-HBe dương tính, không cần theo dõi",
        "Bệnh nhân đã khỏi bệnh và có miễn dịch bền vững với virus viêm gan B",
        "Kết quả sai vì HBV DNA không thể cao khi HBeAg đã chuyển thành âm tính"
      ], a: 0,
      g: "Anti-HBe thường liên quan giảm HBV DNA, men gan (chấm dứt nhân lên); hoặc có đột biến tiền lõi/lõi không sản xuất HBeAg → HBV DNA vẫn tăng, tiến triển viêm gan B mạn HBeAg (−). HBV DNA cho biết virus đang nhân lên." },

    { c: "Ông 55 tuổi uống rượu nhiều năm, vàng da nhẹ. Xét nghiệm: AST 220 U/L, ALT 70 U/L, HBsAg (−), anti-HCV (−).",
      q: "Tỷ lệ men gan gợi ý điều gì?",
      o: [
        "ALT << AST gợi ý viêm gan do rượu hoặc đã có xơ gan",
        "ALT tăng > 5 lần chứng tỏ viêm gan virus cấp điển hình",
        "AST cao hơn ALT là đặc trưng của viêm gan A cấp tính",
        "Men gan tăng như vậy chắc chắn do tắc mật sau gan"
      ], a: 0,
      g: "ALT huyết thanh: xác định viêm gan và mức độ viêm hoại tử; VG cấp ALT > 5 lần GTBT; ALT << AST: xơ gan, VG do rượu kèm theo. Chẩn đoán phân biệt viêm gan virus với viêm gan do rượu." },

    { c: "Một bệnh nhân bị kim đâm nghề nghiệp từ nguồn HCV (+). Sau 4 tuần, bệnh nhân mệt, ALT tăng 8 lần; anti-HCV (−).",
      q: "Xét nghiệm nên làm để chẩn đoán?",
      o: [
        "HCV RNA – xuất hiện sớm; anti-HCV chỉ (+) sau 8–12 tuần",
        "Không cần làm gì vì anti-HCV âm tính loại trừ viêm gan C",
        "Lặp lại anti-HCV mỗi ngày cho đến khi dương tính mới chẩn đoán",
        "HBsAg và IgM anti-HBc vì kim đâm chỉ lây được viêm gan B"
      ], a: 0,
      g: "Anti-HCV: sàng lọc, trong VGC cấp xuất hiện rất chậm (8–12 tuần) → dễ chẩn đoán nhầm. HCV RNA: khẳng định, xuất hiện sớm → chẩn đoán chính xác, chỉ định và theo dõi điều trị." },

    { c: "Bệnh nhân 50 tuổi phát hiện anti-HCV (+) khi khám sức khoẻ, không triệu chứng, men gan bình thường. Từng điều trị viêm gan C bằng DAA 5 năm trước.",
      q: "Bước tiếp theo hợp lý?",
      o: [
        "Làm HCV RNA: anti-HCV có thể tồn tại nhiều năm dù đã khỏi bệnh",
        "Kết luận đang nhiễm HCV và điều trị lại DAA ngay trong 3 tháng liền",
        "Kết luận đã miễn dịch suốt đời nhờ anti-HCV là kháng thể bảo vệ",
        "Tiêm vaccine viêm gan C để tăng kháng thể bảo vệ được lâu dài hơn"
      ], a: 0,
      g: "Anti-HCV khi khỏi bệnh còn tồn tại nhiều năm trong huyết thanh → không phân biệt đang nhiễm hay đã khỏi; HCV RNA là test khẳng định. Chưa có vaccine phòng HCV." },

    { c: "Nam 45 tuổi chạy thận nhân tạo 10 năm, có truyền máu trước 1992, phát hiện HCV RNA (+) kéo dài 8 tháng, mệt mỏi nhẹ.",
      q: "Điều trị phù hợp theo slide?",
      o: [
        "Thuốc kháng virus trực tiếp (DAA) 2–3 tháng, hiệu quả > 95%",
        "Peg-interferon + ribavirin 12 tháng, đây là lựa chọn hiện nay",
        "Entecavir đến khi mất HBsAg như điều trị viêm gan B cấp",
        "Không điều trị vì viêm gan C luôn tự khỏi không để lại hậu quả"
      ], a: 0,
      g: "Chỉ định điều trị: tất cả BN có HCV RNA (+) ≥ 6 tháng. Từ 2011: DAA (sofosbuvir, ledipasvir, velpatasvir…), 2–3 tháng, hiệu quả > 95%. Chạy thận, truyền máu trước 1992 là yếu tố nguy cơ HCV." },

    { c: "Hai bệnh nhân: A nhiễm HBV khi trưởng thành; B nhiễm HCV khi trưởng thành. Cả hai đều có viêm gan cấp triệu chứng nhẹ.",
      q: "Nhận định đúng về nguy cơ chuyển mạn?",
      o: [
        "A < 5% chuyển mạn; B ~80% chuyển mạn – HCV dễ mạn hơn ở người lớn",
        "A > 90% chuyển mạn; B < 5% chuyển mạn vì HCV hiếm khi gây mạn tính",
        "Cả hai đều không bao giờ chuyển mạn vì nhiễm khi đã trưởng thành",
        "Cả hai đều chắc chắn 100% chuyển mạn tính và tiến triển xơ gan"
      ], a: 0,
      g: "HBV: < 5% nhiễm khi trưởng thành chuyển mạn (> 90% nếu nhiễm từ nhỏ). HCV: ~80% (75–85%) chuyển mạn, khỏi tự nhiên ~20%; xơ gan 20%." },

    { c: "Bệnh nhân đồng nhiễm HCV và HIV, uống rượu nhiều, béo phì. Người nhà hỏi bệnh tiến triển nhanh hay chậm.",
      q: "Tư vấn đúng?",
      o: [
        "Nhanh hơn (~20 năm đến xơ gan) do rượu, béo phì, đồng nhiễm HIV",
        "Chậm hơn (> 50 năm) vì HIV ức chế sự nhân lên của virus HCV",
        "Không ảnh hưởng vì HCV không bao giờ gây xơ gan hay ung thư gan",
        "Bệnh sẽ tự khỏi hoàn toàn trong 6 tháng nếu bỏ rượu ngay hôm nay"
      ], a: 0,
      g: "Không điều trị, VGSV C diễn biến sang biến chứng: chậm (≥ 30 năm) ở nữ, trẻ tuổi; nhanh (~20 năm) khi uống nhiều rượu, béo phì, đồng nhiễm HBV, HIV. Xơ gan ~20%, HCC 1–4%/năm." },

    { c: "Bệnh nhân 60 tuổi vàng da tăng dần 4 tuần, không sốt, ngứa, sụt cân, túi mật to sờ được; men gan tăng nhẹ, phosphatase kiềm rất cao; các marker viêm gan virus âm tính.",
      q: "Hướng chẩn đoán phù hợp hơn?",
      o: [
        "Tắc mật sau gan (u đầu tuỵ, u đường mật) – cần siêu âm, CT",
        "Viêm gan virus A cấp thể vàng da kéo dài ở người cao tuổi",
        "Viêm gan tối cấp do virus E, cần ghép gan khẩn cấp ngay",
        "Viêm gan C cấp vì anti-HCV âm tính trong giai đoạn đầu"
      ], a: 0,
      g: "Chẩn đoán phân biệt viêm gan virus: nguyên nhân khác (rượu, thuốc, tự miễn, Wilson) và bệnh có vàng da (Leptospira, sốt rét, tắc mật sau gan: u đầu tuỵ, u đường mật, sỏi). Vàng da tăng dần, không sốt, sụt cân, túi mật to → tắc mật ác tính." },

    { c: "Một bé 12 tháng tuổi đến tiêm phòng, mẹ hỏi về vaccine viêm gan A và chế độ ăn uống phòng bệnh.",
      q: "Tư vấn phù hợp theo slide?",
      o: [
        "Vaccine mũi 1 lúc 12–24 tháng, mũi 2 sau 6–12 tháng; ăn chín uống sôi",
        "Không có vaccine viêm gan A, chỉ phòng bằng tiêm vaccine viêm gan B",
        "Vaccine 3 mũi lúc 0, 1, 6 tháng và cần tiêm HBIG kèm trong 24 giờ",
        "Chỉ tiêm vaccine viêm gan A cho người lớn trên 18 tuổi đi du lịch"
      ], a: 0,
      g: "Dự phòng viêm gan A: ăn uống hợp vệ sinh, ăn chín uống sôi, xử lý nguồn nước sạch; vaccine mũi 1 lúc 12–24 tháng, mũi 2 sau đó 6–12 tháng." },

    { c: "Bác sĩ trẻ định kê prednisolon kéo dài cho bệnh nhân viêm gan B cấp thể thông thường \"cho men gan giảm nhanh\".",
      q: "Nhận xét đúng?",
      o: [
        "Không nên: corticoid kéo dài làm virus phát triển mạnh; chỉ điều trị hỗ trợ",
        "Nên dùng: corticoid là thuốc đặc hiệu giúp loại trừ virus viêm gan B nhanh",
        "Nên dùng: corticoid phòng được chuyển mạn ở mọi bệnh nhân viêm gan B cấp",
        "Nên dùng kèm rượu bia liều thấp để tăng chuyển hoá thuốc tại gan"
      ], a: 0,
      g: "GT: corticoid chỉ cân nhắc trong viêm gan ác tính hoặc vàng da ứ mật kéo dài; dùng kéo dài tạo điều kiện cho virus phát triển mạnh hơn. Viêm gan B cấp chủ yếu điều trị hỗ trợ; kiêng rượu bia, thuốc độc gan." }
  ]
});
