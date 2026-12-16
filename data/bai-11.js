/* ============================================================
   BÀI 11 – BỆNH BẠI LIỆT (giáo trình: Bài 12)
   Nguồn chính: slide GV.BS. Đoàn Thị Mỹ Duyên (44 slide, OneNote)
   Bổ sung: Giáo trình Truyền nhiễm ĐH KTYD Đà Nẵng 2020, tr. 69–81
   [GT] = ý lấy từ giáo trình · [!] = slide và giáo trình khác nhau
   ============================================================ */
addLesson({
  id: "bai-11",
  so: 11,
  ten: "Bệnh bại liệt",
  nguon: "Slide (44 slide) + Giáo trình tr. 69–81",
  mucTieu: [
    "Trình bày nguyên nhân, đường lây, triệu chứng lâm sàng và biến chứng của bệnh bại liệt.",
    "Trình bày chẩn đoán và chẩn đoán phân biệt bệnh bại liệt.",
    "Trình bày điều trị và phương pháp phòng bệnh bại liệt."
  ],

  phan: [
    {
      h: "1. Đại cương và lịch sử",
      blocks: [
        { t: "list", items: [
          "**Poliomyelitis** = polio (chất **xám**) + myel (**tuỷ sống**) + itis (**viêm**): virus thuộc **họ Enterovirus**, ==xâm nhập đường tiêu hoá==, **tổn thương hệ thần kinh**, gây **yếu cơ – liệt cơ**.",
          "[GT] Bệnh nhiễm trùng **cấp tính**, có thể **lây thành dịch**; tổn thương nhiều nơi, đặc biệt **hệ thần kinh vận động**, nhân thần kinh sọ, hành tuỷ, thần kinh thực vật, vỏ não, sừng bên/sau tuỷ.",
          "[GT] ==Phần lớn là thể nhẹ, thể không liệt hoặc không triệu chứng==; chỉ số ít bị liệt."
        ]},
        { t: "timeline", items: [
          { k: "1840s", v: "Bại liệt được báo cáo lâm sàng." },
          { k: "Cuối TK XIX", v: "Dịch lớn ở **Tây Âu, Hoa Kỳ** (GT: cả Scandinavia) → mô tả tỉ mỉ dịch tễ, lâm sàng." },
          { k: "1949", v: "**Enders, Weller, Robbins** xác định tác nhân gây bệnh." },
          { k: "1953", v: "**Salk** chế tạo vaccine tiêm bằng **virus bất hoạt** (đăng ký 1955)." },
          { k: "1962", v: "**Sabin** giới thiệu vaccine **uống sống giảm độc lực**." }
        ]},
        { t: "list", title: "Bại liệt tại Việt Nam", items: [
          "Trước 1990 là bệnh phổ biến; tỷ lệ năm **1959: 126,4/100.000 dân**.",
          "**1996**: chỉ còn **2 ca** được báo cáo.",
          "==Năm 2000: Việt Nam thanh toán bệnh bại liệt quy mô quốc gia== (GT: công bố tháng 12/2000, được WHO đồng ý).",
          "Thế giới: từ 1988 đến 2014 số nước lưu hành giảm mạnh; vẫn còn vài nước **chưa bao giờ loại trừ** được bại liệt."
        ]}
      ]
    },

    {
      h: "2. Tác nhân – Poliovirus",
      blocks: [
        { t: "list", items: [
          "Giống **Enterovirus**; đường kính ==20–30 nm, KHÔNG có vỏ bọc==, mang nhân **RNA** (sợi đơn).",
          "==Đề kháng cao==: sống ở môi trường bên ngoài **nhiều ngày**, dự trữ được ở **−20 °C**.",
          "Dễ mất hoạt tính ở **56 °C**, **formaldehyde**, **nước clo**, **tia cực tím**."
        ]},
        { t: "table", title: "3 type huyết thanh", head: ["Type", "Tên", "Ghi chú"], rows: [
          ["**I**", "**Brunhilde**", "[GT] ==Phân lập tỷ lệ cao nhất ở BN thể liệt=="],
          ["**II**", "**Lansing**", "Trong OPV có thể **cản trở type 1, 3** nhân lên [GT]"],
          ["**III**", "**Leon**", "—"]
        ]},
        { t: "list", title: "Miễn dịch", items: [
          "==Không có miễn dịch chéo giữa các type== → về lý thuyết một người có thể mắc **3 lần** [GT].",
          "**Trẻ < 6 tháng** nhận **kháng thể từ mẹ** truyền sang → ít mắc.",
          "Trẻ nhiễm **virus hoang dại** hoặc có miễn dịch **sau chủng ngừa** → ==miễn dịch suốt đời== (với type đó)."
        ]}
      ]
    },

    {
      h: "3. Dịch tễ",
      blocks: [
        { t: "list", items: [
          "Bệnh xảy ra **quanh năm** (GT: nước ôn đới tập trung tháng 7–9).",
          "==Người là nguồn bệnh duy nhất==. [GT] ==Người mang virus không triệu chứng, thể nhẹ, thể không liệt là nguồn lây quan trọng nhất==.",
          "Đường lây: ==phân – miệng== (trực tiếp, hoặc gián tiếp qua nước, thực phẩm, tay bẩn); [GT] một số ít qua **hô hấp**; **ruồi nhặng, gián** vận chuyển virus; **sữa** là nguồn lây cần lưu ý mùa dịch.",
          "[GT] Một lượng phân rất nhỏ chứa **hàng ngàn liều** virus; ~**87%** người tiếp xúc hằng ngày trong gia đình bị nhiễm.",
          "**Yếu tố môi trường** quan trọng trong sự xuất hiện kháng thể: [GT] vùng vệ sinh kém tiếp xúc sớm → hầu hết trẻ < 15 tuổi đã có kháng thể, tuổi mắc **< 5 tuổi**; nước phát triển tiếp xúc muộn → **người lớn** cũng mắc.",
          "Nam nữ mắc **tương đương** (GT: trẻ nam **liệt nhiều hơn**; người lớn nữ mắc nhiều hơn)."
        ]},
        { t: "list", title: "Yếu tố tăng nhạy cảm với virus", items: [
          "==Thai nghén==, **làm việc quá sức**, mệt mỏi kéo dài, **suy giảm miễn dịch**.",
          "==Tiêm chích==, **chấn thương**; [GT] **nạo VA, cắt amidan**; corticoid làm nặng bệnh (trên súc vật)."
        ]}
      ]
    },

    {
      h: "4. Sinh bệnh học – 3 giai đoạn",
      blocks: [
        { t: "flow", title: "TỪ MIỆNG → RUỘT → MÁU 2 LẦN → SỪNG TRƯỚC TUỶ SỐNG", steps: [
          { h: "① XÂM NHẬP VÀ TĂNG SINH (giai đoạn tiêu hoá – bạch huyết)", d: [
            "Qua **đường miệng, hô hấp** → họng và **đường tiêu hoá dưới**",
            "Trong **24 giờ** lan đến **hạch bạch huyết quanh họng và tiêu hoá dưới**, cư ngụ và tăng sinh",
            "==Tìm thấy virus trong nhớt cổ họng và phân=="
          ]},
          { h: "② TIỀN TRIỆU / NỘI TẠNG – virus máu lần 1 (minor viremia), từ ngày thứ 3", d: [
            "Virus từ hạch theo máu đến **gan, lách, tuỷ xương, hạch sâu, da, niêm mạc** (và có thể TKTW)",
            "Tiếp tục sinh sản → ==triệu chứng lâm sàng đầu tiên== (thể nhẹ)",
            "**Thể không triệu chứng**: cơ thể ==xuất hiện kháng thể, nhiễm virus chấm dứt== tại đây"
          ]},
          { h: "③ XÂM NHẬP HỆ THẦN KINH TRUNG ƯƠNG – virus máu lần 2 (major viremia)", d: [
            "Virus đến TKTW ở **nhiều vị trí** (qua hàng rào máu não; [GT] có thể cả **theo sợi thần kinh ngoại biên**)",
            "Tấn công **neuron vận động** → tế bào miễn dịch (**bạch cầu trung tính, đại thực bào**) gây **viêm + tổn thương** → **neuron chết** → mất tín hiệu vận động → ==yếu – liệt cơ==",
            "Giai đoạn này **kháng thể xuất hiện**, virus nội tạng **biến mất**",
            "Nhưng ==virus ở ruột có thể kéo dài đến 17 tuần== → vẫn thải ra phân, lây"
          ]}
        ]},
        { t: "list", title: "Giải phẫu bệnh [GT]", items: [
          "Tổn thương quan trọng nhất ở ==sừng trước tuỷ sống== (neuron vận động); **tuỷ cổ và tuỷ thắt lưng** hay gặp nhất, kế đến nhân vận động, trung khu sinh tồn ở **hành tuỷ**.",
          "Có thể tổn thương tiền đình, hệ lưới, tiểu não, hạ đồi, đồi thị; vỏ não chủ yếu **vùng vận động**.",
          "Virus **tấn công trực tiếp** tế bào thần kinh; biểu hiện tuỳ **số lượng, mức độ, vị trí** neuron tổn thương → ==liệt mềm== thường gặp nhất.",
          "Vi thể: tiêu huỷ **thể Nissl**, chromatin dạt ra màng nhân → hoại tử neuron; ==tổn thương có thể hồi phục== (nên chức năng có thể phục hồi một phần); thâm nhiễm BC đa nhân, lympho, đại thực bào."
        ]},
        { t: "note", kind: "key", text: "Liên hệ: tổn thương **neuron vận động sừng trước** (neuron vận động dưới) → **liệt mềm, giảm/mất phản xạ, teo cơ**, ==KHÔNG mất cảm giác== (đường cảm giác còn nguyên). Tổn thương **rải rác, nhảy cóc** → liệt ==không đồng đều, không đối xứng==." }
      ]
    },

    {
      h: "5. Lâm sàng – 4 bệnh cảnh",
      blocks: [
        { t: "list", items: [
          "Ủ bệnh: ==3–35 ngày, trung bình 6–20 ngày==.",
          "4 bệnh cảnh lâm sàng theo tỷ lệ nhiễm:"
        ]},
        { t: "table", head: ["Thể", "Tỷ lệ", "Đặc điểm", "Chẩn đoán"], rows: [
          ["**Không triệu chứng lâm sàng** (inapparent)", "==90–95%==", "Không biểu hiện", "**Phân lập virus trong phân** + **kháng thể trong huyết thanh**"],
          ["**Thể nhẹ** (abortive)", "**4–8%**", "3 hội chứng: **nhiễm trùng hô hấp trên**; **nhiễm trùng tiêu hoá**; **giống cảm cúm** – kéo dài vài giờ đến vài ngày, ==rất khó phân biệt với virus khác==", "Vùng dịch → **phân lập virus trong phân, nhớt họng**; **huyết thanh**"],
          ["**Không liệt** (nonparalytic)", "**~1%**", "**Đau, co cứng cơ** + **hội chứng màng não** + **thay đổi phản xạ nông sâu**", "—"],
          ["**Thể liệt** (paralytic)", "**~1%** (liệt thật sự **~0,1%** [GT])", "Như thể không liệt + **yếu, liệt cơ**", "—"]
        ]},
        { t: "list", title: "Thể nhẹ – chi tiết [GT]", items: [
          "Hô hấp trên: sốt nhẹ, đau họng, chảy mũi, họng đỏ, amidan hơi to.",
          "Tiêu hoá: sốt, đau bụng lan toả, nôn, **tiêu chảy hoặc táo bón**.",
          "Giống cúm: sốt, đau nhức mình mẩy, đau cơ xương khớp."
        ]}
      ]
    },

    {
      h: "6. Sốt bại liệt thể không liệt",
      blocks: [
        { t: "tree", root: "3 NHÓM DẤU HIỆU", kids: [
          { h: "① Đau, co cứng cơ", d: [
            "BN **đau các cơ quanh cột sống và tứ chi**",
            "Co cứng cơ sau **cổ, lưng, đùi** – ==rất có giá trị chẩn đoán giai đoạn chưa liệt== [GT]",
            "**Dấu 3 điểm (tripod sign)**: nằm ngửa → ngồi dậy phải nghiêng, **hai tay chống ra sau**, lưng ưỡn → co cứng cơ cạnh sống",
            "**Dấu cằm – ngực (chin–chest)**: không gập được cằm chạm ngực → co cứng cơ gáy",
            "**Dấu hôn đầu gối (kiss the knees)**: ấn gối xuống, ngồi dậy thì gối bật lên chạm mũi / không cúi hôn được gối → co cứng cơ sau đùi"
          ]},
          { h: "② Hội chứng màng não", d: [
            "**Tam chứng màng não** (nhức đầu, nôn, táo bón)",
            "**Liệt bàng quang tạm thời** (hiếm)",
            "Nghiệm pháp: **cổ cứng, Kernig, Brudzinski**",
            "==Dấu “cổ rớt” (head drop / Hoyne)==: nâng vai lên, đầu ngả ra sau không ngóc theo",
            "**Thóp phồng** ở trẻ nhỏ"
          ]},
          { h: "③ Thay đổi phản xạ nông, sâu", d: [
            "Giảm/mất **phản xạ da bụng, da bìu** tuỳ vùng tổn thương",
            "==Phản xạ sâu thay đổi sau phản xạ nông 24 giờ=="
          ]}
        ]},
        { t: "note", kind: "gt", text: "[GT] **2/3 trẻ** có diễn tiến **2 thì** (hiếm ở người lớn): thì đầu như thể nhẹ → **vài ngày im lặng** không triệu chứng → kích thích màng não hoặc liệt (đường cong “lưng lạc đà”, tương ứng virus máu lần 1 và lần 2)." }
      ]
    },

    {
      h: "7. Sốt bại liệt thể liệt",
      blocks: [
        { t: "list", title: "Biểu hiện chung", items: [
          "**Dấu hiệu tiền triệu** (như thể nhẹ; đa số sốt nhẹ, ít khi 39–40 °C).",
          "**Kích thích màng não**: ==mơ hồ hoặc không có==.",
          "**Thay đổi phản xạ nông sâu**.",
          { x: "**Yếu hoặc liệt cơ**:", sub: [
            "==Xuất hiện đột ngột, diễn tiến trong 48–72 giờ thì ngưng liệt== (không lan tiếp)",
            "Một số rất đột ngột, liệt là triệu chứng **đầu tiên**, không tiền triệu, không màng não = ==liệt thể West==",
            "[GT] Khi liệt xuất hiện BN **hết sốt** hoặc sốt thêm vài ngày; đau dọc cột sống, tứ chi có thể kéo dài",
            "[GT] Liệt bàng quang tạm thời 1–3 ngày (~20% BN)"
          ]}
        ]},
        { t: "table", title: "Các thể liệt theo vị trí tổn thương", head: ["Thể", "Đặc điểm"], rows: [
          ["**Tuỷ sống** ([GT] ==hay gặp nhất==)", "**Đau nhức, tăng cảm giác da** nổi bật giai đoạn đầu; **co thắt cơ** (tổn thương hạch sống, sừng sau). ==Liệt mềm, không đồng đều, không đối xứng, teo cơ nhanh, nhiều và sớm==. Nặng: tổn thương **TK thực vật** – tăng HA, nhịp nhanh, vã mồ hôi"],
          ["• Tuỷ **cổ**", "Liệt cơ **cổ, vai, chi trên và cơ hoành**"],
          ["• Tuỷ **ngực**", "Liệt cơ **ngực, liên sườn, cơ bụng** (trên) → thở nhanh, nông"],
          ["• Tuỷ **thắt lưng**", "Liệt cơ **lưng, bụng dưới, chi dưới**"],
          ["**Hành tuỷ**", "Tổn thương trung khu **hô hấp** (nấc, khó thở, thở không đều); **tuần hoàn** (tụt HA, mạch không đều, truỵ mạch); **điều hoà nhiệt** (sốt cao); ==nhân dây sọ IX, X, XII==: **khó thở thanh quản, nói ngọng, giọng mũi, nuốt khó**"],
          ["**Tuỷ sống – hành tuỷ**", "Phối hợp 2 thể ([GT] hay gặp thứ 2)"],
          ["**Thể não**", "Viêm não **khu trú hoặc lan toả**; dễ nhầm viêm não virus khác; chẩn đoán dựa **dịch tễ + phân lập virus**"]
        ]},
        { t: "note", kind: "warn", text: "Đặc trưng để nhớ: liệt **mềm – không đều – không đối xứng – teo cơ sớm – KHÔNG rối loạn cảm giác – ngưng tiến triển sau 48–72 giờ**. Ngược với Guillain-Barré: liệt **đồng đều, đối xứng**, có **rối loạn cảm giác**." }
      ]
    },

    {
      h: "8. Cận lâm sàng",
      blocks: [
        { t: "table", head: ["Xét nghiệm", "Kết quả"], rows: [
          ["**Công thức máu**", "BC ==bình thường== (đôi khi tăng **10.000–15.000/mm³**, trở về bình thường sau vài ngày)"],
          ["**Dịch não tuỷ** (thể liệt, không liệt)", "Tế bào **tăng 25–500/mm³** ([GT] lúc đầu đa nhân → sau lympho; bình thường lại tuần 3); [GT] protein tăng ít lúc đầu, **cao tuần 3**, bình thường tuần 5; ==đường và Cl⁻ bình thường==; **hiếm** phân lập được virus; ~10% DNT bình thường"],
          ["**Huyết thanh**", "**KT kết hợp bổ thể** ([GT] xuất hiện ngày 10, tồn tại 3–5 năm) và **KT trung hoà** ([GT] ngày 7, tồn tại suốt đời). ==Làm 2 lần cách nhau 10–14 ngày, hiệu giá lần 2 tăng ≥ 4 lần mới có giá trị=="],
          ["**Phân lập virus** – ==chẩn đoán xác định==", "**Cấy máu** ([GT] 2–3 ngày trước đến 1–3 ngày sau khởi phát); **cấy nhớt họng** (đến ~10 ngày sau khởi phát); **cấy phân** (==kéo dài nhất, tới 17 tuần==); **cấy DNT** (hiếm dương tính)"]
        ]},
        { t: "note", kind: "tip", text: "Mẹo chọn bệnh phẩm: BN đến khám **khi đã liệt vài ngày** → virus máu đã hết, họng có thể hết → ==cấy phân== cho khả năng phân lập cao nhất." }
      ]
    },

    {
      h: "9. Chẩn đoán phân biệt liệt mềm cấp",
      blocks: [
        { t: "table", head: ["Bệnh", "Điểm phân biệt"], rows: [
          ["**Liệt do virus đường ruột khác** (Echovirus 6, 9; Coxsackie A7, A9, B1–5…)", "Cũng tấn công **sừng trước**; liệt ==nhẹ hơn, hồi phục tốt hơn, hiếm liệt hành tuỷ=="],
          ["**Guillain-Barré**", "Liệt mềm ==đồng đều, đối xứng==; **mất cảm giác, dị cảm**; DNT ==phân ly đạm – tế bào== ([GT] diễn tiến ~2 tuần)"],
          ["**Viêm tuỷ cắt ngang**", "**Mất cả vận động và cảm giác**; thường **rối loạn cơ tròn**"],
          ["**Rối loạn điện giải** (hạ kali)", "Thường **trẻ sau tiêu chảy**; liệt mềm, mất PXGX; khởi đầu **nhiều vùng** cơ thể"],
          ["**Thiếu vitamin B1**", "Liệt mềm, giảm/mất PXGX, **dị cảm da**, **rối loạn tim**"],
          ["**Khác**", "**Hysteria**, biến chứng thần kinh bệnh bạch cầu, [GT] botulism"]
        ]}
      ]
    },

    {
      h: "10. Điều trị",
      blocks: [
        { t: "note", kind: "key", text: "==Không có thuốc điều trị đặc hiệu==; chủ yếu **điều trị triệu chứng** và **hồi sức**." },
        { t: "table", title: "Thể nhẹ và thể không liệt", head: ["Thể", "Điều trị"], rows: [
          ["**Thể nhẹ**", "**Giảm đau, an thần**; ăn **giàu dinh dưỡng**; **nghỉ ngơi**; ==theo dõi sát 2 tuần và theo dõi đến 2 tháng=="],
          ["**Thể không liệt**", "Nghỉ ngơi trên ==mặt phẳng cứng==; **giảm đau + đắp ấm 15–30 phút mỗi 2–4 giờ**; có thể **vật lý trị liệu** vùng cơ co thắt; ==khám lại thần kinh sau 2 tháng== (phát hiện liệt kín đáo)"]
        ]},
        { t: "list", title: "Thể liệt – nguyên tắc", items: [
          "==Dùng mọi biện pháp cứu sống BN== (liệt hành tuỷ, liệt cơ hô hấp).",
          "**Giảm thiểu** những bất lợi do bệnh gây ra.",
          "Tạo điều kiện **phục hồi tốt**: chức năng cơ bị liệt; **tâm lý và nghề nghiệp**."
        ]},
        { t: "tree", root: "THỂ LIỆT – 5 NỘI DUNG", kids: [
          { h: "① Hồi sức hô hấp", d: [
            "Theo dõi sát phát hiện sớm suy hô hấp, **điều trị theo cơ chế**",
            "==Phân biệt nguyên nhân suy hô hấp==: liệt cơ hô hấp / liệt hành tuỷ / ứ đọng đàm / rối loạn điện giải / bội nhiễm [GT]",
            "**Tư thế dẫn lưu** ([GT] đầu thấp, chân cao 20–30 cm, nghiêng một bên)",
            "**Hút đàm tích cực, thở oxy**; có thể **mở khí quản**",
            "Bồi hoàn nước điện giải; kháng sinh nếu bội nhiễm",
            "Không tự thở được → ==hô hấp nhân tạo áp lực dương=="
          ]},
          { h: "② Hồi sức tuần hoàn", d: [
            "Suy tuần hoàn do **tổn thương hành tuỷ, rối loạn nước điện giải, nhiễm trùng**",
            "**Bồi phụ nước điện giải**; **thuốc vận mạch** tuỳ **áp lực TM trung tâm**"
          ]},
          { h: "③ Phòng ngừa, điều trị bội nhiễm", d: [
            "Thường **nhiễm trùng phổi** và **đường tiểu**; vi khuẩn ==thường kháng thuốc==",
            "Suy hô hấp → hút đàm thường xuyên; **thông tiểu vô trùng**",
            "Kháng sinh **theo kháng sinh đồ**"
          ]},
          { h: "④ Vật lý trị liệu", d: [
            "Tập ==ngay sau hết sốt 3–4 ngày hoặc sau ngưng liệt 2–3 ngày==",
            "==Không chờ hết đau mới tập== → teo cơ nhanh",
            "Thời gian tập thường **2 năm**"
          ]},
          { h: "⑤ Điều trị hậu quả", d: [
            "**Phẫu thuật chỉnh hình** sau thời gian tập VLTL",
            "**Điều trị tâm lý** (BN trí tuệ bình thường, dễ mặc cảm, tự ti)"
          ]}
        ]}
      ]
    },

    {
      h: "11. Phòng ngừa",
      blocks: [
        { t: "list", title: "Phòng ngừa chung", items: [
          "==Khó khăn== vì phần lớn bại liệt là **không triệu chứng hoặc thể nhẹ** (GT: ~95%) – vẫn thải virus.",
          "**Cách ly BN 2 tuần** (dù virus còn trong phân lâu hơn); **tránh tụ tập đông người** khi có dịch.",
          "==Cân nhắc trước khi cắt amidan, nạo VA== với BN vùng dịch.",
          "[GT] Thể nhẹ, không liệt: hạn chế hoạt động, **tránh kích thích đau** (tiêm chích) đến khi hết triệu chứng.",
          "==Dự phòng chính hiện nay là vaccine==: IPV (bất hoạt) và OPV (sống giảm độc lực)."
        ]},
        { t: "table", title: "So sánh 2 loại vaccine", head: ["", "IPV – Salk (bất hoạt, tiêm)", "OPV – Sabin (sống không độc lực, uống)"], rows: [
          ["**Chế tạo**", "Virus khử hoạt bằng **formalin**; Salk phát hiện **1953**, đăng ký **1955**", "Virus sống không độc lực; Sabin giới thiệu **1962**"],
          ["**Miễn dịch**", "[GT] Chỉ ==miễn dịch dịch thể==, **không có IgA tại ruột** → người tiêm vẫn có thể mang và truyền virus", "==Miễn dịch dịch thể + miễn dịch tại ruột (IgA)== → chặn lây truyền; virus vaccine thải qua phân → **miễn dịch cộng đồng** [GT]"],
          ["**Hiệu quả**", "Ban đầu kháng thể giảm sau vài năm; sự cố **260 ca mắc, 10 tử vong**; **1980** tăng hàm lượng kháng nguyên (20–2–4 → **40–8–32 D** cho type 1–2–3)", "**Cao** (một số quốc gia nhiệt đới thấp hơn)"],
          ["**Ưu điểm khác**", "Không gây liệt do vaccine (thêm để hiểu)", "**Rẻ tiền**, **dễ dùng** (đường uống, [GT] 2 giọt/liều)"],
          ["**Lịch**", "**4 liều**: **2, 4, 6 tháng**, nhắc lúc **4–6 tuổi**", "Theo chương trình TCMR"],
          ["**Hạn chế / CCĐ**", "Nhiều nhược điểm nên slide ghi **hiện ít dùng** (GT: chỉ dùng khi vaccine uống không hiệu quả)", "==CCĐ khi trẻ tiêu chảy, đang nhiễm virus đường ruột==; có thể **liệt sau chủng ngừa**"]
        ]},
        { t: "list", title: "Liệt sau chủng ngừa OPV", items: [
          "Tỷ lệ thấp, ==~1/2,5 triệu== liều; đa số do **type 2 và 3**, type 1 ít hơn.",
          "~**45%** gặp ở **trẻ uống vaccine**, hầu hết ==ngày 7–21 sau liều đầu tiên==.",
          "Số còn lại là **cha mẹ, người nhà, vú em** tiếp xúc trẻ uống vaccine – liệt xảy ra **20–29 ngày** sau khi trẻ uống (lây virus vaccine qua phân)."
        ]},
        { t: "note", kind: "tip", text: "Thêm để hiểu: slide minh hoạ vaccine **Polyvac** (OPV **nhị liên**, 2 typ – type 1 và 3) và vaccine phối hợp **6 trong 1 có IPV** (Hexaxim). Phối hợp OPV + IPV giúp vừa có IgA ruột vừa giảm nguy cơ liệt do vaccine." }
      ]
    }
  ],

  tam2: [
    { h: "Virus", d: [
      "**Enterovirus**, RNA, **không vỏ bọc**, 20–30 nm; bền ngoài môi trường, **−20 °C** giữ được",
      "Chết ở **56 °C**, formaldehyde, **clo**, **UV**",
      "**3 type** (I Brunhilde – hay gây liệt nhất, II Lansing, III Leon); **không miễn dịch chéo**",
      "Trẻ < 6 tháng có KT mẹ; sau nhiễm/chủng ngừa **miễn dịch suốt đời**"
    ]},
    { h: "Dịch tễ", d: [
      "**Người là nguồn bệnh duy nhất**; nguồn lây quan trọng nhất: **không triệu chứng, thể nhẹ, không liệt**",
      "**Phân – miệng**; quanh năm; nam = nữ",
      "Tăng nhạy cảm: **thai nghén, quá sức, SGMD, tiêm chích, chấn thương**, cắt amidan/VA",
      "VN **thanh toán bại liệt năm 2000**"
    ]},
    { h: "Sinh bệnh học", d: [
      "Miệng → **họng, ruột** → hạch (24 giờ); virus ở **nhớt họng và phân**",
      "Ngày 3: **virus máu lần 1** → nội tạng → triệu chứng đầu (không triệu chứng: kháng thể xuất hiện, dừng)",
      "**Virus máu lần 2** → TKTW → **neuron vận động sừng trước** chết → liệt",
      "Kháng thể xuất hiện nhưng **virus ở ruột tới 17 tuần**"
    ]},
    { h: "4 thể lâm sàng", d: [
      "Ủ bệnh **3–35 ngày (TB 6–20)**",
      "**Không triệu chứng 90–95%**; **nhẹ 4–8%** (hô hấp trên, tiêu hoá, giống cúm)",
      "**Không liệt ~1%**: đau co cứng cơ (**3 điểm, cằm–ngực, hôn gối**), **màng não (cổ rớt Hoyne)**, phản xạ nông đổi trước sâu **24 giờ**",
      "**Liệt**: đột ngột, **ngưng sau 48–72 giờ**; **liệt West** không tiền triệu"
    ]},
    { h: "Thể liệt", d: [
      "**Tuỷ sống** (nhiều nhất): **mềm, không đều, không đối xứng, teo cơ sớm**, không mất cảm giác",
      "Tuỷ cổ: cổ, vai, chi trên, **cơ hoành**; ngực: liên sườn, bụng; thắt lưng: chi dưới",
      "**Hành tuỷ**: trung khu hô hấp, tuần hoàn, nhiệt; **dây IX, X, XII** (nuốt khó, giọng mũi)",
      "Thể não: dễ nhầm viêm não virus khác"
    ]},
    { h: "Cận lâm sàng", d: [
      "CTM **bình thường** (có thể tăng 10–15.000 rồi về bình thường)",
      "DNT: **TB 25–500**, **đường, Cl bình thường**; hiếm phân lập virus",
      "Huyết thanh **2 lần cách 10–14 ngày, tăng ≥ 4 lần**",
      "**Phân lập virus = xác định**: máu, họng, **phân (lâu nhất 17 tuần)**, DNT"
    ]},
    { h: "Phân biệt", d: [
      "Enterovirus khác: **nhẹ hơn, hồi phục tốt, hiếm hành tuỷ**",
      "**Guillain-Barré**: đối xứng, **mất cảm giác**, **phân ly đạm – tế bào**",
      "Viêm tuỷ cắt ngang: **mất cảm giác + rối loạn cơ tròn**",
      "**Hạ kali** sau tiêu chảy; **thiếu B1** (dị cảm, tim); hysteria"
    ]},
    { h: "Điều trị – phòng", d: [
      "**Không thuốc đặc hiệu**; nhẹ: giảm đau, nghỉ, **theo dõi 2 tuần – 2 tháng**; không liệt: **mặt phẳng cứng, đắp ấm 15–30 phút mỗi 2–4 giờ**",
      "Liệt: **hô hấp** (phân biệt nguyên nhân, dẫn lưu, hút đàm, mở KQ, thở máy), **tuần hoàn** (dịch, vận mạch theo CVP), **bội nhiễm** (phổi, tiểu – KS theo KSĐ)",
      "**VLTL sau hết sốt 3–4 ngày / ngưng liệt 2–3 ngày**, không chờ hết đau, tập **2 năm**",
      "Cách ly **2 tuần**; **IPV** (dịch thể, 2–4–6 tháng + 4–6 tuổi) vs **OPV** (+ IgA ruột, rẻ, uống; CCĐ tiêu chảy; liệt **1/2,5 triệu**, ngày **7–21**)"
    ]}
  ],

  the: [
    { q: "Poliomyelitis nghĩa là gì?", a: "Viêm chất xám tuỷ sống: polio (xám) + myel (tuỷ) + itis (viêm); do poliovirus (Enterovirus) xâm nhập đường tiêu hoá, tổn thương thần kinh gây yếu – liệt cơ." },
    { q: "Ai xác định tác nhân gây bại liệt? Năm nào?", a: "Enders, Weller và Robbins năm 1949." },
    { q: "Vaccine Salk và Sabin ra đời năm nào?", a: "Salk (bất hoạt, tiêm) 1953, đăng ký 1955; Sabin (sống, uống) 1962." },
    { q: "Việt Nam thanh toán bại liệt năm nào?", a: "Năm 2000 (1996 chỉ còn 2 ca; 1959 tỷ lệ 126,4/100.000)." },
    { q: "Đặc điểm cấu trúc poliovirus?", a: "Enterovirus, đường kính 20–30 nm, không vỏ bọc, nhân RNA." },
    { q: "Sức đề kháng của poliovirus?", a: "Cao: sống ngoài môi trường nhiều ngày, giữ được ở −20 °C; mất hoạt tính ở 56 °C, formaldehyde, nước clo, tia cực tím." },
    { q: "3 type huyết thanh poliovirus?", a: "Type I Brunhilde (hay gặp nhất ở thể liệt), type II Lansing, type III Leon; không có miễn dịch chéo." },
    { q: "Vì sao trẻ < 6 tháng ít mắc bại liệt?", a: "Có kháng thể từ mẹ truyền sang." },
    { q: "Nguồn bệnh và đường lây bại liệt?", a: "Người là nguồn bệnh duy nhất; lây phân – miệng (trực tiếp hoặc qua nước, thức ăn, tay bẩn), số ít qua hô hấp." },
    { q: "Nguồn lây quan trọng nhất của bại liệt?", a: "Người mang virus không triệu chứng, thể nhẹ, thể không liệt (GT)." },
    { q: "Yếu tố làm tăng nhạy cảm với poliovirus?", a: "Thai nghén, làm việc quá sức, SGMD, mệt mỏi kéo dài, tiêm chích, chấn thương, cắt amidan/nạo VA." },
    { q: "Giai đoạn 1 của sinh bệnh học bại liệt?", a: "Xâm nhập qua miệng/hô hấp → họng, tiêu hoá dưới → trong 24 giờ đến hạch bạch huyết quanh họng và ruột, tăng sinh; virus có trong nhớt họng và phân." },
    { q: "Giai đoạn 2 (nội tạng) xảy ra thế nào?", a: "Từ ngày 3, virus máu lần 1 đến gan, lách, tuỷ xương, hạch, da, niêm mạc → triệu chứng đầu tiên; ở thể không triệu chứng kháng thể xuất hiện và nhiễm virus chấm dứt." },
    { q: "Giai đoạn 3 của sinh bệnh học?", a: "Virus máu lần 2 đến TKTW, tấn công neuron vận động → viêm, neuron chết → yếu, liệt; kháng thể xuất hiện, virus nội tạng biến mất." },
    { q: "Virus bại liệt tồn tại ở ruột bao lâu?", a: "Có thể kéo dài đến 17 tuần." },
    { q: "Tổn thương giải phẫu bệnh quan trọng nhất?", a: "Neuron vận động sừng trước tuỷ sống (tuỷ cổ, thắt lưng), kế đến nhân vận động và trung khu sinh tồn hành tuỷ." },
    { q: "Thời kỳ ủ bệnh bại liệt?", a: "3–35 ngày, trung bình 6–20 ngày." },
    { q: "4 bệnh cảnh lâm sàng và tỷ lệ?", a: "Không triệu chứng 90–95%; thể nhẹ 4–8%; không liệt ~1%; thể liệt ~1% (liệt thật sự ~0,1%)." },
    { q: "Chẩn đoán thể không triệu chứng?", a: "Phân lập virus trong phân và kháng thể trong huyết thanh." },
    { q: "Ba hội chứng của thể nhẹ?", a: "Nhiễm trùng hô hấp trên; nhiễm trùng đường tiêu hoá; hội chứng giống cảm cúm." },
    { q: "Ba nhóm dấu hiệu của thể không liệt?", a: "Đau, co cứng cơ; hội chứng màng não; thay đổi phản xạ nông sâu." },
    { q: "Dấu 3 điểm (tripod sign)?", a: "Trẻ nằm ngửa ngồi dậy phải chống hai tay ra sau, lưng ưỡn – do co cứng cơ cạnh cột sống." },
    { q: "Dấu cằm – ngực và dấu hôn đầu gối?", a: "Cằm – ngực: không gập cằm chạm ngực (co cứng cơ gáy). Hôn gối: không cúi hôn được gối, gối bật lên (co cứng cơ sau đùi)." },
    { q: "Dấu “cổ rớt” (Hoyne)?", a: "Nâng vai trẻ nằm ngửa lên, đầu ngả ra sau không ngóc theo – dấu hiệu trong hội chứng màng não của bại liệt." },
    { q: "Thay đổi phản xạ trong bại liệt?", a: "Giảm/mất phản xạ da bụng, da bìu; phản xạ sâu thay đổi sau phản xạ nông 24 giờ." },
    { q: "Đặc điểm liệt trong bại liệt?", a: "Xuất hiện đột ngột, diễn tiến trong 48–72 giờ thì ngưng; liệt mềm, không đồng đều, không đối xứng, teo cơ nhanh, nhiều, sớm; không mất cảm giác." },
    { q: "Liệt thể West là gì?", a: "Liệt xuất hiện rất đột ngột, là triệu chứng đầu tiên, không có tiền triệu và kích thích màng não." },
    { q: "Thể liệt nào hay gặp nhất?", a: "Thể tuỷ sống; thứ hai là thể tuỷ sống – hành tuỷ (GT)." },
    { q: "Liệt tuỷ cổ, ngực, thắt lưng biểu hiện thế nào?", a: "Cổ: cơ cổ, vai, chi trên, cơ hoành. Ngực: cơ ngực, liên sườn, bụng. Thắt lưng: cơ lưng, bụng dưới, chi dưới." },
    { q: "Biểu hiện bại liệt thể hành tuỷ?", a: "Tổn thương trung khu hô hấp, tuần hoàn, điều hoà nhiệt; nhân dây IX, X, XII: khó thở thanh quản, nói ngọng, giọng mũi, nuốt khó." },
    { q: "Bại liệt thể não?", a: "Viêm não khu trú hoặc lan toả, dễ nhầm viêm não virus khác; chẩn đoán dựa dịch tễ và phân lập virus." },
    { q: "Công thức máu trong bại liệt?", a: "Bạch cầu bình thường (đôi khi tăng 10.000–15.000/mm³ rồi về bình thường sau vài ngày)." },
    { q: "Dịch não tuỷ trong bại liệt?", a: "Tế bào tăng 25–500/mm³; đường và Cl⁻ bình thường; hiếm khi phân lập được virus." },
    { q: "Huyết thanh chẩn đoán bại liệt có giá trị khi nào?", a: "Làm 2 lần cách nhau 10–14 ngày, hiệu giá lần 2 tăng gấp 4 lần (KT kết hợp bổ thể, KT trung hoà)." },
    { q: "Xét nghiệm chẩn đoán xác định bại liệt?", a: "Phân lập virus: cấy máu, nhớt cổ họng, phân, dịch não tuỷ (phân dương tính lâu nhất)." },
    { q: "Phân biệt bại liệt với liệt do Enterovirus khác?", a: "Echovirus 6, 9, Coxsackie A7, A9, B1–5 cũng tấn công sừng trước nhưng liệt nhẹ hơn, hồi phục tốt hơn, hiếm liệt hành tuỷ." },
    { q: "Phân biệt bại liệt với Guillain-Barré?", a: "GBS: liệt mềm đồng đều, đối xứng, mất cảm giác, dị cảm; DNT phân ly đạm – tế bào." },
    { q: "Phân biệt bại liệt với viêm tuỷ cắt ngang?", a: "Viêm tuỷ cắt ngang mất cả vận động và cảm giác, thường rối loạn cơ tròn." },
    { q: "Liệt do hạ kali máu?", a: "Thường ở trẻ sau tiêu chảy; liệt mềm, mất PXGX, khởi đầu ở nhiều vùng cơ thể." },
    { q: "Liệt do thiếu vitamin B1?", a: "Liệt mềm, giảm/mất PXGX, dị cảm ở da, rối loạn tim." },
    { q: "Điều trị bại liệt thể nhẹ?", a: "Giảm đau, an thần, dinh dưỡng, nghỉ ngơi; theo dõi sát 2 tuần và đến 2 tháng." },
    { q: "Điều trị bại liệt thể không liệt?", a: "Nghỉ trên mặt phẳng cứng; giảm đau + đắp ấm 15–30 phút mỗi 2–4 giờ; VLTL vùng cơ co thắt; khám lại thần kinh sau 2 tháng." },
    { q: "Nguyên tắc điều trị thể liệt?", a: "Dùng mọi biện pháp cứu sống; giảm thiểu bất lợi do bệnh; tạo điều kiện phục hồi chức năng cơ, tâm lý và nghề nghiệp." },
    { q: "Hồi sức hô hấp trong bại liệt thể liệt?", a: "Theo dõi sát, phân biệt nguyên nhân suy hô hấp; tư thế dẫn lưu; hút đàm, oxy; mở khí quản; bù điện giải; kháng sinh nếu bội nhiễm; thở máy áp lực dương khi không tự thở." },
    { q: "Hồi sức tuần hoàn trong bại liệt?", a: "Suy tuần hoàn do tổn thương hành tuỷ, rối loạn nước điện giải, nhiễm trùng → bù dịch, vận mạch tuỳ áp lực TM trung tâm." },
    { q: "Bội nhiễm thường gặp trong bại liệt thể liệt?", a: "Nhiễm trùng phổi và đường tiểu, vi khuẩn thường kháng thuốc; hút đàm, thông tiểu vô trùng, KS theo KSĐ." },
    { q: "Thời điểm và thời gian tập vật lý trị liệu?", a: "Ngay sau hết sốt 3–4 ngày hoặc sau ngưng liệt 2–3 ngày; không chờ hết đau (teo cơ nhanh); thường tập 2 năm." },
    { q: "Phòng ngừa chung bại liệt?", a: "Cách ly BN 2 tuần; tránh tụ tập đông người; cân nhắc cắt amidan/nạo VA vùng dịch; dự phòng chính là vaccine. Khó vì phần lớn không triệu chứng/thể nhẹ." },
    { q: "Đặc điểm vaccine IPV (Salk)?", a: "Virus khử hoạt bằng formalin; tiêm 4 liều 2, 4, 6 tháng, nhắc 4–6 tuổi; chỉ miễn dịch dịch thể, không IgA ruột (GT)." },
    { q: "Ưu điểm vaccine OPV (Sabin)?", a: "Tạo miễn dịch dịch thể và tại ruột (IgA); hiệu quả cao; rẻ; dễ dùng (uống); lan qua phân tạo miễn dịch cộng đồng (GT)." },
    { q: "Chống chỉ định OPV?", a: "Trẻ đang tiêu chảy, đang nhiễm virus đường ruột." },
    { q: "Liệt sau chủng ngừa OPV?", a: "~1/2,5 triệu, đa số type 2 và 3; ~45% ở trẻ uống, ngày 7–21 sau liều đầu; số còn lại ở người nhà tiếp xúc, 20–29 ngày sau khi trẻ uống." }
  ],

  tn: [
    { c: "Bé trai 4 tuổi chưa tiêm chủng đầy đủ, sống ở vùng có ca bại liệt nhập khẩu. Bé sốt nhẹ, đau họng 3 ngày rồi khỏi; 5 ngày sau lại sốt, đau lưng, rồi yếu chân phải đột ngột. Liệt tiến triển trong 2 ngày rồi dừng; cảm giác chân bình thường.",
      q: "Diễn tiến này phản ánh cơ chế nào?",
      o: [
        "Virus máu lần 1 gây thể nhẹ, sau đó virus máu lần 2 vào TKTW huỷ neuron vận động sừng trước",
        "Virus đi theo dây thần kinh cảm giác từ ruột lên não nên gây mất cảm giác trước rồi mới liệt",
        "Kháng thể tự miễn tấn công bao myelin ngoại biên nên liệt lan lên đối xứng hai bên cơ thể",
        "Độc tố vi khuẩn chặn giải phóng acetylcholine ở khớp thần kinh – cơ, gây liệt toàn thân"
      ], a: 0,
      g: "Sinh bệnh học: xâm nhập, tăng sinh ở họng – ruột – hạch; ngày 3 virus máu lần 1 → nội tạng (triệu chứng đầu, thể nhẹ); virus máu lần 2 → TKTW, tấn công neuron vận động → liệt. GT: 2/3 trẻ diễn tiến 2 thì. Liệt ngưng sau 48–72 giờ, không mất cảm giác." },

    { c: "Bé 6 tuổi đột ngột yếu chân trái sau 2 ngày sốt. Khám: chân trái liệt mềm, mất phản xạ gân gối, cảm giác bình thường, chân phải chỉ yếu nhẹ ở nhóm cơ đùi. Ba tuần sau cơ đùi trái teo rõ.",
      q: "Đặc điểm liệt này phù hợp nhất với bệnh nào?",
      o: [
        "Bại liệt thể tuỷ sống: liệt mềm, không đều, không đối xứng, teo sớm, còn cảm giác",
        "Guillain-Barré: liệt mềm đồng đều, đối xứng hai bên, kèm mất cảm giác và dị cảm đầu chi",
        "Viêm tuỷ cắt ngang: mất cả vận động lẫn cảm giác dưới mức tổn thương, rối loạn cơ tròn",
        "Hạ kali máu: liệt mềm khởi đầu nhiều vùng cùng lúc, hồi phục nhanh sau bù kali đường uống"
      ], a: 0,
      g: "Thể tuỷ sống: liệt mềm, không đồng đều, không đối xứng, teo cơ nhanh, nhiều và sớm; tổn thương neuron vận động sừng trước nên không mất cảm giác. GBS đối xứng, mất cảm giác; viêm tuỷ cắt ngang mất cảm giác + cơ tròn." },

    { c: "Trẻ 7 tuổi sốt, đau lưng và đùi 2 ngày. Khi bảo ngồi dậy, trẻ phải nghiêng người, hai tay chống ra sau giường, lưng ưỡn; không cúi được cằm chạm ngực. Sức cơ tứ chi bình thường.",
      q: "Nhận định đúng nhất?",
      o: [
        "Dấu 3 điểm và cằm – ngực (+): co cứng cơ, phù hợp bại liệt thể không liệt",
        "Viêm cột sống dính khớp ở trẻ: cứng lưng do viêm khớp cùng chậu mạn tính",
        "Bại liệt thể liệt: dấu 3 điểm chứng tỏ cơ lưng đã liệt hoàn toàn và vĩnh viễn",
        "Hội chứng Guillain-Barré: mất phản xạ gân xương đối xứng làm trẻ không ngồi dậy"
      ], a: 0,
      g: "Thể không liệt: đau, co cứng cơ sau cổ, lưng, đùi – dấu 3 điểm (tripod sign), cằm – ngực, hôn đầu gối; kèm hội chứng màng não và thay đổi phản xạ. Sức cơ bình thường nên chưa phải thể liệt. GT: rất có giá trị chẩn đoán giai đoạn chưa liệt." },

    { c: "Một trẻ nghi bại liệt thể không liệt: bác sĩ khám thấy phản xạ da bụng mất nhưng phản xạ gân gối còn bình thường; hôm sau khám lại phản xạ gân gối giảm.",
      q: "Giải thích đúng?",
      o: [
        "Phù hợp bại liệt: phản xạ sâu thay đổi sau phản xạ nông khoảng 24 giờ",
        "Khám sai lần đầu: trong bại liệt phản xạ sâu luôn mất trước phản xạ nông",
        "Gợi ý tổn thương bó tháp trung ương vì mất phản xạ da bụng trước tiên",
        "Gợi ý hạ kali máu tiến triển vì phản xạ giảm dần qua từng ngày một"
      ], a: 0,
      g: "Tuỳ vùng tổn thương, BN có thể giảm hoặc mất phản xạ da bụng, da bìu; phản xạ sâu thay đổi sau khi phản xạ nông thay đổi 24 giờ." },

    { c: "Bệnh nhi bại liệt ngày 4 xuất hiện nuốt sặc, nói giọng mũi, ứ đọng đàm dãi nhiều ở họng, nhịp thở không đều, HA dao động. Tứ chi chỉ yếu nhẹ.",
      q: "Thể bệnh và xử trí ưu tiên?",
      o: [
        "Thể hành tuỷ (dây IX, X, XII, trung khu sinh tồn): tư thế dẫn lưu, hút đàm, oxy",
        "Thể tuỷ sống đoạn thắt lưng: chỉ cần tập vật lý trị liệu chi dưới sớm ngay trong ngày",
        "Thể nhẹ dạng nhiễm trùng hô hấp trên: cho kháng sinh uống và về điều trị ngoại trú",
        "Thể não lan toả: dùng thuốc kháng virus đặc hiệu đường tĩnh mạch liều cao ngay"
      ], a: 0,
      g: "Thể hành tuỷ: tổn thương trung khu hô hấp, tuần hoàn, điều hoà nhiệt; nhân dây IX, X, XII gây khó thở thanh quản, nói ngọng, giọng mũi, nuốt khó. Hồi sức hô hấp: tư thế dẫn lưu, hút đàm tích cực, oxy, có thể mở khí quản, thở máy. Không có thuốc đặc hiệu." },

    { c: "Bệnh nhân bại liệt thể tuỷ sống đoạn cổ – ngực, thở nhanh nông, di động lồng ngực yếu, SpO₂ 86%, phổi không ran, nuốt bình thường.",
      q: "Cơ chế suy hô hấp và hướng xử trí?",
      o: [
        "Liệt cơ hoành, liên sườn do tổn thương tuỷ cổ – ngực; thở máy áp lực dương nếu không tự thở",
        "Ứ đọng đàm do liệt dây IX, X; chỉ cần đặt bệnh nhân nằm sấp và hút đàm định kỳ là đủ",
        "Viêm phổi bội nhiễm do vi khuẩn kháng thuốc; kháng sinh theo kháng sinh đồ là ưu tiên số một",
        "Phù phổi do suy tim cấp; dùng lợi tiểu và thuốc vận mạch theo áp lực tĩnh mạch trung tâm"
      ], a: 0,
      g: "Tuỷ cổ: liệt cơ cổ, vai, chi trên và cơ hoành; tuỷ ngực: liệt cơ ngực, liên sườn, bụng → thở nhanh, nông. Cần phân biệt nguyên nhân suy hô hấp (liệt cơ hô hấp, hành tuỷ, đàm, điện giải, bội nhiễm) để điều trị theo cơ chế; không tự thở được → hô hấp nhân tạo áp lực dương." },

    { c: "Bé 5 tuổi liệt mềm chân trái ngày thứ 6. Kết quả DNT: tế bào 120/mm³ ưu thế lympho, protein tăng nhẹ, đường và clo bình thường. CTM: BC 7.800/mm³.",
      q: "Diễn giải phù hợp?",
      o: [
        "Phù hợp bại liệt: DNT tăng tế bào 25–500, đường và Cl bình thường, BC máu không tăng",
        "Phù hợp viêm màng não mủ: tế bào DNT tăng, cần dùng ngay kháng sinh phổ rộng liều cao",
        "Phù hợp Guillain-Barré: DNT có phân ly đạm – tế bào điển hình nên loại trừ bại liệt",
        "Phù hợp lao màng não: đường DNT bình thường là dấu hiệu đặc trưng của lao màng não"
      ], a: 0,
      g: "DNT bại liệt: tế bào tăng 25–500/mm³ (GT: đa nhân lúc đầu rồi lympho), đường và Cl⁻ bình thường, hiếm phân lập virus. CTM bạch cầu bình thường. GBS: phân ly đạm – tế bào (protein tăng, tế bào bình thường)." },

    { c: "Trẻ được đưa đến khi đã liệt chân 10 ngày; bác sĩ muốn phân lập poliovirus để xác định chẩn đoán.",
      q: "Bệnh phẩm có khả năng dương tính cao nhất lúc này?",
      o: [
        "Phân – virus đào thải qua ruột kéo dài nhất, có thể tới 17 tuần",
        "Máu – virus máu kéo dài suốt giai đoạn liệt cho đến khi hồi phục",
        "Dịch não tuỷ – luôn phân lập được virus khi đã có biểu hiện liệt",
        "Nước tiểu – poliovirus đào thải chủ yếu qua thận ở giai đoạn liệt"
      ], a: 0,
      g: "Phân lập virus là xét nghiệm xác định. GT: cấy máu chỉ quanh khởi phát; nhớt họng đến ~10 ngày sau khởi phát; phân từ trước khởi phát đến hồi phục, kéo dài đến 17 tuần; DNT hiếm khi phân lập được." },

    { c: "Bệnh nhân nghi bại liệt được làm kháng thể trung hoà: lần 1 (ngày 5) hiệu giá 1/16; lần 2 (ngày 9) hiệu giá 1/32.",
      q: "Kết luận đúng?",
      o: [
        "Chưa đủ giá trị: cần 2 mẫu cách 10–14 ngày, hiệu giá tăng ≥ 4 lần",
        "Khẳng định bại liệt vì kháng thể trung hoà đã tăng gấp đôi trong 4 ngày",
        "Loại trừ bại liệt vì kháng thể trung hoà xuất hiện quá sớm so với bệnh",
        "Khẳng định đã có miễn dịch suốt đời nên không cần theo dõi thêm gì nữa"
      ], a: 0,
      g: "Huyết thanh chẩn đoán phải làm 2 lần, lần 2 cách lần 1 khoảng 10–14 ngày và hiệu giá lần 2 phải gấp 4 lần lần 1 mới có ý nghĩa chẩn đoán." },

    { c: "Trẻ 8 tuổi sau 1 tuần viêm hô hấp, xuất hiện tê bì đầu ngón tay chân, yếu hai chân rồi lan lên hai tay đều nhau trong 10 ngày, mất phản xạ gân xương hai bên. DNT: protein 1,5 g/L, tế bào 3/mm³.",
      q: "Chẩn đoán nghĩ nhiều nhất?",
      o: [
        "Guillain-Barré: liệt đối xứng, rối loạn cảm giác, phân ly đạm – tế bào",
        "Bại liệt thể tuỷ sống: liệt mềm lan lên hai tay, DNT tăng protein là đặc hiệu",
        "Liệt do virus đường ruột khác: liệt nhẹ hơn bại liệt, đối xứng và có tê bì",
        "Viêm tuỷ cắt ngang: mất vận động, cảm giác dưới mức tổn thương, rối loạn tiểu"
      ], a: 0,
      g: "GBS: liệt mềm đồng đều, đối xứng, mất cảm giác, dị cảm; DNT phân ly đạm – tế bào; diễn tiến ~2 tuần. Bại liệt: không đối xứng, không mất cảm giác, ngưng sau 48–72 giờ, DNT tăng tế bào." },

    { c: "Trẻ 2 tuổi tiêu chảy cấp 5 ngày, nay mềm yếu cả tứ chi và cổ, mất phản xạ gân xương, không sốt. Điện tim có sóng U.",
      q: "Nguyên nhân nghĩ đến trước tiên?",
      o: [
        "Hạ kali máu sau tiêu chảy – liệt mềm khởi đầu ở nhiều vùng cơ thể",
        "Bại liệt thể tuỷ sống – liệt mềm sau một hội chứng tiêu hoá ở trẻ",
        "Thiếu vitamin B1 – liệt mềm kèm rối loạn tim, dị cảm ở da của trẻ",
        "Viêm tuỷ cắt ngang – liệt tứ chi kèm rối loạn cơ tròn do tiêu chảy"
      ], a: 0,
      g: "Rối loạn điện giải (hạ kali) thường gặp ở trẻ sau tiêu chảy: liệt mềm, mất PXGX, khởi đầu ở nhiều vùng cơ thể; sóng U trên ECG gợi ý hạ kali. Bại liệt liệt không đều, không đối xứng, thường kèm sốt." },

    { c: "Trẻ 6 tuổi đã uống đủ OPV, liệt mềm nhẹ chân phải sau sốt; phân lập được Coxsackievirus A7, không có poliovirus. Sau 2 tháng trẻ gần như hồi phục hoàn toàn.",
      q: "Nhận định đúng?",
      o: [
        "Liệt do Enterovirus khác: tổn thương sừng trước nhưng nhẹ, hồi phục tốt",
        "Bại liệt do vaccine OPV: Coxsackie là chủng virus có trong vaccine uống",
        "Bại liệt hoang dại: OPV không bảo vệ được nên trẻ vẫn mắc và hồi phục",
        "Hội chứng Guillain-Barré: Coxsackie gây liệt đối xứng kèm mất cảm giác"
      ], a: 0,
      g: "Echovirus 6, 9, Coxsackie A7, A9, B1–5 tấn công sừng trước tuỷ sống, lâm sàng giống bại liệt nhưng liệt thường nhẹ hơn, hồi phục tốt hơn, hiếm gây liệt hành tuỷ." },

    { c: "Bé 3 tuổi chẩn đoán bại liệt thể không liệt: sốt, đau co cứng cơ lưng, cổ cứng, không yếu cơ. Mẹ hỏi cách chăm sóc.",
      q: "Hướng điều trị đúng?",
      o: [
        "Nằm mặt phẳng cứng, giảm đau, đắp ấm 15–30 phút mỗi 2–4 giờ, khám lại thần kinh sau 2 tháng",
        "Dùng thuốc kháng virus đặc hiệu chống poliovirus đường uống trong 7 ngày rồi xuất viện về nhà",
        "Tiêm bắp kháng sinh hằng ngày để phòng bội nhiễm và xoa bóp mạnh vùng cơ bị co cứng nhiều lần",
        "Cho tập vận động mạnh ngay để tránh teo cơ, không cần nghỉ ngơi hay theo dõi thần kinh về sau"
      ], a: 0,
      g: "Thể không liệt: nghỉ ngơi trên mặt phẳng cứng; giảm đau + đắp ấm 15–30 phút mỗi 2–4 giờ; có thể VLTL vùng co thắt; khám lại thần kinh sau 2 tháng. Không có thuốc đặc hiệu. GT: tránh kích thích đau (tiêm chích) – tiêm chích làm tăng nhạy cảm với virus." },

    { c: "Bé trai 5 tuổi bại liệt thể liệt chân trái, hết sốt được 4 ngày, liệt đã ngưng tiến triển 3 ngày, cơ còn đau khi chạm. Gia đình muốn đợi hết đau hẳn mới tập.",
      q: "Lời khuyên đúng về vật lý trị liệu?",
      o: [
        "Bắt đầu tập ngay, không chờ hết đau vì teo cơ nhanh; thường tập kéo dài khoảng 2 năm",
        "Đợi hết đau hoàn toàn mới tập để tránh làm tổn thương thêm các neuron vận động còn lại",
        "Không cần tập vì neuron sừng trước đã chết hết, chỉ phẫu thuật chỉnh hình là có hiệu quả",
        "Tập liên tục 2 tuần là đủ, sau đó ngừng hẳn vì phục hồi chỉ xảy ra trong tháng đầu tiên"
      ], a: 0,
      g: "VLTL ngay sau khi hết sốt 3–4 ngày hoặc sau ngưng liệt 2–3 ngày; không nên để hết đau mới tập vì teo cơ nhanh; thời gian tập thường 2 năm; sau đó có thể phẫu thuật chỉnh hình." },

    { c: "Bệnh nhân bại liệt thể liệt nằm lâu, được đặt sonde tiểu do liệt bàng quang, nay sốt cao, nước tiểu đục.",
      q: "Xử trí phù hợp nhất?",
      o: [
        "Bội nhiễm tiết niệu (VK thường kháng thuốc): cấy nước tiểu, kháng sinh theo KSĐ",
        "Virus bại liệt lan xuống thận: tăng liều thuốc kháng virus đặc hiệu đường tĩnh mạch",
        "Sốt do giai đoạn virus máu lần 2: chỉ hạ sốt, không cần làm thêm xét nghiệm gì",
        "Tổn thương trung khu điều nhiệt: chườm lạnh, không cần quan tâm nước tiểu đục"
      ], a: 0,
      g: "Thể liệt: nhiễm trùng phổi và đường tiểu thường gặp, vi khuẩn thường kháng thuốc; thông tiểu cần vô trùng; kháng sinh dựa vào kháng sinh đồ." },

    { c: "Bệnh nhân bại liệt thể hành tuỷ có HA 75/40 mmHg, chi lạnh, mạch nhanh không đều; CVP thấp, mất nước do nôn và sốt kéo dài.",
      q: "Hướng xử trí tuần hoàn?",
      o: [
        "Bồi phụ nước điện giải, cân nhắc vận mạch tuỳ áp lực tĩnh mạch trung tâm",
        "Chỉ dùng thuốc vận mạch liều cao ngay, hạn chế dịch truyền để tránh phù não",
        "Truyền huyết thanh chống poliovirus đặc hiệu để trung hoà virus ở hành tuỷ",
        "Cho uống nhiều nước tại nhà và theo dõi mạch, huyết áp mỗi ngày một lần"
      ], a: 0,
      g: "Suy tuần hoàn do tổn thương hành tuỷ, rối loạn nước điện giải hoặc nhiễm trùng → bồi phụ nước điện giải; có thể dùng vận mạch tuỳ áp lực tĩnh mạch trung tâm." },

    { c: "Trẻ 3 tháng tuổi uống liều OPV đầu tiên. Ngày thứ 12 sau uống, trẻ sốt nhẹ rồi liệt mềm chân trái.",
      q: "Nghĩ đến biến cố nào?",
      o: [
        "Liệt sau chủng ngừa OPV: hiếm (~1/2,5 triệu), hay ngày 7–21 sau liều 1",
        "Phản ứng dị ứng tức thì với vaccine, luôn xảy ra trong 30 phút sau khi uống",
        "Trẻ được bảo vệ hoàn toàn sau liều đầu nên chắc chắn không phải do bại liệt",
        "Liệt do IPV có trong vaccine uống gây viêm thần kinh ngoại biên sau 12 ngày"
      ], a: 0,
      g: "Liệt sau chủng ngừa OPV: ~1/2,5 triệu, đa số do type 2 và 3; ~45% gặp ở trẻ uống vaccine, hầu hết ngày 7–21 sau liều đầu; số còn lại ở người tiếp xúc (20–29 ngày sau khi trẻ uống)." },

    { c: "Ông nội chưa từng tiêm vaccine bại liệt, chăm cháu vừa uống OPV, thay tã hằng ngày không rửa tay kỹ. 25 ngày sau ông bị liệt mềm chân.",
      q: "Giải thích phù hợp nhất?",
      o: [
        "Liệt ở người tiếp xúc: virus vaccine sống thải qua phân trẻ lây sang ông chưa miễn dịch",
        "Không liên quan vaccine vì virus OPV đã bất hoạt bằng formalin nên không thể lây truyền",
        "Ông bị Guillain-Barré do tuổi cao, không liên quan đến việc cháu vừa uống vaccine OPV",
        "Virus vaccine lây qua đường hô hấp khi trẻ khóc, không bao giờ thải ra ngoài theo phân"
      ], a: 0,
      g: "OPV là virus sống, nhân lên ở ruột và thải qua phân (GT: 1–6 tuần). Liệt sau chủng ngừa: phần không ở trẻ uống là cha mẹ, người nhà, vú em của trẻ, xảy ra 20–29 ngày sau khi trẻ uống vaccine." },

    { c: "Bé 4 tháng tuổi đang tiêu chảy cấp 3 ngày, đến lịch uống vaccine bại liệt OPV.",
      q: "Quyết định đúng?",
      o: [
        "Hoãn OPV: chống chỉ định khi trẻ đang tiêu chảy hoặc nhiễm virus đường ruột",
        "Uống ngay OPV gấp đôi liều vì tiêu chảy làm trôi bớt virus vaccine ra ngoài",
        "Uống OPV bình thường vì tiêu chảy không ảnh hưởng gì đến đáp ứng miễn dịch",
        "Bỏ hẳn vaccine bại liệt vì trẻ từng tiêu chảy thì không bao giờ được uống OPV"
      ], a: 0,
      g: "OPV chống chỉ định khi trẻ bị tiêu chảy, đang nhiễm virus đường ruột. GT: đáp ứng OPV thấp ở vùng nhiệt đới có thể do trẻ tiêu chảy trong và sau khi uống vaccine." },

    { c: "Một cán bộ y tế giải thích vì sao OPV giúp cắt đứt lây truyền trong cộng đồng tốt hơn IPV.",
      q: "Lý do đúng?",
      o: [
        "OPV tạo IgA tại ruột nên chặn virus nhân lên ở ruột; IPV chỉ tạo miễn dịch dịch thể",
        "IPV hoàn toàn không tạo kháng thể nên người tiêm vẫn có thể bị liệt như bình thường",
        "OPV tiêm bắp nên kháng thể trong máu cao hơn hẳn so với IPV dùng qua đường uống",
        "IPV chứa virus sống nên lây cho người khác, còn OPV là virus đã bị bất hoạt hoàn toàn"
      ], a: 0,
      g: "OPV tạo miễn dịch dịch thể và tại ruột (IgA). GT: IPV chỉ tạo miễn dịch dịch thể, không gây miễn dịch tại ruột nên người tiêm IPV có thể trở thành trung gian truyền bệnh; OPV còn lan qua phân tạo miễn dịch cho cộng đồng chưa có miễn dịch." },

    { c: "Khoa nhi chuẩn bị cho một trẻ ở vùng đang có dịch bại liệt đi cắt amidan theo lịch hẹn.",
      q: "Khuyến cáo phù hợp?",
      o: [
        "Cân nhắc hoãn cắt amidan/nạo VA trong vùng dịch vì làm tăng nhạy cảm với virus",
        "Tiến hành ngay vì cắt amidan giúp loại bỏ ổ chứa poliovirus ở vùng họng của trẻ",
        "Tiến hành ngay và tiêm bắp thêm kháng sinh dự phòng để tránh bội nhiễm sau mổ",
        "Không liên quan dịch bại liệt, chỉ cần trẻ không sốt vào ngày phẫu thuật là đủ"
      ], a: 0,
      g: "Phòng ngừa chung: cân nhắc trước khi cắt amidan hoặc nạo VA đối với BN vùng dịch. GT: nạo VA, cắt amidan, tiêm chích, chấn thương làm tăng nhạy cảm với virus." },

    { c: "Trong một đợt dịch, chỉ 1 trẻ bị liệt nhưng điều tra thấy rất nhiều trẻ cùng xóm có virus trong phân mà không triệu chứng.",
      q: "Ý nghĩa dịch tễ đúng?",
      o: [
        "Người không triệu chứng (90–95%) là nguồn lây chính nên phòng chung khó, vaccine là chủ yếu",
        "Chỉ trẻ bị liệt mới lây bệnh nên cách ly riêng trẻ đó là đủ để chấm dứt hoàn toàn đợt dịch",
        "Trẻ không triệu chứng là người lành mang virus suốt đời, cần cách ly vĩnh viễn khỏi cộng đồng",
        "Virus trong phân trẻ khoẻ là chủng không gây bệnh nên không có ý nghĩa gì trong đợt dịch này"
      ], a: 0,
      g: "Thể không triệu chứng chiếm 90–95%; người mang virus không triệu chứng, thể nhẹ, không liệt là nguồn lây quan trọng nhất (GT). Dự phòng chung khó khăn; dự phòng chính hiện nay là vaccine. Virus ở ruột kéo dài tới 17 tuần, không phải suốt đời." }
  ]
});
