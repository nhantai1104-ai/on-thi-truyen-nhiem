/* ============================================================
   BÀI 17 – BỆNH UỐN VÁN (giáo trình: Bài 18)
   Nguồn chính: slide bộ môn (18 slide)
   Bổ sung: Giáo trình Truyền nhiễm ĐH KTYD Đà Nẵng 2020, tr. 115–120
   [GT] = ý lấy từ giáo trình · [!] = cần lưu ý
   ============================================================ */
addLesson({
  id: "bai-17",
  so: 17,
  ten: "Bệnh uốn ván",
  nguon: "Slide (18 slide) + Giáo trình tr. 115–120",
  mucTieu: [
    "Trình bày nguyên nhân, đường lây, triệu chứng lâm sàng và biến chứng của bệnh uốn ván.",
    "Trình bày chẩn đoán và chẩn đoán phân biệt bệnh uốn ván.",
    "Trình bày điều trị và phương pháp phòng bệnh uốn ván."
  ],

  phan: [
    {
      h: "1. Đại cương và mầm bệnh",
      blocks: [
        { t: "list", items: [
          "Bệnh truyền nhiễm **cấp tính** do ==ngoại độc tố== của trực khuẩn **Clostridium tetani**, lây qua **vết thương hở** (da, niêm mạc).",
          "Đặc trưng: ==co cứng cơ liên tục + các cơn giật kịch phát trên nền co cứng==.",
          "Khởi đầu là **co cứng cơ nhai (cứng hàm)**, sau lan ra cơ mặt, thân mình, tứ chi [GT].",
          "Có thể tử vong nếu không điều trị kịp; nhưng ==phòng ngừa được 100%== bằng tiêm chủng và xử lý vết thương đúng."
        ]},
        { t: "tree", root: "Clostridium tetani (trực khuẩn Nicolaier)", kids: [
          { h: "Đặc điểm vi sinh", d: [
            "Trực khuẩn **Gram (+)**, ==kỵ khí==",
            "**Sinh nha bào** hình **dùi trống**",
            "Sinh **ngoại độc tố hướng thần kinh Tetanospasmin** – nguyên nhân trực tiếp gây bệnh"
          ]},
          { h: "Sức đề kháng", d: [
            "**Nha bào**: có nhiều trong **đất, phân người, súc vật**; ==đề kháng cực mạnh với nhiệt độ cao và thuốc sát trùng thông thường==",
            "**Thể dinh dưỡng**: đề kháng **kém**, dễ bị tiêu diệt"
          ]}
        ]},
        { t: "timeline", title: "Lịch sử", items: [
          { k: "1884", v: "**Nicolaier** phát hiện trực khuẩn." },
          { k: "1889", v: "**Kitasato** nuôi cấy kỵ khí thành công." },
          { k: "1890", v: "**Faber** phân lập ngoại độc tố **Tetanospasmin**. [GT] Sau đó Von Behring và Kitasato dùng huyết thanh kháng độc tố để điều trị." },
          { k: "1925", v: "**Ramon** chế tạo **giải độc tố (Anatoxine)** – vaccine." }
        ]}
      ]
    },

    {
      h: "2. Dịch tễ – sức thụ cảm và miễn dịch",
      blocks: [
        { t: "list", items: [
          "**Nguồn bệnh** [GT]: chủ yếu **đất, phân người và súc vật** chứa nha bào; vết thương của bệnh nhân uốn ván.",
          "**Đường lây**: qua **vết thương da, niêm mạc** nhiễm nha bào – từ ==tổn thương nhỏ (gai đâm, xỉa răng, ngoáy tai, kim tiêm)== đến chấn thương hở, **phẫu thuật, nạo thai, cắt rốn** với dụng cụ ô nhiễm."
        ]},
        { t: "flow", title: "3 ĐIỀU KIỆN ĐỂ PHÁT BỆNH", steps: [
          { h: "① Chưa tiêm vaccine hoặc tiêm sai cách", d: ["→ không có miễn dịch", "Kể cả người **từng mắc bệnh** (bệnh không tự tạo miễn dịch)"] },
          { h: "② Có vết thương da / niêm mạc nhiễm nha bào" },
          { h: "③ Vết thương THIẾU OXY nặng nề", d: ["Miệng vết thương **bịt kín**", "Tổ chức **hoại tử** nhiều", "GT: thiếu máu, **dị vật**, có vi khuẩn gây mủ khác kèm theo"] },
          { h: "→ PHÁT BỆNH UỐN VÁN" }
        ]},
        { t: "note", kind: "key", text: "==Không có miễn dịch tự nhiên; sau mắc bệnh KHÔNG có miễn dịch== → người khỏi uốn ván **vẫn phải tiêm vaccine**. Chỉ **giải độc tố (Anatoxine)** mới cho miễn dịch tương đối bền vững." }
      ]
    },

    {
      h: "3. Cơ chế bệnh sinh",
      blocks: [
        { t: "flow", title: "TỪ NHA BÀO → CO CỨNG, CO GIẬT", steps: [
          { h: "Sự xâm nhập", d: ["Nha bào vào qua **vết thương hở**"] },
          { h: "Môi trường KỴ KHÍ (thiếu oxy)", d: ["Nha bào chuyển thành **thể hoạt động** và **nhân lên** tại chỗ"] },
          { h: "Sinh độc tố", d: ["Vi khuẩn tiết **Tetanospasmin** ngay tại **ổ nhiễm khuẩn cục bộ**", "(VK không lan vào máu – bệnh do **độc tố**)"] },
          { h: "Xâm chiếm hệ thần kinh", d: ["Độc tố lan **dọc dây thần kinh ngoại biên** → **tuỷ sống và não**", "Thêm để hiểu: độc tố vào đầu tận cùng thần kinh vận động, đi ngược dòng sợi trục, gắn **chặt, không hồi phục** vào nơ-ron"] },
          { h: "Ức chế các nơ-ron điều hoà trương lực cơ", d: ["Thêm để hiểu: chặn giải phóng chất ức chế (**GABA, glycine**) → mất “phanh” vận động"] },
          { h: "Hậu quả", d: ["**Co cứng cơ liên tục** + **co giật kịch phát** khi kích thích", "Mất ức chế giao cảm → **bão thần kinh thực vật**"] }
        ]},
        { t: "table", title: "Từ cơ chế → nguyên tắc điều trị", head: ["Mắt xích", "Can thiệp"], rows: [
          ["Môi trường **thiếu oxy** ở vết thương", "**Mở rộng, cắt lọc, không khâu kín**, rửa **thuốc tím 1/4000 / oxy già** → ==chặn “nhà máy” sinh độc tố mới=="],
          ["**Vi khuẩn** đang sinh độc tố", "**Kháng sinh**: Penicilin liều cao (hoặc ampicillin, erythromycin, **metronidazol**)"],
          ["**Độc tố tự do** trong máu", "**SAT / TIG** – ==chỉ trung hoà độc tố tự do, không gỡ được độc tố đã gắn vào nơ-ron=="],
          ["Độc tố **đã gắn** vào thần kinh", "Chỉ điều trị triệu chứng: **chống co giật (diazepam)**, **thông khí**, hỗ trợ đến khi thần kinh hồi phục"]
        ]}
      ]
    },

    {
      h: "4. Lâm sàng – uốn ván cấp tính, toàn thân, mức độ nặng",
      blocks: [
        { t: "flow", title: "3 THỜI KỲ", steps: [
          { h: "NUNG BỆNH: 5–20 ngày (TB 7 ngày)", d: ["Đa số **âm thầm**; có thể **đau nhức, co giật thớ cơ quanh vết thương**", "==Ủ bệnh càng ngắn, tiên lượng càng nặng=="] },
          { h: "KHỞI PHÁT: 1–3 ngày (thể rất nặng chỉ vài giờ)", d: ["==Cứng hàm==: dấu hiệu **đầu tiên và bắt buộc có**", "Lo âu, mất ngủ, đau toàn thân, **tăng phản xạ gân xương**, cứng gáy, nhịp tim nhanh, khó nuốt", "Có **vết thương cửa vào**"] },
          { h: "TOÀN PHÁT: tính từ CƠN GIẬT CỨNG TOÀN THÂN ĐẦU TIÊN", d: ["**Co cứng cơ liên tục** toàn thân, lan **từ đầu xuống chi**", "**Cơn giật cứng kịch phát** trên nền co cứng", "Suy hô hấp, **rối loạn thần kinh thực vật** (sốt cao, mạch nhanh, vã mồ hôi)"] }
        ]},
        { t: "list", title: "Cứng hàm (trismus) – dấu hiệu cảnh báo sớm quan trọng nhất", items: [
          "Là dấu hiệu ==đầu tiên xuất hiện và bao giờ cũng có==.",
          "Diễn tiến: **khó mở miệng** → **khít hàm liên tục, không thể tự mở**.",
          "Đi kèm: lo âu, tăng phản xạ gân xương, nhịp tim nhanh, khó nuốt.",
          "==Thông điệp: đừng bỏ qua cứng hàm ở bất kỳ BN nào đang có vết thương hở.=="
        ]},
        { t: "table", title: "Triệu chứng co cứng cơ", head: ["Vùng", "Biểu hiện"], rows: [
          ["**Đầu – mặt**", "Cứng hàm → khó nói, khó nuốt. ==Nụ cười nhăn nhó (risus sardonicus)==: trán nhăn, **lông mày xếch**, **khoé miệng kéo trễ ra ngoài**"],
          ["**Cổ – gáy**", "**Cứng gáy**, cổ ưỡn cong; **nổi rõ cơ ức đòn chũm**"],
          ["**Lưng**", "==Opisthotonos==: ưỡn cong người như **cây cung** (hoặc cong lưng tôm, cong nghiêng)"],
          ["**Hô hấp – thân**", "Co cứng cơ ngực, **cơ hoành**: thở nông, di động kém. **Bụng cứng như gỗ**"],
          ["**Tứ chi**", "**Tay gấp, chân duỗi thẳng cứng**"],
          ["**Họng – thanh quản** [GT]", "Khó nuốt, khó thở, khó nói, đau họng"],
          ["**Tầng sinh môn** [GT]", "**Bí đái, táo bón**"]
        ]},
        { t: "list", title: "Cơn giật cứng toàn thân", items: [
          "Khác biệt cốt lõi: cơn giật bùng phát ==trên một nền cơ đã co cứng liên tục; cơ không bao giờ giãn nghỉ==.",
          "BN ==hoàn toàn tỉnh táo== và **rất đau đớn**, lo âu, sợ hãi.",
          "Mỗi cơn **vài giây đến vài phút**; số lượng **tới hàng trăm cơn/ngày**.",
          "**Kích phát** bởi: ==tiếng động, ánh sáng, khám xét, tiêm chích, hút đờm dãi== (hoặc tự phát).",
          "GT: lúc đầu ở vài nhóm cơ, sau lan tất cả.",
          "Nguy cơ tử vong **trong cơn**: **suy hô hấp, co thắt thanh quản**, đứt cơ, gãy xương."
        ]},
        { t: "list", title: "Rối loạn thần kinh thực vật (“cơn bão”)", items: [
          "**Sốt cao 39–40 °C**, **vã mồ hôi**, **tăng tiết đờm dãi**.",
          "**HA, nhịp tim dao động thất thường** (GT: HA tăng từng cơn hoặc liên tục; đôi khi nhịp chậm, tụt HA, **ngừng tim đột ngột**).",
          "[GT] Mất nước – điện giải (sốt, vã mồ hôi, tăng tiết, ăn kém); **nhiễm toan** do thiếu oxy → chuyển hoá yếm khí; thở nhanh, tím tái.",
          "==Cơn giật kịch phát là thời điểm sinh tử== → môi trường điều trị **cách ly tuyệt đối mọi kích thích**, theo dõi sát nguy cơ ngạt thở."
        ]}
      ]
    },

    {
      h: "5. Các thể lâm sàng khác",
      blocks: [
        { t: "table", head: ["Thể", "Đặc điểm"], rows: [
          ["**Tối cấp**", "**Ủ bệnh rất ngắn**; tử vong trong ==24–48 giờ== do **ngừng tim** và **co thắt thanh quản**"],
          ["**Bán cấp / mạn tính**", "**Nung bệnh dài > 3 tuần**, diễn tiến chậm, **ít co giật**; tiên lượng **khả quan nhưng hồi phục lâu**. GT: nổi bật cứng hàm, cứng gáy, co cơ mặt; vẫn có thể tử vong bất ngờ do suy hô hấp trong/sau cơn"],
          ["**Cục bộ – uốn ván chi**", "Co giật **quanh vết thương**, thường **chi dưới**; GT: thường ở BN **đã tiêm SAT**, ủ bệnh dài; tiên lượng tốt nhưng có thể chuyển toàn thân – báo hiệu là ==cứng hàm=="],
          ["**Cục bộ – uốn ván đầu**", "Sau vết thương **vùng đầu**; cứng hàm, cứng gáy, co cơ mặt; ==dễ kèm liệt dây thần kinh sọ== (VII ngoại vi, III, IV, VI); có thể khó nuốt (**uốn ván thể sợ nước**), rối loạn tâm thần"]
        ]},
        { t: "note", kind: "tip", text: "Uốn ván không chỉ có thể toàn thân điển hình → cảnh giác với **thể khu trú và thể bất thường**." }
      ]
    },

    {
      h: "6. Biến chứng",
      blocks: [
        { t: "table", head: ["Hệ", "Biến chứng"], rows: [
          ["**Hô hấp**", "Nhiễm trùng phế quản – phổi, **xẹp phổi**, suy hô hấp, ==ngừng thở đột ngột do co thắt thanh quản==; GT: ngẽn mạch phổi"],
          ["**Tim mạch**", "HA tăng/giảm từng cơn, loạn nhịp, suy tim, ==ngừng tim đột ngột do rối loạn thần kinh thực vật==; GT: huyết khối, tắc mạch, truỵ mạch"],
          ["**Cơ xương**", "Lực co giật quá mạnh → **rách đứt cơ, gân, gãy xương, sai khớp, xẹp đốt sống**"],
          ["**Nhiễm khuẩn huyết**", "Bội nhiễm **vi khuẩn Gram (−)** gây truỵ mạch; nhiễm khuẩn tiết niệu; **loét do nằm lâu**"],
          ["**Thần kinh – tâm thần**", "**Liệt dây thần kinh sọ**, rối loạn tâm thần"],
          ["**Tiêu hoá – thận**", "**Suy thận cấp**, xuất huyết tiêu hoá, **tắc ruột** do rối loạn trương lực"]
        ]}
      ]
    },

    {
      h: "7. Chẩn đoán",
      blocks: [
        { t: "note", kind: "key", text: "Tiêu chuẩn vàng: ==dựa HOÀN TOÀN vào lâm sàng – không chờ xét nghiệm cận lâm sàng==." },
        { t: "flow", title: "Chẩn đoán xác định", steps: [
          { h: "Cửa ngõ: vết thương nghi ngờ là đường vào của nha bào" },
          { h: "Khởi đầu bằng CỨNG HÀM" },
          { h: "Co cứng cơ LIÊN TỤC theo trình tự hướng xuống", d: ["Đầu → mặt → thân mình → tứ chi"] },
          { h: "Cơn giật cứng kịch phát trên nền cơ đang co cứng" },
          { h: "Chưa được tiêm phòng uốn ván" }
        ], note: "Công thức nhớ: **Uốn ván = cứng hàm liên tục + có vết thương ngõ vào + không có tiền sử tiêm phòng**." },
        { t: "table", title: "Chẩn đoán phân biệt (khi đã có co cứng/co giật)", head: ["Bệnh", "Cứng hàm?", "Điểm phân biệt chính"], rows: [
          ["**Viêm màng não**", "**Không**", "Có cứng gáy, cơ lưng nhưng **không cứng hàm**; ==dịch não tuỷ thay đổi=="],
          ["**Ngộ độc strychnin**", "**Không**", "==Co cứng toàn thân cùng lúc==, **không qua giai đoạn cứng hàm**, **không sốt**, tiền sử dùng thuốc"],
          ["**Cơn tetani (hạ canxi)**", "**Không**", "Trẻ nhỏ, **phụ nữ có thai**; co cứng **ở đầu chi**, ít co cứng lưng; ==Chvostek, Trousseau (+)=="],
          ["**Bệnh dại** (với uốn ván thể sợ nước)", "**Không**", "Co cứng cơ **nhất thời**, **sợ nước, sợ gió**; tiền sử **chó, mèo cắn**; không co cứng liên tục"],
          ["**Hysteria** [GT]", "—", "Cơn giật đột ngột, **sau cơn trương lực cơ trở lại bình thường**, không sốt, không vết thương"]
        ]},
        { t: "list", title: "Khi mới chỉ có cứng hàm (giai đoạn khởi phát) [GT]", items: [
          "Phân biệt với **ổ nhiễm khuẩn khu vực**: viêm tấy amidan, viêm tấy nền miệng, viêm quanh răng, **răng khôn mọc lệch**, viêm khớp thái dương hàm.",
          "Đặc điểm các bệnh này: **đau một bên rõ**, **sưng hạch** vùng kế cận, **không co cứng cơ mặt, gáy, cổ**; cứng hàm nhưng ==vẫn cố há ra được, không cứng thêm==; **BC máu tăng cao**."
        ]}
      ]
    },

    {
      h: "8. Điều trị",
      blocks: [
        { t: "table", title: "5 trụ cột phác đồ điều trị", head: ["Trụ cột", "Nội dung"], rows: [
          ["① **Khống chế triệu chứng**", "==Chống co cứng và giật cứng cơ là ưu tiên số 1== (biện pháp quan trọng nhất)"],
          ["② **Xử lý gốc rễ**", "**Mở rộng vết thương** + **kháng sinh** diệt trực khuẩn"],
          ["③ **Vô hiệu hoá độc tố**", "**Huyết thanh (SAT) / globulin (TIG)** trung hoà **độc tố tự do** trong máu"],
          ["④ **Bảo vệ sinh tồn**", "Đảm bảo **thông khí**, chống suy hô hấp triệt để"],
          ["⑤ **Hỗ trợ toàn diện**", "Cân bằng **nước, điện giải, dinh dưỡng**, chống toan, trợ tim mạch, chống rối loạn thực vật; săn sóc, hộ lý"]
        ]},
        { t: "list", title: "Thuốc chống giật (ưu tiên 1)", items: [
          "==Diazepam là thuốc nền quan trọng nhất== (GT: rải đều 24 giờ, uống qua sonde dạ dày hoặc TM).",
          "Kết hợp **Aminazin** hoặc **Thiantan** (GT: cả Scopolamin) – dùng xen kẽ khi cơn giật mạnh, kéo dài.",
          "==Không có liều chung==: **điều chỉnh theo từng giờ** theo mức độ nặng và đáp ứng của từng BN.",
          "[GT] Thận trọng: gardenal, dolargan, cloral hydrat, penthotal."
        ]},
        { t: "list", title: "Phá môi trường kỵ khí và kháng sinh", items: [
          "**Mở rộng vết thương, cắt lọc hoại tử**, phá ngóc ngách, lấy dị vật; ==không khâu kín==.",
          "Rửa/nhỏ giọt liên tục **thuốc tím 1/4000** hoặc **oxy già**.",
          "==Trước khi xử trí vết thương: phải dùng SAT/TIG (và thuốc an thần chống giật)== – vì thao tác cắt lọc có thể đẩy thêm độc tố vào máu và kích phát cơn giật.",
          "**Penicilin liều cao 2–4 triệu UI/ngày × 7–10 ngày**; thay thế: **ampicillin**, **erythromycin** (dị ứng penicilin), **metronidazol**.",
          "Thông điệp: ==loại bỏ hoàn toàn môi trường thiếu oxy tại vết thương là cách duy nhất chặn đứng “nhà máy” sinh độc tố mới==."
        ]},
        { t: "table", title: "Trung hoà độc tố", head: ["", "SAT (huyết thanh kháng độc tố)", "TIG (globulin miễn dịch người)"], rows: [
          ["Liều điều trị", "**10.000–15.000 UI**, **1 liều duy nhất** (GT: 3.000–5.000 UI tiêm quanh vết thương, còn lại tiêm bắp nơi khác)", "**500 đơn vị** tiêm bắp **1 lần**"],
          ["Ưu điểm", "**Rẻ tiền**", "==An toàn tuyệt đối==, không phản ứng phụ"],
          ["Nhược điểm", "**Dễ dị ứng**, bệnh huyết thanh → ==bắt buộc thử phản ứng trước tiêm== (GT: giải mẫn cảm Besredka khi cần)", "**Rất đắt**"]
        ]},
        { t: "note", kind: "warn", text: "Kháng độc tố (SAT/TIG) ==chỉ trung hoà độc tố TỰ DO lưu hành trong máu, không gỡ được độc tố đã gắn chặt vào tế bào thần kinh== → phải dùng **sớm** và **trước khi cắt lọc vết thương**." },
        { t: "list", title: "Can thiệp hô hấp", items: [
          "**Hút đờm dãi liên tục**.",
          "**Thở oxy ngắt quãng**.",
          "**Kháng sinh chống bội nhiễm phổi**.",
          "[GT] Giảm chướng bụng (sonde dạ dày, sonde hậu môn), chống táo bón, bí đái; chống co giật, co cứng."
        ]}
      ]
    },

    {
      h: "9. Phòng bệnh",
      blocks: [
        { t: "table", head: ["Biện pháp", "Nội dung"], rows: [
          ["**Tiêm chủng mở rộng**", "Phủ rộng **giải độc tố uốn ván (Anatoxine)** tạo miễn dịch bền vững cho toàn dân"],
          ["**Bảo vệ mẹ và bé**", "==Bắt buộc tiêm phòng cho phụ nữ mang thai== → ngăn uốn ván **sơ sinh**"],
          ["**Xử trí sau chấn thương**", "Rửa sạch, cắt lọc, sát trùng vết thương; tiêm dự phòng ngay ==TIG 250–500 UI== (GT: bảo vệ ~30 ngày) **hoặc SAT 1.500–3.000 UI** tiêm bắp, **kết hợp vaccine**"]
        ]},
        { t: "note", kind: "key", text: "So sánh liều dễ nhầm: **SAT điều trị 10.000–15.000 UI** ↔ **SAT dự phòng 1.500–3.000 UI**; **TIG điều trị 500 đơn vị** ↔ **TIG dự phòng 250–500 UI**." }
      ]
    }
  ],

  tam2: [
    { h: "Vi khuẩn và độc tố", d: [
      "C. tetani: **Gram (+), kỵ khí, nha bào dùi trống** (đất, phân; chịu nhiệt, sát trùng)",
      "Bệnh do **ngoại độc tố Tetanospasmin** hướng thần kinh, sinh **tại ổ nhiễm cục bộ**"
    ]},
    { h: "3 điều kiện phát bệnh", d: [
      "**Chưa tiêm / tiêm sai** vaccine",
      "**Vết thương hở** nhiễm nha bào (kể cả rất nhỏ: gai đâm, xỉa răng, cắt rốn)",
      "**Thiếu oxy**: miệng bịt kín, hoại tử, dị vật",
      "**Mắc bệnh không tạo miễn dịch** → khỏi vẫn phải tiêm vaccine"
    ]},
    { h: "Cơ chế", d: [
      "Kỵ khí → nha bào nảy mầm → tiết độc tố → **dọc dây TK ngoại biên** → tuỷ, não",
      "**Ức chế nơ-ron điều hoà trương lực cơ** → co cứng + co giật + rối loạn thực vật",
      "Độc tố **đã gắn không gỡ được** → SAT/TIG chỉ trung hoà độc tố **tự do**"
    ]},
    { h: "Lâm sàng – mốc thời gian", d: [
      "Nung bệnh **5–20 ngày (TB 7)**; **càng ngắn càng nặng**",
      "Khởi phát **1–3 ngày**: **cứng hàm** – đầu tiên, **bao giờ cũng có**",
      "Toàn phát: tính từ **cơn giật cứng toàn thân đầu tiên**"
    ]},
    { h: "Dấu hiệu đặc trưng", d: [
      "**Risus sardonicus**, **opisthotonos**, bụng **cứng như gỗ**, tay gấp – chân duỗi",
      "Cơn giật **trên nền co cứng liên tục**, BN **tỉnh táo, đau đớn**, tới **hàng trăm cơn/ngày**",
      "Kích phát: **tiếng động, ánh sáng, khám, tiêm, hút đờm**",
      "Bão thực vật: sốt 39–40 °C, vã mồ hôi, HA – mạch dao động, **ngừng tim**"
    ]},
    { h: "Thể lâm sàng", d: [
      "**Tối cấp**: ủ bệnh rất ngắn, chết **24–48 giờ**",
      "**Bán cấp/mạn**: ủ bệnh **> 3 tuần**, ít giật, hồi phục lâu",
      "**Cục bộ**: chi (chi dưới; đã tiêm SAT) – đầu (**liệt dây sọ**, thể sợ nước)"
    ]},
    { h: "Chẩn đoán & phân biệt", d: [
      "**Hoàn toàn lâm sàng**, không chờ xét nghiệm",
      "Viêm màng não: **không cứng hàm, DNT thay đổi**",
      "Strychnin: **co cứng toàn thân cùng lúc**, không cứng hàm, không sốt",
      "Tetani: **đầu chi**, Chvostek/Trousseau (+) · Dại: co cứng **nhất thời**, sợ nước gió, chó cắn"
    ]},
    { h: "Điều trị – 5 trụ cột", d: [
      "**Diazepam** nền (± aminazin, thiantan), chỉnh **từng giờ** – ưu tiên số 1",
      "**SAT 10.000–15.000 UI** (thử phản ứng) hoặc **TIG 500 đv** – **trước** khi cắt lọc",
      "Cắt lọc, **không khâu kín**, thuốc tím 1/4000/oxy già; **Penicilin 2–4 triệu UI/ngày × 7–10 ngày** (metronidazol)",
      "Hút đờm, oxy ngắt quãng, KS chống bội nhiễm; **cách ly mọi kích thích**"
    ]},
    { h: "Phòng bệnh", d: [
      "**Anatoxine** – TCMR; **tiêm cho phụ nữ mang thai** → chống uốn ván sơ sinh",
      "Sau chấn thương: rửa, cắt lọc + **TIG 250–500 UI** hoặc **SAT 1.500–3.000 UI** + **vaccine**"
    ]}
  ],

  the: [
    { q: "Định nghĩa bệnh uốn ván?", a: "Bệnh truyền nhiễm cấp tính do ngoại độc tố của Clostridium tetani, lây qua vết thương hở; đặc trưng co cứng cơ liên tục và cơn giật kịch phát." },
    { q: "Đặc điểm vi sinh của C. tetani?", a: "Trực khuẩn Gram (+), kỵ khí, sinh nha bào hình dùi trống, sinh ngoại độc tố hướng thần kinh Tetanospasmin." },
    { q: "Sức đề kháng của C. tetani?", a: "Nha bào (trong đất, phân người, súc vật) đề kháng cực mạnh với nhiệt và thuốc sát trùng; thể dinh dưỡng đề kháng kém." },
    { q: "Mốc lịch sử uốn ván?", a: "1884 Nicolaier phát hiện VK; 1889 Kitasato nuôi cấy kỵ khí; 1890 Faber phân lập Tetanospasmin; 1925 Ramon chế giải độc tố (Anatoxine)." },
    { q: "Đường lây uốn ván?", a: "Qua vết thương da/niêm mạc nhiễm nha bào – từ vết nhỏ (gai đâm, xỉa răng, ngoáy tai, kim tiêm) đến chấn thương hở, phẫu thuật, nạo thai, cắt rốn ô nhiễm." },
    { q: "3 điều kiện phát sinh uốn ván?", a: "Chưa tiêm vaccine/tiêm sai; có vết thương hở nhiễm nha bào; vết thương thiếu oxy nặng (bịt kín, hoại tử, dị vật)." },
    { q: "Miễn dịch trong uốn ván?", a: "Không có miễn dịch tự nhiên; sau mắc bệnh không có miễn dịch; chỉ giải độc tố (Anatoxine) tạo miễn dịch tương đối bền vững." },
    { q: "Cơ chế bệnh sinh uốn ván?", a: "Nha bào vào vết thương → môi trường kỵ khí nảy mầm, nhân lên → tiết Tetanospasmin tại chỗ → lan dọc dây TK ngoại biên lên tuỷ, não → ức chế nơ-ron điều hoà trương lực cơ → co cứng, co giật." },
    { q: "Vì sao SAT/TIG không làm hết triệu chứng ngay?", a: "Chỉ trung hoà độc tố tự do trong máu, không gỡ được độc tố đã gắn chặt vào tế bào thần kinh." },
    { q: "Thời kỳ nung bệnh uốn ván?", a: "5–20 ngày, trung bình 7 ngày; ủ bệnh càng ngắn tiên lượng càng nặng; có thể đau nhức, co giật thớ cơ quanh vết thương." },
    { q: "Thời kỳ khởi phát uốn ván?", a: "1–3 ngày; cứng hàm – dấu hiệu đầu tiên và bắt buộc có; lo âu, đau toàn thân, tăng phản xạ gân xương, cứng gáy." },
    { q: "Thời kỳ toàn phát tính từ khi nào?", a: "Từ cơn giật cứng toàn thân đầu tiên." },
    { q: "Diễn tiến cứng hàm?", a: "Khó mở miệng → khít hàm liên tục, không thể tự mở." },
    { q: "Nụ cười nhăn nhó (risus sardonicus)?", a: "Trán nhăn, lông mày xếch, khoé miệng bị kéo trễ ra ngoài – do co cứng cơ mặt." },
    { q: "Opisthotonos là gì?", a: "Co cứng cơ lưng gây ưỡn cong người như cây cung (hoặc cong lưng tôm, cong nghiêng)." },
    { q: "Tư thế tứ chi và bụng trong uốn ván?", a: "Tay gấp, chân duỗi thẳng cứng; bụng sờ cứng như gỗ." },
    { q: "Đặc điểm cơn giật cứng uốn ván?", a: "Bùng phát trên nền cơ co cứng liên tục; BN tỉnh táo, rất đau; vài giây – vài phút; tới hàng trăm cơn/ngày." },
    { q: "Yếu tố kích phát cơn giật?", a: "Tiếng động, ánh sáng, khám xét, tiêm chích, hút đờm dãi (hoặc tự phát)." },
    { q: "Nguy cơ tử vong trong cơn giật?", a: "Suy hô hấp, co thắt thanh quản (ngạt), đứt cơ, gãy xương." },
    { q: "Rối loạn thần kinh thực vật trong uốn ván?", a: "Sốt cao 39–40 °C, vã mồ hôi, HA/nhịp tim dao động, tăng tiết đờm dãi, có thể ngừng tim đột ngột." },
    { q: "Uốn ván thể tối cấp?", a: "Ủ bệnh rất ngắn, tử vong trong 24–48 giờ do ngừng tim và co thắt thanh quản." },
    { q: "Uốn ván bán cấp/mạn tính?", a: "Nung bệnh > 3 tuần, diễn tiến chậm, ít co giật; tiên lượng khả quan nhưng hồi phục lâu." },
    { q: "Uốn ván cục bộ gồm những thể nào?", a: "Uốn ván chi (co giật quanh vết thương, thường chi dưới) và uốn ván đầu (dễ kèm liệt dây thần kinh sọ)." },
    { q: "Dấu hiệu báo uốn ván chi chuyển thành toàn thân (GT)?", a: "Xuất hiện cứng hàm." },
    { q: "Biến chứng hô hấp uốn ván?", a: "Nhiễm trùng phế quản phổi, xẹp phổi, suy hô hấp, ngừng thở đột ngột do co thắt thanh quản." },
    { q: "Biến chứng cơ xương uốn ván?", a: "Rách đứt cơ, gân, gãy xương, sai khớp, xẹp đốt sống." },
    { q: "Nhiễm khuẩn huyết trong uốn ván do gì?", a: "Bội nhiễm vi khuẩn Gram (−), gây truỵ mạch; kèm loét do nằm lâu." },
    { q: "Chẩn đoán uốn ván dựa vào đâu?", a: "Hoàn toàn lâm sàng, không chờ xét nghiệm: vết thương cửa vào, khởi đầu cứng hàm, co cứng liên tục hướng xuống, cơn giật kịch phát trên nền co cứng, chưa tiêm phòng." },
    { q: "Phân biệt uốn ván với viêm màng não?", a: "Viêm màng não có cứng gáy, cơ lưng nhưng không cứng hàm; dịch não tuỷ thay đổi." },
    { q: "Phân biệt uốn ván với ngộ độc strychnin?", a: "Strychnin: co cứng toàn thân cùng lúc, không qua giai đoạn cứng hàm, không sốt, tiền sử dùng thuốc." },
    { q: "Phân biệt uốn ván với cơn tetani?", a: "Tetani (hạ canxi): trẻ nhỏ/phụ nữ có thai, co cứng đầu chi, không cứng hàm, Chvostek và Trousseau (+)." },
    { q: "Phân biệt uốn ván với bệnh dại?", a: "Dại: co cứng nhất thời, sợ nước, sợ gió, tiền sử chó/mèo cắn; uốn ván co cứng liên tục, cứng hàm." },
    { q: "Cứng hàm do ổ nhiễm khuẩn vùng hàm mặt khác uốn ván thế nào (GT)?", a: "Đau một bên, sưng hạch, không co cứng cơ mặt/gáy, vẫn cố há được, BC máu tăng cao." },
    { q: "5 trụ cột điều trị uốn ván?", a: "Chống co cứng, co giật (ưu tiên 1); xử lý vết thương + kháng sinh; trung hoà độc tố (SAT/TIG); đảm bảo thông khí; hỗ trợ toàn diện." },
    { q: "Thuốc chống giật nền trong uốn ván?", a: "Diazepam, kết hợp aminazin hoặc thiantan; điều chỉnh liều theo từng giờ." },
    { q: "Xử trí vết thương uốn ván?", a: "Mở rộng, cắt lọc hoại tử, không khâu kín; rửa liên tục thuốc tím 1/4000 hoặc oxy già; làm sau khi đã dùng SAT/TIG và an thần." },
    { q: "Kháng sinh điều trị uốn ván?", a: "Penicilin liều cao 2–4 triệu UI/ngày × 7–10 ngày; thay thế ampicillin, erythromycin, metronidazol." },
    { q: "Liều SAT điều trị và lưu ý?", a: "10.000–15.000 UI, 1 liều duy nhất; rẻ nhưng dễ dị ứng – bắt buộc thử phản ứng trước tiêm." },
    { q: "Liều TIG điều trị?", a: "500 đơn vị tiêm bắp 1 lần; rất đắt nhưng an toàn tuyệt đối." },
    { q: "Can thiệp hô hấp trong uốn ván?", a: "Hút đờm dãi liên tục, thở oxy ngắt quãng, kháng sinh chống bội nhiễm phổi." },
    { q: "Phòng uốn ván sơ sinh?", a: "Bắt buộc tiêm phòng giải độc tố uốn ván cho phụ nữ mang thai." },
    { q: "Dự phòng sau chấn thương?", a: "Rửa sạch, cắt lọc vết thương; tiêm TIG 250–500 UI hoặc SAT 1.500–3.000 UI kết hợp vaccine." },
    { q: "Thông điệp về khả năng phòng ngừa uốn ván?", a: "Phòng ngừa được 100% bằng tiêm chủng và xử lý vết thương đúng quy chuẩn." }
  ],

  tn: [
    { c: "Nam 45 tuổi bị gai bưởi đâm vào lòng bàn chân 8 ngày trước, vết thương nhỏ đã khô miệng. Nay anh khó há miệng, nhai khó, lo âu, mất ngủ. Chưa từng tiêm phòng uốn ván.",
      q: "Nhận định đúng nhất?",
      o: [
        "Uốn ván giai đoạn khởi phát: cứng hàm là dấu hiệu đầu tiên, luôn luôn có",
        "Viêm khớp thái dương hàm: vết gai đâm nhỏ ở chân không thể gây uốn ván được",
        "Uốn ván thời kỳ toàn phát vì đã có cứng hàm, cần chờ cơn giật mới chẩn đoán",
        "Viêm màng não giai đoạn sớm: cứng hàm là triệu chứng đặc trưng nhất của bệnh"
      ], a: 0,
      g: "Khởi phát (1–3 ngày): cứng hàm – dấu hiệu đầu tiên và bao giờ cũng có; lo âu, mất ngủ. Vết thương rất nhỏ (gai đâm) vẫn là cửa vào. Toàn phát tính từ cơn giật cứng toàn thân đầu tiên. Viêm màng não không cứng hàm." },

    { c: "Sinh viên giải thích vì sao một vết thương do đinh đâm sâu, miệng nhỏ, bị đất bẩn bịt kín lại nguy cơ uốn ván cao hơn hẳn vết trầy xước rộng ngoài da.",
      q: "Giải thích đúng nhất?",
      o: [
        "Vết thương sâu, bịt kín, thiếu oxy: nha bào kỵ khí nảy mầm, nhân lên và tiết độc tố",
        "Vết thương rộng có nhiều oxy giúp nha bào nảy mầm nhanh nhưng độc tố lại không độc bằng",
        "Vết thương sâu cho vi khuẩn vào thẳng máu gây nhiễm khuẩn huyết, còn vết nông thì không",
        "Đất bẩn chứa sẵn độc tố đã hình thành nên gây bệnh ngay mà không cần vi khuẩn nhân lên"
      ], a: 0,
      g: "C. tetani kỵ khí; điều kiện phát bệnh gồm vết thương thiếu oxy nặng (miệng bịt kín, hoại tử, dị vật). Trong môi trường kỵ khí, nha bào chuyển thể hoạt động, nhân lên và tiết Tetanospasmin tại ổ nhiễm khuẩn cục bộ." },

    { c: "Bệnh nhân uốn ván toàn thân được hỏi: “Vi khuẩn chỉ ở vết thương nhỏ ở chân, sao lại co cứng cả người, giật cả hàm?”",
      q: "Cơ chế nào giải thích đúng?",
      o: [
        "Độc tố Tetanospasmin đi dọc dây thần kinh ngoại biên lên tuỷ, não, ức chế nơ-ron điều hoà trương lực",
        "Vi khuẩn lan theo đường máu tới tất cả các cơ, nhân lên trong sợi cơ và gây viêm cơ lan toả toàn thân",
        "Nội độc tố LPS của vi khuẩn Gram âm gây sốc nhiễm khuẩn, từ đó dẫn đến co cứng và co giật toàn thân",
        "Độc tố gây hạ canxi máu nặng, làm tăng kích thích thần kinh cơ giống như cơn tetani ở đầu các chi"
      ], a: 0,
      g: "Vi khuẩn tiết ngoại độc tố hướng thần kinh Tetanospasmin tại ổ nhiễm cục bộ; độc tố lan dọc dây thần kinh ngoại biên về tuỷ sống và não, ức chế các nơ-ron điều hoà trương lực cơ → co cứng và co giật kịch phát. C. tetani là Gram (+), bệnh do ngoại độc tố." },

    { c: "Hai bệnh nhân uốn ván cùng nhập viện: A có thời gian nung bệnh 4 ngày, B có thời gian nung bệnh 18 ngày. Gia đình hỏi tiên lượng.",
      q: "Nhận định đúng?",
      o: [
        "Bệnh nhân A tiên lượng nặng hơn, vì thời gian ủ bệnh càng ngắn thì càng nặng",
        "Bệnh nhân B tiên lượng nặng hơn vì độc tố tích luỹ lâu hơn trong cơ thể người bệnh",
        "Hai bệnh nhân tiên lượng như nhau vì thời gian ủ bệnh không liên quan với độ nặng",
        "Bệnh nhân A tiên lượng nhẹ hơn vì được phát hiện sớm nên độc tố chưa kịp gắn kết"
      ], a: 0,
      g: "Nung bệnh 5–20 ngày (TB 7); ủ bệnh càng ngắn, tiên lượng càng nặng. Thể tối cấp có ủ bệnh rất ngắn, tử vong trong 24–48 giờ; thể bán cấp/mạn có ủ bệnh > 3 tuần, tiên lượng khả quan hơn." },

    { c: "Bệnh nhân uốn ván ngày 3: trán nhăn, lông mày xếch, khoé miệng kéo trễ, cổ ưỡn, lưng cong như cây cung, bụng cứng như gỗ. Mỗi khi đèn bật hoặc có tiếng động, bệnh nhân giật cứng toàn thân, đau đớn nhưng vẫn trả lời tỉnh táo.",
      q: "Đặc điểm nào là cốt lõi phân biệt uốn ván với các bệnh co giật khác?",
      o: [
        "Cơn giật kịch phát xảy ra trên nền co cứng liên tục, bệnh nhân vẫn tỉnh táo",
        "Cơn giật toàn thân kèm mất ý thức, sau cơn cơ giãn hoàn toàn và ngủ thiếp đi",
        "Co cứng chỉ ở đầu chi, kèm dấu Chvostek và Trousseau dương tính khi thăm khám",
        "Co cứng cơ nhất thời, xen kẽ những lúc cơ hoàn toàn mềm, kèm sợ nước, sợ gió"
      ], a: 0,
      g: "Khác biệt cốt lõi của uốn ván: cơn giật bùng phát trên nền cơ đã co cứng liên tục (không bao giờ giãn nghỉ), bệnh nhân hoàn toàn tỉnh táo và đau đớn; kích phát bởi tiếng động, ánh sáng, khám, tiêm, hút đờm." },

    { c: "Bệnh nhân uốn ván nặng nằm ở phòng chung, đèn sáng liên tục, người nhà ra vào nói chuyện; điều dưỡng hút đờm và tiêm thuốc nhiều lần trong giờ. Số cơn giật tăng lên hàng chục cơn/giờ.",
      q: "Điều chỉnh chăm sóc quan trọng nhất?",
      o: [
        "Cách ly mọi kích thích: phòng tối, yên tĩnh, gom thao tác, dùng an thần trước can thiệp",
        "Tăng cường ánh sáng và nói chuyện với bệnh nhân liên tục để bệnh nhân luôn được tỉnh táo",
        "Hút đờm và tiêm thuốc thường xuyên hơn mỗi 15 phút để chủ động ngăn ngừa cơn co giật",
        "Chuyển bệnh nhân ra hành lang thoáng khí, có nhiều gió để hạ sốt và giảm cơn co cứng"
      ], a: 0,
      g: "Cơn giật kích phát bởi tiếng động, ánh sáng, khám xét, tiêm chích, hút đờm. Cơn giật kịch phát là thời điểm sinh tử → môi trường điều trị phải cách ly mọi kích thích tuyệt đối, theo dõi sát nguy cơ ngạt thở; an thần trước thao tác." },

    { c: "Bệnh nhân uốn ván ngày 6: sốt 40 °C, vã mồ hôi nhiều, HA lúc 190/110 lúc 85/50 mmHg, mạch lúc 140 lúc 55 lần/phút, tăng tiết đờm dãi.",
      q: "Tình trạng này là gì và nguy cơ lớn nhất?",
      o: [
        "Rối loạn thần kinh thực vật – nguy cơ ngừng tim đột ngột cao",
        "Nhiễm khuẩn huyết Gram dương – nguy cơ áp xe não do vi khuẩn lan",
        "Phản ứng dị ứng với SAT – nguy cơ sốc phản vệ chậm sau 6 ngày",
        "Hạ canxi máu do mất nước – nguy cơ cơn tetani ở các đầu chi"
      ], a: 0,
      g: "Rối loạn thần kinh thực vật: sốt cao 39–40 °C, vã mồ hôi, HA và nhịp tim dao động thất thường, tăng tiết đờm dãi; biến chứng tim mạch: HA tăng/giảm từng cơn, loạn nhịp, ngừng tim đột ngột do rối loạn thần kinh thực vật." },

    { c: "Nam 50 tuổi bị đinh đâm chân 3 tuần trước, đã tiêm SAT tại trạm. Nay chỉ co cứng, giật nhẹ các cơ quanh vết thương ở cẳng chân, chuột rút, không cứng hàm.",
      q: "Chẩn đoán và điều cần theo dõi?",
      o: [
        "Uốn ván chi (cục bộ) – cần theo dõi cứng hàm, dấu hiệu chuyển thành toàn thân",
        "Uốn ván thể tối cấp – tiên lượng tử vong trong 24–48 giờ do co thắt thanh quản",
        "Chuột rút đơn thuần do mất nước – không liên quan đến uốn ván vì đã tiêm SAT",
        "Uốn ván đầu – theo dõi liệt dây thần kinh sọ não như dây VII, dây III, dây VI"
      ], a: 0,
      g: "Uốn ván chi: co giật quanh vết thương, thường chi dưới; GT: thường ở BN đã tiêm SAT, ủ bệnh dài; tiên lượng tốt nhưng có thể chuyển toàn thân thứ phát với báo hiệu là cứng hàm." },

    { c: "Bé trai 8 tuổi bị ngã rách da đầu 10 ngày trước, không tiêm phòng. Nay cứng hàm, cứng gáy, co cứng cơ mặt, méo miệng kiểu liệt mặt ngoại vi, nuốt khó.",
      q: "Thể lâm sàng phù hợp nhất?",
      o: [
        "Uốn ván đầu (thể cục bộ), dễ kèm liệt dây thần kinh sọ, có thể gây khó nuốt",
        "Uốn ván chi, vì co cứng khu trú quanh vết thương và tiên lượng luôn rất tốt",
        "Viêm màng não mủ, vì có cứng gáy và liệt dây VII ngoại vi sau chấn thương đầu",
        "Bệnh dại thể liệt, vì có liệt dây thần kinh sọ và khó nuốt sau vết thương đầu"
      ], a: 0,
      g: "Uốn ván đầu: thường sau vết thương vùng đầu; cứng hàm, cứng gáy, co cứng cơ mặt; dễ kèm liệt dây thần kinh sọ (VII ngoại vi, III, IV, VI); có thể khó nuốt (uốn ván thể sợ nước)." },

    { c: "Bệnh nhân co cứng toàn thân và co giật dữ dội xảy ra cùng lúc ngay từ đầu, không trải qua giai đoạn cứng hàm, không sốt; người nhà khai bệnh nhân uống một loại thuốc diệt chuột.",
      q: "Chẩn đoán phân biệt hợp lý nhất?",
      o: [
        "Ngộ độc strychnin: co cứng toàn thân cùng lúc, không qua cứng hàm, không sốt",
        "Uốn ván thể tối cấp: co cứng toàn thân cùng lúc, không sốt, tiền sử dùng thuốc",
        "Cơn tetani: co cứng toàn thân cùng lúc, có cứng hàm và Chvostek dương tính",
        "Viêm màng não: co cứng toàn thân cùng lúc, có cứng hàm, dịch não tuỷ bình thường"
      ], a: 0,
      g: "Ngộ độc strychnin: co cứng toàn thân cùng một lúc, không qua giai đoạn cứng hàm, không sốt, có tiền sử dùng strychnin. Uốn ván luôn khởi đầu bằng cứng hàm." },

    { c: "Sản phụ 30 tuổi, thai 32 tuần, co cứng các ngón tay bàn tay, tê quanh miệng; gõ dây VII trước tai thấy co khoé miệng, bơm băng đo HA thấy bàn tay co kiểu “bàn tay đỡ đẻ”. Không cứng hàm, không vết thương.",
      q: "Chẩn đoán phù hợp nhất?",
      o: [
        "Cơn tetani do hạ canxi: co cứng đầu chi, dấu Chvostek và Trousseau (+)",
        "Uốn ván thể bán cấp: co cứng đầu chi, Chvostek và Trousseau dương tính",
        "Ngộ độc strychnin: co cứng đầu chi đơn thuần, không cứng hàm, không sốt",
        "Uốn ván cục bộ thể chi: co cứng đầu chi do vết thương ở bàn tay trước đó"
      ], a: 0,
      g: "Cơn tetani (hạ canxi): hay gặp ở trẻ nhỏ và phụ nữ có thai; co cứng, co giật ở đầu chi, ít co cứng lưng, không cứng hàm; Chvostek & Trousseau dương tính." },

    { c: "Bệnh nhân sốt, cứng gáy, ưỡn cong lưng nhưng há miệng bình thường; dịch não tuỷ đục, protein tăng, đường giảm.",
      q: "Đặc điểm nào giúp loại trừ uốn ván?",
      o: [
        "Không có cứng hàm, dịch não tuỷ thay đổi – phù hợp với viêm màng não",
        "Có cứng gáy và ưỡn lưng – đặc trưng của uốn ván nên không loại trừ được",
        "Có sốt cao – uốn ván không bao giờ gây sốt nên loại trừ được uốn ván",
        "Dịch não tuỷ đục – đây là biểu hiện điển hình của uốn ván thể toàn thân"
      ], a: 0,
      g: "Viêm màng não: có cứng gáy, cơ lưng nhưng không cứng hàm; dịch não tuỷ thay đổi. Uốn ván có thể sốt cao do rối loạn thực vật nên sốt không giúp loại trừ." },

    { c: "Bệnh nhân bị chó cắn 1 tháng trước, nay co thắt họng, sợ nước. Một bác sĩ nghĩ “uốn ván thể sợ nước”, một bác sĩ nghĩ “dại”.",
      q: "Đặc điểm nào nghiêng về bệnh dại?",
      o: [
        "Co cứng cơ nhất thời, xen kẽ lúc giãn, kèm sợ gió, không có cứng hàm liên tục",
        "Cứng hàm xuất hiện đầu tiên, sau đó co cứng toàn thân liên tục không giãn ra",
        "Co cứng ở đầu chi kèm Chvostek dương tính, không sợ gió, không sợ ánh sáng",
        "Co cứng toàn thân cùng lúc ngay từ đầu, không sốt, có tiền sử dùng thuốc độc"
      ], a: 0,
      g: "Dại: co cứng cơ nhất thời, sợ nước, sợ gió, tiền sử chó/mèo cắn, không co cứng liên tục. Uốn ván thể sợ nước: cứng hàm đầu tiên, sau đó co cứng liên tục." },

    { c: "Bệnh nhân có vết thương ở tay, há miệng khó; bác sĩ trẻ đề nghị chờ cấy vi khuẩn từ vết thương dương tính C. tetani rồi mới chẩn đoán và điều trị.",
      q: "Nhận xét đúng?",
      o: [
        "Sai: chẩn đoán uốn ván dựa hoàn toàn vào lâm sàng, không chờ xét nghiệm",
        "Đúng: phải cấy vết thương dương tính mới được dùng huyết thanh kháng độc",
        "Đúng: cần chọc dịch não tuỷ tìm độc tố trước khi bắt đầu điều trị đặc hiệu",
        "Sai: chỉ cần định lượng canxi máu là đủ để chẩn đoán xác định uốn ván"
      ], a: 0,
      g: "Tiêu chuẩn vàng: chẩn đoán dựa hoàn toàn vào lâm sàng (cửa ngõ, cứng hàm, co cứng liên tục hướng xuống, cơn giật kịch phát trên nền co cứng, chưa tiêm phòng); không chờ cận lâm sàng – sự nhạy bén lâm sàng quyết định “thời điểm vàng”." },

    { c: "Bệnh nhân 25 tuổi cứng hàm 2 ngày, đau một bên hàm phải rõ, sưng hạch dưới hàm cùng bên, há miệng vẫn cố được một chút, không co cứng cơ mặt và gáy; BC máu 18 G/L. Có răng khôn hàm dưới mọc lệch.",
      q: "Nhận định phù hợp nhất?",
      o: [
        "Ổ nhiễm khuẩn vùng hàm mặt (răng khôn lệch) gây cứng hàm, ít nghĩ uốn ván",
        "Uốn ván giai đoạn khởi phát điển hình, cần tiêm SAT 10.000 UI ngay lập tức",
        "Uốn ván đầu kèm liệt dây VII, cần cắt lọc rộng vùng răng khôn ngay hôm nay",
        "Cơn tetani do hạ canxi, cần tiêm canxi tĩnh mạch và đo lại canxi sau 1 giờ"
      ], a: 0,
      g: "GT: khi chỉ có cứng hàm, phân biệt với ổ nhiễm khuẩn khu vực (viêm tấy amidan, nền miệng, quanh răng, răng khôn mọc lệch, viêm khớp thái dương hàm): đau một bên, sưng hạch, không co cứng cơ mặt/gáy, vẫn cố há được, BC máu tăng cao." },

    { c: "Bệnh nhân uốn ván toàn thân vừa nhập viện, vết thương ở bàn chân còn nhiều tổ chức hoại tử, đang giật nhiều cơn. Bác sĩ phẫu thuật muốn cắt lọc vết thương ngay.",
      q: "Thứ tự xử trí hợp lý nhất?",
      o: [
        "Dùng SAT/TIG và thuốc an thần chống giật trước, rồi mới cắt lọc, không khâu kín",
        "Cắt lọc ngay rồi khâu kín vết thương để ngăn nha bào tiếp tục xâm nhập, sau đó dùng SAT",
        "Chỉ cần dùng kháng sinh penicilin liều cao, không cần cắt lọc hay dùng huyết thanh",
        "Cắt lọc ngay không cần an thần, vì thao tác ngoại khoa không ảnh hưởng đến cơn giật"
      ], a: 0,
      g: "SAT/TIG chỉ trung hoà độc tố tự do; phải dùng trước khi can thiệp cắt lọc. Trước xử trí vết thương nên dùng huyết thanh kháng độc tố và thuốc an thần chống co giật (thao tác là kích thích gây cơn). Mở rộng, cắt lọc, không khâu kín." },

    { c: "Bệnh nhân uốn ván đã được tiêm đủ liều SAT ngay khi nhập viện. Ngày hôm sau người nhà thắc mắc: “Đã tiêm thuốc giải độc rồi sao vẫn co cứng, còn giật nhiều hơn?”",
      q: "Giải thích đúng?",
      o: [
        "SAT chỉ trung hoà độc tố tự do trong máu, không gỡ được độc tố đã gắn vào thần kinh",
        "SAT đã hết tác dụng sau 24 giờ, cần tiêm nhắc lại mỗi ngày cho đến khi hết co cứng hẳn",
        "SAT làm tăng tác dụng của độc tố trong những ngày đầu nên co giật tăng là điều bình thường",
        "SAT chỉ có tác dụng diệt vi khuẩn tại vết thương, không có tác dụng gì trên độc tố cả"
      ], a: 0,
      g: "Kháng độc tố (SAT/TIG) chỉ trung hoà được độc tố tự do lưu hành trong máu, không thể gỡ bỏ độc tố đã gắn chặt vào tế bào thần kinh → vẫn cần chống co giật, hỗ trợ đến khi hồi phục. SAT tiêm 1 liều duy nhất." },

    { c: "Bệnh nhân uốn ván có tiền sử dị ứng với huyết thanh ngựa; gia đình có điều kiện kinh tế.",
      q: "Lựa chọn trung hoà độc tố phù hợp nhất?",
      o: [
        "TIG 500 đơn vị tiêm bắp 1 lần – an toàn, không phản ứng phụ dù đắt tiền",
        "SAT 10.000–15.000 UI tiêm thẳng không cần thử phản ứng vì liều duy nhất",
        "SAT 1.500 UI tiêm bắp mỗi ngày trong 10 ngày để tránh bị sốc phản vệ",
        "Không dùng chế phẩm trung hoà độc tố, chỉ cần kháng sinh và an thần"
      ], a: 0,
      g: "TIG (globulin miễn dịch người): 500 đơn vị tiêm bắp 1 lần; rất đắt nhưng an toàn tuyệt đối, không phản ứng phụ. SAT rẻ nhưng dễ dị ứng, bắt buộc thử phản ứng trước tiêm; liều 10.000–15.000 UI một lần." },

    { c: "Bệnh nhân uốn ván toàn thân, vết thương đã được cắt lọc. Bệnh nhân dị ứng penicilin.",
      q: "Kháng sinh thay thế phù hợp theo bài?",
      o: [
        "Erythromycin hoặc metronidazol thay cho penicilin",
        "Không cần kháng sinh vì bệnh chỉ do độc tố gây ra",
        "Ceftriaxone liều thấp 1 g dùng một liều duy nhất",
        "Chloramphenicol uống đến khi hết sốt 10 ngày liền"
      ], a: 0,
      g: "Kháng sinh: penicilin liều cao 2–4 triệu UI/ngày × 7–10 ngày; thay thế: ampicillin; khi dị ứng penicilin dùng erythromycin, metronidazol. Kháng sinh nhằm diệt vi khuẩn đang sinh độc tố." },

    { c: "Bệnh nhân uốn ván nặng: thuốc an thần đã dùng diazepam nhưng cơn giật vẫn mạnh, kéo dài, liên tục.",
      q: "Hướng chỉnh thuốc đúng?",
      o: [
        "Giữ diazepam làm thuốc nền, phối hợp aminazin hoặc thiantan, chỉnh liều theo giờ",
        "Ngừng hẳn diazepam vì đã thất bại, chuyển sang dùng duy nhất penicilin liều cao",
        "Dùng một liều cố định chung cho mọi bệnh nhân, không cần điều chỉnh theo diễn tiến",
        "Tăng liều SAT lên 50.000 UI mỗi ngày để thay thế hoàn toàn thuốc chống co giật"
      ], a: 0,
      g: "Diazepam là thuốc nền quan trọng nhất, kết hợp aminazin hoặc thiantan; không có liều chung, phải điều chỉnh theo từng giờ theo mức độ nặng và đáp ứng. SAT dùng 1 liều duy nhất." },

    { c: "Bệnh nhân uốn ván ngày 4 tím tái trong cơn giật, đờm dãi nhiều ứ đọng, thở nông; nghe phổi có ran ẩm đáy phải.",
      q: "Biện pháp ưu tiên để bảo vệ sinh tồn?",
      o: [
        "Hút đờm liên tục, thở oxy ngắt quãng, kháng sinh chống bội nhiễm phổi",
        "Cho uống nhiều nước để loãng đờm và tự khạc ra, không cần hút đờm dãi",
        "Tiêm thêm SAT mỗi 6 giờ để trung hoà độc tố gây tăng tiết đờm dãi ở phổi",
        "Ngừng thuốc an thần để bệnh nhân tự ho khạc đờm, giảm nguy cơ ứ đọng"
      ], a: 0,
      g: "Can thiệp hô hấp: hút đờm dãi liên tục, thở oxy ngắt quãng, kháng sinh chống bội nhiễm phổi. Biến chứng hô hấp: nhiễm trùng phế quản – phổi, xẹp phổi, suy hô hấp, ngừng thở do co thắt thanh quản." },

    { c: "Người đàn ông 70 tuổi khỏi uốn ván sau 6 tuần điều trị. Ông hỏi: “Tôi đã bị một lần rồi, chắc có miễn dịch, không cần tiêm vaccine nữa phải không?”",
      q: "Tư vấn đúng?",
      o: [
        "Sai: mắc uốn ván không tạo miễn dịch, vẫn phải tiêm giải độc tố Anatoxine",
        "Đúng: sau mắc uốn ván có miễn dịch bền vững suốt đời, không cần tiêm phòng",
        "Đúng: chỉ cần tiêm SAT mỗi khi có vết thương là đủ bảo vệ suốt đời cho ông",
        "Sai: phải tiêm TIG hằng tháng vì miễn dịch sau mắc chỉ kéo dài vài tuần"
      ], a: 0,
      g: "Uốn ván không có miễn dịch tự nhiên; sau mắc bệnh không cho miễn dịch (từng mắc bệnh vẫn là người cảm thụ). Chỉ tiêm giải độc tố (Anatoxine) mới cho miễn dịch tương đối bền vững." },

    { c: "Một nông dân chưa rõ tiền sử tiêm phòng bị cuốc đâm sâu vào chân dính bùn đất 2 giờ trước, chưa có triệu chứng gì.",
      q: "Xử trí dự phòng đúng theo slide?",
      o: [
        "Rửa, cắt lọc vết thương; TIG 250–500 UI hoặc SAT 1.500–3.000 UI kèm vaccine",
        "Khâu kín vết thương ngay, tiêm SAT 15.000 UI và chưa cần tiêm vaccine uốn ván",
        "Chỉ cần uống kháng sinh 3 ngày vì chưa có triệu chứng thì chưa cần tiêm phòng",
        "Theo dõi tại nhà, khi xuất hiện cứng hàm mới đến viện tiêm huyết thanh kháng độc"
      ], a: 0,
      g: "Xử trí sau chấn thương: rửa sạch, cắt lọc, sát trùng vết thương; tiêm dự phòng ngay TIG 250–500 UI hoặc SAT 1.500–3.000 UI kết hợp vaccine. Liều SAT 10.000–15.000 UI là liều điều trị; không khâu kín vết thương bẩn." },

    { c: "Trạm y tế xã ghi nhận một ca uốn ván sơ sinh ở trẻ 7 ngày tuổi, mẹ đẻ tại nhà, cắt rốn bằng kéo không tiệt trùng, chưa từng tiêm phòng khi mang thai.",
      q: "Biện pháp phòng bệnh then chốt cần đẩy mạnh?",
      o: [
        "Tiêm giải độc tố uốn ván cho phụ nữ mang thai; đỡ đẻ, cắt rốn phải vô trùng",
        "Tiêm SAT cho tất cả trẻ sơ sinh ngay sau sinh thay cho việc tiêm phòng cho mẹ",
        "Cho trẻ sơ sinh uống kháng sinh penicilin dự phòng trong 10 ngày đầu sau sinh",
        "Tiêm vaccine uốn ván cho trẻ ngay ngày đầu sau sinh để có miễn dịch tức thì"
      ], a: 0,
      g: "Bảo vệ mẹ và bé: bắt buộc tiêm phòng cho phụ nữ mang thai để ngăn uốn ván sơ sinh; nha bào có thể vào qua cắt rốn với dụng cụ ô nhiễm. Kết hợp chương trình tiêm chủng mở rộng." },

    { c: "Bệnh nhân uốn ván ngày 7 đột ngột đau dữ dội vùng lưng sau một cơn giật rất mạnh; X-quang thấy xẹp đốt sống ngực.",
      q: "Giải thích phù hợp?",
      o: [
        "Biến chứng cơ xương: lực co giật quá mạnh gây xẹp đốt sống, đứt cơ, gãy xương",
        "Di căn ung thư cột sống tình cờ phát hiện, không liên quan đến bệnh uốn ván",
        "Loãng xương do dùng SAT kéo dài làm mất canxi xương nhanh trong vòng 1 tuần",
        "Viêm đốt sống do vi khuẩn uốn ván lan theo đường máu tới tận cột sống ngực"
      ], a: 0,
      g: "Biến chứng cơ xương: lực co giật quá mạnh dẫn đến rách đứt cơ, gân, gãy xương, sai khớp, xẹp đốt sống. C. tetani không lan theo máu; bệnh do độc tố." }
  ]
});
