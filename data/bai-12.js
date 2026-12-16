/* ============================================================
   BÀI 12 – BỆNH TẢ (giáo trình: Bài 13)
   Nguồn chính: slide BS. Đoàn Thị Mỹ Duyên (48 slide)
   Bổ sung: Giáo trình Truyền nhiễm ĐH KTYD Đà Nẵng 2020, tr. 82–89
   Ký hiệu trong chữ:  [GT] = ý lấy từ giáo trình (slide không có)
                       [!]  = slide và giáo trình ghi khác nhau / cần lưu ý
                       **đậm**   ==tô vàng (ý hay thi)==
   ============================================================ */
addLesson({
  id: "bai-12",
  so: 12,
  ten: "Bệnh tả",
  nguon: "Slide (48 slide) + Giáo trình tr. 82–89",
  mucTieu: [
    "Trình bày nguyên nhân, đường lây, triệu chứng lâm sàng và biến chứng của bệnh tả.",
    "Trình bày chẩn đoán và chẩn đoán phân biệt bệnh tả.",
    "Trình bày điều trị và phương pháp phòng bệnh tả."
  ],

  /* ---------------------------------------------------------- */
  phan: [
    {
      h: "1. Đại cương",
      blocks: [
        { t: "list", items: [
          "Bệnh truyền nhiễm **cấp tính** do **phẩy khuẩn tả (Vibrio cholerae)** gây ra.",
          "Lây truyền qua **đường tiêu hoá**.",
          "Lâm sàng: **tiêu chảy và nôn nhiều lần**.",
          "Được xếp vào loại bệnh ==“tối nguy hiểm”== [GT]."
        ]},
        { t: "flow", title: "Hậu quả nếu không điều trị kịp thời", steps: [
          { h: "Tiêu chảy + nôn nhiều lần" },
          { h: "Mất nước – điện giải" },
          { h: "Truỵ tim mạch, suy kiệt" },
          { h: "Tử vong" }
        ]},
        { t: "list", items: [
          "WHO 2017: **1,2 triệu ca** tả ghi nhận từ **34 quốc gia**, gây **140.000 ca tử vong**."
        ]}
      ]
    },

    {
      h: "2. Lịch sử",
      blocks: [
        { t: "timeline", items: [
          { k: "1817", v: "**Thomas Sydenham** mô tả tả khác với các bệnh tiêu chảy khác." },
          { k: "1849", v: "**John Snow** phát hiện **phương thức lây truyền** bệnh tả (tại London [GT])." },
          { k: "1854", v: "**Filippo Pacini** (slide/GT ghi “Pacili”) tìm ra và đặt tên **Vibrio cholerae** – thấy trong phân BN ở vụ dịch tại Italia [GT]." },
          { k: "1883", v: "**Robert Koch** phân lập được V. cholerae." },
          { k: "1992", v: "V. cholerae **O139** gây dịch ở Madras, vịnh Bengal (Ấn Độ) → lan Pakistan, Nepal, Myanmar, Thái Lan, tây Trung Quốc, Malaysia… Một số người coi là **đại dịch thứ 8** [GT]." }
        ]},
        { t: "table", title: "7 đại dịch tả (slide)", head: ["Đại dịch", "Thời gian", "Khởi nguồn → lan tới"], rows: [
          ["1", "1817–1824", "Ấn Độ → Đông Nam Á, Trung Á, Trung Đông, châu Âu, Đông Phi (theo đường thương mại)"],
          ["2", "1827–1849", "Ấn Độ → Nga, Phần Lan, Ba Lan, Anh, Ireland, Bắc Mỹ, Mỹ Latin"],
          ["3", "1852–1859", "Ấn Độ → châu Á, châu Âu, Bắc Mỹ, châu Phi"],
          ["4", "1863–1879", "Ấn Độ → Trung Đông, châu Âu, châu Phi, Nga, Bắc Mỹ"],
          ["5", "1881–1896", "Ấn Độ → châu Á, châu Phi, Nam Mỹ, châu Âu"],
          ["6", "1899–1923", "Ấn Độ → Trung Đông, Bắc Phi, Nga, châu Âu"],
          ["7", "1961 → nay", "==Indonesia== → châu Á, Trung Đông, châu Phi, Italia; sau đó Nhật, Trung–Nam Mỹ, châu Phi, gần đây Haiti, Yemen"]
        ]},
        { t: "note", kind: "tip", text: "Mẹo: **6 đại dịch đầu đều khởi từ Ấn Độ, do O1 cổ điển (classica)** [GT]; **đại dịch 7 khởi từ Indonesia, do biotype Eltor** [GT]." }
      ]
    },

    {
      h: "3. Tác nhân gây bệnh – Vibrio cholerae",
      blocks: [
        { t: "tree", root: "Đặc điểm vi khuẩn", kids: [
          { h: "Hình thái", d: [
            "Hình **dấu phẩy**, **Gram (−)**",
            "Slide ghi: họ Enterobacteriaceae, dòng Vibrio [!]",
            "Kích thước 1–3 µm × 0,5–0,8 µm",
            "Không sinh nha bào [GT]"
          ]},
          { h: "Sinh hoá – di động", d: [
            "**Di động nhanh** (nhờ lông [GT])",
            "Sinh **oxidase**",
            "Lên men **glucose, sucrose, mannitol**"
          ]},
          { h: "Môi trường", d: [
            "Phát triển tốt ở **môi trường kiềm pH 9–10** (GT: pH > 7)",
            "Hiện diện dạng **không gây bệnh** trong nước mặn/nước lợ cửa sông, ven biển",
            "Số lượng & độc lực VK **thay đổi theo nhiệt độ** môi trường"
          ]},
          { h: "Sức sống", d: [
            "Môi trường thích hợp (nước, thức ăn, hải sản: cá, cua, sò; nhiệt độ lạnh [GT]): sống **vài ngày → 2–3 tuần**",
            "Dễ bị diệt bởi **80 °C/5 phút**, hoá chất thông thường, **môi trường acid**"
          ]},
          { h: "Liều gây bệnh", d: [
            "Cần nhiễm số lượng lớn: **10³–10⁶ VK**",
            "Chỉ cần **10²–10⁴** nếu **nuốt cùng thức ăn** (thức ăn trung hoà acid dạ dày)"
          ]}
        ]},
        { t: "tree", root: "Phân loại (~140 type huyết thanh)", kids: [
          { h: "V. cholerae O1", d: [
            "**Biotype cổ điển (Classic)**: gây bệnh trước 1905; nay chỉ còn ở **Bangladesh**; chia 3 serotype ==INABA, OGAWA, HIKOJIMA==",
            "**Biotype Eltor**: tồn tại tốt hơn ở môi trường tự nhiên, gây dịch **lan xa hơn**, ==80% nhiễm trùng không triệu chứng=="
          ]},
          { h: "V. cholerae non-O1", d: [
            "Trong đó chỉ **O139** gây bệnh",
            "O139: **chỉ có sinh type Eltor**, **không có serotype**",
            "O139 có thể gây bệnh **ngoài đường tiêu hoá**: nhiễm trùng vết thương, ở tai, nhiễm trùng huyết"
          ]}
        ]},
        { t: "note", kind: "key", text: "==Chỉ 2 nhóm huyết thanh gây bệnh tả: O1 và O139.==" },
        { t: "note", kind: "warn", text: "[!] Slide ghi “họ Enterobacteriaceae”; theo phân loại vi sinh hiện hành V. cholerae thuộc **họ Vibrionaceae**. Khi làm bài, theo đáp án của bộ môn." }
      ]
    },

    {
      h: "4. Độc tố tả (Cholera toxin – CTx)",
      blocks: [
        { t: "list", items: [
          "Bản chất **protein**, trọng lượng phân tử **84.000** (slide ghi “84.000 kDa” – thực tế ≈ 84 kDa [!]).",
          "Cấu tạo: **1 tiểu đơn vị A** ở trung tâm + **5 tiểu đơn vị B** xung quanh (A gồm A1 + A2).",
          "Độc tố vào tế bào niêm mạc ruột khoảng **10 phút** sau thì kích hoạt [GT]."
        ]},
        { t: "flow", title: "CƠ CHẾ GÂY TIÊU CHẢY (sơ đồ slide)", steps: [
          { h: "V. cholerae tiết độc tố tả ở ruột non" },
          { h: "Tiểu đơn vị B gắn thụ thể ganglioside GM1", d: ["trên màng tế bào biểu mô ruột"] },
          { h: "Độc tố vào tế bào (nhập bào ngược dòng)", d: ["A tách thành A1 và A2", "A1 là phần hoạt động"] },
          { h: "A1 hoạt hoá Gsα → tăng hoạt adenylate cyclase (AC)", d: ["Thêm để hiểu: A1 ADP-ribosyl hoá Gsα, giữ Gs luôn ở trạng thái hoạt hoá"] },
          { h: "↑↑ cAMP trong tế bào" },
          { h: "cAMP mở kênh CFTR → tiết Cl⁻ ra lòng ruột", d: ["kéo theo Na⁺, H₂O, K⁺, HCO₃⁻", "“mất chất dinh dưỡng của tế bào”"] },
          { h: "Lượng dịch tiết > khả năng tái hấp thu → TIÊU CHẢY" }
        ], note: "Trên sơ đồ slide: Enkephalin gắn thụ thể → hoạt hoá Gi → ức chế AC (ngược chiều với Gs)." },
        { t: "table", title: "Độc tố tác động lên 3 loại tế bào ruột non", head: ["Tế bào", "Bị ảnh hưởng?", "Hậu quả"], rows: [
          ["**Crypt (hang)**", "Có", "**Tăng thải điện giải và nước dữ dội**"],
          ["**Goblet (tiết nhầy)**", "Có", "Tăng tiết chất nhầy → lâm sàng thấy ==các hạt lợn cợn trắng== trong phân"],
          ["**Villus (nhung mao)**", "==KHÔNG==", "Khả năng hấp thu nước – điện giải **vẫn nguyên vẹn** [GT] → cơ sở để **bù dịch đường uống (ORS)**"]
        ]},
        { t: "list", items: [
          "Dịch tiết vào lòng ruột non **gần đẳng trương** so với huyết tương.",
          "Thành phần [GT]: Na⁺, K⁺, Cl⁻, nước; **không có hồng cầu, bạch cầu**; protein < 200 mg%."
        ]}
      ]
    },

    {
      h: "5. Dịch tễ học",
      blocks: [
        { t: "tree", root: "Nguồn bệnh", kids: [
          { h: "Chủ yếu", d: [
            "**Người đang mắc bệnh** là nguồn bệnh chính: thể điển hình, thể không điển hình, đang thời kỳ hồi phục",
            "Người mang khuẩn không triệu chứng [GT]"
          ]},
          { h: "Rất hiếm", d: ["Mang trùng **mạn tính trong túi mật**"] },
          { h: "Không có", d: ["V. cholerae **không gây bệnh cho súc vật**, **không có mang trùng ở súc vật**"] },
          { h: "Duy trì giữa các vụ dịch", d: ["VK **không có độc lực** tồn tại trong **môi trường nước tự nhiên**"] }
        ]},
        { t: "flow", title: "Đường lây – sơ đồ “F” (Kawata 1978, slide)", steps: [
          { h: "Phân người bệnh (Faeces)" },
          { h: "HÀNG RÀO SƠ CẤP (PB)", d: ["Chặn phân ngay từ đầu: xử lý phân, chất thải; rửa tay sau đi vệ sinh"] },
          { h: "4 “F”: Fluids (nước) · Fingers (tay) · Flies (ruồi) · Fields (đất, ruộng)" },
          { h: "HÀNG RÀO THỨ CẤP (SB)", d: ["Chặn trước khi vào thức ăn/miệng: xử lý nước, rửa tay trước khi ăn, vệ sinh thực phẩm, diệt ruồi"] },
          { h: "Food (thức ăn) → Người mới (New host)" }
        ]},
        { t: "list", title: "Đường lây theo giáo trình [GT]", items: [
          { x: "**Trực tiếp**: tiếp xúc trực tiếp BN, tay bị nhiễm bẩn chất nôn hoặc phân." },
          { x: "**Gián tiếp**: nguồn nước, thực phẩm, rau quả, dụng cụ ăn uống bị ô nhiễm; qua ruồi, nhặng, chuột, gián → có thể phát thành dịch." }
        ]},
        { t: "tree", root: "Khối cảm thụ", kids: [
          { h: "Vùng KHÔNG có dịch", d: ["Người lớn và trẻ em **cảm thụ ngang nhau**"] },
          { h: "Vùng dịch LƯU HÀNH", d: [
            "Người lớn **ít mắc**",
            "Trẻ **2–9 tuổi** cảm thụ nhiều hơn",
            "Trẻ **< 2 tuổi bú mẹ** được bảo vệ nhờ miễn dịch từ sữa mẹ"
          ]},
          { h: "Cảm thụ nhiều hơn", d: [
            "**Giảm acid dạ dày**: do thuốc, cắt dạ dày, viêm dạ dày mạn",
            "Thiếu miễn dịch mắc phải"
          ]},
          { h: "Bệnh cảnh nặng hơn", d: ["Người **nhóm máu O** nhiễm biotype **Eltor hay O139**"] }
        ]}
      ]
    },

    {
      h: "6. Sinh bệnh học",
      blocks: [
        { t: "flow", title: "3 GIAI ĐOẠN GÂY BỆNH", steps: [
          { h: "① Vượt hàng rào dịch vị", d: [
            "Phần lớn VK bị diệt ở dạ dày do **pH acid**",
            "Chỉ một phần rất nhỏ sống sót",
            "Thức ăn **trung hoà tạm thời acid** → giúp VK vượt qua [GT]"
          ]},
          { h: "② Sinh sản ở tá tràng – ruột non", d: [
            "Tá tràng kiềm → thích hợp; sau **7 giờ** VK phủ toàn bộ tá tràng rồi lan xuống ruột non [GT]",
            "Nhờ **di động**, VK chui qua lớp nhầy, tiếp cận niêm mạc, bám tới đáy nhung mao",
            "==KHÔNG xâm nhập, KHÔNG gây tổn thương tế bào biểu mô=="
          ]},
          { h: "③ Sản xuất độc tố", d: [
            "Độc tố gây **tiết nước đẳng trương** vào lòng ruột",
            "Vượt quá khả năng hấp thu của ruột"
          ]},
          { h: "Tiêu chảy → mất nước, mất điện giải" },
          { h: "Suy tuần hoàn → suy thận cấp" }
        ]},
        { t: "note", kind: "key", text: "Tả là **bệnh cục bộ của ruột non**: ==không tổn thương niêm mạc ruột, không rối loạn hấp thu, không tổn thương cơ quan ngoài hệ tiêu hoá==." },
        { t: "flow", title: "Từ thành phần phân tả → rối loạn trong máu", steps: [
          { h: "Phân tả: nhiều Na⁺, Cl⁻, HCO₃⁻, K⁺; nhiều VK; KHÔNG protein, KHÔNG hồng cầu" },
          { h: "Nồng độ điện giải ≈ huyết tương → MẤT NƯỚC ĐẲNG TRƯƠNG", d: ["→ Na⁺ máu thường bình thường"] },
          { h: "Mất nhiều HCO₃⁻ → TOAN CHUYỂN HOÁ", d: ["người lớn mất nhiều HCO₃⁻ hơn [GT]"] },
          { h: "Mất nhiều K⁺ → HẠ KALI", d: ["trẻ em mất nhiều K⁺ hơn [GT]"] }
        ]},
        { t: "table", title: "Nồng độ điện giải (mEq/L) – slide", head: ["Dịch", "Na⁺", "K⁺", "Cl⁻", "HCO₃⁻", "ALTT"], rows: [
          ["Phân tả người lớn", "130", "20", "100", "45", "—"],
          ["Phân tả trẻ em", "100", "30", "90", "30", "—"],
          ["Huyết tương", "140", "4", "110", "25", "—"],
          ["Ringer lactate", "130", "4", "109", "25", "279"],
          ["ORS cổ điển", "90", "13", "80", "30", "331"],
          ["ORS giảm ALTT", "75", "20", "65", "10 (citrate)", "179 *"]
        ]},
        { t: "note", kind: "warn", text: "[!] Giáo trình ghi phân tả người lớn Na⁺ 135 – K⁺ 15 – Cl⁻ 100 – HCO₃⁻ 45; trẻ em 105 – 25 – 90 – 30. * ORS giảm ALTT theo WHO là 245 mOsm/L (slide ghi 179). Học số của slide nếu bộ môn thi theo slide." },
        { t: "list", title: "Miễn dịch [GT]", items: [
          "Miễn dịch trong tả **không bền**.",
          "Kháng thể sinh ra do cả **vi khuẩn** và **độc tố** → có **kháng thể kháng khuẩn** + **kháng thể kháng độc tố**.",
          "Dựa vào đó sản xuất 2 loại vaccine: **vaccine vi khuẩn** và **vaccine độc tố** (dùng phần B)."
        ]}
      ]
    },

    {
      h: "7. Lâm sàng – thể thông thường điển hình, mức độ nặng",
      blocks: [
        { t: "flow", title: "4 THỜI KỲ", steps: [
          { h: "NUNG BỆNH", d: ["Sớm nhất **12–24 giờ**", "Dài nhất **10 ngày**", "Trung bình **2–5 ngày**"] },
          { h: "KHỞI PHÁT (giai đoạn ỉa lỏng và nôn [GT])", d: ["Đột ngột, tiêu chảy dữ dội, không tiền chứng"] },
          { h: "TOÀN PHÁT (giai đoạn choáng hay giá lạnh [GT])", d: ["Tiêu chảy xối xả + nôn nhiều → mất nước"] },
          { h: "HỒI PHỤC (giai đoạn “phản ứng” [GT])", d: ["Nhanh sau vài giờ, có khi 30 phút [GT]"] }
        ]},
        { t: "list", title: "Thời kỳ khởi phát", items: [
          "**Khởi phát đột ngột** với tiêu chảy dữ dội, thường **không có tiền chứng** [GT].",
          { x: "Phân điển hình:", sub: [
            "==Lỏng, toàn nước, màu trắng đục như nước vo gạo==",
            "Có lẫn những **hạt trắng lổn nhổn**",
            "Mùi **tanh**"
          ]},
          "Số lượng nhiều: **300–500 ml/lần**; đi **30–40 lần/ngày** hoặc hơn → mất nước nhiều và nhanh.",
          { x: "Nôn:", sub: [
            "Xuất hiện **sau khi đi lỏng vài giờ** [GT]",
            "Nôn dễ dàng, số lượng nhiều",
            "Dịch nôn lúc đầu là nước và thức ăn, sau giống như dịch phân"
          ]},
          "==Không đau bụng== hoặc chỉ đau nhẹ, ==không mót rặn==. Thường ==không sốt==.",
          "BN mệt lả, khát nước, **co rút cơ (chuột rút)** → nhanh chóng vào giai đoạn choáng."
        ]},
        { t: "list", title: "Thời kỳ toàn phát", items: [
          { x: "**Tiêu chảy xối xả**:", sub: [
            "Phân nước, đục lờ hoặc trong, có vài hạt trắng lổn nhổn như hạt gạo",
            "Vi khuẩn **> 10⁶/g phân**",
            "**5–7 lần/ngày** hoặc **20–30 lần/ngày**; mỗi lần có thể tới **1 lít**",
            "Phân tanh, **không nhầy máu**, **pH kiềm** (8–8,5 [GT])",
            "Lượng nước mất **tối đa trong 24 giờ đầu**, sau đó giảm [GT]"
          ]},
          { x: "**Nôn nhiều**:", sub: [
            "Lượng tương đương tiêu chảy [GT]",
            "Chất nôn **chứa nhiều VK**",
            "Nôn sớm do độc tố tác động bộ phận cảm thụ ở dạ dày–ruột; về sau nôn do **toan huyết** [GT]"
          ]},
          "→ Hậu quả: **MẤT NƯỚC** và rối loạn điện giải."
        ]},
        { t: "list", title: "Dấu hiệu kiệt nước – rối loạn điện giải [GT]", items: [
          "Da khô, **casper (+)**, mắt trũng.",
          "Mắt khô, không có nước mắt.",
          "Họng khô, nói thều thào, thở nhanh nông.",
          "Chuột rút các cơ (chuột rút **cơ bụng** → phải phân biệt với đau bụng).",
          "Mạch nhanh nhỏ, HA tụt kẹp, truỵ mạch hoàn toàn, đái ít hoặc vô niệu.",
          "==BN vẫn tỉnh táo hoàn toàn cho đến khi chết.=="
        ]},
        { t: "table", title: "Phân độ mất nước (slide = giáo trình)", head: ["", "Độ 1", "Độ 2", "Độ 3"], rows: [
          ["Triệu chứng", "Dấu mất nước nhẹ, **casper (+)**, khát nước", "Nôn mửa, tiêu chảy nhiều, **casper (++)**", "**Truỵ mạch hoàn toàn**"],
          ["Mạch – HA", "Mạch nhanh nhưng **HA ổn định**", "Mạch **100 l/ph**, HA tối đa **70–80 mmHg**", "Tim nhanh nhỏ"],
          ["Khác", "—", "—", "Vô niệu, rối loạn nhịp thở, ý thức lơ mơ, u ám, thiếu oxy tế bào"],
          ["% trọng lượng mất", "**< 5%**", "**6–9%**", "**> 10%**"],
          ["Lượng mất", "50 ml/kg", "70–80 ml/kg", "100–120 ml/kg"]
        ]},
        { t: "table", title: "Phân độ theo dấu hiệu (slide – kiểu IMCI)", head: ["Dấu hiệu", "Nhẹ (< 5%) – không có dấu mất nước", "Trung bình (6–9%)", "Nặng (> 10%)"], rows: [
          ["Tổng trạng", "Tốt, tươi tỉnh", "Kích thích, bứt rứt", "Đờ đẫn, lơ mơ"],
          ["Mắt", "Không trũng", "Trũng *", "Trũng rất sâu *"],
          ["Nước mắt", "Có", "Không thấy *", "Rất khô *"],
          ["Miệng, lưỡi", "Ướt", "Khô *", "Rất khô *"],
          ["Mạch", "Bình thường", "Nhanh nhẹ", "Yếu / không bắt được"],
          ["Khát", "Uống bình thường", "Khát, uống háo hức", "Không uống được"],
          ["Véo da", "Không giữ nếp", "Có nếp, không giữ", "Giữ nếp rất lâu"]
        ]},
        { t: "note", kind: "tip", text: "Mức trung bình và nặng: cần **≥ 2 dấu hiệu, trong đó ít nhất 1 dấu có (*)**." },
        { t: "list", title: "Tiến triển [GT]", items: [
          "Độ 1 và 2 được điều trị → hồi phục nhanh sau **3–4 giờ**.",
          "Thể nặng bù dịch nhanh, kịp thời → hồi phục tốt sau **2 ngày**: da hồng, chi ấm, casper (−), mạch – HA ổn, tiểu được.",
          "Không điều trị: ==tử vong > 50%== trong bệnh cảnh cô máu, truỵ mạch."
        ]},
        { t: "table", title: "Thời kỳ hồi phục", head: ["Lâm sàng", "Cận lâm sàng"], rows: [
          ["Ngừng nôn", "**Hct giảm dần**"],
          ["Sau vài giờ da hồng, bớt khô; BN đỡ lo lắng [GT]", "Nhiễm toan và rối loạn điện giải cải thiện sau **2–3 giờ (người lớn)** và **8 giờ (trẻ em)**"],
          ["Huyết động (mạch, nhiệt, HA) trở về bình thường", "==K⁺ có thể tiếp tục giảm=="],
          ["Đi lỏng bớt dần: phân **xanh rêu sau 12–24 giờ** → **sệt vàng, đặc dần sau 2–4 ngày**", ""],
          ["**Tiểu nhiều**", ""]
        ]},
        { t: "note", kind: "warn", text: "[!] Giáo trình: đi lỏng ngừng sau **3–5 ngày**, hồi phục hoàn toàn sau **5–7 ngày**." }
      ]
    },

    {
      h: "8. Biến chứng",
      blocks: [
        { t: "list", items: [
          "**Choáng, truỵ tim mạch** sau **4–12 giờ**.",
          "**Nhiễm toan chuyển hoá**.",
          "**Suy thận cấp**.",
          "**Hạ đường huyết** (hay gặp ở **trẻ em**).",
          "**Giảm K⁺ máu** → loạn nhịp tim, liệt ruột.",
          "Khác: viêm loét giác mạc, hoại tử đầu chi…"
        ]},
        { t: "flow", title: "Liên hệ cơ chế → biến chứng", steps: [
          { h: "Mất nước đẳng trương ồ ạt → giảm thể tích tuần hoàn → CHOÁNG, TRUỴ MẠCH" },
          { h: "Giảm tưới máu thận kéo dài → SUY THẬN CẤP" },
          { h: "Mất HCO₃⁻ qua phân (+ giảm tưới máu) → TOAN CHUYỂN HOÁ" },
          { h: "Mất K⁺ qua phân → HẠ K⁺ → loạn nhịp, liệt ruột" },
          { h: "Thiếu dự trữ + nôn ói (trẻ em, người già) → HẠ ĐƯỜNG HUYẾT" }
        ]}
      ]
    },

    {
      h: "9. Cận lâm sàng",
      blocks: [
        { t: "list", title: "1. Soi phân", items: [
          { x: "**Kính hiển vi nền đen**:", sub: [
            "VK hình cong, mảnh, **di động nhanh** (“**ruồi bay**” [GT])",
            "**Bị bất hoạt (bất động)** bởi kháng huyết thanh chống tả **INABA hay OGAWA** → định type",
            "==Ý nghĩa: chẩn đoán nhanh trên lâm sàng=="
          ]},
          { x: "Kính hiển vi thường [GT]: **không thấy VK tả**, chỉ thấy phân **không có HC, BC**." }
        ]},
        { t: "list", title: "2. Cấy phân (và chất nôn)", items: [
          "Dương tính sau khoảng **12 giờ** (slide phần cận lâm sàng) – **24 giờ** (slide bảng chẩn đoán và GT) [!].",
          "==Giúp xác định chẩn đoán và báo dịch.=="
        ]},
        { t: "list", title: "3. Test nhanh chẩn đoán tả", items: [
          "Tìm **gen sản xuất độc tố CTx** trong bệnh phẩm bằng kỹ thuật **DNA probes**.",
          "Tìm **KN lipopolysaccharide (LPS)**: kỹ thuật **Co-Agglutination** với kháng thể đơn dòng (**Cholera Screen, Bengal Screen**).",
          "Tìm **CTx hay LPS của V. cholerae O1 và O139** trong phân.",
          "Chẩn đoán huyết thanh (tìm KT kháng VK và KT kháng độc tố): ==chỉ có giá trị trong điều tra dịch tễ==."
        ]},
        { t: "list", title: "4. Phản ứng PCR", items: [ "Tìm V. cholerae trong phân." ]},
        { t: "table", title: "5. Xét nghiệm khác", head: ["Nhóm", "Kết quả"], rows: [
          ["Cô đặc máu", "**Hct tăng**, BC tăng nhẹ; CTM: HC, BC tăng, VS tăng; tỷ trọng huyết tương tăng [GT]"],
          ["Điện giải – toan kiềm", "**Na⁺ bình thường**; K⁺ bình thường hoặc giảm nhẹ; ==HCO₃⁻ giảm nặng==, **pH máu thấp**, **tăng anion gap**"],
          ["K⁺ theo thời gian", "K⁺ giảm (có thể **tăng nếu suy thận cấp**); GT: K⁺ lúc đầu tăng, sau giảm; dự trữ kiềm giảm"],
          ["Suy thận", "Tăng ure, creatinin máu"],
          ["Đường huyết", "**Hạ đường huyết ở trẻ con và người già** do thiếu dự trữ và nôn ói"],
          ["Phân", "**pH phân kiềm**"]
        ]}
      ]
    },

    {
      h: "10. Chẩn đoán",
      blocks: [
        { t: "table", title: "Chẩn đoán xác định (slide)", head: ["Lâm sàng", "Cận lâm sàng"], rows: [
          ["Khởi phát **đột ngột** (không tiền chứng)", "Soi tươi phân: KHV thường, **KHV nền đen**"],
          ["**Ỉa lỏng xuất hiện trước**, phân tính chất tả", "**Cấy phân (+) sau 24 giờ**"],
          ["Nôn có thể có hoặc không", "CTM: HC, BC tăng, VS tăng"],
          ["**Sốt nhẹ hoặc không sốt**", "Rối loạn điện giải: K⁺ giảm (có thể tăng nếu suy thận cấp)"],
          ["**Không đau bụng** hoặc chỉ đau lâm râm", "**pH phân kiềm**"],
          ["Bệnh **diễn biến nhanh**: nhanh chóng mất nước, choáng; tử vong hoặc phục hồi nhanh [GT]", ""]
        ]},
        { t: "note", kind: "key", text: "Chẩn đoán sớm [GT]: bệnh xảy ra **trong vụ dịch** + nôn mửa dữ dội + tiêu chảy ồ ạt + phân toàn nước có hạt trắng, mùi tanh + **không sốt, không đau bụng**. Các dấu hiệu này cần tuyên truyền rộng rãi để **phát hiện sớm ca tả đầu tiên**." },
        { t: "table", title: "Chẩn đoán phân biệt", head: ["Bệnh", "Điểm khác tả"], rows: [
          ["**Nhiễm trùng nhiễm độc thức ăn do tụ cầu vàng**", "Phân **thối**; độc tố tác dụng **nhanh hơn**; tiêu chảy **ngắn hơn**; **nôn nhiều hơn** (có thể truỵ mạch [GT])"],
          ["**Salmonella / Shigella**", "Phân **thối**, **đau bụng**, **vẻ mặt nhiễm trùng**, **sốt**, nhức đầu"],
          ["**V. parahaemolyticus, V. mimicus**", "Độc tố tác dụng **nhanh hơn**, tiêu chảy **ngắn hơn**, **có sốt, đau bụng**"],
          ["Sốt rét ác tính thể tiêu hoá", "Có **yếu tố dịch tễ**, sốt, **tìm thấy KST sốt rét**"],
          ["Ngộ độc arsenic, nấm, sắn, thuỷ ngân", "**Tiền sử tiếp xúc độc chất**, tiêu chảy **chậm, kéo dài**"],
          ["Tăng urê máu [GT]", "—"]
        ]},
        { t: "note", kind: "tip", text: "Mẹo “4 KHÔNG” của tả: **không sốt – không đau bụng – không mót rặn – không nhầy máu**. Có sốt + đau bụng + phân thối → nghĩ bệnh khác." }
      ]
    },

    {
      h: "11. Điều trị",
      blocks: [
        { t: "list", title: "Nguyên tắc điều trị", items: [
          "**Cấp cứu truỵ tim mạch: bù nước và điện giải** (đường uống hoặc truyền TM [GT]).",
          "**Kháng sinh đặc hiệu**.",
          "==Trong khu vực có dịch: mọi trường hợp ỉa chảy phải được xử lý như tả.=="
        ]},
        { t: "list", title: "Bù dịch – mục tiêu và 2 giai đoạn", items: [
          "Mục tiêu: **phục hồi nhanh** mất nước và điện giải, **khôi phục tuần hoàn**, **tránh tích luỹ mất nước trở lại** dẫn đến **suy thận**.",
          { x: "2 giai đoạn:", sub: [
            "**GĐ 1 – Bù lượng đã mất trước nhập viện**",
            "**GĐ 2 – Bù lượng tiếp tục mất** trong quá trình điều trị (**bù duy trì**)"
          ]}
        ]},
        { t: "flow", title: "GĐ 1: Bù lượng mất trước nhập viện (3–4 giờ đầu, theo IMCI)", steps: [
          { h: "Đánh giá mức độ mất nước" },
          { h: "Nhẹ (< 5%) → PHÁC ĐỒ A", d: ["Uống theo nhu cầu và **sau mỗi lần đi tiêu**"] },
          { h: "Trung bình (6–9%) → PHÁC ĐỒ B", d: ["**ORS 75 ml/kg trong 3–4 giờ**"] },
          { h: "Nặng (> 10%) → PHÁC ĐỒ C", d: [
            "Truyền TM **Ringer lactate**, kim **nòng lớn**",
            "**Người lớn, trẻ > 12 tháng**: ==100 ml/kg trong 3 giờ== → **30 ml/kg trong 30 phút đầu**, phần còn lại trong 2 giờ 30 phút",
            "**Trẻ < 12 tháng**: ==100 ml/kg trong 6 giờ== → **30 ml/kg trong 1 giờ đầu**, phần còn lại trong 5 giờ"
          ]}
        ]},
        { t: "flow", title: "Theo dõi đáp ứng", steps: [
          { h: "Bù hiệu quả: mạch, HA cải thiện nhanh sau 30–60 phút", d: ["BN khoẻ, da ấm, hết nôn, tiểu được"] },
          { h: "HA không cải thiện sau 1 giờ", d: ["→ **Kiểm tra lại tốc độ truyền** và **lượng nước đang mất**"] },
          { h: "Khi đã có HA: theo dõi nước tiểu 0,5–1 ml/kg/giờ", d: ["→ chức năng thận còn tốt, **tiếp tục bù dịch TM**"] }
        ]},
        { t: "list", title: "GĐ 2: Bù lượng tiếp tục mất trong khi nằm viện", items: [
          "Theo dõi lượng tiếp tục mất bằng **bảng nhập – xuất** hoặc **tính chất phân**:",
          { x: "", sub: [
            "Phân **toàn nước trong** → mất **10–20 ml/kg/giờ**",
            "Phân **nước xanh rêu** → mất **tối thiểu 5 ml/kg/giờ**"
          ]},
          "==Hạ kali máu==: ngày đầu có **toan chuyển hoá** → dễ **đánh giá sai** tình trạng thiếu K⁺. Sau khi bù nước và chỉnh toan → có thể **hạ K⁺ máu nặng** ở trẻ em do mất nhiều K⁺ qua phân."
        ]},
        { t: "list", title: "Giáo trình bổ sung về bù dịch [GT]", items: [
          { x: "**GĐ 1**: bù nhanh đủ khối lượng tuần hoàn, có thể truyền **2–3 đường**; trẻ em có thể bơm trực tiếp TM đến khi bắt được mạch.", sub: [
            "½ lượng mất bù trong 1–2 giờ đầu, ½ còn lại trong 2–3 giờ kế",
            "Người già, bệnh tim, phù mạn → **giảm tốc độ**"
          ]},
          { x: "**GĐ 2 (duy trì)**: BN vẫn còn nôn, tiêu chảy → duy trì tốc độ theo diễn biến (có thể > 100 giọt/phút).", sub: [
            "==Đừng vội giảm tốc độ xuống 20–30 giọt/phút== → dễ truỵ mạch trở lại, suy thận",
            "HA, mạch bình thường + đỡ nôn → cho uống ORS",
            "**Ngừng truyền** khi tươi tỉnh, da – niêm bình thường, hết tiêu chảy, **phân sệt vàng** (thường 12–24 giờ sau bù)"
          ]},
          "==Không dùng thuốc nâng HA== (Isuprel, dopamin), corticoid.",
          "WHO khuyến cáo **uống ORS sớm** vì hấp thu ruột vẫn tốt và glucose chiếm chỗ liên kết phần B độc tố.",
          "Trẻ em mất K⁺ nhiều → ngoài ORS, truyền dịch nên **uống kèm KCl** nếu dịch không đủ K⁺."
        ]},
        { t: "table", title: "Lượng dịch bù theo độ [GT]", head: ["Độ", "Mất", "Tương đương", "Bù"], rows: [
          ["I", "< 5%", "50 ml/kg", "40–50 ml/kg"],
          ["II", "6–9%", "70–80 ml/kg", "60–80 ml/kg"],
          ["III", "> 10%", "100–120 ml/kg", "100–110 ml/kg"]
        ]},
        { t: "list", title: "Các dung dịch bù nước (slide)", items: [
          { x: "**Dung dịch uống**:", sub: [
            "**Oresol chuẩn**: 10 g glucose + 3,5 g NaCl + 2,9 g natri citrat + 1,5 g KCl",
            "**Nước cháo muối** (tương đương 50 g bột gạo)",
            "**Dung dịch muối đường**: 8 muỗng cà phê đường (40 g sucrose) + 1 muỗng muối / 1 lít",
            "GT thêm: nước gạo rang, nước hoa quả [GT]"
          ]},
          { x: "**Dịch truyền**:", sub: [
            "**Ringer lactate** (GT: thêm NaCl 0,9%)",
            "Không có sẵn → thay bằng **2 thể tích NaCl 0,9% + 1 thể tích glucose 5% + 30 mEq/L NaHCO₃**"
          ]}
        ]},
        { t: "note", kind: "gt", text: "[GT] Dung dịch thay thế cần đảm bảo: Na⁺ 130–155 mEq/L; Cl⁻ 90–110 mEq/L (ALTT 250–290 mosmol/L); HCO₃⁻ 28–52 mEq/L; K⁺ 15–20 mEq/L." },

        { t: "list", title: "Kháng sinh – nguyên tắc", items: [
          "==Chỉ dùng kháng sinh đường uống== (GT: KS đường tiêm **không có lợi**).",
          "Thường cần dùng **3 ngày** để đảm bảo **sạch VK trong phân**.",
          "Cho uống **ngay sau khi hết nôn** (thường **sau bù nước 3–4 giờ**)."
        ]},
        { t: "table", title: "Kháng sinh theo tuổi (slide – bảng GTFCC)", head: ["Nhóm tuổi", "Lựa chọn đầu tay", "Thay thế"], rows: [
          ["Trẻ **< 12 tuổi**", "**Doxycycline 2–4 mg/kg** uống liều duy nhất", "**Azithromycin 20 mg/kg** (tối đa 1 g) liều duy nhất, hoặc **ciprofloxacin 20 mg/kg** (tối đa 1 g) liều duy nhất"],
          ["Trẻ **≥ 12 tuổi** và người lớn, **kể cả phụ nữ có thai**", "**Doxycycline 300 mg** uống liều duy nhất", "**Azithromycin 1 g** liều duy nhất, hoặc **ciprofloxacin 1 g** liều duy nhất"]
        ]},
        { t: "table", title: "Kháng sinh uống khi nghi tả (slide – bảng chi tiết)", head: ["Nhóm", "Thuốc", "Liều trẻ em", "Liều người lớn", "Ghi chú"], rows: [
          ["Tetracyclin", "Doxycycline", "4–6 mg/kg liều duy nhất", "300 mg liều duy nhất", "Kháng với tetracyclin **phổ biến**; dùng theo kinh nghiệm khi dịch do chủng còn nhạy; ==không khuyến cáo cho PNCT và trẻ < 8 tuổi=="],
          ["", "Tetracycline", "50 mg/kg/ngày chia 4 × 3 ngày", "500 mg × 4 lần/ngày × 3 ngày", ""],
          ["Macrolid", "**Azithromycin**", "20 mg/kg liều duy nhất", "1 g liều duy nhất", "==Azithromycin liều duy nhất là điều trị được ưa dùng==; hiếm kháng"],
          ["", "Erythromycin", "40 mg/kg/ngày chia 4 × 3 ngày", "500 mg × 4 lần/ngày × 3 ngày", ""],
          ["Fluoroquinolon", "Ciprofloxacin", "20 mg/kg liều duy nhất", "1 g liều duy nhất (vùng giảm nhạy: 500 mg × 2 lần/ngày × 3 ngày)", "Giảm nhạy ở châu Á, châu Phi; ==không khuyến cáo cho PNCT và trẻ < 8 tuổi=="]
        ]},
        { t: "note", kind: "warn", text: "[!] Hai bảng trên slide **mâu thuẫn**: bảng GTFCC cho doxycyclin cả PNCT và trẻ nhỏ; bảng chi tiết lại không khuyến cáo tetracyclin/FQ cho PNCT và trẻ < 8 tuổi; liều doxy trẻ em 2–4 vs 4–6 mg/kg. ==An toàn nhất khi làm case PNCT / trẻ nhỏ: chọn Azithromycin.==" },
        { t: "list", title: "Kháng sinh theo giáo trình (phác đồ cũ) [GT]", items: [
          "Tetracyclin là thuốc ưu tiên (rẻ, dùng rộng rãi tại cộng đồng khi có dịch); trẻ nhỏ và PNCT thay bằng ampicillin hoặc bactrim.",
          "Doxycyclin 300 mg liều duy nhất: **tốt nhất cho người lớn**, trừ PNCT.",
          "Tetracyclin 500 mg × 4 lần/ngày × 3 ngày (trẻ em 12,5 mg/kg) – dùng được cho trẻ em vì liều ngắn 3 ngày.",
          "TMP 160 mg + SMX 800 mg × 2 lần/ngày × 3 ngày (trẻ em TMP 5 mg/kg + SMX 25 mg/kg): **tốt nhất với trẻ em**.",
          "Furazolidon 100 mg × 4 lần/ngày × 3 ngày (trẻ em 1,25 mg/kg): tốt cho **PNCT** và khi kháng các thuốc trên."
        ]},
        { t: "note", kind: "warn", text: "==KHÔNG dùng== [GT]: thuốc **chống ỉa chảy**, **chống nôn**, **co mạch/nâng HA**, **trợ tim**, **corticoid** trong điều trị tả." },
        { t: "list", title: "Nuôi dưỡng", items: [
          "Sau **3–4 giờ** điều trị (sau khi bù nước) phải cho BN **ăn uống bình thường** (khi đã hết nôn).",
          "Trẻ em: **tiếp tục cho bú mẹ**.",
          "Dùng **kẽm (Zn)** ở trẻ từ **6 tháng – 5 tuổi**."
        ]}
      ]
    },

    {
      h: "12. Phòng bệnh",
      blocks: [
        { t: "flow", title: "Khi có ca bệnh", steps: [
          { h: "Báo cáo đầy đủ theo quy trình" },
          { h: "Xác định nguồn lây để ngăn chặn" },
          { h: "Phát hiện và điều trị", d: ["Người tiếp xúc", "Người khỏi bệnh còn thải VK", "Người trong thời gian ủ bệnh"] },
          { h: "Cách ly người bệnh" },
          { h: "Cách ly và điều trị người tiếp xúc trong 5 ngày", d: ["**Tetracyclin 500 mg × 4 lần/ngày × 3 ngày** hoặc **Doxycyclin liều duy nhất**"] },
          { h: "Cung cấp nước sạch · Kiểm soát VSTP · Vệ sinh phân rác" }
        ]},
        { t: "list", title: "Phòng bệnh chung (slide + GT)", items: [
          "Đảm bảo **xử lý nước ăn uống**, đủ **nước sạch** cho ăn uống, sinh hoạt (nước đun sôi, nước clo hoá [GT]).",
          "Vệ sinh môi trường, vệ sinh cá nhân, an toàn vệ sinh thực phẩm.",
          "**“Ăn chín, uống chín”**.",
          "**Rửa tay bằng xà phòng** trước khi ăn, sau khi đi vệ sinh.",
          "**Xử lý tốt nguồn phân**, chất thải, rác thải, xác động vật chết.",
          "Uống hoặc tiêm vaccine khi có chỉ định.",
          "[GT] Đưa ngay người nghi tả tới cơ sở y tế; khi phát dịch **cách ly tại chỗ**; giáo dục sức khoẻ; diệt ruồi, nhặng, chuột."
        ]},
        { t: "table", title: "Vaccine phòng tả (slide)", head: ["Loại", "Tên", "Cách dùng – hiệu quả"], rows: [
          ["**Uống – VK sống giảm độc lực** (V. cholerae O1)", "**ORACHOL, MUTACCOL** (Orochol, Mutacol)", "**Liều duy nhất**, bảo vệ nhanh **sau 8 ngày**, miễn dịch **89%**, an toàn"],
          ["**Uống – VK chết**", "**DUKORAL** (đơn giá, toàn tế bào V. cholerae O1 cổ điển + Eltor)", "Uống **2 liều cách 14 ngày**; bảo vệ thấp và ngắn (3 năm); trẻ **> 2 tuổi**; nhắc lại **mỗi 6 tháng**"],
          ["**Uống – VK chết**", "**SANCHOL** / mORCVAX (V. cholerae **O1 và O139**)", "Uống **2 liều cách 14 ngày**; bảo vệ **60–70%**, **5 năm**; nhắc lại **mỗi 2 năm**; slide ghi “cho trẻ < 1 tuổi” [!]"],
          ["**Tiêm – VK chết**", "—", "Tác dụng phụ, hiệu quả thấp (**50%**), bảo vệ ngắn (**3–6 tháng**) → ==không còn sử dụng=="]
        ]},
        { t: "note", kind: "warn", text: "[!] Slide ghi Sanchol “cho trẻ < 1 tuổi” – thông tin sản phẩm thường là **từ 1 tuổi trở lên**; nhiều khả năng slide đánh nhầm dấu. Hiện nay phòng bằng **2 loại vaccine uống**." },
        { t: "list", title: "Giáo trình bổ sung [GT]", items: [
          "Điều trị dự phòng hiện nay **chỉ cho người tiếp xúc trực tiếp**, không còn áp dụng cho cộng đồng.",
          "Vaccine tiêm chỉ bảo vệ 3–6 tháng, không giảm tỉ lệ thể không triệu chứng, không chống được sự lan tràn.",
          "Vaccine uống **WC-BS** (whole cell + B subunit) hiệu quả tốt, nhắc lại sau 3–5 năm."
        ]}
      ]
    }
  ],

  /* ---------------------------------------------------------- */
  /* 80:20 – 20% kiến thức mang lại 80% điểm                     */
  tam2: [
    { h: "Cơ chế độc tố – học thuộc chuỗi", d: [
      "B gắn **GM1** → A1 → **↑ adenylate cyclase** → **↑ cAMP** → CFTR tiết **Cl⁻** + nước, Na⁺, K⁺, HCO₃⁻",
      "**Crypt**: tăng thải nước–điện giải · **Goblet**: tăng nhầy (hạt trắng) · **Villus: KHÔNG bị ảnh hưởng**",
      "Hệ quả: không tổn thương niêm mạc, hấp thu còn nguyên → **ORS hiệu quả**"
    ]},
    { h: "Phân tả + “4 không”", d: [
      "Nước vo gạo, hạt trắng lổn nhổn, **mùi tanh**, **pH kiềm**, VK > 10⁶/g",
      "**Không sốt – không đau bụng – không mót rặn – không nhầy máu**",
      "Tiêu chảy **trước**, nôn **sau** vài giờ; BN tỉnh đến khi chết"
    ]},
    { h: "Rối loạn nội môi", d: [
      "Mất nước **đẳng trương** → Na⁺ máu bình thường",
      "Mất HCO₃⁻ → **toan chuyển hoá** (pH thấp, tăng anion gap)",
      "Mất K⁺ → **hạ K⁺** (lộ rõ sau khi bù dịch – chỉnh toan); trẻ em mất K⁺ nhiều, người lớn mất HCO₃⁻ nhiều"
    ]},
    { h: "Phân độ mất nước – con số", d: [
      "Độ 1: < 5%, 50 ml/kg, HA ổn · Độ 2: 6–9%, 70–80 ml/kg, mạch 100, HA max 70–80 · Độ 3: > 10%, 100–120 ml/kg, truỵ mạch",
      "Nung bệnh: 12–24 giờ → 10 ngày, TB 2–5 ngày"
    ]},
    { h: "Phác đồ bù dịch", d: [
      "A: uống theo nhu cầu · B: **ORS 75 ml/kg/3–4 giờ**",
      "C: **Ringer lactate 100 ml/kg** – người lớn & trẻ > 12 th: **3 giờ** (30 ml/kg/30 phút đầu) · trẻ < 12 th: **6 giờ** (30 ml/kg/1 giờ đầu)",
      "Tiếp tục mất: phân trong **10–20 ml/kg/giờ** · xanh rêu **≥ 5 ml/kg/giờ**",
      "Đáp ứng: mạch–HA cải thiện sau **30–60 phút**; nước tiểu **0,5–1 ml/kg/giờ**; HA không lên sau 1 giờ → xem lại tốc độ + lượng mất"
    ]},
    { h: "Kháng sinh", d: [
      "**Uống**, **sau khi hết nôn** (sau bù 3–4 giờ), **3 ngày** để sạch VK",
      "Người lớn: **Doxycyclin 300 mg** liều duy nhất · Azithromycin 1 g · Cipro 1 g",
      "Trẻ em / PNCT an toàn nhất: **Azithromycin** (20 mg/kg hoặc 1 g)",
      "**Không** dùng: cầm tiêu chảy, chống nôn, vận mạch, corticoid"
    ]},
    { h: "Chẩn đoán", d: [
      "Nhanh: **KHV nền đen** – VK “ruồi bay”, bất động với kháng huyết thanh Inaba/Ogawa",
      "Xác định + báo dịch: **cấy phân** (+) 12–24 giờ",
      "Huyết thanh chẩn đoán: **chỉ để điều tra dịch tễ**"
    ]},
    { h: "Dịch tễ – phòng", d: [
      "Chỉ **O1 (cổ điển, Eltor)** và **O139** gây bệnh; Eltor: **80% không triệu chứng**, lan xa",
      "Nguồn bệnh: **người**; không có ở súc vật",
      "Vùng dịch: **mọi tiêu chảy xử lý như tả**; người tiếp xúc: **cách ly 5 ngày + KS dự phòng**",
      "Vaccine: 2 loại uống; tiêm VK chết đã bỏ"
    ]}
  ],

  /* ---------------------------------------------------------- */
  the: [
    { q: "Tác nhân gây bệnh tả là gì? Gram gì, hình dạng gì?", a: "Vibrio cholerae – phẩy khuẩn Gram (−), hình dấu phẩy, di động nhanh." },
    { q: "Những nhóm huyết thanh nào gây bệnh tả?", a: "Chỉ O1 (2 biotype: cổ điển và Eltor) và O139." },
    { q: "3 serotype của V. cholerae O1 cổ điển?", a: "INABA, OGAWA, HIKOJIMA." },
    { q: "Đặc điểm biotype Eltor?", a: "Tồn tại tốt ở môi trường, gây dịch lan xa hơn, 80% nhiễm trùng không triệu chứng." },
    { q: "Đặc điểm O139?", a: "Chỉ có sinh type Eltor, không có serotype; có thể gây bệnh ngoài tiêu hoá (vết thương, tai, nhiễm trùng huyết)." },
    { q: "Phẩy khuẩn tả phát triển tốt ở pH nào? Bị diệt bởi gì?", a: "Kiềm pH 9–10. Bị diệt ở 80 °C/5 phút, hoá chất thông thường, môi trường acid." },
    { q: "Liều VK cần để gây bệnh?", a: "10³–10⁶ VK; chỉ 10²–10⁴ nếu nuốt cùng thức ăn." },
    { q: "Cấu tạo độc tố tả?", a: "Protein ~84.000; 1 tiểu đơn vị A ở trung tâm + 5 tiểu đơn vị B xung quanh." },
    { q: "Chuỗi cơ chế độc tố tả?", a: "B gắn GM1 → A1 vào tế bào → hoạt hoá Gs → ↑ adenylate cyclase → ↑ cAMP → CFTR tiết Cl⁻ kéo Na⁺, nước, K⁺, HCO₃⁻ → tiêu chảy." },
    { q: "Độc tố tả tác động lên tế bào crypt, goblet, villus thế nào?", a: "Crypt: tăng thải nước – điện giải. Goblet: tăng tiết nhầy (hạt trắng). Villus: không bị ảnh hưởng → hấp thu còn nguyên." },
    { q: "3 giai đoạn sinh bệnh của V. cholerae?", a: "① Vượt hàng rào dịch vị ② Sinh sản ở tá tràng – ruột non (không xâm nhập) ③ Sản xuất độc tố." },
    { q: "Vì sao tả gây mất nước đẳng trương?", a: "Phân tả có nồng độ điện giải gần bằng huyết tương." },
    { q: "Vì sao BN tả bị toan chuyển hoá và hạ kali?", a: "Phân tả chứa nhiều HCO₃⁻ và K⁺." },
    { q: "Nguồn bệnh chính của tả? Súc vật có mang trùng không?", a: "Người đang mắc bệnh (điển hình, không điển hình, đang hồi phục). Không gây bệnh và không mang trùng ở súc vật." },
    { q: "Nguồn duy trì bệnh giữa các vụ dịch?", a: "VK không có độc lực tồn tại trong môi trường nước tự nhiên." },
    { q: "Ai cảm thụ nhiều hơn với tả?", a: "Trẻ 2–9 tuổi ở vùng lưu hành; người giảm acid dạ dày (thuốc, cắt dạ dày, viêm dạ dày mạn), thiếu miễn dịch mắc phải. Nhóm máu O nhiễm Eltor/O139 nặng hơn." },
    { q: "Thời kỳ nung bệnh của tả?", a: "Sớm nhất 12–24 giờ, dài nhất 10 ngày, trung bình 2–5 ngày." },
    { q: "Tính chất phân tả điển hình?", a: "Lỏng, toàn nước, trắng đục như nước vo gạo, có hạt trắng lổn nhổn, mùi tanh, không nhầy máu, pH kiềm." },
    { q: "Số lượng phân thời kỳ khởi phát?", a: "300–500 ml/lần, 30–40 lần/ngày hoặc hơn." },
    { q: "Mất nước độ 2: dấu hiệu và % trọng lượng?", a: "Nôn mửa, tiêu chảy nhiều, casper (++), mạch 100 l/ph, HA tối đa 70–80 mmHg; mất 6–9% (70–80 ml/kg)." },
    { q: "Mất nước độ 3?", a: "Truỵ mạch hoàn toàn, mất > 10% (100–120 ml/kg), vô niệu, rối loạn nhịp thở, tim nhanh nhỏ, lơ mơ." },
    { q: "Dấu hiệu hồi phục về phân?", a: "Phân chuyển xanh rêu sau 12–24 giờ, sau đó sệt vàng và đặc dần trong 2–4 ngày." },
    { q: "Thời gian cải thiện toan và điện giải khi hồi phục?", a: "2–3 giờ ở người lớn, 8 giờ ở trẻ em; K⁺ có thể tiếp tục giảm." },
    { q: "Biến chứng của tả?", a: "Choáng, truỵ mạch sau 4–12 giờ; toan chuyển hoá; suy thận cấp; hạ đường huyết (trẻ em); hạ K⁺ → loạn nhịp, liệt ruột; viêm loét giác mạc, hoại tử đầu chi." },
    { q: "XN nào giúp chẩn đoán nhanh tả trên lâm sàng?", a: "Soi phân KHV nền đen: VK di động nhanh, bất động với kháng huyết thanh Inaba/Ogawa." },
    { q: "Ý nghĩa cấy phân?", a: "Xác định chẩn đoán và báo dịch; (+) sau khoảng 12–24 giờ." },
    { q: "Chẩn đoán huyết thanh trong tả có giá trị gì?", a: "Chỉ có giá trị trong điều tra dịch tễ." },
    { q: "Điện giải đồ – khí máu điển hình của BN tả?", a: "Na⁺ bình thường, K⁺ bình thường/giảm nhẹ, HCO₃⁻ giảm nặng, pH máu thấp, tăng anion gap; Hct tăng." },
    { q: "3 nguyên tắc điều trị tả?", a: "Cấp cứu truỵ mạch bằng bù nước – điện giải; kháng sinh đặc hiệu; vùng dịch mọi tiêu chảy xử lý như tả." },
    { q: "Phác đồ B?", a: "ORS 75 ml/kg trong 3–4 giờ (mất nước trung bình 6–9%)." },
    { q: "Phác đồ C cho người lớn và trẻ > 12 tháng?", a: "Ringer lactate 100 ml/kg trong 3 giờ: 30 ml/kg trong 30 phút đầu, phần còn lại trong 2 giờ 30 phút." },
    { q: "Phác đồ C cho trẻ < 12 tháng?", a: "Ringer lactate 100 ml/kg trong 6 giờ: 30 ml/kg trong 1 giờ đầu, phần còn lại trong 5 giờ." },
    { q: "Lượng tiếp tục mất theo tính chất phân?", a: "Phân toàn nước trong: 10–20 ml/kg/giờ. Phân nước xanh rêu: tối thiểu 5 ml/kg/giờ." },
    { q: "HA không cải thiện sau 1 giờ bù dịch – làm gì?", a: "Kiểm tra lại tốc độ truyền và lượng nước đang mất." },
    { q: "Thành phần Oresol chuẩn theo slide?", a: "10 g glucose + 3,5 g NaCl + 2,9 g natri citrat + 1,5 g KCl." },
    { q: "Không có Ringer lactate thì thay bằng gì?", a: "2 thể tích NaCl 0,9% + 1 thể tích glucose 5% + 30 mEq/L NaHCO₃." },
    { q: "3 nguyên tắc dùng kháng sinh trong tả?", a: "Chỉ đường uống; thường 3 ngày để sạch VK trong phân; uống ngay sau khi hết nôn (sau bù 3–4 giờ)." },
    { q: "Kháng sinh đầu tay cho người lớn?", a: "Doxycyclin 300 mg uống liều duy nhất (thay thế: azithromycin 1 g hoặc ciprofloxacin 1 g liều duy nhất)." },
    { q: "Thuốc KHÔNG dùng trong điều trị tả?", a: "Chống ỉa chảy, chống nôn, co mạch/nâng HA (dopamin, isuprel), trợ tim, corticoid." },
    { q: "Nuôi dưỡng BN tả?", a: "Ăn uống bình thường sau 3–4 giờ bù nước (hết nôn); trẻ tiếp tục bú mẹ; kẽm cho trẻ 6 tháng – 5 tuổi." },
    { q: "Xử trí người tiếp xúc với BN tả?", a: "Cách ly và điều trị 5 ngày: tetracyclin 500 mg × 4 lần/ngày × 3 ngày hoặc doxycyclin liều duy nhất." },
    { q: "Vaccine Sanchol?", a: "VK chết O1 + O139, uống 2 liều cách 14 ngày, bảo vệ 60–70% trong 5 năm, nhắc lại mỗi 2 năm." },
    { q: "Vaccine Dukoral?", a: "VK chết toàn tế bào O1 (cổ điển + Eltor), uống 2 liều cách 14 ngày, trẻ > 2 tuổi, nhắc lại mỗi 6 tháng." },
    { q: "Vì sao vaccine tả tiêm VK chết không còn dùng?", a: "Tác dụng phụ, hiệu quả thấp (50%), bảo vệ ngắn (3–6 tháng)." },
    { q: "Mốc lịch sử: John Snow, Pacini, Koch?", a: "1849 John Snow – phương thức lây; 1854 Pacini – đặt tên V. cholerae; 1883 Koch – phân lập VK." }
  ],

  /* ---------------------------------------------------------- */
  /* Trắc nghiệm vận dụng – dạng case. ans = vị trí đáp án đúng (0–3); app tự trộn thứ tự khi hiển thị */
  tn: [
    { c: "Nam 30 tuổi, tiêu chảy toàn nước 25 lần/ngày, không sốt, không đau bụng. Soi phân trên kính hiển vi nền đen thấy vi khuẩn di động kiểu “ruồi bay”.",
      q: "Chuỗi cơ chế nào giải thích đúng nhất tình trạng tiêu chảy của bệnh nhân?",
      o: [
        "Tiểu đơn vị B gắn GM1 → A1 tăng hoạt adenylate cyclase → ↑cAMP → crypt tăng tiết Cl⁻ và nước",
        "Tiểu đơn vị A gắn GM1 → B1 ức chế adenylate cyclase → ↓cAMP → villus giảm hấp thu Na⁺ và nước",
        "Vi khuẩn xâm nhập tế bào biểu mô → hoại tử niêm mạc ruột non → mất dịch, máu, protein vào lòng ruột",
        "Tiểu đơn vị B gắn GM1 → A1 tăng hoạt guanylate cyclase → ↑cGMP → goblet tăng hấp thu Cl⁻ và nước"
      ], a: 0,
      g: "Độc tố: B gắn thụ thể GM1, A1 vào tế bào hoạt hoá adenylate cyclase → tăng cAMP → tế bào crypt tăng thải Cl⁻ kéo theo nước, Na⁺, K⁺, HCO₃⁻. Phẩy khuẩn tả không xâm nhập niêm mạc; cơ chế không qua cGMP." },

    { c: "Bệnh nhân tả mất nước độ 2, tỉnh, đã hết nôn. Người nhà thắc mắc: “Ruột đang ‘đổ nước’ ra như vậy thì uống ORS vào có hấp thu được không?”",
      q: "Giải thích nào đúng với sinh bệnh học của bệnh tả?",
      o: [
        "Có, vì tế bào nhung mao không bị độc tố tác động nên khả năng hấp thu nước – điện giải vẫn còn",
        "Không, vì độc tố phá huỷ nhung mao ruột non nên dịch uống vào đều bị thải ra ngoài ngay lập tức",
        "Có, vì độc tố tả chỉ tác động lên đại tràng nên ruột non vẫn hấp thu nước hoàn toàn bình thường",
        "Không, vì niêm mạc ruột bị loét và mất protein nên chỉ có thể bù dịch qua đường tĩnh mạch mà thôi"
      ], a: 0,
      g: "Tế bào villus không bị ảnh hưởng → hấp thu vẫn nguyên vẹn; tiêu chảy chỉ xảy ra khi lượng tiết vượt khả năng tái hấp thu. Vì vậy WHO khuyến cáo uống ORS sớm. Tả là bệnh cục bộ ruột non, không tổn thương niêm mạc." },

    { c: "Bà 55 tuổi dùng omeprazol kéo dài vì viêm dạ dày mạn. Bà cùng 10 người khác ăn một bữa hải sản; chỉ riêng bà bị tả nặng.",
      q: "Yếu tố nào giải thích hợp lý nhất vì sao bà mắc bệnh và nặng hơn?",
      o: [
        "Giảm acid dạ dày làm mất hàng rào dịch vị, nhiều phẩy khuẩn sống sót đến được ruột non hơn",
        "Omeprazol làm tăng thụ thể GM1 ở dạ dày, giúp độc tố tả gắn vào và hoạt động mạnh hơn nhiều",
        "Viêm dạ dày mạn tạo ổ loét giúp phẩy khuẩn xâm nhập vào máu, gây nhiễm khuẩn huyết toàn thân",
        "Người lớn tuổi mất miễn dịch thụ động từ sữa mẹ nên cảm thụ với phẩy khuẩn tả nhiều hơn hẳn"
      ], a: 0,
      g: "Giai đoạn ① là vượt hàng rào dịch vị: phần lớn VK bị diệt bởi acid. Người giảm acid dạ dày (thuốc, cắt dạ dày, viêm dạ dày mạn) cảm thụ nhiều hơn. Phẩy khuẩn tả không xâm nhập máu (trừ một số ca O139)." },

    { c: "Hai người cùng nuốt phải khoảng 10³ phẩy khuẩn tả từ cùng một nguồn: người A uống nước lúc bụng đói, người B nuốt lẫn trong bữa cơm. Người B mắc bệnh, người A không.",
      q: "Cơ chế nào giải thích sự khác biệt này?",
      o: [
        "Thức ăn trung hoà tạm thời acid dịch vị, nên chỉ cần lượng vi khuẩn ít hơn cũng đủ gây bệnh",
        "Thức ăn cung cấp protein giúp phẩy khuẩn sinh nha bào, chống lại được acid của dịch vị dạ dày",
        "Thức ăn làm chậm nhu động nên phẩy khuẩn kịp xâm nhập qua niêm mạc dạ dày để vào máu",
        "Uống nước lúc đói làm loãng độc tố nên độc tố không đủ nồng độ để gắn vào thụ thể ở ruột"
      ], a: 0,
      g: "Cần 10³–10⁶ VK để gây bệnh, nhưng chỉ 10²–10⁴ nếu nuốt cùng thức ăn vì thức ăn trung hoà tạm thời acid dịch vị. V. cholerae không sinh nha bào." },

    { c: "Nam 45 tuổi, tả 8 giờ: mạch nhanh nhỏ, thở nhanh sâu. Xét nghiệm: Na⁺ 138 mmol/L, HCO₃⁻ 10 mmol/L, pH 7,18.",
      q: "Cách giải thích nào phù hợp với kết quả xét nghiệm?",
      o: [
        "Phân tả có điện giải gần bằng huyết tương nên Na⁺ ít thay đổi, còn mất nhiều HCO₃⁻ gây toan",
        "Phân tả nhược trương nên Na⁺ máu tăng, còn toan là do vi khuẩn xâm nhập máu sinh acid lactic",
        "Phân tả ưu trương nên Na⁺ máu giảm nặng, còn toan là do mất nhiều Cl⁻ qua chất nôn kéo dài",
        "Phân tả gần như không có điện giải nên Na⁺ không đổi, còn toan là do suy thận ngay giờ đầu"
      ], a: 0,
      g: "Phân tả có nồng độ điện giải tương đương huyết tương → mất nước đẳng trương, Na⁺ máu bình thường. Phân chứa nhiều HCO₃⁻ và K⁺ → toan chuyển hoá (pH thấp, HCO₃⁻ giảm nặng) và mất K⁺." },

    { c: "Bé 3 tuổi bị tả nặng, được truyền Ringer lactate 6 giờ, huyết động đã ổn. Sau đó bé chướng bụng, giảm nhu động ruột, điện tim có sóng U. Lúc nhập viện K⁺ máu bình thường.",
      q: "Nhận định nào đúng nhất?",
      o: [
        "Hạ K⁺ do mất qua phân; lúc đầu toan chuyển hoá làm K⁺ máu bị đánh giá sai, sau chỉnh toan mới lộ",
        "Tăng K⁺ do suy thận cấp; lúc đầu kiềm chuyển hoá kéo K⁺ vào trong tế bào nên K⁺ bị che lấp đi",
        "Hạ Na⁺ do bù dịch nhược trương; lúc đầu cô đặc máu làm Na⁺ tăng giả nên không phát hiện được sớm",
        "Hạ Ca²⁺ do mất qua chất nôn; lúc đầu toan chuyển hoá làm Ca²⁺ ion hoá tăng nên không triệu chứng"
      ], a: 0,
      g: "Slide: ngày đầu có toan chuyển hoá có thể đánh giá sai tình trạng thiếu K⁺; sau bù nước và chỉnh toan → hạ K⁺ nặng ở trẻ em do mất nhiều K⁺ qua phân. Hạ K⁺ → liệt ruột, loạn nhịp. Hồi phục: “K⁺ có thể tiếp tục giảm”." },

    { c: "Nam 40 tuổi, tả ngày 1: nôn mửa, tiêu chảy nhiều, casper (++), mạch 100 lần/phút, huyết áp tối đa 75 mmHg, còn tỉnh, chưa vô niệu.",
      q: "Mức độ mất nước và lượng dịch cần bù theo giáo trình?",
      o: [
        "Độ 2, mất khoảng 6–9% trọng lượng (70–80 ml/kg), bù khoảng 60–80 ml/kg",
        "Độ 1, mất dưới 5% trọng lượng (khoảng 50 ml/kg), bù khoảng 40–50 ml/kg",
        "Độ 3, mất trên 10% trọng lượng (100–120 ml/kg), bù khoảng 100–110 ml/kg",
        "Độ 2, mất khoảng 6–9% trọng lượng (100–120 ml/kg), bù khoảng 40–50 ml/kg"
      ], a: 0,
      g: "Độ 2: nôn mửa, tiêu chảy nhiều, casper (++), mạch 100, HA tối đa 70–80 mmHg; mất 6–9% (70–80 ml/kg), bù 60–80 ml/kg. Độ 1 HA còn ổn định; độ 3 truỵ mạch hoàn toàn, vô niệu." },

    { c: "Nam 25 tuổi, nặng 60 kg, tả: lơ mơ, mắt trũng rất sâu, véo da mất rất lâu, mạch quay không bắt được.",
      q: "Y lệnh bù dịch nào đúng trong giai đoạn đầu?",
      o: [
        "Ringer lactate 6 L trong 3 giờ: 1,8 L trong 30 phút đầu, 4,2 L trong 2 giờ 30 phút sau",
        "Ringer lactate 6 L trong 6 giờ: 1,8 L trong 1 giờ đầu, 4,2 L trong 5 giờ tiếp theo sau đó",
        "ORS 4,5 L uống trong 3–4 giờ, cho uống thêm sau mỗi lần bệnh nhân đi tiêu chảy lỏng",
        "NaCl 0,9% 3 L trong 3 giờ kèm dopamin để nâng nhanh huyết áp trong 30 phút đầu tiên"
      ], a: 0,
      g: "Mất nước nặng → phác đồ C: Ringer lactate 100 ml/kg (60 kg → 6 L). Người lớn và trẻ > 12 tháng: trong 3 giờ, 30 ml/kg (1,8 L) trong 30 phút đầu, còn lại trong 2 giờ 30. Lịch 6 giờ dành cho trẻ < 12 tháng. Không dùng thuốc nâng HA." },

    { c: "Bé 8 tháng tuổi, nặng 8 kg, tả: li bì, không uống được, mắt trũng rất sâu, mạch rất yếu.",
      q: "Y lệnh bù dịch đúng là:",
      o: [
        "Ringer lactate 800 ml trong 6 giờ: 240 ml trong 1 giờ đầu, 560 ml trong 5 giờ sau",
        "Ringer lactate 800 ml trong 3 giờ: 240 ml trong 30 phút đầu, 560 ml trong 2,5 giờ sau đó",
        "ORS 600 ml uống trong 3–4 giờ, cho uống thêm theo nhu cầu sau mỗi lần đi ngoài",
        "Ringer lactate 400 ml trong 6 giờ: 240 ml trong 1 giờ đầu, 160 ml trong 5 giờ sau"
      ], a: 0,
      g: "Trẻ < 12 tháng, mất nước nặng: 100 ml/kg trong 6 giờ (8 kg → 800 ml); 30 ml/kg (240 ml) trong 1 giờ đầu, phần còn lại trong 5 giờ. ORS 75 ml/kg là phác đồ B (mất nước trung bình)." },

    { c: "Bệnh nhân tả mất nước nặng đang truyền phác đồ C. Sau 1 giờ, huyết áp vẫn không đo được.",
      q: "Bước xử trí tiếp theo phù hợp nhất?",
      o: [
        "Kiểm tra lại tốc độ truyền và lượng nước đang tiếp tục mất để điều chỉnh lượng dịch bù",
        "Dùng ngay dopamin hoặc corticoid để nâng huyết áp, đồng thời giảm bớt tốc độ dịch truyền",
        "Ngừng truyền và chuyển sang uống ORS vì đường tĩnh mạch không còn hiệu quả bù dịch",
        "Cho thuốc cầm tiêu chảy và thuốc chống nôn để giảm lượng mất trước khi truyền tiếp"
      ], a: 0,
      g: "Slide: nếu HA không cải thiện sau 1 giờ → kiểm tra lại tốc độ truyền và lượng nước đang mất. GT: không dùng thuốc nâng HA, corticoid, chống ỉa chảy, chống nôn." },

    { c: "Bệnh nhân tả đã có mạch, huyết áp; nước tiểu 0,8 ml/kg/giờ. Bệnh nhân vẫn tiếp tục đi phân toàn nước trong.",
      q: "Đánh giá và hướng xử trí nào đúng?",
      o: [
        "Thận còn tốt; mất khoảng 10–20 ml/kg/giờ, tiếp tục bù theo nhập – xuất, chưa giảm tốc độ",
        "Thận còn tốt; mất tối thiểu 5 ml/kg/giờ, giảm ngay tốc độ truyền xuống 20–30 giọt/phút",
        "Thận đã suy; mất khoảng 30–40 ml/kg/giờ, cần truyền thêm dopamin để giữ cho huyết áp ổn",
        "Thận đã hồi phục; lượng mất không còn đáng kể nữa nên ngừng truyền và cho ra viện sớm"
      ], a: 0,
      g: "Nước tiểu 0,5–1 ml/kg/giờ sau khi có HA → thận còn tốt, tiếp tục bù TM. Phân toàn nước trong: mất 10–20 ml/kg/giờ (phân xanh rêu: ≥ 5 ml/kg/giờ). GT: đừng vội giảm tốc độ xuống 20–30 giọt/phút vì dễ truỵ mạch lại." },

    { c: "Sản phụ 28 tuổi, thai 28 tuần, tả mất nước trung bình, đã bù dịch 3 giờ và hết nôn.",
      q: "Lựa chọn kháng sinh hợp lý và an toàn nhất?",
      o: [
        "Azithromycin 1 g uống liều duy nhất, uống ngay sau khi bệnh nhân đã hết nôn",
        "Ciprofloxacin 1 g uống liều duy nhất, uống ngay khi bệnh nhân vừa nhập viện",
        "Tetracyclin 500 mg tiêm tĩnh mạch 4 lần/ngày, dùng liên tục trong 3 ngày liền",
        "Không dùng kháng sinh vì bệnh tả ở phụ nữ có thai là bệnh tự giới hạn được"
      ], a: 0,
      g: "Azithromycin liều duy nhất là điều trị được ưa dùng; fluoroquinolon và tetracyclin không khuyến cáo cho PNCT (bảng chi tiết). Kháng sinh chỉ dùng đường uống, sau khi hết nôn." },

    { c: "Bệnh nhân tả nặng vừa nhập viện, nôn liên tục, huyết áp không đo được. Một thực tập sinh đề nghị tiêm ceftriaxon tĩnh mạch ngay.",
      q: "Nhận xét nào đúng?",
      o: [
        "Chưa phù hợp: ưu tiên bù dịch; kháng sinh chỉ uống, cho sau khi hết nôn (bù 3–4 giờ)",
        "Phù hợp: kháng sinh tiêm có tác dụng nhanh hơn nên phải dùng trước khi bắt đầu bù dịch",
        "Chưa phù hợp: tả là bệnh do virus nên mọi kháng sinh đều không có tác dụng điều trị",
        "Phù hợp: kháng sinh tiêm làm giảm ngay lượng phân nên giảm được lượng dịch cần bù"
      ], a: 0,
      g: "Nguyên tắc: cấp cứu truỵ mạch bằng bù nước – điện giải trước. Kháng sinh chỉ dùng đường uống (đường tiêm không có lợi), cho ngay sau khi hết nôn, thường sau bù nước 3–4 giờ." },

    { c: "Vợ của một bệnh nhân tả, sống cùng nhà, hiện chưa có triệu chứng gì.",
      q: "Xử trí đúng với người này?",
      o: [
        "Cách ly theo dõi 5 ngày, điều trị bằng doxycyclin liều duy nhất hoặc tetracyclin 3 ngày",
        "Tiêm vaccine tả bất hoạt ngay, không cần cách ly vì vaccine đã bảo vệ chỉ sau 24 giờ",
        "Cách ly theo dõi 14 ngày, dùng ciprofloxacin tiêm tĩnh mạch liên tục trong suốt 7 ngày",
        "Không cần theo dõi gì vì người chưa có triệu chứng thì không thể trở thành nguồn lây"
      ], a: 0,
      g: "Khi có ca bệnh: cách ly và điều trị người tiếp xúc trong 5 ngày – tetracyclin 500 mg × 4 lần/ngày × 3 ngày hoặc doxycyclin liều duy nhất. Người ủ bệnh, người mang khuẩn vẫn có thể là nguồn lây." },

    { c: "6 người cùng ăn bánh kem trong một bữa tiệc. Khoảng 2 giờ sau, cả nhóm nôn dữ dội, tiêu chảy, phân có mùi thối; tiêu chảy hết sau vài giờ.",
      q: "Chẩn đoán phù hợp nhất?",
      o: [
        "Nhiễm độc thức ăn do tụ cầu vàng: độc tố tác dụng nhanh, nôn nhiều, tiêu chảy ngắn",
        "Bệnh tả: khởi phát đột ngột, nôn trước tiêu chảy, phân lỏng có mùi thối đặc trưng",
        "Lỵ trực khuẩn: ủ bệnh rất ngắn, nôn nhiều hơn tiêu chảy, không đau bụng, không sốt cao",
        "Ngộ độc arsenic: tiêu chảy xuất hiện chậm và kéo dài, phân thối, có nhầy máu kèm"
      ], a: 0,
      g: "Tụ cầu vàng: phân thối, độc tố tác dụng nhanh hơn, tiêu chảy ngắn hơn, nôn nhiều hơn. Tả: phân tanh, tiêu chảy trước, nôn sau. Ngộ độc độc chất: tiêu chảy chậm, kéo dài, có tiền sử tiếp xúc." },

    { c: "Trong mùa dịch tả, nam 20 tuổi nhập viện: sốt 39 °C, đau bụng, vẻ mặt nhiễm trùng, nhức đầu, tiêu chảy phân lỏng có mùi thối.",
      q: "Đặc điểm nào giúp nghĩ đến bệnh khác hơn là tả?",
      o: [
        "Sốt cao, đau bụng, vẻ mặt nhiễm trùng, phân thối – không phù hợp với tả điển hình",
        "Tiêu chảy nhiều lần trong ngày – không phù hợp vì tả thường chỉ đi dưới 5 lần/ngày",
        "Không nôn trước khi tiêu chảy – không phù hợp vì tả luôn nôn trước rồi mới tiêu chảy",
        "Mất nước rõ rệt – không phù hợp vì tả là bệnh cục bộ nên hiếm khi gây mất nước nặng"
      ], a: 0,
      g: "Salmonella/Shigella: phân thối, đau bụng, vẻ mặt nhiễm trùng, sốt, nhức đầu. Tả: không sốt hoặc sốt nhẹ, không đau bụng, phân tanh; tiêu chảy xuất hiện trước, nôn sau. Lưu ý: vùng dịch vẫn phải xử lý mọi tiêu chảy như tả." },

    { c: "Trạm y tế xã vùng có dịch tiếp nhận bệnh nhân tiêu chảy nước vo gạo. Cần một xét nghiệm cho kết quả nhanh ngay tại chỗ để định hướng.",
      q: "Xét nghiệm và kết quả nào phù hợp nhất?",
      o: [
        "Soi phân kính hiển vi nền đen: vi khuẩn di động nhanh, bất động khi thêm kháng huyết thanh",
        "Soi phân kính hiển vi thường: thấy rất nhiều phẩy khuẩn Gram âm kèm rất nhiều bạch cầu",
        "Huyết thanh chẩn đoán: thấy kháng thể kháng độc tố trong máu ngay từ ngày đầu tiên của bệnh",
        "Cấy máu trên môi trường kiềm: phẩy khuẩn tả mọc và cho kết quả dương tính chỉ sau 1 giờ"
      ], a: 0,
      g: "KHV nền đen: VK cong, di động nhanh (ruồi bay), bị bất hoạt bởi kháng huyết thanh Inaba/Ogawa → chẩn đoán nhanh. KHV thường không thấy VK tả, phân không có HC, BC. Huyết thanh chẩn đoán chỉ dùng điều tra dịch tễ." },

    { c: "Sau vụ dịch, đoàn điều tra lấy máu người đã khỏi bệnh và người tiếp xúc để tìm kháng thể kháng vi khuẩn và kháng thể kháng độc tố tả.",
      q: "Giá trị của xét nghiệm này là gì?",
      o: [
        "Có giá trị điều tra dịch tễ, không dùng để chẩn đoán xác định cho từng bệnh nhân",
        "Có giá trị chẩn đoán nhanh tại giường, thay thế được cả việc soi phân và cấy phân",
        "Có giá trị theo dõi đáp ứng kháng sinh, quyết định thời điểm ngừng doxycyclin",
        "Có giá trị phân biệt biotype cổ điển và Eltor, thay cho ngưng kết huyết thanh"
      ], a: 0,
      g: "Slide: chẩn đoán huyết thanh tìm KT chống VK và KT chống độc tố chỉ có giá trị trong điều tra dịch tễ." },

    { c: "Một vụ dịch tả lan rộng ở nhiều tỉnh ven biển. Phần lớn người nhiễm không có triệu chứng; vi khuẩn tồn tại lâu trong nước lợ cửa sông.",
      q: "Tác nhân được nghĩ đến nhiều nhất là:",
      o: [
        "V. cholerae O1 biotype Eltor: tồn tại tốt ở môi trường, khoảng 80% nhiễm không triệu chứng",
        "V. cholerae O1 biotype cổ điển: hiện đang gây dịch lan rộng khắp các nước châu Á, châu Phi",
        "V. cholerae non-O1 không phải O139: là nhóm đã gây ra các đại dịch tả lớn nhất trong lịch sử",
        "V. parahaemolyticus: gây bệnh tả điển hình, độc tố tác dụng chậm và tiêu chảy kéo dài hơn"
      ], a: 0,
      g: "Eltor: tồn tại tốt hơn ở môi trường tự nhiên, gây dịch lan xa hơn, 80% nhiễm không triệu chứng. Biotype cổ điển nay chỉ còn ở Bangladesh. Chỉ O1 và O139 gây bệnh tả." },

    { c: "Một huyện ven biển không ghi nhận ca tả nào suốt mùa lạnh, nhưng mùa nóng năm sau dịch lại bùng phát ở vùng cửa sông.",
      q: "Giải thích phù hợp nhất cho sự duy trì mầm bệnh giữa hai vụ dịch?",
      o: [
        "Vi khuẩn không độc lực tồn tại trong nước tự nhiên, là nguồn duy trì bệnh giữa các vụ dịch",
        "Gia súc sống ven sông mang trùng mạn tính, là nguồn lây chính duy trì bệnh giữa các vụ dịch",
        "Người mang trùng mạn trong túi mật rất phổ biến, là nguồn lây chủ yếu giữa các vụ dịch",
        "Phẩy khuẩn tạo nha bào trong đất ven sông, sống nhiều năm rồi nảy mầm khi trời nóng lên"
      ], a: 0,
      g: "Slide: VK không có độc lực trong môi trường nước tự nhiên là nguồn duy trì bệnh giữa các vụ dịch; số lượng và độc lực thay đổi theo nhiệt độ. Không có mang trùng ở súc vật; mang trùng mạn túi mật rất hiếm; VK không sinh nha bào." },

    { c: "Bệnh nhân tả sau 18 giờ bù dịch: hết nôn, da hồng, mạch – huyết áp ổn, phân chuyển sang nước xanh rêu.",
      q: "Đánh giá và xử trí nào phù hợp?",
      o: [
        "Vẫn mất tối thiểu 5 ml/kg/giờ; tiếp tục bù theo nhập – xuất và theo dõi K⁺ máu",
        "Không còn mất nước nữa; ngừng mọi dịch bù và không cần theo dõi điện giải nữa",
        "Đây là dấu hiệu bội nhiễm; cần chuyển ngay sang kháng sinh tiêm tĩnh mạch",
        "Vẫn mất 10–20 ml/kg/giờ; tăng tốc độ truyền trở lại như mức ban đầu của phác đồ C"
      ], a: 0,
      g: "Phân xanh rêu là dấu hiệu hồi phục (sau 12–24 giờ) nhưng vẫn mất tối thiểu 5 ml/kg/giờ. Giai đoạn hồi phục K⁺ có thể tiếp tục giảm → phải theo dõi." },

    { c: "Bé 2 tuổi bị tả, đã bù dịch 4 giờ, hết nôn, đang bú mẹ. Mẹ hỏi có nên cho bé nhịn ăn để “ruột được nghỉ”.",
      q: "Tư vấn đúng là:",
      o: [
        "Cho ăn uống bình thường, tiếp tục bú mẹ và bổ sung kẽm vì bé trong độ tuổi 6 tháng – 5 tuổi",
        "Nhịn ăn 24 giờ cho ruột nghỉ, tạm ngừng bú mẹ để tiêu chảy không nặng thêm và mất nước",
        "Chỉ cho uống ORS, ngừng bú mẹ đến khi phân sệt vàng hoàn toàn rồi mới cho ăn lại bình thường",
        "Cho ăn bình thường nhưng ngừng bú mẹ; chỉ bổ sung kẽm khi trẻ dưới 6 tháng tuổi mà thôi"
      ], a: 0,
      g: "Nuôi dưỡng: sau 3–4 giờ điều trị (sau bù nước, hết nôn) cho ăn uống bình thường; trẻ tiếp tục bú mẹ; dùng kẽm ở trẻ 6 tháng – 5 tuổi." },

    { c: "Trung tâm y tế cần chọn vaccine tả đường uống bảo vệ được cả V. cholerae O1 và O139, thời gian bảo vệ khoảng 5 năm.",
      q: "Lựa chọn và cách dùng đúng là:",
      o: [
        "Sanchol: uống 2 liều cách 14 ngày, bảo vệ 60–70%, nhắc lại mỗi 2 năm",
        "Dukoral: uống 2 liều cách 14 ngày, chỉ chứa O1, nhắc lại mỗi 6 tháng",
        "Vaccine tiêm VK chết: hiệu quả khoảng 50%, bảo vệ 3–6 tháng mỗi lần",
        "Orachol: uống 1 liều, chứa O1 và O139 bất hoạt, nhắc lại sau mỗi 10 năm"
      ], a: 0,
      g: "Sanchol (O1 + O139): uống 2 liều cách 14 ngày, bảo vệ 60–70% trong 5 năm, nhắc lại mỗi 2 năm. Dukoral chỉ O1. Orachol là VK O1 sống giảm độc lực, 1 liều. Vaccine tiêm đã ngưng dùng." },

    { c: "Một xã vùng lũ có dịch tả; nhà tiêu bị ngập, phân tràn ra ruộng và nguồn nước. Cán bộ y tế dùng sơ đồ đường lây “F” để lập kế hoạch.",
      q: "Biện pháp nào tác động vào HÀNG RÀO SƠ CẤP?",
      o: [
        "Xử lý an toàn phân, chất thải để phân không lan ra nước, tay, ruồi và đất ngay từ đầu",
        "Đun sôi nước và nấu chín thức ăn trước khi ăn để diệt vi khuẩn đã nhiễm vào thực phẩm",
        "Rửa tay bằng xà phòng trước khi ăn để ngăn vi khuẩn từ tay đi vào thức ăn và vào miệng",
        "Uống kháng sinh dự phòng đại trà cho toàn bộ người dân trong xã, kể cả người lành"
      ], a: 0,
      g: "Hàng rào sơ cấp đứng giữa phân và 4 “F” (nước, tay, ruồi, đất) → xử lý phân, chất thải. Đun sôi, nấu chín, rửa tay trước ăn thuộc hàng rào thứ cấp (chặn trước thức ăn/người mới). Dự phòng KS chỉ cho người tiếp xúc trực tiếp." },

    { c: "Bệnh nhân tả nặng nhập viện muộn, bù dịch chậm. Sau 24 giờ huyết áp đã ổn nhưng vô niệu; ure, creatinin tăng; K⁺ 6,2 mmol/L.",
      q: "Nhận định đúng nhất?",
      o: [
        "Suy thận cấp do giảm tưới máu kéo dài; K⁺ máu tăng do thận không thải được kali",
        "Hạ K⁺ máu do mất qua phân; K⁺ 6,2 chỉ là kết quả giả do mẫu máu bị cô đặc nhiều",
        "Hội chứng tan máu urê huyết do độc tố tả vào máu và phá huỷ rất nhiều hồng cầu",
        "Nhiễm khuẩn huyết do phẩy khuẩn O1 lan vào máu gây suy đa tạng và tăng kali máu"
      ], a: 0,
      g: "Mất nước kéo dài → suy tuần hoàn → suy thận cấp (biến chứng). Slide: K⁺ giảm nhưng có thể tăng nếu có suy thận cấp. Độc tố tả và V. cholerae O1 không gây tổn thương ngoài hệ tiêu hoá." },

    { c: "Tại vùng đang có dịch tả, một bà mẹ đưa con 5 tuổi đến trạm y tế vì tiêu chảy 3 lần phân lỏng, chưa có xét nghiệm.",
      q: "Thái độ xử trí đúng theo nguyên tắc điều trị?",
      o: [
        "Xử lý như một ca tả: đánh giá mất nước, bù dịch, báo cáo và theo dõi theo quy trình",
        "Chờ kết quả cấy phân dương tính rồi mới xử lý như tả để tránh báo cáo dịch sai lệch",
        "Cho thuốc cầm tiêu chảy về nhà vì trẻ đi ít lần, chưa đủ tiêu chuẩn chẩn đoán tả",
        "Chỉ cần làm huyết thanh chẩn đoán tìm kháng thể, nếu âm tính thì loại trừ được bệnh tả"
      ], a: 0,
      g: "Nguyên tắc: trong khu vực có dịch, mọi trường hợp ỉa chảy phải được xử lý như tả. Không dùng thuốc chống ỉa chảy. Huyết thanh chẩn đoán chỉ để điều tra dịch tễ." }
  ]
});
