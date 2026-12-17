/* ============================================================
   BÀI 4 – NHIỄM VIRUS ĐƯỜNG HÔ HẤP CẤP
   Nguồn chính: slide ThS.BSNT. Lê Ngọc Khánh Linh (55 slide)
   Bổ sung: Giáo trình Truyền nhiễm ĐH KTYD Đà Nẵng 2020, tr. 18–26
   [GT] = ý lấy từ giáo trình · [!] = slide và giáo trình khác nhau
   (Virus cúm có bài riêng – Bài 6)
   ============================================================ */
addLesson({
  id: "bai-04",
  so: 4,
  ten: "Nhiễm virus đường hô hấp cấp",
  nguon: "Slide (55 slide) + Giáo trình tr. 18–26",
  mucTieu: [
    "Nêu được định nghĩa và các nhóm virus gây bệnh viêm đường hô hấp cấp.",
    "Trình bày được nguồn bệnh, đường lây và cơ chế bệnh sinh của nhiễm virus đường hô hấp cấp.",
    "Chẩn đoán và điều trị được các bệnh nhiễm virus đường hô hấp cấp."
  ],

  phan: [
    {
      h: "1. Đại cương",
      blocks: [
        { t: "note", kind: "key", text: "**Định nghĩa**: nhóm bệnh ==gặp phổ biến ở người==, do ==các virus== gây nên, đặc điểm lâm sàng chung là ==viêm đường hô hấp cấp== kèm theo ==triệu chứng riêng biệt đặc trưng cho từng virus==." },
        { t: "list", items: [
          "Chiếm ==hơn 50% tổng số bệnh cấp tính==.",
          "Chiếm ==75%== ([GT] 2/3–3/4) tổng số ==bệnh nhiễm khuẩn đường hô hấp cấp==.",
          "[GT] Mỗi năm 30–50% người lớn nghỉ làm, 60–80% trẻ em nghỉ học vì bệnh này.",
          "==8 nhóm với hơn 200 loại virus== có cấu trúc kháng nguyên khác nhau.",
          "[GT] Trước đây cho là do vi khuẩn (phế cầu, liên cầu, tụ cầu, H. influenzae, M. catarrhalis)."
        ]},
        { t: "tree", root: "4 đặc điểm dịch tễ khiến bệnh phổ biến", kids: [
          { h: "Ái lực với đường hô hấp", d: ["Virus nhân lên tại niêm mạc hô hấp"] },
          { h: "Lây lan dễ dàng", d: ["Qua giọt bắn, tiếp xúc"] },
          { h: "Tỷ lệ người lành mang virus cao", d: ["Nguồn lây âm thầm trong cộng đồng"] },
          { h: "Miễn dịch yếu và ngắn", d: ["→ Mắc đi mắc lại nhiều lần"] }
        ]},
        { t: "list", items: [
          "**Đường lây**: ==trực tiếp== (giọt bắn hô hấp) và ==gián tiếp== (đồ dùng, tay bẩn).",
          "==Nhiều loại virus → cùng 1 bệnh cảnh lâm sàng==; ==1 loại virus → nhiều biểu hiện lâm sàng khác nhau== → chẩn đoán xác định phải dựa vào ==phân lập virus và phản ứng huyết thanh== [GT].",
          "Giải phẫu: **hô hấp trên** (mũi, hầu họng, thanh quản) và **hô hấp dưới** (khí quản, phế quản, phổi)."
        ]},
        { t: "flow", title: "Các hội chứng lâm sàng thường gặp (từ trên xuống dưới)", steps: [
          { h: "“Cảm lạnh” – viêm mũi cấp", d: [] },
          { h: "Viêm họng cấp", d: [] },
          { h: "Viêm thanh khí phế quản cấp (hội chứng Croup)", d: [] },
          { h: "Viêm khí quản / phế quản cấp", d: [] },
          { h: "Viêm phổi", d: ["Mỗi nhóm virus gây hội chứng thường gặp/ít gặp, chủ yếu ở những lứa tuổi nhất định"] }
        ]},
        { t: "table", title: "Hội chứng lâm sàng theo nhóm virus", head: ["Virus", "Thường gặp", "Ít gặp", "Hiếm gặp"], rows: [
          ["**Rhino**", "==Cảm lạnh==", "Viêm phế quản mạn, hen", "Viêm phổi ở trẻ em"],
          ["**Corona**", "==Cảm lạnh==", "Viêm phế quản mạn, hen", "Viêm phổi, viêm phế quản tận"],
          ["**Hợp bào (RSV)**", "==Viêm phổi, viêm phế quản tận ở trẻ em==", "Cảm lạnh ở người lớn", "Viêm phế quản ở người già"],
          ["**Á cúm**", "==Croup== và viêm hô hấp dưới ở trẻ em", "Viêm họng, cảm lạnh", "Viêm khí – phế quản người lớn"],
          ["**Adeno**", "Cảm lạnh, viêm họng ở trẻ em", "==Đợt bột phát bệnh hô hấp ở tân binh==", "Viêm phổi ở trẻ em và người SGMD"],
          ["**Entero**", "==Sốt chưa rõ nguyên nhân==", "Viêm họng, viêm khớp", "Viêm phổi"],
          ["**Herpes simplex**", "==Viêm loét niêm mạc miệng, lợi trẻ em==; viêm họng, amidan người lớn", "Viêm khí quản, viêm phổi ở BN SGMD", "Nhiễm trùng rải rác ở BN SGMD"],
          ["**Human pneumovirus**", "Viêm mũi, viêm thanh quản", "Viêm phế quản, viêm phổi ở BN SGMD", "Viêm phổi lan tràn ở BN SGMD"]
        ]},
        { t: "tree", root: "Điều trị và phòng bệnh chung", kids: [
          { h: "Điều trị", d: ["==Hạ sốt==, ==giảm ho==, ==nâng cao thể trạng==, ==nghỉ ngơi== (điều trị triệu chứng)"] },
          { h: "Phòng bệnh", d: ["Vệ sinh cá nhân, ==rửa tay bằng xà phòng==; che miệng mũi khi ho, hắt hơi; khẩu trang nơi công cộng", "Giữ nhà cửa sạch, thông thoáng; tập thể dục, ăn chín uống sôi, đủ dinh dưỡng", "Tránh tiếp xúc người bệnh, hạn chế nơi đông người; đến cơ sở y tế khi sốt, ho, khó thở"] }
        ]}
      ]
    },

    {
      h: "2. Nhiễm virus Rhino",
      blocks: [
        { t: "list", items: [
          "Họ ==Picornaviridae==, nhỏ ==15–30 nm==, ==RNA, không có vỏ bọc==.",
          "Phát triển tốt ở ==33 °C== ([GT] 33–34 °C) ==trong xoang mũi==.",
          "==Dễ bị bất hoạt bởi axit== → [GT] dịch dạ dày diệt được virus.",
          "==100 typ huyết thanh== ([GT] hơn 100) và một số dưới typ.",
          "[GT] **Nguồn bệnh**: BN và người mang virus; ==đào thải virus 1 ngày trước triệu chứng== đến khi khỏi.",
          "[GT] **Đường lây**: hô hấp; ==qua đồ dùng rất hiếm== vì virus dễ bị diệt ở môi trường."
        ]},
        { t: "list", items: [
          { x: "**Cơ thể cảm thụ và miễn dịch**", sub: [
            "==Tuổi càng nhỏ tỷ lệ mắc càng cao==, nhất là ==trẻ < 6 tuổi==.",
            "Quanh năm; dịch vào ==mùa đông – xuân, khi thay đổi thời tiết==.",
            "Miễn dịch đặc hiệu với typ đã mắc nhưng ==kém bền, chỉ vài tuần==, ==không có miễn dịch chéo== → [GT] một người có thể mắc ==2–3 lần/năm==."
          ]}
        ]},
        { t: "flow", title: "Cơ chế bệnh sinh [GT + slide]", steps: [
          { h: "Nhiễm lạnh", d: ["Rối loạn thần kinh ngoại vi, điều hoà thân nhiệt → co mao mạch → ==giảm cấp máu niêm mạc mũi=="] },
          { h: "Virus xâm nhập", d: ["Gắn thụ thể ==ICAM-1 (phân tử kết dính nội bào)== → nhập bào → nhân lên"] },
          { h: "Phát triển tại chỗ", d: ["Niêm mạc mũi họng, thanh quản; ==không xâm nhập vào máu=="] },
          { h: "Giải phẫu bệnh", d: ["Niêm mạc mũi ==phù nề, xung huyết==, thâm nhiễm BC đa nhân, ái toan, lympho, tương bào", "Tuyến nhầy tăng hoạt động; xoang, cuốn mũi căng ứ → ==viêm tắc xoang=="] }
        ]},
        { t: "list", items: [
          "**Ủ bệnh**: ==1–4 ngày==.",
          "**Toàn phát – hội chứng cảm lạnh**: ==đau rát họng==, ==chảy mũi (trong, đặc → vàng, xanh)==, tắc mũi, niêm mạc mũi sưng đỏ, ho; [GT] hắt hơi, rối loạn vị giác, khứu giác, có thể sốt.",
          "**Trẻ em**: ==chảy mũi nước==; [GT] có thể ho, xung huyết kết mạc, phế quản phế viêm.",
          "**Người lớn**: ==làm nặng thêm bệnh mạn tính== (phổi).",
          "Diễn tiến ==4–9 ngày, lành tính==.",
          "**Biến chứng**: ==viêm tai giữa, viêm xoang== (viêm tắc ống tai, lỗ xoang).",
          "**Chẩn đoán xác định**: ==phân lập virus qua nuôi cấy== (dịch tiết mũi họng), huyết thanh phát hiện kháng thể; ==thực tế ít làm== vì bệnh lành tính, nhiều typ.",
          "**Điều trị**: ==triệu chứng==; có biến chứng (viêm tai giữa, viêm xoang) → ==kháng sinh==; ==không cần thuốc kháng virus==.",
          "**Phòng**: ==phun interferon== (aerosol vào mũi); vaccine còn cân nhắc vì nhiều typ, cơ chế miễn dịch chưa rõ; rửa tay, tránh dụi mắt mũi, sát khuẩn mũi họng, nhỏ nước muối sinh lý, khẩu trang, ==giữ ấm== cho trẻ và người già."
        ]}
      ]
    },

    {
      h: "3. Nhiễm virus Corona – SARS – MERS",
      blocks: [
        { t: "list", items: [
          "Họ ==Coronaviridae==, ==4 chi: alpha, beta, gamma, delta==; gây bệnh cho động vật có vú, chim.",
          "Kích thước ==80–160 nm==; ==RNA sợi đơn, có vỏ==; từ vỏ phát ra ==vòng sáng như tán xạ mặt trời (corona)==.",
          "==Rất khó nuôi cấy== ([GT] có chủng chỉ mọc trên bệnh phẩm khí quản).",
          "Chiếm ==10–20%== bệnh do virus đường hô hấp ([GT] bệnh có hội chứng cảm lạnh)."
        ]},
        { t: "table", title: "7 chủng virus corona ở người", head: ["Nặng", "Nhẹ (hội chứng cảm lạnh)"], rows: [
          ["==SARS-CoV-1==", "HKU1"],
          ["==MERS-CoV==", "OC43 (chu kỳ dịch ==2 năm==)"],
          ["==SARS-CoV-2== (COVID-19)", "NL63"],
          ["", "229E (chu kỳ ==2–4 năm==)"]
        ]},
        { t: "list", items: [
          "[GT] Nguồn bệnh: BN; động vật như ==cầy hương==. Lây đường hô hấp. Hay gặp cuối thu – đông, đầu xuân (khi Rhino giảm). Kháng thể với 229E, OC43 trong cộng đồng 12–18%.",
          "[GT] **Lâm sàng chủng nhẹ**: ủ bệnh ~3 ngày, giống Rhino, kéo dài 6–7 ngày, ==tiết nhầy mũi nhiều hơn Rhino==; có thể viêm phổi sơ sinh, viêm hô hấp dưới ở tân binh, nặng thêm viêm phế quản mạn.",
          "[GT] **Thể ác tính**: lo lắng, vật vã, mê sảng/co giật, sốt, da xám, sợ ánh sáng, mạch nhanh, tụt HA, khó thở, ==đờm bọt hồng==, xuất huyết dưới da → tử vong do suy hô hấp, trụy mạch sau 1–3 ngày."
        ]},
        { t: "timeline", items: [
          { k: "SARS 11/2002 – 8/2003", v: "Bắt đầu từ ==Phật Sơn (Quảng Đông, Trung Quốc)==; ==> 8.000 người nhiễm, ít nhất 774 tử vong== trên thế giới; Việt Nam có ca bệnh" },
          { k: "MERS – phát hiện 4/2012", v: "Ả Rập (Saudi > 85% số ca), 21 quốc gia; đến 6/2015: 1.190 ca, 444 tử vong; Hàn Quốc 5/2015: 87 ca, 6 tử vong" },
          { k: "COVID-19 (SARS-CoV-2)", v: "Đại dịch toàn cầu" }
        ]},
        { t: "note", kind: "warn", text: "[!] **GT** ghi SARS: 792 BN, tử vong 11%, lan 28 nước (số liệu sớm). **Slide**: > 8.000 người nhiễm, ≥ 774 tử vong. ==Làm bài theo slide.==" },
        { t: "flow", title: "MERS-CoV", steps: [
          { h: "Nguồn", d: ["==Dơi → lạc đà → người=="] },
          { h: "Ủ bệnh", d: ["==2–15 ngày, trung bình 5 ngày=="] },
          { h: "Lâm sàng", d: ["Từ ==không triệu chứng → viêm phổi nặng==", "==50% viêm phổi, suy hô hấp trong tuần đầu==", "==25% triệu chứng tiêu hoá==", "Biến chứng: ==ARDS, suy thận, DIC, viêm màng ngoài tim==, sốc, tổn thương thận cấp"] },
          { h: "Xét nghiệm", d: ["==PCR: quan trọng nhất==", "Hỗ trợ: CTM, X quang phổi, đông máu, urê, creatinin, men gan"] },
          { h: "Chẩn đoán", d: ["Dịch tễ + lâm sàng + PCR"] },
          { h: "Điều trị", d: ["==Cách ly==, theo dõi, phát hiện và xử trí ==suy hô hấp cấp kịp thời==", "Nặng: ==thở oxy, thở máy, corticoid liều cao, điều trị suy đa tạng=="] }
        ]},
        { t: "list", items: [
          "[GT] **Phòng**: phát hiện sớm, ==cách ly== ca nghi (sốt, ho, mệt); chưa có vaccine cho corona kinh điển."
        ]}
      ]
    },

    {
      h: "4. COVID-19 – phân độ nặng",
      blocks: [
        { t: "table", title: "5 mức độ COVID-19", head: ["Mức độ", "Lâm sàng", "Hô hấp / CLS"], rows: [
          ["1. Không triệu chứng", "Không có triệu chứng LS", "Thở < 20 lần/phút, ==SpO₂ > 96%== khí trời"],
          ["2. Nhẹ", "Sốt, ho khan, đau họng, nghẹt mũi, mệt, đau đầu, đau cơ, ==mất vị giác, khứu giác==, tiêu chảy; tỉnh, tự phục vụ", "Thở < 20, SpO₂ > 96%; X quang bình thường hoặc tổn thương ít"],
          ["3. Trung bình", "==Viêm phổi==: khó thở, thở nhanh ==20–25 lần/phút==, ran nổ, không suy hô hấp nặng; khó thở khi gắng sức; tim nhanh, HA bình thường, tỉnh", "==SpO₂ 94–96%==; X quang/CT ==< 50%==; ==PaO₂/FiO₂ > 300=="],
          ["4. Nặng", "Viêm phổi + 1 trong: ==thở > 25 lần/phút==, khó thở nặng, co kéo cơ hô hấp phụ; tim nhanh/chậm; bứt rứt hoặc đừ", "==SpO₂ < 94%==; tổn thương ==> 50%==; ==PaO₂/FiO₂ 200–300=="],
          ["5. Nguy kịch", "Thở ==> 30 hoặc < 10 lần/phút==, suy hô hấp nặng, cần ==HFNC, CPAP, thở máy==; ý thức giảm/hôn mê; tụt HA; tiểu ít/vô niệu", "Tổn thương > 50%; ==PaO₂/FiO₂ < 200==, toan hô hấp, ==lactat > 2 mmol/L=="]
        ]}
      ]
    },

    {
      h: "5. Nhiễm virus hợp bào hô hấp (RSV)",
      blocks: [
        { t: "list", items: [
          "Họ ==Paramyxoviridae==, ==150–300 nm, có vỏ==.",
          "Khi nhân lên ==hợp nhất các tế bào lân cận thành hợp bào lớn nhiều nhân== (tên “hợp bào”).",
          "RNA chứa ==10 protein đặc hiệu==; ==protein G giúp gắn vào tế bào==, ==protein F giúp hợp nhất với tế bào==.",
          "==1 typ huyết thanh, nhiều dưới typ== ([GT] 2 dưới typ A, B)."
        ]},
        { t: "list", items: [
          { x: "**Dịch tễ**", sub: [
            "==Tác nhân chính gây bệnh hô hấp ở trẻ nhỏ==, đặc biệt ==hô hấp dưới ở trẻ sơ sinh==.",
            "Tỷ lệ mắc tới ==100% ở nhà trẻ==.",
            "Chiếm ==20–25% BN viêm phổi== và ==75% BN viêm phế quản== nằm viện ở sơ sinh, trẻ nhỏ.",
            "[GT] Tuổi hay mắc ==1–6 tháng==, nhiều nhất 2–3 tháng; lây mạnh trong gia đình (40%), lây 20–25% nhân viên khoa nhi; dịch cuối thu – đông hoặc cuối xuân, kéo dài tới 5 tháng.",
            "[GT] Trẻ lớn, người lớn thường ==tái nhiễm==; IgA trung hoà ở dịch mũi bảo vệ tốt hơn kháng thể huyết thanh."
          ]},
          "**Ủ bệnh**: ==4–6 ngày==.",
          { x: "**Lâm sàng**", sub: [
            "**Sơ sinh**: sốt nhẹ, chảy mũi, hắt hơi, ho; ==25–40% có triệu chứng hô hấp dưới== (viêm phổi, viêm phế quản).",
            "==Nặng ở trẻ suy giảm miễn dịch, tim bẩm sinh== (bệnh hô hấp bẩm sinh): ==tử vong 35–40%== ([GT] tới 37%).",
            "**Người lớn**: ==hội chứng cảm lạnh==; [GT] có thể viêm phổi ở người già có bệnh phổi mạn."
          ]},
          "**Chẩn đoán**: ==nghi ngờ khi trẻ sơ sinh khó thở, nhiều trẻ cùng mắc trong một tập thể==; xác định bằng ==phân lập virus== từ đờm, nhầy họng, nước mũi, nước rửa họng; [GT] ELISA, miễn dịch huỳnh quang.",
          { x: "**Điều trị** (hô hấp dưới)", sub: [
            "==Liệu pháp hô hấp==: thở oxy, ==chống co thắt phế quản==; NKQ, thở máy khi thiếu oxy nặng.",
            "==Phun mũi ribavirin==: hiệu quả ở một số trẻ sơ sinh (phục hồi hô hấp, cải thiện khí máu); ==chưa rõ tác dụng ở người lớn==."
          ]},
          "[GT] **Phòng**: như bệnh hô hấp khác; vaccine bất hoạt kém tác dụng; vaccine từ glycoprotein F, G, vaccine sống giảm độc lực đang nghiên cứu."
        ]}
      ]
    },

    {
      h: "6. Nhiễm virus á cúm (Parainfluenza)",
      blocks: [
        { t: "list", items: [
          "Họ ==Paramyxoviridae==, giống ==Paramyxovirus==, ==150–250 nm==; 1 sợi RNA trong ==nucleocapsid hình xoắn==, mã hoá ==8–9 protein==.",
          "Vỏ có ==2 glycoprotein==: 1 loại có ==hoạt tính đông máu (ngưng kết hồng cầu)==, 1 loại ==hợp nhất với tế bào==.",
          "[GT] Kháng nguyên chung với virus quai bị, Newcastle. Typ 1 (Sendai) phát hiện ở Nhật 1953."
        ]},
        { t: "table", title: "4 typ virus á cúm", head: ["Typ", "Đặc điểm"], rows: [
          ["**Typ 1**", "==Nguyên nhân chủ yếu hội chứng Croup ở trẻ em=="],
          ["**Typ 2**", "Tương tự nhưng ==nhẹ hơn==; viêm phế quản, viêm phổi trẻ sơ sinh"],
          ["**Typ 3**", "Gây bệnh cho trẻ ==ngay từ tháng tuổi thứ nhất== ([GT] khi còn kháng thể thụ động của mẹ); [GT] quanh năm, dịch mùa xuân"],
          ["**Typ 4**", "==Nhẹ==; [GT] ít phát hiện do khó nuôi cấy"]
        ]},
        { t: "list", items: [
          "[GT] Á cúm là virus hô hấp ==hay gặp thứ 2 ở trẻ nhỏ sau RSV==; typ 1, 2 gây bệnh mùa hè những năm lẻ; ~5% bệnh hô hấp ở người lớn.",
          "**Ủ bệnh**: ==3–6 ngày== (ngắn hơn ở trẻ nhỏ).",
          "**Trẻ nhỏ**: khởi phát ==đột ngột, sốt cao==, sổ mũi, đau rát họng, ==khàn tiếng, ho “ông ổng” và thở rít== (Croup); biến chứng viêm phế quản, viêm phổi (thở khò khè, nhanh nông, co rút cơ liên sườn).",
          "**Trẻ lớn, người lớn**: nhẹ hơn, ==ít gặp viêm hô hấp dưới==. [GT] Hồi phục ngắn 1–2 ngày.",
          "[GT] **Chẩn đoán**: sốt + viêm hô hấp, Croup ở trẻ nhỏ; phân lập virus từ dịch mũi họng; phân biệt Croup do cúm A, ==H. influenzae typ B==…",
          "[GT] **Điều trị**: triệu chứng nếu chỉ viêm hô hấp trên; ==Croup → điều trị tại bệnh viện==: thở oxy, hô hấp nhân tạo, ==corticoid liều cao==, kháng sinh phòng/điều trị bội nhiễm; ==ribavirin== cho ca nặng. Vaccine đang nghiên cứu."
        ]}
      ]
    },

    {
      h: "7. Nhiễm virus Adeno",
      blocks: [
        { t: "list", items: [
          "Họ ==Adenoviridae== ([GT] giống Mastadenovirus), ==70–80 nm==.",
          "==DNA chuỗi kép==, ==không có vỏ bọc==; capsid ==đối xứng hình khối, đa diện đều== ([GT] 20 mặt tam giác đều).",
          "==6 nhóm A–F, nhóm B hay gặp nhất== (slide khác ghi 7 nhóm A–G); ==47 typ huyết thanh==.",
          { x: "**Sức đề kháng**", sub: [
            "Nhiệt độ phòng sống ==30 ngày==; 37 °C sống ==15 ngày==.",
            "Bị huỷ bởi ==nước sôi 100 °C, tia cực tím, cloramin==; chết ở ==56 °C trong 3–5 phút==.",
            "==Ete, axeton KHÔNG diệt được== (vì không có vỏ lipid – thêm để hiểu)."
          ]},
          { x: "**Nguồn bệnh, đường lây**", sub: [
            "Tiếp xúc trực tiếp qua đường hô hấp.",
            "Gián tiếp qua đồ dùng của BN.",
            "==Qua niêm mạc khi bơi lội== (hồ bơi).",
            "Nguồn ==nước rửa nhiễm virus== từ dịch tiết mắt, mũi, ==phân== của BN."
          ]},
          "[GT] Dịch tễ: 3–5% NK hô hấp trẻ em, < 2% người lớn; typ 1, 2, 3, 5 ở trẻ em; ==typ 4, 7 (đôi khi 3, 14, 21) ở trại tân binh==; cuối thu → xuân; kháng thể đồng typ."
        ]},
        { t: "table", title: "Typ huyết thanh → bệnh cảnh", head: ["Typ", "Bệnh"], rows: [
          ["3, 4, 7, 14", "==Viêm phổi=="],
          ["3, 7 [GT]", "==Hội chứng APC==: viêm hầu họng – viêm kết mạc – sưng hạch cổ (trẻ em)"],
          ["3, 4, 7", "Sốt cao, ho, xuất tiết mũi họng, sưng đau hạch ngoại vi, ==viêm kết mạc==, ban dát sẩn toàn thân"],
          ["40, 41 (31)", "==Tiêu chảy cấp== (trẻ em; [GT] ELISA/RIA phân)"],
          ["11, 12 (slide) / 11, 21 (GT)", "==Viêm bàng quang xuất huyết=="],
          ["8, 9, 37 [GT]", "Viêm kết – giác mạc"]
        ]},
        { t: "note", kind: "warn", text: "[!] Viêm bàng quang xuất huyết: **slide** typ 11, 12; **GT** typ 11, 21. ==Làm bài theo slide== (typ 11 có ở cả hai)." },
        { t: "list", items: [
          "**Chẩn đoán**: nghi khi ==viêm hô hấp trên + sốt cao + viêm hầu họng + viêm kết mạc + viêm hạch==; xác định bằng ==nuôi cấy, phân lập virus== từ nhầy họng, đờm, nước tiểu, phân; [GT] kết hợp bổ thể, trung hoà, ELISA, RIA, HI.",
          "[GT] **Điều trị**: triệu chứng chủ yếu, ==chưa dùng thuốc kháng virus==; kháng sinh khi bội nhiễm.",
          "[GT] **Phòng**: như bệnh hô hấp khác; ==vaccine giảm độc lực typ 4, 7 dùng ở trại tân binh==."
        ]}
      ]
    }
  ],

  tam2: [
    { h: "8 nhóm, > 200 virus; > 50% bệnh cấp tính; 75% NK hô hấp cấp", d: ["Nhiều virus → 1 bệnh cảnh; 1 virus → nhiều bệnh cảnh; miễn dịch yếu, ngắn; điều trị triệu chứng."] },
    { h: "Rhino: Picornaviridae, RNA không vỏ, 33 °C, dễ bất hoạt bởi axit, 100 typ, ICAM-1", d: ["Cảm lạnh, ủ 1–4 ngày, 4–9 ngày, trẻ < 6 tuổi; MD vài tuần, không chéo; biến chứng viêm tai giữa, xoang."] },
    { h: "Corona: RNA có vỏ, vòng tán xạ, 7 chủng (3 nặng)", d: ["MERS: dơi → lạc đà → người, ủ 2–15 (TB 5) ngày, 50% viêm phổi tuần đầu, 25% tiêu hoá; PCR quan trọng nhất."] },
    { h: "COVID: SpO₂ > 96 / 94–96 / < 94; thở 20 / 25 / 30", d: ["Trung bình P/F > 300, < 50%; nặng P/F 200–300, > 50%; nguy kịch P/F < 200, lactat > 2."] },
    { h: "RSV: Paramyxoviridae, hợp bào, protein G gắn – F hợp nhất", d: ["Hô hấp dưới trẻ sơ sinh; 100% nhà trẻ; 75% viêm phế quản nằm viện; tử vong 35–40% ở tim bẩm sinh/SGMD; ribavirin phun mũi."] },
    { h: "Á cúm: typ 1 Croup (ho ông ổng, thở rít), typ 3 từ tháng đầu", d: ["Ủ 3–6 ngày; người lớn ít hô hấp dưới; Croup → nhập viện, corticoid."] },
    { h: "Adeno: DNA kép không vỏ, 47 typ, ete không diệt", d: ["Sốt + họng + kết mạc + hạch; typ 3,4,7,14 viêm phổi; 40,41 tiêu chảy; 11 viêm bàng quang XH; lây khi bơi."] }
  ],

  the: [
    { q: "Định nghĩa nhiễm virus đường hô hấp cấp?", a: "Nhóm bệnh phổ biến do virus, viêm đường hô hấp cấp kèm triệu chứng riêng đặc trưng cho từng virus." },
    { q: "Tỷ lệ trong bệnh cấp tính và NK hô hấp cấp?", a: "> 50% bệnh cấp tính; 75% bệnh nhiễm khuẩn đường hô hấp cấp." },
    { q: "Số nhóm và loại virus?", a: "8 nhóm với hơn 200 loại virus." },
    { q: "4 đặc điểm dịch tễ?", a: "Ái lực đường hô hấp, lây dễ, tỷ lệ người lành mang virus cao, miễn dịch yếu và ngắn." },
    { q: "5 hội chứng lâm sàng thường gặp?", a: "Cảm lạnh, viêm họng cấp, Croup, viêm khí – phế quản cấp, viêm phổi." },
    { q: "Điều trị chung?", a: "Hạ sốt, giảm ho, nâng cao thể trạng, nghỉ ngơi." },
    { q: "Virus Rhino – đặc điểm?", a: "Picornaviridae, 15–30 nm, RNA không vỏ, mọc tốt 33 °C ở mũi, dễ bị axit bất hoạt, 100 typ." },
    { q: "Thụ thể của Rhinovirus?", a: "ICAM-1 (phân tử kết dính nội bào)." },
    { q: "Miễn dịch sau nhiễm Rhino?", a: "Đặc hiệu typ, kém bền vài tuần, không chéo → mắc 2–3 lần/năm." },
    { q: "Lứa tuổi và mùa của Rhino?", a: "Tuổi càng nhỏ càng mắc nhiều, nhất là < 6 tuổi; quanh năm, dịch đông – xuân, thay đổi thời tiết." },
    { q: "Lâm sàng Rhino?", a: "Ủ 1–4 ngày; cảm lạnh: rát họng, chảy mũi, tắc mũi, ho; 4–9 ngày, lành tính." },
    { q: "Biến chứng Rhino?", a: "Viêm tai giữa, viêm xoang." },
    { q: "Điều trị và phòng Rhino?", a: "Triệu chứng; kháng sinh khi biến chứng; không cần kháng virus; phun interferon." },
    { q: "Virus Corona – đặc điểm?", a: "Coronaviridae, 4 chi α β γ δ, 80–160 nm, RNA đơn có vỏ, vòng tán xạ, rất khó nuôi cấy." },
    { q: "3 chủng corona gây bệnh nặng?", a: "SARS-CoV-1, MERS-CoV, SARS-CoV-2." },
    { q: "4 chủng corona gây cảm lạnh?", a: "HKU1, OC43 (chu kỳ 2 năm), NL63, 229E (2–4 năm)." },
    { q: "Dịch SARS?", a: "11/2002–8/2003, từ Phật Sơn (Trung Quốc); > 8.000 nhiễm, ≥ 774 tử vong." },
    { q: "Nguồn MERS-CoV?", a: "Dơi → lạc đà → người; dịch 2012 Ả Rập, 21 quốc gia." },
    { q: "Ủ bệnh MERS?", a: "2–15 ngày, trung bình 5 ngày." },
    { q: "Lâm sàng MERS?", a: "50% viêm phổi, suy hô hấp tuần đầu; 25% tiêu hoá; sốc, viêm màng ngoài tim, DIC, tổn thương thận cấp." },
    { q: "Xét nghiệm quan trọng nhất MERS?", a: "PCR." },
    { q: "Điều trị MERS/SARS nặng?", a: "Cách ly; thở oxy, thở máy, corticoid liều cao, điều trị suy đa tạng." },
    { q: "COVID mức trung bình?", a: "Viêm phổi, thở 20–25, SpO₂ 94–96%, tổn thương < 50%, PaO₂/FiO₂ > 300." },
    { q: "COVID mức nặng?", a: "Viêm phổi + thở > 25 hoặc co kéo hoặc SpO₂ < 94%; tổn thương > 50%; P/F 200–300." },
    { q: "COVID mức nguy kịch?", a: "Thở > 30 hoặc < 10, cần HFNC/CPAP/thở máy, hôn mê, tụt HA, vô niệu; P/F < 200, lactat > 2." },
    { q: "RSV – đặc điểm virus?", a: "Paramyxoviridae, 150–300 nm, có vỏ, tạo hợp bào nhiều nhân, 10 protein; G gắn, F hợp nhất; 1 typ nhiều dưới typ." },
    { q: "Dịch tễ RSV?", a: "Tác nhân chính hô hấp dưới trẻ sơ sinh; 100% nhà trẻ; 20–25% viêm phổi, 75% viêm phế quản nằm viện ở trẻ nhỏ." },
    { q: "Lâm sàng RSV?", a: "Ủ 4–6 ngày; sơ sinh 25–40% hô hấp dưới; nặng ở tim bẩm sinh/SGMD (tử vong 35–40%); người lớn cảm lạnh." },
    { q: "Khi nào nghi RSV?", a: "Trẻ sơ sinh khó thở, nhiều trẻ cùng mắc trong một tập thể." },
    { q: "Điều trị RSV?", a: "Thở oxy, chống co thắt phế quản, NKQ/thở máy; phun mũi ribavirin (hiệu quả ở trẻ sơ sinh)." },
    { q: "Virus á cúm – đặc điểm?", a: "Paramyxoviridae, Paramyxovirus, 150–250 nm, nucleocapsid xoắn, 8–9 protein; 2 glycoprotein (đông máu, hợp nhất)." },
    { q: "Á cúm typ nào gây Croup?", a: "Typ 1 chủ yếu; typ 2 tương tự nhưng nhẹ hơn." },
    { q: "Á cúm typ 3?", a: "Gây bệnh trẻ ngay từ tháng tuổi đầu tiên." },
    { q: "Lâm sàng á cúm ở trẻ nhỏ?", a: "Ủ 3–6 ngày; đột ngột sốt cao, sổ mũi, rát họng, khàn tiếng, ho ông ổng, thở rít." },
    { q: "Virus Adeno – đặc điểm?", a: "Adenoviridae, 70–80 nm, DNA kép, không vỏ, capsid đa diện; 6 nhóm A–F (B hay gặp), 47 typ." },
    { q: "Sức đề kháng Adenovirus?", a: "Phòng 30 ngày, 37 °C 15 ngày; chết bởi sôi, UV, cloramin, 56 °C 3–5 phút; ete, axeton không diệt." },
    { q: "Đường lây Adenovirus?", a: "Hô hấp trực tiếp; đồ dùng; niêm mạc khi bơi; nước nhiễm dịch mắt, mũi, phân." },
    { q: "Adeno typ gây viêm phổi?", a: "3, 4, 7, 14." },
    { q: "Adeno typ gây tiêu chảy cấp?", a: "40, 41 (31)." },
    { q: "Adeno typ gây viêm bàng quang xuất huyết?", a: "11, 12 (slide); GT: 11, 21." },
    { q: "Khi nào nghi nhiễm Adenovirus?", a: "Viêm hô hấp trên + sốt cao + viêm hầu họng + viêm kết mạc + viêm hạch." },
    { q: "Vaccine Adeno? [GT]", a: "Vaccine giảm độc lực typ 4, 7 dùng ở trại tân binh." }
  ],

  tn: [
    { c: "Bé trai 4 tuổi, mùa đông xuân, sau đợt trời trở lạnh: hắt hơi, chảy nước mũi trong nhiều, rát họng, sốt nhẹ, niêm mạc mũi sưng đỏ. Phổi trong. Mẹ kể bé bị như vậy 3 lần trong năm nay.",
      q: "Tác nhân nghĩ nhiều nhất và lý do mắc lại nhiều lần?",
      o: [
        "Rhinovirus: ~100 typ, miễn dịch đặc hiệu typ chỉ vài tuần, không có MD chéo",
        "RSV: chỉ có 1 typ huyết thanh nhưng miễn dịch rất ngắn nên trẻ mắc lại liên tục",
        "Adenovirus: DNA chuỗi kép không vỏ nên bền ngoài môi trường, lây lại nhiều lần",
        "Virus á cúm typ 1: luôn gây Croup ở trẻ nhỏ và tái phát mỗi khi trời trở lạnh"
      ], a: 0,
      g: "Rhino: cảm lạnh, trẻ < 6 tuổi, đông – xuân, thay đổi thời tiết; ~100 typ, miễn dịch kém bền vài tuần, không chéo → mắc 2–3 lần/năm." },

    { c: "Sinh viên thắc mắc vì sao Rhinovirus gây bệnh chủ yếu ở mũi họng mà hiếm khi gây bệnh đường tiêu hoá dù BN nuốt nhiều dịch tiết.",
      q: "Giải thích đúng?",
      o: [
        "Virus dễ bị axit bất hoạt (dịch vị diệt được), mọc tốt ở 33 °C trong mũi",
        "Virus có vỏ lipid dày nên bị dịch mật phá huỷ ngay khi xuống tới tá tràng",
        "Virus chỉ gắn được thụ thể CD4 ở niêm mạc mũi, ruột không có thụ thể này",
        "Virus là DNA chuỗi kép nên chỉ nhân lên được ở nhiệt độ thấp trên 20 °C"
      ], a: 0,
      g: "Rhino: Picornaviridae, RNA không vỏ, dễ bị axit bất hoạt (dịch dạ dày diệt được), phát triển tốt 33 °C trong xoang mũi, xâm nhập qua ICAM-1." },

    { c: "Bé 3 tuổi cảm lạnh 5 ngày, nay sốt lại, quấy khóc, kéo tai phải, màng nhĩ đỏ phồng.",
      q: "Xử trí phù hợp?",
      o: [
        "Biến chứng viêm tai giữa: dùng kháng sinh, không cần thuốc kháng virus",
        "Nhiễm Rhino tiến triển: dùng ribavirin phun mũi để diệt virus tại chỗ",
        "Bệnh lành tính tự khỏi: chỉ phun interferon, không cần dùng kháng sinh",
        "Nghi Croup do á cúm: nhập viện, corticoid liều cao và thở oxy ngay"
      ], a: 0,
      g: "Rhino: biến chứng viêm tai giữa, viêm xoang → kháng sinh; không cần thuốc kháng virus. Interferon là biện pháp phòng." },

    { c: "Bé gái 2 tháng tuổi đi nhà trẻ, sốt nhẹ, chảy mũi, ho, sau đó thở nhanh, khò khè, rút lõm lồng ngực, SpO₂ 90%. Trong lớp nhiều trẻ cùng bị tương tự.",
      q: "Tác nhân nghĩ đến và điều trị phù hợp?",
      o: [
        "RSV: thở oxy, chống co thắt phế quản, có thể phun ribavirin ở trẻ sơ sinh",
        "Rhinovirus: chỉ điều trị triệu chứng tại nhà vì bệnh lành tính, tự khỏi",
        "Adenovirus: dùng ngay thuốc kháng virus đặc hiệu tiêm tĩnh mạch liều cao",
        "Coronavirus 229E: cách ly và corticoid liều cao như phác đồ điều trị SARS"
      ], a: 0,
      g: "RSV: tác nhân chính hô hấp dưới trẻ sơ sinh, 100% nhà trẻ; nghi khi trẻ sơ sinh khó thở, nhiều trẻ cùng mắc. Điều trị: oxy, chống co thắt, thở máy khi cần; ribavirin phun mũi." },

    { c: "Bé 3 tháng tuổi có tứ chứng Fallot, nhiễm RSV, diễn tiến viêm phổi nặng. Gia đình hỏi tiên lượng.",
      q: "Thông tin đúng theo bài?",
      o: [
        "Rất nặng: trẻ tim bẩm sinh/suy giảm miễn dịch nhiễm RSV tử vong 35–40%",
        "Nhẹ: RSV ở trẻ sơ sinh chỉ gây cảm lạnh, hiếm khi xuống hô hấp dưới",
        "Trung bình: tử vong dưới 1% vì ribavirin đã chứng minh hiệu quả rõ rệt",
        "Không đổi: bệnh tim bẩm sinh không ảnh hưởng đến diễn tiến nhiễm RSV"
      ], a: 0,
      g: "RSV ở sơ sinh: 25–40% có triệu chứng hô hấp dưới; nặng ở trẻ SGMD, tim bẩm sinh — tử vong 35–40% (GT: tới 37%)." },

    { c: "Sinh viên giải thích tên gọi “virus hợp bào hô hấp” và cơ chế xâm nhập của virus.",
      q: "Phát biểu đúng?",
      o: [
        "Virus hợp nhất tế bào lân cận thành hợp bào; G gắn, F hợp nhất",
        "Virus không có vỏ nên gắn trực tiếp vào ICAM-1 rồi gây ly giải tế bào",
        "Virus có DNA kép; protein F giúp gắn còn G giúp nhân lên trong nhân",
        "Virus gây hợp nhất hồng cầu nhờ hoạt tính đông máu của protein G"
      ], a: 0,
      g: "RSV (Paramyxoviridae, có vỏ): khi nhân lên hợp nhất tế bào lân cận thành hợp bào nhiều nhân; protein G gắn vào tế bào, protein F hợp nhất với tế bào." },

    { c: "Bé trai 18 tháng sốt cao đột ngột, sổ mũi, khàn tiếng, ho “ông ổng” như chó sủa, thở rít thì hít vào, co kéo hõm ức. Mùa hè.",
      q: "Tác nhân và xử trí phù hợp nhất?",
      o: [
        "Á cúm typ 1 gây Croup: nhập viện, thở oxy, corticoid, theo dõi",
        "Rhinovirus gây cảm lạnh: điều trị tại nhà, nhỏ nước muối và hạ sốt",
        "RSV gây viêm tiểu phế quản: chỉ cần phun interferon dự phòng tại nhà",
        "Adenovirus typ 40: bù nước điện giải đường uống vì tiêu chảy là chính"
      ], a: 0,
      g: "Á cúm typ 1: nguyên nhân chủ yếu Croup (ho ông ổng, thở rít, khàn tiếng); Croup cần điều trị tại bệnh viện: oxy, hô hấp hỗ trợ, corticoid liều cao, ribavirin ca nặng." },

    { c: "Trẻ 3 tuần tuổi, mẹ khỏe mạnh, sốt nhẹ, ho, thở khò khè; phân lập được virus á cúm.",
      q: "Typ á cúm phù hợp nhất?",
      o: [
        "Typ 3: có thể gây bệnh ngay từ tháng tuổi thứ nhất, dù còn kháng thể mẹ",
        "Typ 1: chỉ gây bệnh ở trẻ lớn trên 5 tuổi với hội chứng cảm lạnh nhẹ",
        "Typ 4: là typ gây bệnh nặng nhất và hay gặp nhất ở trẻ sơ sinh nhỏ",
        "Typ 2: không bao giờ gây bệnh ở trẻ dưới 1 tuổi vì kháng thể của mẹ"
      ], a: 0,
      g: "Á cúm typ 3 gây bệnh trẻ ngay từ tháng tuổi đầu tiên, khi vẫn còn kháng thể thụ động của mẹ. Typ 4 nhẹ; typ 1 chủ yếu gây Croup." },

    { c: "Đợt dịch ở trường mẫu giáo sau buổi bơi tập thể: nhiều trẻ sốt cao, đau họng, đỏ mắt hai bên, hạch cổ sưng đau.",
      q: "Tác nhân và đường lây nghĩ đến?",
      o: [
        "Adenovirus (họng – kết mạc – hạch), lây qua niêm mạc lúc đi bơi lội",
        "Rhinovirus, lây qua đồ dùng vì virus bền vững ở môi trường bên ngoài",
        "RSV, lây qua đường máu do trẻ trầy xước da khi bơi cùng nhau ở hồ",
        "Coronavirus OC43, lây qua đường tiêu hoá do nuốt phải nước hồ bơi"
      ], a: 0,
      g: "Adeno: sốt cao, viêm hầu họng, viêm kết mạc, viêm hạch (APC typ 3, 7); lây qua niêm mạc khi bơi, nước nhiễm dịch mắt, mũi, phân." },

    { c: "Khoa nhi muốn khử khuẩn đồ chơi sau một ca nhiễm Adenovirus; điều dưỡng đề nghị lau cồn ete.",
      q: "Biện pháp phù hợp hơn?",
      o: [
        "Đun sôi, cloramin hoặc tia cực tím; ete, axeton không diệt được virus",
        "Lau ete là đủ vì Adenovirus có vỏ lipid nên bị dung môi hữu cơ phá huỷ",
        "Để đồ chơi ở nhiệt độ phòng 24 giờ vì virus tự chết nhanh ngoài môi trường",
        "Ngâm nước ấm 37 °C trong 1 giờ vì virus không chịu được thân nhiệt người"
      ], a: 0,
      g: "Adeno không có vỏ: sống 30 ngày ở nhiệt độ phòng, 15 ngày ở 37 °C; bị huỷ bởi nước sôi, UV, cloramin, 56 °C 3–5 phút; ete, axeton không diệt." },

    { c: "Trẻ 8 tuổi sau ghép tuỷ, tiểu máu đại thể, tiểu buốt, cấy nước tiểu vi khuẩn âm tính; PCR nước tiểu dương tính Adenovirus.",
      q: "Typ huyết thanh liên quan theo slide?",
      o: [
        "Typ 11, 12 – gây viêm bàng quang xuất huyết",
        "Typ 40, 41 – gây viêm bàng quang xuất huyết",
        "Typ 3, 4, 7, 14 – gây viêm bàng quang xuất huyết",
        "Typ 8, 9, 37 – gây viêm bàng quang xuất huyết"
      ], a: 0,
      g: "Slide: typ 3, 4, 7, 14 viêm phổi; 40, 41, 31 tiêu chảy cấp; 11, 12 viêm bàng quang xuất huyết (GT: 11, 21). 8, 9, 37: viêm kết – giác mạc." },

    { c: "Đơn vị huấn luyện tân binh xảy ra dịch viêm đường hô hấp cấp, nhiều người sốt cao, ho, viêm kết mạc, một số viêm phổi.",
      q: "Tác nhân và biện pháp phòng đặc hiệu đã được dùng?",
      o: [
        "Adenovirus typ 4, 7: vaccine giảm độc lực typ 4, 7 dùng ở trại tân binh",
        "Rhinovirus: vaccine đa typ đã dùng thường quy cho mọi trại tân binh",
        "RSV: vaccine bất hoạt toàn thể virus có hiệu quả bảo vệ rất tốt",
        "Á cúm typ 4: vaccine sống giảm độc lực dùng rộng rãi cho người lớn"
      ], a: 0,
      g: "Adeno typ 4, 7 (đôi khi 3, 14, 21) gặp ở trại tân binh; vaccine giảm độc lực typ 4, 7 đã dùng. Vaccine RSV bất hoạt kém tác dụng; Rhino vaccine còn cân nhắc." },

    { c: "Nam 45 tuổi vừa đi làm việc ở Ả Rập Xê Út về 6 ngày, có tiếp xúc lạc đà. Sốt, ho, khó thở tăng nhanh, tiêu chảy; X quang viêm phổi 2 bên.",
      q: "Chẩn đoán cần nghĩ tới và xét nghiệm quan trọng nhất?",
      o: [
        "MERS-CoV (dơi → lạc đà → người, ủ bệnh trung bình 5 ngày) – xét nghiệm PCR",
        "Rhinovirus (cảm lạnh lành tính, ủ 1–4 ngày) – nuôi cấy dịch mũi họng",
        "Adenovirus typ 40 (tiêu chảy cấp ở trẻ) – ELISA tìm virus trong phân",
        "RSV (viêm tiểu phế quản sơ sinh) – miễn dịch huỳnh quang dịch rửa họng"
      ], a: 0,
      g: "MERS: dơi → lạc đà → người, Ả Rập 2012; ủ 2–15 (TB 5) ngày; 50% viêm phổi, suy hô hấp tuần đầu, 25% tiêu hoá. Chẩn đoán: dịch tễ + LS + PCR (quan trọng nhất)." },

    { c: "BN MERS-CoV ngày 7 tiến triển ARDS, giảm tiểu cầu, PT kéo dài, creatinin tăng, tụt HA.",
      q: "Hướng điều trị theo bài?",
      o: [
        "Cách ly, thở oxy hoặc thở máy, corticoid liều cao, điều trị suy đa tạng",
        "Ribavirin phun mũi đơn thuần vì đã chứng minh hiệu quả với corona",
        "Phun interferon và điều trị triệu chứng tại nhà như cảm lạnh thông thường",
        "Vaccine MERS khẩn cấp để tạo miễn dịch nhanh cho chính bệnh nhân"
      ], a: 0,
      g: "MERS/SARS: cách ly, theo dõi, xử trí suy hô hấp kịp thời; nặng: thở oxy, hô hấp nhân tạo, corticoid liều cao, điều trị suy đa tạng. Biến chứng: ARDS, suy thận, DIC, viêm màng ngoài tim." },

    { c: "BN COVID-19: sốt, ho, khó thở khi gắng sức, nhịp thở 23 lần/phút, ran nổ đáy phổi, SpO₂ 95% khí trời, tỉnh. CT ngực tổn thương 30%, PaO₂/FiO₂ 320.",
      q: "Phân độ nặng?",
      o: [
        "Trung bình: viêm phổi, thở 20–25, SpO₂ 94–96%, tổn thương < 50%",
        "Nhẹ: chỉ có triệu chứng không đặc hiệu, SpO₂ > 96%, phổi bình thường",
        "Nặng: viêm phổi kèm SpO₂ < 94% hoặc thở > 25, tổn thương trên 50%",
        "Nguy kịch: thở > 30, cần thở máy, PaO₂/FiO₂ < 200, lactat > 2 mmol/L"
      ], a: 0,
      g: "COVID trung bình: viêm phổi, thở 20–25, SpO₂ 94–96%, tổn thương < 50%, P/F > 300. Nặng: thở > 25 hoặc SpO₂ < 94%, > 50%, P/F 200–300." },

    { c: "BN COVID-19: thở 34 lần/phút, phải thở oxy dòng cao HFNC, lơ mơ, HA 85/50 mmHg, tiểu ít. Khí máu PaO₂/FiO₂ 150, lactat 3,2 mmol/L.",
      q: "Phân độ?",
      o: [
        "Nguy kịch: thở > 30, cần HFNC, rối loạn ý thức, tụt HA, P/F < 200",
        "Nặng: thở trên 25, SpO₂ < 94%, tổn thương phổi > 50%, P/F 200–300",
        "Trung bình: viêm phổi, thở 20–25 lần/phút, SpO₂ 94–96%, P/F > 300",
        "Nhẹ: ho, sốt, mất khứu giác, SpO₂ > 96%, tỉnh, tự phục vụ được"
      ], a: 0,
      g: "Nguy kịch: thở > 30 hoặc < 10, suy hô hấp nặng cần HFNC/CPAP/thở máy, ý thức giảm, tụt HA, vô niệu; P/F < 200, toan hô hấp, lactat > 2." },

    { c: "Một chủng coronavirus gây cảm lạnh nhẹ được ghi nhận gây dịch theo chu kỳ khoảng 2 năm/lần tại một cộng đồng.",
      q: "Chủng phù hợp?",
      o: [
        "OC43 – chủng nhẹ, chu kỳ dịch khoảng 2 năm",
        "229E – chủng nặng, chu kỳ dịch khoảng 2 năm",
        "MERS-CoV – chủng nhẹ, chu kỳ dịch khoảng 2 năm",
        "SARS-CoV-1 – chủng nhẹ, chu kỳ dịch mỗi năm"
      ], a: 0,
      g: "7 chủng: nặng – SARS-CoV-1, MERS-CoV, SARS-CoV-2; nhẹ (cảm lạnh) – HKU1, OC43 (chu kỳ 2 năm), NL63, 229E (2–4 năm)." },

    { c: "Một BN nhập viện với hội chứng cảm lạnh; xét nghiệm có thể phát hiện Rhino, Corona, Adeno hay RSV. Ngược lại, cùng một Adenovirus có thể gây viêm họng, viêm kết mạc, viêm phổi hoặc tiêu chảy.",
      q: "Hệ quả quan trọng nhất cho chẩn đoán xác định?",
      o: [
        "Phải dựa vào phân lập virus và phản ứng huyết thanh, không chỉ dựa lâm sàng",
        "Có thể chẩn đoán xác định chỉ bằng hội chứng lâm sàng vì mỗi virus một bệnh cảnh",
        "Chỉ cần dựa vào mùa bệnh và lứa tuổi vì mỗi virus gây bệnh một mùa duy nhất",
        "Chỉ cần công thức máu vì mỗi virus có một kiểu thay đổi bạch cầu đặc trưng"
      ], a: 0,
      g: "Nhiều virus → 1 bệnh cảnh, 1 virus → nhiều biểu hiện. Chẩn đoán xác định mầm bệnh phải dựa vào phân lập virus và phản ứng huyết thanh." },

    { c: "Bà mẹ hỏi bác sĩ vì sao các bệnh virus hô hấp lan nhanh trong nhà trẻ và con bà mắc đi mắc lại nhiều lần mỗi năm.",
      q: "Giải thích bao quát nhất?",
      o: [
        "Ái lực hô hấp, lây dễ, nhiều người lành mang virus, miễn dịch yếu và ngắn",
        "Chỉ có một loại virus duy nhất nhưng trẻ không tạo được kháng thể với virus",
        "Virus lây qua đường máu nên mọi trẻ dùng chung đồ ăn đều mắc bệnh liên tục",
        "Trẻ thiếu kháng sinh dự phòng nên virus phát triển mạnh mỗi khi trời lạnh"
      ], a: 0,
      g: "4 đặc điểm: ái lực đường hô hấp, lây lan dễ, tỷ lệ người lành mang virus cao, miễn dịch yếu và ngắn; 8 nhóm > 200 loại virus." }
  ]
});
