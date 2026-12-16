/* ============================================================
   BÀI 5 – BỆNH THUỶ ĐẬU (giáo trình: Bài 5)
   Nguồn chính: slide ThS.BS. Đoàn Thị Mỹ Duyên (46 slide, OneNote)
   Bổ sung: Giáo trình Truyền nhiễm ĐH KTYD Đà Nẵng 2020, tr. 26–32
   [GT] = ý lấy từ giáo trình · [!] = slide và giáo trình khác nhau
   ============================================================ */
addLesson({
  id: "bai-05",
  so: 5,
  ten: "Bệnh thuỷ đậu",
  nguon: "Slide (46 slide) + Giáo trình tr. 26–32",
  mucTieu: [
    "Trình bày được nguyên nhân, đường lây, đặc điểm dịch tễ, cơ chế bệnh sinh và giải phẫu bệnh của bệnh thuỷ đậu.",
    "Trình bày được triệu chứng và biến chứng của bệnh thuỷ đậu.",
    "Trình bày được chẩn đoán xác định và chẩn đoán phân biệt bệnh thuỷ đậu.",
    "Trình bày được phương pháp điều trị và dự phòng bệnh thuỷ đậu."
  ],

  phan: [
    {
      h: "1. Đại cương và tác nhân",
      blocks: [
        { t: "list", items: [
          "**Varicella-zoster virus (VZV)** gây **2 bệnh cảnh**: ==thuỷ đậu (chickenpox)== và ==zona (shingles)==.",
          "**Thuỷ đậu**: bệnh nhiễm trùng **dễ lây**, biểu hiện chính là **phát ban dạng phỏng nước ở da và niêm mạc**; đa số **lành tính**, đôi khi **tử vong do biến chứng**.",
          "**Zona**: thường gặp ở người **> 60 tuổi**, do ==tái hoạt VZV tiềm tàng== trước đó; biểu hiện **bóng nước và đau nổi bật**.",
          "[GT] Thuỷ đậu = **đáp ứng miễn dịch tiên phát** với virus; zona = virus **tái hoạt động** từ dạng im lặng ở **hạch rễ lưng thần kinh cảm giác**.",
          "[GT] Lây theo **đường hô hấp**; ban mọc **thành nhiều đợt cách nhau 3–4 ngày**."
        ]},
        { t: "list", title: "Virus VZV", items: [
          "Họ ==Herpesviridae==; hình cầu, **20 mặt đối xứng**, kích thước **150–200 nm**.",
          "Mang ==2 chuỗi DNA==; **vỏ bọc chứa lipid** với hàng rào **glycoprotein**.",
          "[GT] **Kém bền vững ngoài cơ thể**; nuôi cấy trong tế bào phôi gà và môi trường mô."
        ]},
        { t: "timeline", title: "Lịch sử [GT]", items: [
          { k: "1694", v: "**Richard Morton** (Anh) thông báo bệnh lần đầu." },
          { k: "1765", v: "**Vogel** đặt tên **Varicella**." },
          { k: "1767", v: "**Heberden**: thuỷ đậu là bệnh **riêng biệt** (trước đó coi là đậu mùa nhẹ)." },
          { k: "1875", v: "**Steiner** chứng minh là bệnh truyền nhiễm." },
          { k: "1911–1917", v: "**Aragao**, **Paschen** chứng minh mầm bệnh là virus." },
          { k: "1925", v: "**Kindratitf** mô tả zona." }
        ]},
        { t: "note", kind: "tip", text: "Thời sự (slide): 2023 Hà Nội số ca thuỷ đậu tăng **gần 140 lần** so với cùng kỳ, bùng phát cả ở **người lớn**; có ca **32 tuổi khoẻ mạnh tử vong sau 4 ngày** khởi bệnh → thuỷ đậu người lớn **không phải bệnh nhẹ**." }
      ]
    },

    {
      h: "2. Dịch tễ",
      blocks: [
        { t: "list", items: [
          "==Người là nguồn bệnh duy nhất==.",
          "Bệnh xảy ra **quanh năm**, tập trung ==tháng 3 – tháng 5== (GT: cuối đông, đầu xuân).",
          "Hầu hết BN là **trẻ em**: ==90% ở trẻ < 13 tuổi== (GT: dễ mắc 1–14 tuổi; ~10% người lớn > 20 tuổi; ở nước nhiệt đới người lớn mắc nhiều hơn).",
          "**Nam và nữ** có khả năng mắc như nhau.",
          "[GT] Hay bùng phát ở nơi **đông đúc**: nhà trẻ, trường học, khu tập thể; có thể nhiễm VZV mà không biểu hiện lâm sàng."
        ]},
        { t: "list", title: "Đường lây và thời gian lây", items: [
          "==Đường hô hấp== (giọt nước bọt, dịch họng khi ho, hắt hơi); **một số ít** do **tiếp xúc trực tiếp với bóng nước**.",
          "Thời gian lây: ==từ 24 giờ trước phát ban đến khi các nốt đóng vảy== (trung bình **7–8 ngày**).",
          "[GT] Trẻ nhỏ có thể **mắc thuỷ đậu sau tiếp xúc người lớn bị zona**; ngược lại người lớn **ít khi** bị zona sau tiếp xúc trẻ thuỷ đậu."
        ]},
        { t: "list", title: "Miễn dịch", items: [
          "Thuỷ đậu gây ==miễn dịch vĩnh viễn== sau nhiễm tiên phát; tuy nhiên **ít trường hợp mắc lần 2** (GT: ~**1%** tái nhiễm).",
          "Thuỷ đậu lần 2 thường ở người **tổn thương hệ miễn dịch**, hoặc **đã chủng ngừa nhưng đáp ứng không đầy đủ**.",
          "Lần 2 thường **nhẹ**, đôi khi có cả triệu chứng **thuỷ đậu lẫn zona**."
        ]}
      ]
    },

    {
      h: "3. Sinh bệnh học và giải phẫu bệnh",
      blocks: [
        { t: "flow", title: "TỪ NIÊM MẠC HÔ HẤP → BÓNG NƯỚC → ẨN Ở HẠCH → ZONA", steps: [
          { h: "VZV vào niêm mạc đường hô hấp (vòng Waldeyer)", d: ["Sinh sản, phát triển tại **tế bào thượng bì đường hô hấp**, lan sang tế bào khác", "[GT] Đến **hệ liên võng nội mô**, tăng sinh tại đây"] },
          { h: "Vào máu (nhiễm virus máu qua tế bào T)", d: ["==Gây nhiễm monocyte để đến da, niêm mạc==, tổn thương tế bào thượng bì"] },
          { h: "Tại da, niêm mạc: tạo bóng nước", d: [
            "**Tế bào đáy và tế bào gai** của nội mạc vi quản trong lớp sừng **phình ra**, chứa nhiều dịch tiết",
            "Xuất hiện ==tế bào đa nhân khổng lồ chứa thể vùi== (cơ sở của **phết Tzanck**)",
            "Bóng nước **một ngăn** [GT] → chọc kim là xẹp ngay"
          ]},
          { h: "Tổn thương mạch máu tại bóng nước", d: ["→ **xuất huyết, hoại tử**", "Bóng nước **đục**: nhiều **BC đa nhân**, tế bào thoái hoá, fibrin và ==rất nhiều VZV=="] },
          { h: "Virus đi ngược theo sợi trục thần kinh cảm giác → ẩn ở hạch rễ lưng (tiềm tàng)" },
          { h: "Khi miễn dịch giảm (tuổi già, SGMD): tái hoạt → đi xuôi theo dây thần kinh ra da", d: ["→ **ZONA**: bóng nước theo **khoanh da (dermatome)**, một bên, đau nhiều"] }
        ]},
        { t: "note", kind: "key", text: "Liên hệ lâm sàng: virus **vào máu theo nhiều đợt** → ban **mọc nhiều đợt**, trên một vùng da có **đủ lứa tuổi tổn thương**. Bóng nước **chứa rất nhiều virus** → tiếp xúc trực tiếp cũng lây; vỡ bóng nước → **bội nhiễm**." }
      ]
    },

    {
      h: "4. Lâm sàng – 4 thời kỳ",
      blocks: [
        { t: "flow", title: "Ủ BỆNH → KHỞI PHÁT → TOÀN PHÁT → HỒI PHỤC", steps: [
          { h: "Ủ BỆNH: 10–20 ngày, trung bình 14–15 ngày", d: [
            "**Ngắn hơn** ở BN **suy giảm miễn dịch**",
            "**Dài hơn** nếu đã dùng **globulin miễn dịch** sau phơi nhiễm"
          ]},
          { h: "KHỞI PHÁT: khoảng 24–48 giờ", d: [
            "**Sốt**",
            "Một số BN có **hồng ban không thâm nhiễm**, vài mm, nổi trên da bình thường, tồn tại **~24 giờ** trước khi thành bóng nước; có thể ngứa",
            "[GT] Có thể không sốt/sốt nhẹ, mỏi cơ khớp, nhức đầu, trẻ quấy khóc; có ca sốt cao 39–40 °C, co giật, viêm họng"
          ]},
          { h: "TOÀN PHÁT: bóng nước ở da, niêm mạc", d: [
            "==Triệu chứng quan trọng và đặc hiệu là bóng nước== ở da, niêm mạc",
            "Khi mọc bóng nước BN ==giảm sốt hoặc không sốt=="
          ]},
          { h: "HỒI PHỤC: sau ~1 tuần bóng nước đóng mày", d: [
            "Cơ địa bình thường: ==không để lại sẹo==; **giảm sắc tố** tại chỗ kéo dài nhiều ngày – nhiều tuần",
            "Bóng nước **bội nhiễm** có thể để lại **sẹo nhỏ**"
          ]}
        ]},
        { t: "note", kind: "warn", text: "[!] Giáo trình: ủ bệnh **10–21 ngày (TB 14–17)**; khởi phát **~24 giờ**; nốt tự khô sau **4–6 ngày**, vảy bong sau 1 tuần. Làm bài theo **slide**: ủ bệnh **10–20 (TB 14–15)**, khởi phát **24–48 giờ**." },
        { t: "list", title: "Đặc điểm bóng nước (thời kỳ toàn phát)", items: [
          "Hình **tròn, hình giọt nước** trên **viền da màu hồng**; đường kính **3–13 mm**, ==đa số < 5 mm==.",
          "Ban đầu chứa **dịch trong**, ==sau 24 giờ hoá đục==.",
          "==Bắt đầu ở thân mình, sau đó lan ra mặt, tứ chi==.",
          "Mọc ==nhiều đợt== trên một vùng da → ==nhiều lứa tuổi tổn thương cùng lúc==: dát/sẩn, bóng nước trong, bóng nước già (đục, đóng mày).",
          "Một số trường hợp có **bóng nước xuất huyết**.",
          "Có thể mọc ở **niêm mạc** miệng, tiêu hoá, hô hấp, tiết niệu, âm đạo, **mi mắt, kết mạc**.",
          "BN có thể **ngứa**, đôi khi **hạch ngoại biên to**."
        ]},
        { t: "list", title: "Chi tiết thêm từ giáo trình [GT]", items: [
          "Nốt phỏng **rất nông như đặt trên mặt da**, sau 24–48 giờ ngả vàng, ~5 mm, quanh có **quầng đỏ 1 mm**, một số **lõm trung tâm**.",
          "Mọc **dày ở bụng, ngực, mặt trước chân**; thưa ở mặt; ==lòng bàn tay, bàn chân hầu như không có==; ==chân tóc bao giờ cũng có==; chi dưới mọc sau cùng.",
          "Mọc liên tục trong **5 ngày đầu**, mỗi đợt cách **3–4 ngày**.",
          "Niêm mạc miệng: nốt vỡ thành **loét nông**, chảy nước dãi, nuốt đau."
        ]},
        { t: "table", title: "Mức độ nặng theo cơ địa (slide)", head: ["Đối tượng", "Đặc điểm"], rows: [
          ["**Chung**", "==Bóng nước càng nhiều, bệnh càng nặng=="],
          ["**Trẻ nhỏ**", "**Nhẹ hơn trẻ lớn**; tỷ lệ tử vong trẻ miễn dịch bình thường **< 2/100.000**"],
          ["**Người lớn** [GT]", "Sốt cao, **nhiễm độc toàn thân nặng**; viêm phổi hay gặp hơn trẻ em"],
          ["**Suy giảm miễn dịch** (bẩm sinh, mắc phải)", "Nặng hơn; ==biến chứng 30–50%==; hồi phục **kéo dài gấp 3 lần**; tử vong đáng kể nếu không điều trị tích cực"]
        ]},
        { t: "list", title: "Thể lâm sàng [GT]", items: [
          "**Thể thông thường điển hình**.",
          "**Thể nhẹ**: không sốt, ban thưa, không thành phỏng nước, hoặc khu trú một vùng.",
          { x: "**Thể bất thường** (diễn biến nặng, tử vong cao):", sub: [
            "Nốt **bội nhiễm** thành mủ (tụ cầu, liên cầu)",
            "**Thể xuất huyết** (Varicella haemorrhagica): nốt chứa máu, **đái máu, xuất huyết tiêu hoá, chảy máu cam**",
            "**Thể hoại thư** (Varicella gangrenosa): hoại tử, loét sâu, bờ nham nhở"
          ]}
        ]}
      ]
    },

    {
      h: "5. Cận lâm sàng",
      blocks: [
        { t: "table", head: ["Xét nghiệm", "Kết quả – ý nghĩa"], rows: [
          ["**1. Công thức máu**", "BC **bình thường hoặc tăng nhẹ**; ==BC đa nhân trung tính tăng → lưu ý bội nhiễm==. [GT] BC có thể giảm, lympho tăng; máu lắng tăng"],
          ["**2. Phết Tzanck** trên bóng nước", "Tìm ==tế bào đa nhân khổng lồ==; **độ nhạy thấp** (không phân biệt VZV với HSV)"],
          ["**3. Huyết thanh chẩn đoán**", "**Kết hợp bổ thể** tìm kháng thể; **miễn dịch huỳnh quang trực tiếp**; **ELISA**, **FAMA**"],
          ["**4. Phân lập virus** tại sang thương", "Từ dịch bóng nước trên nuôi cấy tế bào"],
          ["**5. PCR tìm DNA của VZV**", "==Chẩn đoán xác định==, nhưng **chưa sử dụng rộng rãi**"]
        ]}
      ]
    },

    {
      h: "6. Chẩn đoán",
      blocks: [
        { t: "table", title: "Chẩn đoán xác định (chủ yếu dựa lâm sàng)", head: ["Yếu tố", "Nội dung"], rows: [
          ["**Tiền sử**", "==Chưa mắc thuỷ đậu / chưa tiêm vaccine=="],
          ["**Dịch tễ**", "**Tiếp xúc nguồn bệnh**; **đang mùa dịch**"],
          ["**Lâm sàng**", "**Khởi phát** (sốt, hồng ban) + **đặc điểm bóng nước** (nhiều đợt, nhiều lứa tuổi, bắt đầu thân mình, chân tóc)"],
          ["**Cận lâm sàng**", "Khi cần: PCR, phân lập virus, huyết thanh"]
        ]},
        { t: "table", title: "Chẩn đoán phân biệt", head: ["Bệnh", "Điểm phân biệt [GT]"], rows: [
          ["**Zona thần kinh**", "Người lớn, SGMD; mụn nước **dày đặc thành chùm**, ==theo đường đi dây thần kinh, một bên, không vượt đường giữa==; **đau rát báo trước**, đau kéo dài sau lành"],
          ["**Herpes simplex (HSV)**", "Trên vùng da có sẵn bệnh (chàm, viêm da dị ứng), giảm miễn dịch tạm thời; **thường không sốt**, mụn nước **ít, nhỏ hơn**; xác định bằng phân lập virus"],
          ["**Tay chân miệng**", "**Coxsackie A, Enterovirus 71**; mụn nước ở ==tay, chân, niêm mạc miệng họng== (vị trí điển hình)"],
          ["**Chốc lở** (impetigo)", "**Liên cầu β tan máu nhóm A**; trẻ có da **trầy xước, ghẻ, chàm** rồi nhiễm trùng; mụn mủ, vảy vàng"]
        ]}
      ]
    },

    {
      h: "7. Biến chứng",
      blocks: [
        { t: "table", title: "Phân loại biến chứng (slide)", head: ["Biến chứng sớm", "Biến chứng muộn"], rows: [
          ["Nhiễm trùng (bội nhiễm da)", "**Hội chứng Guillain-Barré**"],
          ["**Viêm phổi**", "**Bệnh zona**"],
          ["Nhiễm trùng huyết", "Viêm não – màng não"],
          ["Múa vờn", "Viêm da"],
          ["Viêm não – màng não", "Viêm võng mạc"],
          ["Viêm gan; **hội chứng Reye**", "Viêm phổi"]
        ]},
        { t: "list", title: "Bội nhiễm", items: [
          "Xảy ra khi ==vỡ bóng nước do BN gãi==.",
          "Vi khuẩn: ==Streptococcus pyogenes== và ==Staphylococcus aureus==.",
          "Lâm sàng: **sốt cao đột ngột kèm lạnh run**, bóng nước **hoá mủ đục**, đau nhức; có thể **nhiễm trùng huyết**.",
          "Có thể gặp: viêm mô tế bào, viêm hạch ngoại biên, nhọt da.",
          "[GT] **Hoại tử thuỷ đậu** (varicella gangrenosa) do **liên cầu nhóm A** – biến chứng nặng."
        ]},
        { t: "list", title: "Viêm phổi thuỷ đậu", items: [
          "==Biến chứng nặng nề nhất== của thuỷ đậu.",
          "Thường xảy ra ==ngày 3–5== của bệnh.",
          "Lâm sàng: **ho, đau ngực, thở nhanh, khó thở, sốt**; đôi khi **ho ra máu, tím tái**.",
          "X-quang: tổn thương **dạng nốt** hoặc **viêm phổi mô kẽ**.",
          "[GT] Hay gặp ở **người lớn** hơn trẻ em; diễn tiến nặng ở ==phụ nữ có thai==."
        ]},
        { t: "list", title: "Viêm não", items: [
          "Tỷ lệ **0,1–0,2%** BN thuỷ đậu.",
          "Triệu chứng thần kinh thường xuất hiện ==sau khi nổi bóng nước ~1 tuần==.",
          "Lâm sàng: sốt, rối loạn tri giác, ==thất điều==, **rung giật nhãn cầu**, **múa vờn**, co giật, hôn mê; kéo dài ~**2 tuần**.",
          "**DNT**: BC **lympho tăng**, **protein tăng**.",
          "Chẩn đoán: ==PCR phát hiện DNA VZV trong dịch não tuỷ==.",
          "Tử vong **5–20%**, di chứng **15%**."
        ]},
        { t: "note", kind: "warn", text: "[!] Giáo trình: viêm não khởi phát **ngày 3–8** (sau mọc nốt ~5 ngày), có thể muộn tới ngày 21; tử vong **5–25%**; gặp nhiều ở **trẻ nam**. Làm bài theo **slide**." },
        { t: "flow", title: "HỘI CHỨNG REYE (bệnh não tiến triển + rối loạn chức năng gan)", steps: [
          { h: "Trẻ nhiễm thuỷ đậu (hoặc cúm A/B)" },
          { h: "Yếu tố nguy cơ: DÙNG SALICYLATE (ASPIRIN)", d: ["Nguy cơ khác: rối loạn chuyển hoá bẩm sinh – thiếu **MCAD**, rối loạn oxy hoá acid béo, rối loạn chu trình urê"] },
          { h: "Vài ngày sau khi “hồi phục”", d: ["**Viêm gan tối cấp** + **phù não**"] },
          { h: "Lâm sàng", d: ["Lo âu, bồn chồn, kích thích → **hôn mê, co giật, phù não**", "Có thể **vàng da, gan to, xuất huyết nội tạng**", "[GT] **Nôn**, xuất hiện ở giai đoạn mọc nốt hoặc hồi phục"] },
          { h: "Cận lâm sàng", d: ["==Ammoniac tăng cao==, **đường máu giảm**", "**Tăng AST, ALT, LDH**", "DNT thay đổi **không đặc hiệu** của viêm màng não"] }
        ], note: "Hệ quả: ==không dùng aspirin (salicylate) cho trẻ bị thuỷ đậu==; hạ sốt bằng **paracetamol**." },
        { t: "table", title: "Thuỷ đậu và thai", head: ["Thời điểm mẹ mắc", "Hậu quả"], rows: [
          ["**3 tháng đầu**", "**Sẩy thai, thai lưu, quái thai**"],
          ["**3 tháng cuối**", "Trẻ có thể dị tật: **sẹo da, teo cơ, bất thường ở mắt, co giật, chậm phát triển trí tuệ**"],
          ["==5 ngày trước đến 2 ngày sau sinh==", "Trẻ **tử vong cao 25–30%**; nội tạng thường tổn thương, ==đặc biệt phổi=="]
        ]},
        { t: "note", kind: "tip", text: "Thêm để hiểu: mẹ mắc trong khoảng **5 ngày trước – 2 ngày sau sinh** thì virus đã qua thai nhưng **mẹ chưa kịp tạo kháng thể truyền sang con** → trẻ không được bảo vệ → nặng. Đây cũng là nhóm **chỉ định VZIG**." },
        { t: "list", title: "Biến chứng khác [GT]", items: [
          "Viêm niêm mạc miệng, viêm tai, viêm thanh quản, croup giả.",
          "**Viêm thận** (đái máu), viêm khớp tràn dịch, viêm cơ tim, viêm dây thần kinh, nhiễm khuẩn huyết."
        ]}
      ]
    },

    {
      h: "8. Điều trị",
      blocks: [
        { t: "list", title: "Nguyên tắc", items: [
          "**Điều trị triệu chứng**.",
          "**Phòng ngừa và điều trị bội nhiễm**.",
          "**Điều trị biến chứng**.",
          "==Corticosteroid: chưa xác định có hiệu quả==.",
          "**Thuốc kháng virus** (khi có chỉ định).",
          "[GT] Bệnh lành tính, tự giới hạn; nâng cao sức đề kháng; **cách ly** cho tới khi ban hết mọc, vảy bong hết."
        ]},
        { t: "list", title: "Điều trị triệu chứng và chăm sóc [GT]", items: [
          "Sốt cao: **paracetamol**; co giật: gardenal, seduxen. ==Không dùng aspirin ở trẻ em==.",
          "Chống ngứa: **kháng histamin** (promethazine, chlorpheniramin).",
          "Dinh dưỡng, nghỉ ngơi, vitamin C, nhóm B.",
          "Vệ sinh răng miệng (nước muối, acid boric 1%); giữ **da khô sạch, không để trẻ gãi**; chấm **xanh methylen**, thuốc tím 1/4000 vào nốt loét; quần áo mềm sạch.",
          "Bội nhiễm: kháng sinh thích hợp; **hoại tử thuỷ đậu**: **penicillin 150–200 mg/kg/ngày TM mỗi 4 giờ + cắt lọc**."
        ]},
        { t: "list", title: "Thuốc kháng virus – vai trò", items: [
          "Mục đích: ==rút ngắn thời gian bệnh, hạn chế biến chứng==, nhất là ở **SGMD, phụ nữ có thai**…",
          "Giảm tổn thương da mới **~25%**, giảm triệu chứng thực thể khác ở **1/3** BN.",
          "==Hiệu quả rõ rệt nếu dùng trong vòng 24 giờ kể từ khi phát ban==.",
          "==Trẻ < 12 tuổi không biến chứng: không cần thuốc kháng virus==."
        ]},
        { t: "table", title: "Liều thuốc kháng virus (slide)", head: ["Thuốc", "Liều", "Thời gian"], rows: [
          ["**Acyclovir – trẻ em**", "==20 mg/kg/lần × 4 lần/ngày==, không quá **800 mg/lần**", "5–7 ngày"],
          ["**Acyclovir – người lớn**", "==800 mg/lần × 5 lần/ngày==", "5–7 ngày"],
          ["**Acyclovir – BN nặng, SGMD**", "**Truyền TM 5–10 mg/kg mỗi 8 giờ**", "**7 ngày**"],
          ["**Valacyclovir**", "**1 g/lần × 3 lần/ngày** (hiệu quả 60% so với acyclovir)", "5–7 ngày"],
          ["**Famciclovir**", "**500 mg/lần × 3 lần/ngày** (hiệu quả ~80%)", "5–7 ngày"]
        ]},
        { t: "note", kind: "warn", text: "[!] Giáo trình: acyclovir hiệu quả nếu dùng **trong 48 giờ** sau khởi phát; **không điều trị trẻ < 6 tuổi** chưa biến chứng; có thể dùng kem bôi. Slide: **trong 24 giờ** kể từ phát ban; **trẻ < 12 tuổi** không biến chứng không cần. Làm bài theo **slide**." }
      ]
    },

    {
      h: "9. Phòng ngừa",
      blocks: [
        { t: "list", title: "Cách ly", items: [
          "Cách ly BN (khẩu trang, hạn chế tiếp xúc).",
          "[GT] Cách ly, điều trị **tại nhà**; chỉ nhập viện khi **nặng, có biến chứng**; tẩy uế buồng bệnh hằng ngày.",
          "[GT] Thời gian cách ly: ==đến 5 ngày sau đợt ban cuối cùng== (tức khi vảy đã đóng hết).",
          "[GT] Trẻ nhà trẻ, mẫu giáo **chưa mắc** mà tiếp xúc BN → **giữ ở nhà 11–21 ngày** kể từ khi tiếp xúc."
        ]},
        { t: "table", title: "Miễn dịch thụ động – Globulin miễn dịch (VZIG)", head: ["Mục", "Nội dung"], rows: [
          ["**Đối tượng**", "Người **đã tiếp xúc nguồn lây nhưng chưa có miễn dịch**: ① ==trẻ sơ sinh có mẹ bị thuỷ đậu trong 5 ngày trước – 2 ngày sau sinh==; ② **phụ nữ mang thai**; ③ **trẻ < 15 tuổi SGMD** (người > 15 tuổi cần xem xét). [GT] Bệnh ác tính, đang dùng thuốc ức chế miễn dịch"],
          ["**Thời điểm**", "==Càng sớm càng tốt, trong vòng 96 giờ== sau tiếp xúc; [GT] có thể lặp lại sau 4 tuần"],
          ["**Liều**", "==125 UI/10 kg, tối đa 625 UI==, tiêm bắp; **trẻ sơ sinh 125 UI**"]
        ]},
        { t: "list", title: "Thuốc kháng virus dự phòng", items: [
          { x: "Chỉ định:", sub: [
            "Người **nguy cơ cao** nhưng ==chống chỉ định tiêm chủng==",
            "Người **đến trễ**, ==sau tiếp xúc nguồn bệnh > 96 giờ== (quá thời điểm dùng VZIG)"
          ]},
          "Chủ yếu dùng **acyclovir**; valacyclovir, famciclovir kết quả tương tự.",
          "Thời gian dự phòng: ==7 ngày==."
        ]},
        { t: "list", title: "Miễn dịch chủ động – vaccine", items: [
          "==Vaccine sống giảm độc lực== (VD: Varivax).",
          "Khả năng dự phòng **cao**; miễn dịch **cao và kéo dài** (GT: **85–95%**, kéo dài ~**10 năm**; biến chứng hiếm: thuỷ đậu hoặc zona nhẹ).",
          "==Tránh dùng thuốc kháng virus từ 1 ngày trước đến 14 ngày sau tiêm== (thuốc ức chế virus vaccine nhân lên → giảm tạo miễn dịch).",
          "==Tránh dùng salicylate ít nhất 6 tuần sau tiêm== (nguy cơ **hội chứng Reye** vì vaccine là virus sống).",
          "Thêm để hiểu (slide để trống mục đối tượng, thời điểm): thường tiêm cho trẻ **từ 12 tháng tuổi** và người **chưa có miễn dịch**; là vaccine sống nên **không tiêm cho phụ nữ có thai và người SGMD nặng**."
        ]}
      ]
    }
  ],

  tam2: [
    { h: "Virus – 2 bệnh cảnh", d: [
      "**VZV**, họ **Herpesviridae**, **DNA 2 chuỗi**, vỏ lipid, 150–200 nm",
      "Nhiễm tiên phát = **thuỷ đậu**; tái hoạt từ **hạch rễ lưng** = **zona** (> 60 tuổi, SGMD)",
      "Trẻ có thể mắc thuỷ đậu khi tiếp xúc người bị zona"
    ]},
    { h: "Dịch tễ", d: [
      "**Người là nguồn bệnh duy nhất**; **90% trẻ < 13 tuổi**; cao điểm **tháng 3–5**",
      "Lây **hô hấp** (+ tiếp xúc bóng nước)",
      "Lây từ **24 giờ trước phát ban → đóng vảy (7–8 ngày)**",
      "Miễn dịch **vĩnh viễn**; lần 2 hiếm (SGMD, tiêm không đủ đáp ứng)"
    ]},
    { h: "Sinh bệnh học", d: [
      "Niêm mạc hô hấp → **máu (nhiễm monocyte)** → da, niêm mạc",
      "Tế bào đáy/gai phình → bóng nước **1 ngăn**; **tế bào đa nhân khổng lồ có thể vùi**",
      "Bóng nước đục: BC đa nhân, **rất nhiều VZV**; tổn thương mạch → xuất huyết, hoại tử"
    ]},
    { h: "Lâm sàng", d: [
      "Ủ bệnh **10–20 ngày (TB 14–15)**; khởi phát **24–48 giờ** (sốt, hồng ban)",
      "Bóng nước **tròn/giọt nước**, 3–13 mm (đa số < 5), **trong → đục sau 24 giờ**",
      "**Thân mình → mặt, tứ chi**; **nhiều đợt → nhiều lứa tuổi cùng lúc**; chân tóc luôn có [GT]",
      "Khi mọc bóng nước **giảm/không sốt**; ~1 tuần đóng mày, **không sẹo** (trừ bội nhiễm)",
      "**Càng nhiều bóng nước càng nặng**; SGMD biến chứng **30–50%**, hồi phục **gấp 3**"
    ]},
    { h: "Chẩn đoán", d: [
      "Tiền sử **chưa mắc/chưa tiêm** + dịch tễ **tiếp xúc, mùa dịch** + **đặc điểm bóng nước**",
      "CTM: BC bình thường/tăng nhẹ; **đa nhân tăng → bội nhiễm**",
      "**Tzanck**: đa nhân khổng lồ (độ nhạy thấp); **PCR DNA VZV** xác định",
      "Phân biệt: **zona** (theo dây TK, 1 bên), **HSV**, **tay chân miệng**, **chốc lở**"
    ]},
    { h: "Biến chứng", d: [
      "**Bội nhiễm** (S. pyogenes, S. aureus) do gãi vỡ bóng nước",
      "**Viêm phổi: nặng nhất**, ngày **3–5**, nốt/mô kẽ; nặng ở người lớn, thai phụ",
      "**Viêm não**: ~**1 tuần** sau bóng nước, **thất điều**, PCR DNT; tử vong 5–20%",
      "**Reye**: **aspirin** → viêm gan tối cấp + phù não, **NH₃ tăng, đường giảm**",
      "Thai: 3 tháng đầu sẩy/quái thai; 3 tháng cuối dị tật; **5 ngày trước – 2 ngày sau sinh: tử vong 25–30%**"
    ]},
    { h: "Điều trị", d: [
      "Triệu chứng, chống bội nhiễm; **không aspirin**; **corticoid chưa rõ hiệu quả**",
      "Kháng virus: hiệu quả nhất **trong 24 giờ** từ phát ban; **trẻ < 12 tuổi không biến chứng: không cần**",
      "Acyclovir: **trẻ 20 mg/kg × 4** (≤ 800 mg/lần); **NL 800 mg × 5**; 5–7 ngày; **nặng/SGMD: TM 5–10 mg/kg mỗi 8 giờ × 7 ngày**",
      "Valacyclovir **1 g × 3**; famciclovir **500 mg × 3**"
    ]},
    { h: "Phòng ngừa", d: [
      "**VZIG 125 UI/10 kg (tối đa 625; sơ sinh 125)** trong **96 giờ**: sơ sinh có mẹ mắc **5 ngày trước – 2 ngày sau sinh**, **thai phụ**, **trẻ < 15 tuổi SGMD**",
      "Kháng virus dự phòng **7 ngày**: CCĐ vaccine hoặc đến **> 96 giờ**",
      "Vaccine **sống giảm độc lực**; tránh kháng virus **1 ngày trước – 14 ngày sau**, tránh salicylate **6 tuần**",
      "Cách ly đến **5 ngày sau đợt ban cuối** [GT]"
    ]}
  ],

  the: [
    { q: "VZV gây ra những bệnh cảnh nào?", a: "Thuỷ đậu (nhiễm tiên phát) và zona (tái hoạt virus tiềm tàng)." },
    { q: "Đặc điểm virus VZV?", a: "Họ Herpesviridae, hình cầu 20 mặt, 150–200 nm, DNA 2 chuỗi, vỏ bọc lipid với glycoprotein." },
    { q: "Zona do đâu và hay gặp ở ai?", a: "Do tái hoạt VZV tiềm tàng ở hạch rễ lưng thần kinh cảm giác; thường ở người > 60 tuổi, người SGMD; bóng nước và đau nổi bật." },
    { q: "Nguồn bệnh thuỷ đậu?", a: "Người là nguồn bệnh duy nhất." },
    { q: "Lứa tuổi và mùa mắc thuỷ đậu?", a: "Hầu hết là trẻ em (90% < 13 tuổi); quanh năm, tập trung tháng 3–5; nam nữ như nhau." },
    { q: "Đường lây thuỷ đậu?", a: "Chủ yếu đường hô hấp; một số ít do tiếp xúc trực tiếp với bóng nước." },
    { q: "Thời gian lây của thuỷ đậu?", a: "Từ 24 giờ trước phát ban đến khi các nốt đóng vảy (trung bình 7–8 ngày)." },
    { q: "Tiếp xúc người bị zona có mắc thuỷ đậu được không?", a: "Có – trẻ chưa có miễn dịch có thể mắc thuỷ đậu sau tiếp xúc người lớn bị zona (GT)." },
    { q: "Miễn dịch sau thuỷ đậu? Ai mắc lần 2?", a: "Miễn dịch vĩnh viễn; lần 2 hiếm, ở người tổn thương miễn dịch hoặc đã tiêm nhưng đáp ứng không đầy đủ; thường nhẹ, có thể kèm triệu chứng zona." },
    { q: "Sinh bệnh học thuỷ đậu?", a: "VZV nhân lên ở thượng bì đường hô hấp → vào máu, nhiễm monocyte → đến da, niêm mạc tổn thương tế bào thượng bì → bóng nước; sau đó ẩn ở hạch rễ lưng." },
    { q: "Giải phẫu bệnh bóng nước thuỷ đậu?", a: "Tế bào đáy và tế bào gai phình to chứa dịch tiết; tế bào đa nhân khổng lồ chứa thể vùi; bóng nước đục chứa BC đa nhân, tế bào thoái hoá và rất nhiều VZV." },
    { q: "Vì sao bóng nước có thể xuất huyết, hoại tử?", a: "Virus gây tổn thương mạch máu tại bóng nước." },
    { q: "Thời kỳ ủ bệnh thuỷ đậu?", a: "10–20 ngày, trung bình 14–15 ngày; ngắn hơn ở SGMD, dài hơn nếu đã dùng globulin miễn dịch sau phơi nhiễm." },
    { q: "Thời kỳ khởi phát thuỷ đậu?", a: "24–48 giờ: sốt; một số có hồng ban không thâm nhiễm vài mm, tồn tại ~24 giờ trước khi thành bóng nước, có thể ngứa." },
    { q: "Triệu chứng quan trọng và đặc hiệu của thời kỳ toàn phát?", a: "Bóng nước ở da, niêm mạc; BN giảm sốt hoặc không sốt." },
    { q: "Hình dạng, kích thước bóng nước thuỷ đậu?", a: "Tròn, hình giọt nước trên viền da hồng, 3–13 mm (đa số < 5 mm); dịch trong, sau 24 giờ hoá đục." },
    { q: "Vị trí và trình tự mọc bóng nước?", a: "Bắt đầu ở thân mình, sau đó lan ra mặt, tứ chi; chân tóc bao giờ cũng có, lòng bàn tay chân hầu như không có (GT)." },
    { q: "Vì sao trên một vùng da có nhiều lứa tuổi tổn thương?", a: "Bóng nước mọc nhiều đợt (GT: cách nhau 3–4 ngày) → cùng lúc có hồng ban, bóng nước trong và bóng nước già." },
    { q: "Bóng nước thuỷ đậu có thể mọc ở niêm mạc nào?", a: "Miệng, đường tiêu hoá, hô hấp, tiết niệu, âm đạo, mi mắt, kết mạc." },
    { q: "Thời kỳ hồi phục thuỷ đậu?", a: "Sau ~1 tuần bóng nước đóng mày; không để lại sẹo, giảm sắc tố kéo dài; bóng nước bội nhiễm có thể để sẹo nhỏ." },
    { q: "Yếu tố tiên lượng mức độ nặng thuỷ đậu?", a: "Bóng nước càng nhiều bệnh càng nặng; trẻ nhỏ nhẹ hơn trẻ lớn; người lớn và SGMD nặng hơn." },
    { q: "Thuỷ đậu ở người suy giảm miễn dịch?", a: "Nặng hơn, biến chứng 30–50%, hồi phục kéo dài gấp 3 lần, tử vong đáng kể nếu không điều trị tích cực." },
    { q: "Các thể thuỷ đậu bất thường (GT)?", a: "Bội nhiễm thành mủ; thể xuất huyết (nốt chứa máu, đái máu, xuất huyết tiêu hoá); thể hoại thư (loét sâu) – nặng, tử vong cao." },
    { q: "Công thức máu trong thuỷ đậu?", a: "BC bình thường hoặc tăng nhẹ; nếu BC đa nhân trung tính tăng cần lưu ý bội nhiễm." },
    { q: "Phết Tzanck tìm gì? Hạn chế?", a: "Tìm tế bào đa nhân khổng lồ trên bóng nước; độ nhạy thấp, không phân biệt VZV với HSV." },
    { q: "Xét nghiệm chẩn đoán xác định thuỷ đậu?", a: "PCR tìm DNA VZV (chưa dùng rộng rãi); phân lập virus tại sang thương; huyết thanh: kết hợp bổ thể, MDHQ trực tiếp, ELISA, FAMA." },
    { q: "Căn cứ chẩn đoán xác định thuỷ đậu?", a: "Tiền sử chưa mắc/chưa tiêm vaccine; dịch tễ tiếp xúc nguồn bệnh, mùa dịch; lâm sàng khởi phát và đặc điểm bóng nước." },
    { q: "Phân biệt thuỷ đậu với zona?", a: "Zona: mụn nước dày thành chùm theo đường đi dây thần kinh, một bên, không vượt đường giữa, đau rát báo trước; người lớn, SGMD." },
    { q: "Phân biệt thuỷ đậu với tay chân miệng?", a: "Tay chân miệng do Coxsackie A, EV71; mụn nước ở vị trí điển hình tay, chân, miệng họng." },
    { q: "Phân biệt thuỷ đậu với chốc lở?", a: "Chốc lở do liên cầu β tan máu nhóm A, trên da trầy xước, ghẻ, chàm; mụn mủ." },
    { q: "Biến chứng sớm của thuỷ đậu?", a: "Nhiễm trùng, viêm phổi, nhiễm trùng huyết, múa vờn, viêm não – màng não, viêm gan, hội chứng Reye." },
    { q: "Biến chứng muộn của thuỷ đậu?", a: "Hội chứng Guillain-Barré, zona, viêm não – màng não, viêm da, viêm võng mạc, viêm phổi." },
    { q: "Bội nhiễm thuỷ đậu – vi khuẩn và biểu hiện?", a: "S. pyogenes và S. aureus khi gãi vỡ bóng nước; sốt cao đột ngột, lạnh run, bóng nước hoá mủ đục, đau; có thể nhiễm trùng huyết." },
    { q: "Biến chứng nặng nề nhất của thuỷ đậu?", a: "Viêm phổi thuỷ đậu – thường ngày 3–5; ho, đau ngực, khó thở, có thể ho máu, tím; X-quang tổn thương dạng nốt hoặc mô kẽ." },
    { q: "Viêm não thuỷ đậu – thời điểm và đặc điểm?", a: "~1 tuần sau nổi bóng nước; sốt, rối loạn tri giác, thất điều, rung giật nhãn cầu, múa vờn, co giật; DNT lympho và protein tăng; PCR DNA VZV trong DNT; tử vong 5–20%, di chứng 15%." },
    { q: "Hội chứng Reye – nguyên nhân và biểu hiện?", a: "Trẻ nhiễm thuỷ đậu/cúm dùng aspirin → bệnh não tiến triển + viêm gan tối cấp: kích thích, co giật, hôn mê, phù não, gan to, xuất huyết; NH₃ tăng, đường máu giảm, AST/ALT/LDH tăng." },
    { q: "Mẹ mắc thuỷ đậu 3 tháng đầu và 3 tháng cuối thai kỳ?", a: "3 tháng đầu: sẩy thai, thai lưu, quái thai. 3 tháng cuối: trẻ có thể sẹo da, teo cơ, bất thường mắt, co giật, chậm phát triển trí tuệ." },
    { q: "Mẹ mắc thuỷ đậu quanh sinh nguy hiểm khi nào?", a: "Trong vòng 5 ngày trước đến 2 ngày sau sinh: trẻ tử vong 25–30%, tổn thương nội tạng đặc biệt phổi." },
    { q: "Nguyên tắc điều trị thuỷ đậu?", a: "Điều trị triệu chứng; phòng và trị bội nhiễm; điều trị biến chứng; thuốc kháng virus khi có chỉ định; corticosteroid chưa xác định hiệu quả." },
    { q: "Hiệu quả của thuốc kháng virus trong thuỷ đậu?", a: "Rút ngắn bệnh, hạn chế biến chứng; giảm tổn thương da mới ~25%, giảm triệu chứng ở 1/3 BN; rõ rệt nếu dùng trong 24 giờ từ phát ban." },
    { q: "Ai không cần thuốc kháng virus?", a: "Trẻ < 12 tuổi thuỷ đậu không biến chứng." },
    { q: "Liều acyclovir uống trong thuỷ đậu?", a: "Trẻ em 20 mg/kg/lần × 4 lần/ngày (không quá 800 mg/lần); người lớn 800 mg/lần × 5 lần/ngày; 5–7 ngày." },
    { q: "Acyclovir cho BN nặng, SGMD?", a: "Truyền tĩnh mạch 5–10 mg/kg mỗi 8 giờ, trong 7 ngày." },
    { q: "Liều valacyclovir và famciclovir?", a: "Valacyclovir 1 g × 3 lần/ngày; famciclovir 500 mg × 3 lần/ngày; 5–7 ngày." },
    { q: "Vì sao không dùng aspirin hạ sốt cho trẻ thuỷ đậu?", a: "Nguy cơ hội chứng Reye; hạ sốt bằng paracetamol." },
    { q: "Đối tượng dùng VZIG?", a: "Người đã tiếp xúc nhưng chưa có miễn dịch: sơ sinh có mẹ mắc trong 5 ngày trước – 2 ngày sau sinh; phụ nữ mang thai; trẻ < 15 tuổi SGMD (> 15 tuổi xem xét)." },
    { q: "Liều và thời điểm dùng VZIG?", a: "125 UI/10 kg, tối đa 625 UI, tiêm bắp; sơ sinh 125 UI; càng sớm càng tốt trong 96 giờ sau tiếp xúc." },
    { q: "Chỉ định thuốc kháng virus dự phòng sau phơi nhiễm?", a: "Người nguy cơ cao nhưng chống chỉ định tiêm chủng, hoặc đến trễ > 96 giờ sau tiếp xúc; chủ yếu acyclovir, dùng 7 ngày." },
    { q: "Vaccine thuỷ đậu là loại gì? Lưu ý?", a: "Vaccine sống giảm độc lực; tránh thuốc kháng virus từ 1 ngày trước đến 14 ngày sau tiêm; tránh salicylate ít nhất 6 tuần sau tiêm." },
    { q: "Thời gian cách ly BN thuỷ đậu (GT)?", a: "Đến 5 ngày sau đợt ban cuối cùng (khi vảy đã đóng); trẻ chưa mắc có tiếp xúc giữ ở nhà 11–21 ngày." }
  ],

  tn: [
    { c: "Bé 5 tuổi sốt nhẹ 1 ngày rồi nổi nhiều bóng nước ở ngực, lưng, sau đó lan lên mặt, chân tóc. Khám cùng lúc thấy dát hồng, bóng nước trong và bóng nước đục đã đóng mày. Lớp mẫu giáo có 3 bạn bị tương tự.",
      q: "Đặc điểm nào gợi ý thuỷ đậu nhất?",
      o: [
        "Bóng nước mọc nhiều đợt, nhiều lứa tuổi cùng lúc, khởi đầu thân mình",
        "Mụn nước dày thành chùm theo một dải dây thần kinh, chỉ ở một bên",
        "Mụn nước chỉ khu trú ở lòng bàn tay, bàn chân và niêm mạc miệng",
        "Mụn mủ vảy vàng trên vùng da trầy xước, ghẻ hoặc chàm có sẵn"
      ], a: 0,
      g: "Thuỷ đậu: bóng nước bắt đầu ở thân mình rồi lan ra mặt, tứ chi; mọc nhiều đợt → nhiều lứa tuổi tổn thương trên một vùng da cùng thời điểm. Zona theo dây thần kinh một bên; tay chân miệng ở tay, chân, miệng; chốc lở trên da trầy xước." },

    { c: "Sinh viên thắc mắc vì sao cùng một thời điểm bệnh nhân thuỷ đậu có cả dát hồng, bóng nước trong và bóng nước đục đóng mày.",
      q: "Giải thích dựa trên sinh bệnh học?",
      o: [
        "Virus vào máu theo nhiều đợt và đến da nhiều lần, nên bóng nước mọc thành nhiều đợt",
        "Mỗi bóng nước do một loại virus khác nhau gây ra nên tốc độ tiến triển không giống nhau",
        "Bệnh nhân gãi làm vỡ bóng nước cũ, vi khuẩn tạo bóng nước mới ở cùng một vùng da",
        "Virus chỉ nằm ở hạch thần kinh và đi ra da theo từng dây nên mỗi vùng có tuổi khác nhau"
      ], a: 0,
      g: "VZV nhân lên ở đường hô hấp, vào máu (nhiễm monocyte) để đến da, niêm mạc; ban mọc thành nhiều đợt (GT: cách 3–4 ngày) → trên một vùng da có đủ lứa tuổi tổn thương. Đi ra theo dây thần kinh là cơ chế của zona." },

    { c: "Phết Tzanck từ đáy một bóng nước cho thấy tế bào đa nhân khổng lồ có thể vùi.",
      q: "Kết luận đúng?",
      o: [
        "Phù hợp herpesvirus nhưng không phân biệt VZV với HSV; độ nhạy thấp",
        "Khẳng định chắc chắn thuỷ đậu, không cần làm thêm xét nghiệm nào khác nữa",
        "Khẳng định chốc lở do liên cầu β tan máu nhóm A, cần dùng kháng sinh ngay",
        "Gợi ý tay chân miệng do Enterovirus 71, cần theo dõi biến chứng thần kinh"
      ], a: 0,
      g: "Giải phẫu bệnh bóng nước: tế bào đáy, tế bào gai phình to, tế bào đa nhân khổng lồ chứa thể vùi. Phết Tzanck phát hiện tế bào đa nhân khổng lồ nhưng độ nhạy thấp và không phân biệt được VZV với HSV. Xác định: PCR DNA VZV." },

    { c: "Bé 7 tuổi thuỷ đậu ngày 4, đột ngột sốt cao kèm lạnh run, nhiều bóng nước hoá mủ đục, quanh nốt sưng đỏ đau. Bé gãi nhiều. CTM: BC 18.000/mm³, đa nhân trung tính 85%.",
      q: "Nhận định đúng?",
      o: [
        "Bội nhiễm (S. pyogenes, S. aureus) do gãi vỡ bóng nước; cần kháng sinh ngay",
        "Diễn tiến bình thường vì bóng nước luôn hoá đục sau 24 giờ, chỉ theo dõi",
        "Viêm não thuỷ đậu, cần chọc dò dịch não tuỷ làm PCR tìm DNA VZV ngay",
        "Hội chứng Reye, cần định lượng ammoniac máu và đường máu cấp cứu"
      ], a: 0,
      g: "Bội nhiễm xảy ra khi vỡ bóng nước do gãi; vi khuẩn S. pyogenes và S. aureus; sốt cao đột ngột, lạnh run, bóng nước hoá mủ đục, đau nhức; có thể nhiễm trùng huyết. BC đa nhân trung tính tăng → lưu ý bội nhiễm." },

    { c: "Nam 30 tuổi hút thuốc lá, thuỷ đậu ngày 4 với rất nhiều bóng nước, nay ho, đau ngực, thở nhanh 32 lần/phút, SpO₂ 89%, ho ra ít máu. X-quang: nhiều nốt mờ rải rác hai phổi.",
      q: "Chẩn đoán và nhận định?",
      o: [
        "Viêm phổi thuỷ đậu – biến chứng nặng nhất, hay ngày 3–5, ở người lớn",
        "Lao phổi tiên phát – vì ho ra máu và nốt mờ rải rác hai phổi trên X-quang",
        "Hội chứng Reye – vì thuỷ đậu ở người lớn luôn tổn thương phổi kèm gan",
        "Viêm phế quản do virus – lành tính, chỉ điều trị triệu chứng tại nhà"
      ], a: 0,
      g: "Viêm phổi thuỷ đậu là biến chứng nặng nề nhất, thường ngày 3–5: ho, đau ngực, thở nhanh, khó thở, sốt, có thể ho máu, tím; X-quang dạng nốt hoặc mô kẽ. GT: hay gặp ở người lớn hơn trẻ em, nặng ở thai phụ. Bóng nước càng nhiều càng nặng." },

    { c: "Bé trai 6 tuổi thuỷ đậu, khoảng 1 tuần sau khi nổi bóng nước thì đi loạng choạng, rung giật nhãn cầu, nói lắp, sốt nhẹ.",
      q: "Biến chứng và xét nghiệm xác định?",
      o: [
        "Viêm não thuỷ đậu (thất điều) – PCR tìm DNA VZV trong dịch não tuỷ",
        "Hội chứng Guillain-Barré – điện cơ và phân ly đạm tế bào là đủ chẩn đoán",
        "Hội chứng Reye – chỉ cần định lượng ammoniac máu, không cần chọc dịch não tuỷ",
        "Viêm màng não mủ do bội nhiễm – cấy máu tìm tụ cầu vàng là xét nghiệm chính"
      ], a: 0,
      g: "Viêm não: 0,1–0,2%; thường sau nổi bóng nước ~1 tuần; sốt, rối loạn tri giác, thất điều, rung giật nhãn cầu, múa vờn, co giật; DNT tăng lympho, protein; chẩn đoán bằng PCR DNA VZV trong DNT; tử vong 5–20%, di chứng 15%." },

    { c: "Bé 8 tuổi thuỷ đậu, mẹ cho uống aspirin hạ sốt. Ngày thứ 6 bé nôn nhiều, kích thích, rồi lơ mơ, co giật; gan to. Xét nghiệm: ammoniac máu tăng cao, đường máu 2,5 mmol/L, AST/ALT tăng gấp 5 lần.",
      q: "Chẩn đoán nghĩ nhiều nhất?",
      o: [
        "Hội chứng Reye do salicylate: bệnh não cấp kèm rối loạn chức năng gan",
        "Viêm não thuỷ đậu đơn thuần, chức năng gan không bị ảnh hưởng gì",
        "Viêm gan virus A cấp mắc kèm, hoàn toàn không liên quan đến aspirin",
        "Hạ đường huyết do nhịn ăn, chỉ cần truyền glucose là sẽ hồi phục"
      ], a: 0,
      g: "Reye: bệnh não tiến triển kèm rối loạn chức năng gan, yếu tố nguy cơ dùng salicylate khi nhiễm thuỷ đậu/cúm. Lâm sàng: kích thích, hôn mê, co giật, phù não, gan to, vàng da, xuất huyết; CLS: ammoniac tăng cao, đường máu giảm, tăng AST, ALT, LDH." },

    { c: "Mẹ của một bé 3 tuổi đang thuỷ đậu sốt 38,8 °C hỏi nên dùng thuốc hạ sốt gì, trong tủ có aspirin và paracetamol.",
      q: "Tư vấn đúng và lý do?",
      o: [
        "Dùng paracetamol; tránh aspirin vì nguy cơ hội chứng Reye",
        "Dùng aspirin vì vừa hạ sốt vừa chống viêm tốt hơn cho bóng nước",
        "Dùng corticosteroid vì giảm nhanh bóng nước và phòng biến chứng",
        "Không dùng thuốc hạ sốt nào vì sốt giúp tiêu diệt virus nhanh hơn"
      ], a: 0,
      g: "GT: sốt cao dùng paracetamol, không dùng aspirin ở trẻ em. Salicylate là yếu tố nguy cơ hội chứng Reye. Corticosteroid chưa xác định có hiệu quả trong thuỷ đậu." },

    { c: "Bé 9 tuổi khoẻ mạnh, thuỷ đậu ngày 2, 40 bóng nước, không biến chứng. Mẹ yêu cầu kê acyclovir cho “mau khỏi”.",
      q: "Theo slide, quyết định phù hợp?",
      o: [
        "Không cần kháng virus: trẻ < 12 tuổi không biến chứng; điều trị triệu chứng, bội nhiễm",
        "Bắt buộc acyclovir truyền tĩnh mạch 10 mg/kg mỗi 8 giờ trong 7 ngày cho mọi trẻ bị thuỷ đậu",
        "Dùng acyclovir 800 mg/lần × 5 lần/ngày vì trẻ trên 6 tuổi đã dùng được liều người lớn",
        "Dùng corticosteroid thay cho kháng virus vì corticoid làm bóng nước khô nhanh hơn"
      ], a: 0,
      g: "Slide: trẻ < 12 tuổi không biến chứng không cần thuốc kháng virus (GT ghi < 6 tuổi). Nguyên tắc: điều trị triệu chứng, phòng và trị bội nhiễm; corticosteroid chưa xác định có hiệu quả." },

    { c: "Nam 25 tuổi, khoẻ mạnh, nổi bóng nước thuỷ đậu cách đây 18 giờ, sốt 38,5 °C, chức năng thận bình thường.",
      q: "Lựa chọn điều trị kháng virus hợp lý?",
      o: [
        "Acyclovir 800 mg/lần × 5 lần/ngày, 5–7 ngày; bắt đầu ngay vì còn trong 24 giờ",
        "Acyclovir 20 mg/kg/lần × 4 lần/ngày như trẻ em, kéo dài liên tục 14 ngày",
        "Không dùng kháng virus vì người lớn khoẻ mạnh luôn tự khỏi, không biến chứng",
        "Chờ thêm 3 ngày xem có biến chứng không rồi mới bắt đầu thuốc kháng virus"
      ], a: 0,
      g: "Acyclovir người lớn 800 mg/lần × 5 lần/ngày trong 5–7 ngày (hoặc valacyclovir 1 g × 3, famciclovir 500 mg × 3). Hiệu quả rõ rệt nếu dùng trong vòng 24 giờ kể từ khi phát ban. Người lớn bệnh nặng hơn, dễ biến chứng." },

    { c: "Bé 6 tuổi, 20 kg, thuỷ đậu kèm viêm phổi nhẹ (có biến chứng), uống được.",
      q: "Liều acyclovir uống đúng theo slide?",
      o: [
        "400 mg/lần × 4 lần/ngày, 5–7 ngày",
        "800 mg/lần × 5 lần/ngày, trong 5–7 ngày",
        "100 mg/lần × 2 lần/ngày, trong 3 ngày",
        "1 g/lần × 3 lần/ngày, trong 14 ngày"
      ], a: 0,
      g: "Acyclovir trẻ em: 20 mg/kg/lần × 4 lần/ngày, không quá 800 mg/lần, trong 5–7 ngày → 20 kg × 20 = 400 mg/lần. Trẻ có biến chứng thì có chỉ định kháng virus." },

    { c: "Bệnh nhân 40 tuổi đang hoá trị ung thư máu, thuỷ đậu lan toả với bóng nước xuất huyết, sốt cao, khó thở.",
      q: "Điều trị kháng virus phù hợp nhất?",
      o: [
        "Acyclovir truyền TM 5–10 mg/kg mỗi 8 giờ trong 7 ngày",
        "Acyclovir kem bôi lên các nốt đậu, không cần đường toàn thân",
        "Valacyclovir 1 g uống một liều duy nhất rồi theo dõi tại nhà",
        "Không dùng kháng virus, chỉ dùng corticosteroid liều cao"
      ], a: 0,
      g: "BN nặng, suy giảm miễn dịch: acyclovir truyền TM 5–10 mg/kg mỗi 8 giờ, 7 ngày. SGMD bị thuỷ đậu nặng hơn, biến chứng 30–50%, tử vong đáng kể nếu không điều trị tích cực." },

    { c: "Sản phụ chưa từng mắc thuỷ đậu, nổi bóng nước thuỷ đậu 3 ngày trước khi sinh. Bé sinh ra khoẻ mạnh, chưa có triệu chứng.",
      q: "Nhận định và xử trí cho bé?",
      o: [
        "Bé nguy cơ thuỷ đậu sơ sinh nặng (tử vong 25–30%); tiêm VZIG 125 UI sớm nhất",
        "Bé đã có kháng thể từ mẹ truyền sang đầy đủ nên an toàn, chỉ cần theo dõi định kỳ",
        "Tiêm ngay vaccine thuỷ đậu sống giảm độc lực cho bé trong vòng 24 giờ sau sinh",
        "Cho bé uống aspirin liều thấp dự phòng để tránh biến chứng viêm phổi thuỷ đậu"
      ], a: 0,
      g: "Trẻ có mẹ bị thuỷ đậu trong vòng 5 ngày trước và 2 ngày sau sinh có tử vong cao (25–30%), nội tạng thường tổn thương đặc biệt phổi. Đây là đối tượng VZIG; trẻ sơ sinh dùng 125 UI, trong vòng 96 giờ." },

    { c: "Phụ nữ mang thai 10 tuần, chưa có miễn dịch thuỷ đậu, vừa tiếp xúc gần với con bị thuỷ đậu cách đây 48 giờ.",
      q: "Xử trí dự phòng phù hợp?",
      o: [
        "Tiêm VZIG 125 UI/10 kg (tối đa 625 UI) càng sớm càng tốt trong 96 giờ",
        "Tiêm ngay vaccine thuỷ đậu sống giảm độc lực để tạo miễn dịch chủ động",
        "Không cần làm gì vì thai phụ có miễn dịch tự nhiên với virus thuỷ đậu",
        "Chờ khi nổi bóng nước rồi mới dùng kháng virus trong vòng 7 ngày sau"
      ], a: 0,
      g: "VZIG cho người đã tiếp xúc nhưng chưa có miễn dịch, trong đó có phụ nữ mang thai; liều 125 UI/10 kg, tối đa 625 UI, càng sớm càng tốt trong 96 giờ. Mẹ mắc 3 tháng đầu có thể sẩy thai, thai lưu, quái thai. Vaccine sống không dùng cho thai phụ." },

    { c: "Trẻ 10 tuổi đang điều trị bệnh bạch cầu cấp, tiếp xúc anh trai bị thuỷ đậu nhưng 5 ngày sau mới được đưa đến khám; chưa có triệu chứng.",
      q: "Biện pháp dự phòng phù hợp theo slide?",
      o: [
        "Đã quá 96 giờ nên dùng kháng virus dự phòng (acyclovir) trong 7 ngày",
        "Tiêm VZIG ngay vì VZIG vẫn hiệu quả cao bất kể thời gian sau tiếp xúc",
        "Tiêm vaccine thuỷ đậu sống ngay để tạo miễn dịch chủ động nhanh nhất",
        "Không cần dự phòng vì trẻ đã qua thời kỳ ủ bệnh nên không thể mắc nữa"
      ], a: 0,
      g: "Thuốc kháng virus dự phòng chỉ định cho người nguy cơ cao nhưng chống chỉ định tiêm chủng, hoặc đến trễ > 96 giờ sau tiếp xúc; chủ yếu acyclovir, dự phòng 7 ngày. VZIG chỉ hiệu quả trong 96 giờ. Ủ bệnh 10–20 ngày nên 5 ngày chưa qua ủ bệnh." },

    { c: "Bé 15 tháng tuổi được tiêm vaccine thuỷ đậu hôm nay. Ngày mai bé bị sốt do cảm cúm, bà nội định cho uống aspirin.",
      q: "Lời khuyên đúng?",
      o: [
        "Tránh salicylate ít nhất 6 tuần sau tiêm vì vaccine virus sống, nguy cơ Reye",
        "Dùng aspirin được vì vaccine là virus bất hoạt hoàn toàn, không có nguy cơ gì",
        "Nên cho uống acyclovir dự phòng ngay sau tiêm để giảm phản ứng của vaccine",
        "Phải tiêm thêm VZIG cùng ngày để tăng hiệu quả bảo vệ của mũi vaccine sống"
      ], a: 0,
      g: "Vaccine thuỷ đậu là vaccine sống giảm độc lực. Nên tránh salicylate trong ít nhất 6 tuần sau tiêm vaccine (nguy cơ hội chứng Reye); tránh thuốc kháng virus từ 1 ngày trước đến 14 ngày sau tiêm vì làm giảm hiệu quả vaccine." },

    { c: "Bệnh nhân đang dùng valacyclovir điều trị herpes môi tái phát, muốn tiêm vaccine thuỷ đậu vào ngày mai.",
      q: "Tư vấn đúng theo slide?",
      o: [
        "Hoãn: tránh kháng virus từ 1 ngày trước đến 14 ngày sau tiêm vaccine",
        "Tiêm luôn vì thuốc kháng virus làm vaccine sống tạo miễn dịch mạnh hơn",
        "Tiêm luôn và uống thêm aspirin để giảm sốt sau tiêm vaccine thuỷ đậu",
        "Đổi sang tiêm VZIG thay vaccine vì VZIG tạo miễn dịch kéo dài suốt đời"
      ], a: 0,
      g: "Vaccine thuỷ đậu là virus sống, cần nhân lên để tạo miễn dịch; thuốc kháng virus ức chế điều này → tránh dùng từ 1 ngày trước đến 14 ngày sau tiêm. VZIG là miễn dịch thụ động, ngắn hạn." },

    { c: "Mẹ của bé 4 tuổi bị thuỷ đậu muốn biết khi nào bé hết lây để đi học lại. Bóng nước đợt cuối mọc cách đây 2 ngày.",
      q: "Tư vấn phù hợp?",
      o: [
        "Còn lây tới khi mọi nốt đóng vảy; GT: cách ly đến 5 ngày sau đợt ban cuối",
        "Hết lây ngay khi hết sốt nên có thể cho bé đi học lại vào ngày hôm sau",
        "Chỉ lây trong thời kỳ ủ bệnh nên bé hiện không còn lây cho bạn cùng lớp",
        "Lây suốt đời vì virus ẩn trong hạch thần kinh, không bao giờ được đi học"
      ], a: 0,
      g: "Thời gian lây: 24 giờ trước phát ban đến khi các nốt thuỷ đậu đóng vảy (trung bình 7–8 ngày). GT: thời gian cách ly đến 5 ngày sau khi mọc ban đợt cuối cùng. Virus tiềm tàng ở hạch không lây." },

    { c: "Ông 70 tuổi xuất hiện đau rát vùng ngực phải 3 ngày rồi nổi chùm mụn nước thành dải từ lưng ra ngực phải, không vượt đường giữa. Cháu nội 4 tuổi chưa tiêm vaccine thuỷ đậu ở cùng nhà.",
      q: "Chẩn đoán của ông và nguy cơ cho cháu?",
      o: [
        "Zona do VZV tái hoạt; cháu chưa miễn dịch có thể mắc thuỷ đậu khi tiếp xúc",
        "Thuỷ đậu lần đầu ở người già; cháu không thể bị lây vì khác bệnh cảnh",
        "Herpes simplex tái phát; cháu có thể mắc zona ngay sau khi tiếp xúc",
        "Chốc lở do liên cầu; cháu cần uống kháng sinh dự phòng ngay lập tức"
      ], a: 0,
      g: "Zona thường gặp > 60 tuổi do tái hoạt VZV tiềm tàng; mụn nước thành chùm theo đường đi dây thần kinh, một bên, không vượt đường giữa, đau rát báo trước. GT: trẻ nhỏ có thể mắc thuỷ đậu sau tiếp xúc người lớn bị zona." },

    { c: "Bé 3 tuổi sốt nhẹ, loét miệng, mụn nước nhỏ hình bầu dục ở lòng bàn tay, lòng bàn chân và mông; thân mình không có tổn thương. Nhà trẻ có nhiều ca tương tự.",
      q: "Chẩn đoán nghĩ nhiều hơn?",
      o: [
        "Tay chân miệng (Coxsackie A, EV71) – mụn nước ở vị trí tay, chân, miệng",
        "Thuỷ đậu – vì có mụn nước, sốt nhẹ và nhiều ca bệnh cùng xuất hiện ở nhà trẻ",
        "Zona – vì mụn nước tập trung thành vùng, không lan rộng ra toàn thân của bé",
        "Chốc lở – vì mụn nước ở mông do trẻ ngồi bô lâu ngày gây trầy xước vùng da"
      ], a: 0,
      g: "Tay chân miệng do Coxsackie A và EV71; ban mụn nước ở vị trí điển hình tay, chân, niêm mạc miệng họng. Thuỷ đậu bắt đầu ở thân mình, lòng bàn tay chân hầu như không có (GT), có chân tóc." },

    { c: "Hai anh em cùng mắc thuỷ đậu: em 2 tuổi khoẻ mạnh có khoảng 30 bóng nước; anh 16 tuổi có hơn 500 bóng nước, sốt cao, mệt nhiều.",
      q: "Nhận định đúng về mức độ bệnh?",
      o: [
        "Anh nặng hơn: bóng nước càng nhiều càng nặng, trẻ lớn nặng hơn trẻ nhỏ",
        "Em nặng hơn: trẻ càng nhỏ thì thuỷ đậu càng nặng và tử vong càng cao",
        "Hai trẻ nặng như nhau vì cùng một nguồn lây, cùng chủng virus VZV",
        "Mức độ không liên quan số bóng nước, chỉ phụ thuộc vào nhiệt độ cơ thể"
      ], a: 0,
      g: "Bóng nước càng nhiều bệnh càng nặng; trẻ nhỏ thường nhẹ hơn trẻ lớn (tử vong trẻ miễn dịch bình thường < 2/100.000); người lớn sốt cao, nhiễm độc toàn thân nặng (GT)." },

    { c: "Một phụ nữ đã tiêm 1 mũi vaccine thuỷ đậu nhiều năm trước, nay nổi vài chục nốt mụn nước nhẹ sau khi tiếp xúc người bệnh.",
      q: "Giải thích phù hợp nhất?",
      o: [
        "Thuỷ đậu ở người đã chủng ngừa nhưng đáp ứng chưa đủ, thường nhẹ hơn",
        "Không thể là thuỷ đậu vì người đã tiêm vaccine có miễn dịch tuyệt đối suốt đời",
        "Là zona do vaccine gây ra, chắc chắn sẽ để lại đau dây thần kinh vĩnh viễn",
        "Là phản ứng dị ứng muộn với vaccine, không do virus và không thể lây cho ai"
      ], a: 0,
      g: "Thuỷ đậu lần 2 (hoặc sau tiêm) thường ở người có tổn thương hệ miễn dịch, người đã chủng ngừa nhưng đáp ứng không đầy đủ; thường nhẹ. GT: vaccine tạo miễn dịch 85–95%, kéo dài ~10 năm." },

    { c: "Bác sĩ trẻ định dùng prednisolone liều cao cho bệnh nhân thuỷ đậu nhiều bóng nước “để giảm viêm, khô nốt nhanh”.",
      q: "Nhận xét đúng?",
      o: [
        "Không nên: corticosteroid chưa rõ hiệu quả và làm suy giảm miễn dịch",
        "Nên dùng: corticosteroid là thuốc điều trị đặc hiệu thuỷ đậu hiện nay",
        "Nên dùng: corticosteroid phòng được viêm phổi và viêm não do thuỷ đậu",
        "Nên dùng kèm aspirin để tăng tác dụng chống viêm của corticosteroid"
      ], a: 0,
      g: "Điều trị thuỷ đậu: triệu chứng, phòng và trị bội nhiễm, điều trị biến chứng, kháng virus khi chỉ định; corticosteroid chưa xác định có hiệu quả. Người SGMD bị thuỷ đậu nặng hơn, biến chứng 30–50%. Không dùng aspirin." }
  ]
});
