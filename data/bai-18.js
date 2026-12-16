/* ============================================================
   BÀI 18 – BỆNH DẠI (giáo trình: Bài 19)
   Nguồn chính: slide ThS.BS. Nguyễn Thị Kim Duyên (bản 28 slide + bản cập nhật 29 slide)
   Bổ sung: Giáo trình Truyền nhiễm ĐH KTYD Đà Nẵng 2020, tr. 121–128
   [GT] = ý lấy từ giáo trình · [!] = slide và giáo trình khác nhau / cần lưu ý
   ============================================================ */
addLesson({
  id: "bai-18",
  so: 18,
  ten: "Bệnh dại",
  nguon: "Slide (bản cập nhật) + Giáo trình tr. 121–128",
  mucTieu: [
    "Trình bày nguyên nhân, đường lây, triệu chứng lâm sàng của bệnh dại.",
    "Trình bày chẩn đoán và chẩn đoán phân biệt bệnh dại.",
    "Trình bày phương pháp xử trí và dự phòng bệnh dại."
  ],

  phan: [
    {
      h: "1. Đặc điểm của bệnh",
      blocks: [
        { t: "list", items: [
          "Bệnh **nhiễm virus cấp tính của hệ thần kinh trung ương**, từ **động vật lây sang người** qua chất tiết, thường là **nước bọt** nhiễm virus dại.",
          "Hầu hết phơi nhiễm qua **vết cắn, vết liếm** của động vật dại; đôi khi qua **hít khí dung** hoặc **ghép tổ chức** nhiễm virus.",
          "==Khi đã lên cơn dại, cả động vật và người đều tử vong (100%)==.",
          "Tiến triển theo **2 thể**: **thể liệt kiểu hướng thượng (hội chứng Landry)** và **thể cuồng** (kích thích tâm thần vận động).",
          "Bệnh thường kéo dài **2–6 ngày**, đôi khi lâu hơn; chết do **liệt cơ hô hấp**."
        ]},
        { t: "flow", title: "2 giai đoạn lâm sàng (slide)", steps: [
          { h: "Giai đoạn tiền triệu: 1–4 ngày", d: ["Sợ hãi, đau đầu, sốt, mệt mỏi, khó chịu", "==Cảm giác tê và đau tại vết thương== nơi virus xâm nhập"] },
          { h: "Giai đoạn viêm não", d: ["Mất ngủ, **tăng cảm giác kích thích**: sợ ánh sáng, tiếng động, gió nhẹ", "Rối loạn thần kinh thực vật: **giãn đồng tử, tăng tiết nước bọt, vã mồ hôi, hạ HA**"] }
        ]},
        { t: "timeline", title: "Lịch sử [GT]", items: [
          { k: "TK 23 TCN", v: "Bệnh dại đã được biết đến." },
          { k: "1885", v: "**Pasteur** nghiên cứu tạo miễn dịch chống bệnh dại (vaccine từ virus dại cố định)." },
          { k: "1903", v: "**Adelchi Negri** mô tả rõ (thể Negri)." },
          { k: "1958", v: "Test kháng thể huỳnh quang giúp hiểu rõ bệnh học dại." }
        ]}
      ]
    },

    {
      h: "2. Tác nhân gây bệnh",
      blocks: [
        { t: "tree", root: "Virus dại", kids: [
          { h: "Phân loại", d: ["Họ **Rhabdovirus**", "Cấu tạo **ARN**"] },
          { h: "Sức đề kháng KÉM", d: [
            "Bị bất hoạt nhanh bởi **xà phòng, ether, cồn** (cồn iốt [GT])",
            "**60 °C chết trong 5 phút**; **100 °C chết trong 1 phút**",
            "Mất độc lực dưới **ánh sáng** và chất sát khuẩn nồng độ 2–5%"
          ]},
          { h: "Nhưng sống lâu khi lạnh", d: [
            "**4 °C**: vài tuần → **12 tháng**",
            "**Dưới 0 °C**: **3–4 năm**",
            "**Nhiệt độ phòng: 1–2 tuần** → ==đồ vật dính nước bọt chó dại, người bị dại được coi là nguy hiểm==",
            "Được bảo tồn chủ yếu trong cơ thể vật chủ"
          ]}
        ]},
        { t: "table", title: "2 chủng virus dại", head: ["Chủng", "Đặc điểm"], rows: [
          ["**Virus dại đường phố**", "Tồn tại trên động vật bị bệnh; **độc lực mạnh**, gây bệnh cho súc vật và người [GT]"],
          ["**Virus dại cố định**", "**Cố định thời gian ủ bệnh trên thỏ**; nuôi cấy thích ứng trong phòng thí nghiệm, **mất độc lực** nhưng **cùng kháng nguyên** với virus đường phố [GT] → ==Pasteur dùng làm vaccine dại đầu tiên=="]
        ]},
        { t: "note", kind: "tip", text: "Hệ quả thực hành: virus **chết nhanh với xà phòng** → ==rửa vết cắn bằng xà phòng đặc 15 phút== là bước quan trọng đầu tiên." }
      ]
    },

    {
      h: "3. Dịch tễ học",
      blocks: [
        { t: "list", title: "Nguồn truyền bệnh", items: [
          "**Động vật có vú hoang dã** và **động vật sống gần người**: nhiều nhất là **chó**, sau đó là **mèo**.",
          "Ổ chứa trong thiên nhiên: động vật có vú máu nóng, nhất là **chó hoang dã** (sói đồng – coyote, chó sói, chó rừng – jackal) và chó nhà; ngoài ra mèo, chồn, cầy…",
          "**Nam Mỹ, Trung Mỹ, Mexico**: **dơi hút máu** và **dơi ăn hoa quả**. **Mỹ, Canada, châu Âu**: thêm **dơi ăn sâu bọ**.",
          "Nước đang phát triển: ổ chứa chủ yếu **chó**, ngoài ra mèo, chuột…",
          "==Việt Nam: chó 96–97%, mèo 3–4%==; động vật khác (thỏ, chuột, sóc…) chưa phát hiện.",
          "**Người → người**: về lý thuyết có thể (nước dãi chứa virus), nhưng thực tế ==chưa có tài liệu công bố==, **trừ ghép giác mạc** của người chết vì dại."
        ]},
        { t: "table", title: "Thời kỳ lây truyền (con vật đã có virus trong nước bọt)", head: ["Động vật", "Thời gian"], rows: [
          ["**Chó, mèo**", "Thường **3–7 ngày trước khi có dấu hiệu lâm sàng** và **suốt thời kỳ bệnh**. Theo WHO: trong vòng **10 ngày**"],
          ["**Dơi, chồn** (hoang dã)", "Đào thải virus **ít nhất 8 ngày** trước triệu chứng, có thể **tới 18 ngày** trước khi chết"]
        ]},
        { t: "note", kind: "key", text: "Virus có trong nước bọt chó dại **10 ngày trước khi phát bệnh** → cơ sở để ==theo dõi con vật cắn người== (slide bản mới và GT: theo dõi **10 ngày**)." },
        { t: "list", title: "Phương thức lây truyền", items: [
          "Slide: hình ảnh **chó cắn, mèo cắn/cào**.",
          "[GT] **Qua da và niêm mạc bị tổn thương** (dù rất nhỏ): bị súc vật dại **cắn, cào, liếm**, hoặc **khi làm thịt** súc vật dại.",
          "[GT] **Hô hấp**: hít không khí nhiễm virus – khi vào **hang động có dơi** mang virus (Nam Mỹ).",
          "[GT] Rất hiếm: qua đồ vật trung gian dính nước bọt chó dại/người dại khi người lành sẵn có vết thương.",
          "[GT] **Ghép giác mạc** của người bị dại.",
          "[GT] Ở động vật có thể lây qua nhau thai, sữa mẹ; **chưa có bằng chứng ở người**."
        ]},
        { t: "list", title: "Tính cảm nhiễm và miễn dịch", items: [
          "**Tất cả động vật máu nóng** đều cảm nhiễm ở mức độ khác nhau.",
          "Cảm nhiễm cao nhất: **chó, chó sói, mèo, cáo**, rồi trâu, bò, ngựa, lợn, lạc đà, khỉ, gấu, chuột; ==chó mắc bệnh nhiều nhất==.",
          "**Dơi** (hút máu, ăn hoa quả, ăn côn trùng) đều có thể nhiễm.",
          "**Loài chim không mẫn cảm** (trừ gây bệnh thí nghiệm). Thí nghiệm thường dùng thỏ, chuột lang, chuột bạch.",
          "**Người** cảm nhiễm cao nhưng kém hơn một số súc vật; ==chưa biết miễn dịch tự nhiên ở người==.",
          "[GT] Người chỉ có miễn dịch **sau khi tiêm vaccine đủ liều**; kháng thể trung hoà tồn tại ~**3 tháng**, tiêm nhắc lần 2 → tồn tại **nhiều năm**."
        ]}
      ]
    },

    {
      h: "4. Cơ chế bệnh sinh",
      blocks: [
        { t: "flow", title: "ĐƯỜNG ĐI CỦA VIRUS DẠI (sơ đồ slide)", steps: [
          { h: "Virus trong nước bọt động vật xâm nhập qua vết thương", d: ["Do **cắn, cào, liếm**"] },
          { h: "Tăng sinh tại tế bào cơ vùng vết cắn" },
          { h: "Theo dây thần kinh ngoại vi → tuỷ sống → thần kinh trung ương", d: ["Thêm để hiểu: virus đi **trong sợi trục thần kinh**, không qua máu, nên kháng thể khó tiếp cận và thời gian ủ bệnh phụ thuộc **khoảng cách vết cắn → não**"] },
          { h: "Lên não: tổn thương tế bào thần kinh trung ương", d: ["Đặc biệt **vùng sừng Amon** và **hành não**", "Bệnh cảnh: ==viêm não (encephalitis) do virus dại=="] },
          { h: "Từ não theo dây thần kinh tới tuyến nước bọt và các mô khác", d: ["Tản ra khắp hệ thần kinh", "→ nước bọt chứa virus → lây sang người/vật khác"] }
        ]},
        { t: "list", items: [
          "Virus có trong **nước bọt, nước tiểu, dịch não tuỷ**, ==tập trung nhiều nhất ở não==.",
          "Thời gian từ khi virus xâm nhập đến khi phát bệnh phụ thuộc: **vị trí, số lượng, tính chất vết cắn** và **sức đề kháng** của người bệnh."
        ]},
        { t: "flow", title: "Từ cơ chế → triệu chứng → xử trí (tổng hợp để hiểu)", steps: [
          { h: "Virus nhân lên ở hạch sống lưng của dây cảm giác vùng bị cắn [GT]", d: ["**dị cảm, đau, ngứa, giật cơ tại vết cắn** – triệu chứng gợi ý giá trị nhất ở giai đoạn tiền triệu (50–80%)"] },
          { h: "Tổn thương não, hành não, cuống não", d: ["Kích thích tâm thần vận động, co thắt họng (sợ nước), tăng tiết nước bọt + khó nuốt (sùi bọt mép), rối loạn thực vật, ngừng thở"] },
          { h: "Ủ bệnh dài vì virus đi chậm theo dây thần kinh", d: ["Có **“cửa sổ”** để rửa vết thương + tiêm **HTKD** (trung hoà virus tại chỗ) + **vaccine** (cơ thể kịp tạo kháng thể) ==trước khi virus tới não=="] }
        ]}
      ]
    },

    {
      h: "5. Lâm sàng",
      blocks: [
        { t: "table", title: "Phân chia thể lâm sàng", head: ["Thể", "Đặc điểm"], rows: [
          ["**Thể hung dữ / co cứng** (thể cuồng)", "**Kích thích tâm thần vận động** là chủ yếu; hay gặp hơn"],
          ["**Thể liệt**", "**Ít gặp hơn**; thường gặp ở người bị chó dại cắn ==đã tiêm vaccine nhưng muộn==; thường **không sợ nước, sợ gió**"]
        ]},
        { t: "list", title: "Thời kỳ ủ bệnh", items: [
          "Từ **10 ngày đến trên 1 năm**; ==trung bình 20–60 ngày==.",
          "**Ngắn** khi: vết cắn **nhiều, sâu**, vị trí **gần thần kinh trung ương** và **giàu mạch máu** (đầu, mặt, cổ, bàn tay).",
          "Tiền triệu trước khi phát bệnh: lo lắng, thay đổi tính tình, **ngứa, đau ở nơi bị cắn**."
        ]},
        { t: "list", title: "Giai đoạn tiền triệu [GT]", items: [
          "Kéo dài **1–4 ngày**: sốt, nhức đầu, mệt mỏi ngày càng tăng, đau cơ; có thể buồn nôn, nôn, đau họng, ho khan.",
          "==Triệu chứng gợi ý dại có giá trị nhất: dị cảm và giật cơ tại chỗ hay quanh vùng bị cắn== (50–80%) – do virus nhân lên ở hạch sống lưng của dây cảm giác vùng bị cắn."
        ]},
        { t: "list", title: "Toàn phát – THỂ HUNG DỮ hoặc CO CỨNG", items: [
          "Tình trạng **kích thích tâm thần vận động** là chủ yếu, 2 kiểu:",
          { x: "**Hung tợn**: điên khùng, gây gổ, đập phá lung tung → nhanh chóng **hôn mê, tử vong**." },
          { x: "**Kích thích vận động**:", sub: [
            "Co cứng, run rẩy tứ chi, co giật",
            "**Co thắt họng và thanh khí quản** → ==SỢ NƯỚC==: khát không dám uống; chỉ **nhìn thấy hoặc nghe tiếng nước chảy** cũng tăng co thắt họng, rất đau",
            "Co thắt tăng lên với **mọi kích thích nhỏ** vào giác quan: luồng gió nhẹ (==sợ gió==), mùi vị, ánh sáng (==sợ ánh sáng==)",
            "Nét mặt căng thẳng, hoảng hốt, mắt sáng và đỏ, tai thính"
          ]},
          "Ảo giác, mất định hướng, gây gổ, vùng vẫy, cắn xé.",
          "Sốt tăng dần, vã mồ hôi, **tăng tiết đờm dãi** (khạc nhổ, **sùi bọt mép**), rối loạn tim mạch và hô hấp.",
          "Triệu chứng **xuất hiện thành từng cơn**, ngày càng dày và mạnh hơn; ==có lúc tỉnh táo giữa các cơn==.",
          "Tử vong trung bình sau **3–5 ngày** do **ngừng hô hấp và ngừng tim**."
        ]},
        { t: "flow", title: "Toàn phát – THỂ LIỆT: liệt leo kiểu Landry", steps: [
          { h: "Đau nhiều vùng cột sống" },
          { h: "Liệt chi dưới" },
          { h: "Rối loạn cơ vòng" },
          { h: "Liệt chi trên" },
          { h: "Tổn thương hành não: liệt thần kinh sọ, ngừng hô hấp và tuần hoàn", d: ["Tử vong sau **4–12 ngày**"] }
        ]},
        { t: "list", title: "Dại ở trẻ em", items: [
          "Trẻ hay bị **cắn vào mặt** → ủ bệnh **ngắn (9–12 ngày)**.",
          "**Rất ít cơn co thắt** → có thể ==không có dấu hiệu sợ nước==.",
          "Trẻ vẫn **bình tĩnh**, chỉ khó chịu, nôn oẹ, bần thần, buồn bã; có thể một giai đoạn kích thích ngắn rồi **li bì** → truỵ tim mạch và tử vong."
        ]},
        { t: "list", title: "Các giai đoạn theo giáo trình [GT]", items: [
          { x: "**Viêm não**: vận động quá mức, kích động, bất an; lú lẫn, ảo giác, cứng cơ dạng màng não, ưỡn cong người, co giật, liệt khu trú.", sub: [
            "==Thời kỳ lú lẫn xen kẽ thời kỳ hoàn toàn minh mẫn==; minh mẫn ngắn dần → hôn mê (diễn biến khá đặc trưng)",
            "Sốt cao tới 40,6 °C; giãn đồng tử, tăng tiết nước mắt, nước bọt, mồ hôi, hạ HA tư thế",
            "Tăng phản xạ gân xương, Babinski (+); **liệt dây thanh âm** khá đặc thù"
          ]},
          { x: "**Rối loạn chức năng cuống não** (ngay sau viêm não):", sub: [
            "Liệt dây sọ: nhìn đôi, liệt mặt, viêm thần kinh thị, đặc biệt **khó nuốt**",
            "**Tăng tiết nước bọt + khó nuốt = sùi bọt mép** điển hình",
            "Sợ nước (co thắt đau dữ dội cơ hoành, cơ hô hấp phụ, cơ hầu, thanh quản khi nuốt nước) ~50%",
            "Tổn thương nhân amygdala: cương dương, xuất tinh tự nhiên",
            "Hôn mê → ngừng thở; từ giai đoạn cuống não đến chết TB **4 ngày**, lâu nhất **20 ngày**"
          ]},
          "**Chết hay hồi phục**: hầu hết tử vong; rất hiếm hồi sức thành công, nhiều biến chứng (SIADH, đái nhạt, loạn nhịp, ARDS, xuất huyết tiêu hoá, giảm tiểu cầu, liệt ruột)."
        ]}
      ]
    },

    {
      h: "6. Cận lâm sàng",
      blocks: [
        { t: "list", title: "Xét nghiệm không đặc hiệu", items: [
          "**Công thức máu**: BC thường **tăng**, đa nhân tăng (GT: 12.000–17.000/mm³, có khi 30.000).",
          "**Nước tiểu**: có protein, bạch cầu.",
          "==Dịch não tuỷ: như viêm não – màng não do virus== – dịch trong, **protein tăng nhẹ**, **BC tăng nhẹ**, **đường bình thường**.",
          "[GT] Giai đoạn đầu các XN máu, sinh hoá thường bình thường."
        ]},
        { t: "list", title: "Xác định virus dại", items: [
          "**Miễn dịch huỳnh quang trực tiếp (IFA)** từ **mô não**, hoặc **phân lập virus trên chuột** hay nuôi cấy tế bào.",
          "**Miễn dịch huỳnh quang mảnh sinh thiết da đông lạnh** lấy từ **rìa tóc ở gáy**.",
          "**Chẩn đoán huyết thanh**: phản ứng **trung hoà** trên chuột hay nuôi cấy tế bào.",
          "==PCR, RT-PCR== phát hiện ARN virus dại.",
          "[GT] Bệnh phẩm: **nước mắt, nước bọt, dịch não tuỷ, sinh thiết da, giác mạc, mảnh sinh thiết não**; mô học tìm **thể Negri**.",
          "[GT] BN chưa tiêm phòng: hiệu giá kháng thể trung hoà **tăng ≥ 4 lần** → (+). Đã tiêm phòng: dựa vào **kháng thể trung hoà trong dịch não tuỷ** (tiêm phòng hiếm khi tạo KT trong DNT, nếu có < 1/64)."
        ]}
      ]
    },

    {
      h: "7. Chẩn đoán",
      blocks: [
        { t: "list", title: "Chẩn đoán (slide)", items: [
          "Dựa vào **lâm sàng**, đặc biệt ==sợ nước, sợ gió, sợ ánh sáng== + **yếu tố dịch tễ** liên quan.",
          "**Xác định**: xét nghiệm **kháng thể miễn dịch** hoặc **phân lập virus** (nuôi cấy) hoặc **PCR, RT-PCR**."
        ]},
        { t: "list", title: "Yếu tố dịch tễ [GT]", items: [
          "Tiền sử bị súc vật **cắn, cào, liếm** hoặc **làm thịt** súc vật có biểu hiện dại.",
          "Con vật có biểu hiện dại: **đột ngột hung dữ** vô cớ, cắn xé lung tung, **cắn nhiều người**, hoặc thay đổi tính nết: **lấm lét, ủ rũ, nằm xó tối**."
        ]},
        { t: "table", title: "Chẩn đoán phân biệt [GT]", head: ["Thể dại", "Bệnh cần phân biệt", "Điểm khác dại"], rows: [
          ["**Hung dữ**", "Ngộ độc rượu cấp", "Không co thắt họng, không rối loạn hô hấp; cơn điên **liên tục** (dại: **từng cơn**); tiền sử nghiện rượu"],
          ["**Hung dữ**", "Loạn tâm thần cấp", "Kích động liên tục, không tiền sử chó cắn (nếu có → điều trị thử, theo dõi)"],
          ["**Co cứng, sợ nước**", "Viêm não virus khác", "Không có tiền sử bị chó, mèo cắn, cào"],
          ["**Co cứng, sợ nước**", "**Uốn ván thể sợ nước**", "==Cứng hàm xuất hiện đầu tiên==, sau mới co thắt họng; co cứng **liên tục** toàn bộ cơ (dại: **nhất thời, từng cơn**)"],
          ["**Co cứng, sợ nước**", "Bệnh tưởng (hysteria) sau chó thường cắn", "Sợ nước nhưng ==không sợ gió==; an thần thì bớt"],
          ["**Liệt**", "Bại liệt trẻ em", "Liệt **không thứ tự, nhẽo, không đối xứng, ở gốc chi**; không tiền sử chó cắn"],
          ["**Liệt**", "Viêm não tuỷ, viêm đa rễ sau tiêm vaccine (chế từ mô thần kinh súc vật)", "Liệt 1–4 tuần sau mũi đầu; corticoid có thể khỏi"]
        ]}
      ]
    },

    {
      h: "8. Xử trí sau khi bị súc vật cắn",
      blocks: [
        { t: "flow", title: "Khi bị chó, mèo cắn, cào, liếm (poster slide)", steps: [
          { h: "Rửa liên tục vết cắn bằng nước và xà phòng 15 phút", d: ["Hạn chế làm dập vết thương, **không băng kín**"] },
          { h: "Sát khuẩn bằng cồn 70° (hoặc cồn iốt)" },
          { h: "Đến ngay cơ sở tiêm chủng", d: ["Bác sĩ tư vấn, chỉ định tiêm phòng"] },
          { h: "KHÔNG dùng thuốc nam, không tự chữa, không nhờ thầy lang" }
        ]},
        { t: "list", title: "Xử lý vết thương (slide)", items: [
          "**Rửa ngay thật kỹ** bằng **nước xà phòng đặc**, sau đó rửa nước muối, bôi **cồn, cồn iốt** → giảm lượng virus tại vết cắn.",
          "==Chỉ khâu vết thương khi vết cắn đã quá 5 ngày==.",
          "Tiêm **vaccine uốn ván** và điều trị chống nhiễm khuẩn nếu cần.",
          "[GT] Rửa cơ học và hoá học quan trọng như nhau; hợp chất amoni bậc 4 (benzalkonium 1–4%, cetrimonium 1%) bất hoạt được virus; benzalkonium 0,1% kém xà phòng 20%."
        ]},
        { t: "table", title: "Phân độ vết thương và chỉ định dự phòng (slide bản mới – áp dụng kể cả động vật đã tiêm phòng)", head: ["Phân độ vết thương", "Con vật lúc cắn", "Con vật trong vòng 10 ngày", "Điều trị dự phòng"], rows: [
          ["**Độ I**: sờ, cho động vật ăn, **liếm trên da lành**", "—", "—", "==Không điều trị=="],
          ["**Độ II**: vết xước, vết cào, **liếm trên da tổn thương, niêm mạc**", "Bình thường", "Bình thường", "**Tiêm vaccine ngay**, ==dừng tiêm sau ngày thứ 10=="],
          ["**Độ II**", "Bình thường", "**Ốm, có triệu chứng dại, mất tích**", "**Tiêm vaccine ngay và đủ liều**"],
          ["**Độ II**", "**Có triệu chứng dại** hoặc **không theo dõi được**", "—", "**Tiêm vaccine ngay và đủ liều**"],
          ["**Độ III**: vết cắn/cào **chảy máu** ở vùng **xa thần kinh trung ương**", "Bình thường", "Bình thường", "**Tiêm vaccine ngay**, dừng tiêm sau ngày thứ 10"],
          ["**Độ III** (xa TKTW)", "Bình thường", "**Ốm, có triệu chứng dại, mất tích**", "**Tiêm vaccine ngay và đủ liều**"],
          ["**Độ III** (xa TKTW)", "**Có triệu chứng dại** hoặc **không theo dõi được**", "—", "==Tiêm HTKD + vaccine ngay=="],
          ["**Độ III nặng**: cắn/cào **sâu, nhiều vết**; **gần TKTW** (đầu, mặt, cổ); vùng **nhiều dây thần kinh** (đầu chi, bộ phận sinh dục)", "Bình thường, có triệu chứng dại hoặc không theo dõi được", "—", "==Tiêm HTKD + vaccine ngay (mọi trường hợp)=="]
        ]},
        { t: "note", kind: "key", text: "Logic bảng: **Độ I → không tiêm**. **Độ II, III → tiêm vaccine NGAY, không chờ theo dõi**; con vật khoẻ suốt **10 ngày** thì **dừng sau ngày 10**, con vật ốm/chết/mất tích thì **tiêm đủ liều**. Cần **HTKD** khi: Độ III mà con vật **có triệu chứng/không theo dõi được**, hoặc vết thương **sâu, nhiều, gần não, vùng nhiều dây thần kinh** (dù con vật khoẻ)." },
        { t: "note", kind: "warn", text: "[!] Slide bản cũ: “da xước nhẹ xa TKTW, con vật bình thường → **theo dõi súc vật 15 ngày**, chỉ tiêm khi con vật có triệu chứng”. Bản mới (theo WHO/Bộ Y tế): **tiêm vaccine ngay**, theo dõi con vật **10 ngày** để quyết định dừng hay tiêm đủ. Làm bài theo **bản mới**." },
        { t: "list", title: "Đánh giá trước BN nghi phơi nhiễm [GT]", items: [
          "Có tiếp xúc trực tiếp nước bọt/chất có thể chứa virus không? Có ở vùng dịch lưu hành không? Con vật **có bị khiêu khích** khi cắn không?",
          "Tốt nhất **giữ con vật lại theo dõi 10 ngày**; chết hoặc thay đổi hành vi → giết, tìm virus bằng kháng thể huỳnh quang. Con vật chết → gửi **đầu** về Viện Pasteur.",
          "Không bắt được, không rõ tung tích, chưa tiêm phòng, **tấn công không bị khiêu khích**, thay đổi hành vi → coi như **có nguy cơ dại**."
        ]}
      ]
    },

    {
      h: "9. Vaccine và huyết thanh kháng dại",
      blocks: [
        { t: "list", title: "Vaccine dại (slide)", items: [
          "==Vaccine dại tế bào là tốt nhất==: an toàn, hiệu lực bảo vệ cao. Việt Nam dùng **Verorab** từ **1992**.",
          "2 phác đồ WHO đồng ý và khuyến cáo:"
        ]},
        { t: "table", title: "Phác đồ vaccine Verorab (slide)", head: ["Phác đồ", "Liều", "Lịch"], rows: [
          ["**Tiêm bắp**", "**0,5 ml × 5 liều**", "Ngày **0, 3, 7, 14, 28**"],
          ["**Tiêm trong da**", "Liều đơn **0,1 ml × 8 liều**", "Ngày **0, 3, 7**: mỗi ngày **2 liều** ở 2 vị trí vùng cơ delta; ngày **28** và **90**: mỗi ngày **1 liều**"]
        ]},
        { t: "note", kind: "warn", text: "[!] Giáo trình: vaccine tế bào lưỡng bội người **1 ml × 5 lần** (ngày 0, 3, 7, 14, 28) tiêm **cơ delta**; phác đồ trong da khác: 8 vị trí ngày 0 – 4 vị trí ngày 7 – 1 vị trí ngày 28 và 91; hoặc WHO: 2 vị trí ngày 0, 3, 7 và 1 vị trí ngày 21, 90. Khi thi theo **slide**." },
        { t: "list", title: "Huyết thanh kháng dại (HTKD) – miễn dịch thụ động [GT]", items: [
          "Nguồn **người** (tốt hơn, hiếm gây bệnh huyết thanh) hoặc **ngựa**.",
          "Liều: ==20 UI/kg (người) – 40 UI/kg (ngựa)==.",
          "Cách tiêm: **một nửa tiêm quanh vết thương**, phần còn lại **tiêm mông**.",
          "Phối hợp **HTKD + vaccine** tạo kháng thể trung hoà ở hầu hết BN, hiệu quả rất cao; **vaccine đơn thuần thất bại nhiều hơn**, nhất là vết cắn sâu, nguy hiểm.",
          "Thêm để hiểu: HTKD trung hoà virus **ngay tại chỗ** trong lúc chờ vaccine tạo kháng thể (cần vài ngày đến 1–2 tuần)."
        ]},
        { t: "list", title: "Phòng bệnh trước phơi nhiễm", items: [
          "Đối tượng: **nhân viên thú y, kiểm lâm, nhân viên phòng thí nghiệm** có virus dại, người thám hiểm hang động, người thường xuyên tiếp xúc động vật → tiêm **vaccine dại tế bào**, tiêm nhắc theo chỉ định.",
          "[GT] Lịch: **3 lần** (tiêm bắp 1 ml hoặc trong da 0,1 ml) ngày **0, 7, 21** (± ngày 28). Kiểm tra hiệu giá kháng thể; nhắc lại khi hiệu giá giảm còn 1/5.",
          "[GT] **Không dùng chloroquin** đồng thời vì cản trở tạo kháng thể.",
          "[GT] Người **đã tiêm phòng trước** nay bị phơi nhiễm: chỉ tiêm **2 mũi ngày 0 và ngày 3**, ==không dùng HTKD==."
        ]}
      ]
    },

    {
      h: "10. Phòng bệnh cộng đồng",
      blocks: [
        { t: "list", items: [
          "**Tuyên truyền, giáo dục sức khoẻ**: bệnh dại, cách phát hiện súc vật dại, cách xử lý sau bị cắn/tiếp xúc; đến cơ sở y tế dự phòng để khám, tư vấn và điều trị dự phòng kịp thời.",
          "==Tiêm vaccine dại cho chó, mèo hằng năm== – ở nước ta phòng dại cộng đồng **chủ yếu là phòng dại cho chó** [GT].",
          "[GT] Chủ nuôi: xích chó, ra đường **đeo rọ mõm, có dây dẫn**; chó hung dữ, thay đổi hành vi, bại liệt → hỏi thú y, nếu cần phải giết.",
          "Người có nguy cơ cao (thú y, kiểm lâm, phòng thí nghiệm) → tiêm phòng trước phơi nhiễm."
        ]}
      ]
    }
  ],

  tam2: [
    { h: "Bản chất bệnh", d: [
      "Viêm não do **Rhabdovirus (ARN)**; lây qua **nước bọt** (cắn, cào, liếm)",
      "==Lên cơn dại → tử vong 100%==",
      "Việt Nam: **chó 96–97%, mèo 3–4%**; chim không mẫn cảm"
    ]},
    { h: "Cơ chế bệnh sinh – chuỗi bắt buộc nhớ", d: [
      "Vết cắn → **tăng sinh ở tế bào cơ** → **dây TK ngoại vi** → tuỷ sống → **não** (sừng Amon, hành não) → **tuyến nước bọt**",
      "Ủ bệnh ngắn khi vết cắn **nhiều, sâu, gần TKTW, giàu mạch** (đầu, mặt, cổ, bàn tay)",
      "Virus tập trung nhiều nhất ở **não**"
    ]},
    { h: "Con số lâm sàng", d: [
      "Ủ bệnh **10 ngày → > 1 năm**, TB **20–60 ngày**; trẻ em cắn mặt **9–12 ngày**",
      "Tiền triệu **1–4 ngày**: **dị cảm, đau, ngứa tại vết cắn**",
      "Thể cuồng chết sau **3–5 ngày**; thể liệt **4–12 ngày**",
      "Chó, mèo thải virus **3–7 ngày trước** triệu chứng (WHO: 10 ngày)"
    ]},
    { h: "Thể cuồng vs thể liệt", d: [
      "Cuồng: **sợ nước, sợ gió, sợ ánh sáng**, co thắt họng, **từng cơn**, tỉnh giữa cơn, sùi bọt mép",
      "Liệt: ít gặp, **đã tiêm vaccine muộn**, **không sợ nước/gió**, **liệt leo Landry**: chi dưới → cơ vòng → chi trên → hành não",
      "Trẻ em: ít co thắt, **có thể không sợ nước**, bình tĩnh → li bì"
    ]},
    { h: "Phân biệt nhanh", d: [
      "Uốn ván: **cứng hàm trước**, co cứng **liên tục**",
      "Hysteria: sợ nước nhưng **không sợ gió**",
      "Ngộ độc rượu: điên **liên tục**, không co thắt họng",
      "Bại liệt: liệt **nhẽo, không đối xứng, gốc chi, không thứ tự**"
    ]},
    { h: "Xét nghiệm", d: [
      "DNT **như viêm não – màng não virus**: trong, protein & BC tăng nhẹ, đường bình thường",
      "Xác định: **IFA mô não / sinh thiết da gáy**, phân lập virus, **RT-PCR**; thể **Negri**"
    ]},
    { h: "Xử trí vết cắn", d: [
      "**Rửa xà phòng 15 phút** → cồn 70°/cồn iốt → đến cơ sở tiêm chủng",
      "**Không khâu** (chỉ khâu khi vết cắn > 5 ngày), không băng kín, không thuốc nam",
      "Vaccine uốn ván ± kháng sinh"
    ]},
    { h: "Chỉ định vaccine / HTKD", d: [
      "**Độ I** (liếm da lành): không điều trị",
      "**Độ II** (xước, liếm da tổn thương/niêm mạc): **vaccine ngay**; con vật khoẻ 10 ngày → **dừng sau ngày 10**, ốm/mất tích/không theo dõi được → **đủ liều**",
      "**Độ III xa TKTW** (cắn chảy máu): vaccine ngay; con vật **có triệu chứng/không theo dõi được → HTKD + vaccine**",
      "**Độ III sâu, nhiều, gần não, đầu chi, sinh dục**: ==HTKD + vaccine ngay dù con vật khoẻ=="
    ]},
    { h: "Vaccine – liều", d: [
      "Verorab: **IM 0,5 ml × 5** ngày **0, 3, 7, 14, 28**",
      "**ID 0,1 ml × 8**: 2 liều ngày 0, 3, 7 + 1 liều ngày 28, 90",
      "HTKD **20 UI/kg (người) / 40 UI/kg (ngựa)**, nửa quanh vết thương, nửa tiêm mông",
      "Đã tiêm phòng trước: **2 mũi ngày 0, 3**, không HTKD"
    ]}
  ],

  the: [
    { q: "Định nghĩa bệnh dại?", a: "Bệnh nhiễm virus cấp tính hệ thần kinh trung ương, từ động vật lây sang người qua chất tiết (thường là nước bọt); khi lên cơn dại tử vong 100%." },
    { q: "Virus dại thuộc họ nào, cấu tạo gì?", a: "Họ Rhabdovirus, cấu tạo ARN." },
    { q: "Virus dại bị diệt bởi gì?", a: "Xà phòng, ether, cồn; 60 °C trong 5 phút; 100 °C trong 1 phút; mất độc lực dưới ánh sáng và chất sát khuẩn 2–5%." },
    { q: "Virus dại sống bao lâu ở nhiệt độ phòng, 4 °C, dưới 0 °C?", a: "Nhiệt độ phòng 1–2 tuần; 4 °C vài tuần–12 tháng; dưới 0 °C 3–4 năm." },
    { q: "Hai chủng virus dại?", a: "Virus dại đường phố (trên động vật bệnh, độc lực mạnh) và virus dại cố định (cố định thời gian ủ bệnh trên thỏ, mất độc lực, Pasteur dùng làm vaccine)." },
    { q: "Ổ chứa virus dại ở Việt Nam?", a: "Chó 96–97%, mèo 3–4%; động vật khác chưa phát hiện." },
    { q: "Ổ chứa dơi ở đâu?", a: "Nam Mỹ, Trung Mỹ, Mexico: dơi hút máu, dơi ăn hoa quả. Mỹ, Canada, châu Âu: dơi ăn sâu bọ." },
    { q: "Lây người sang người có không?", a: "Lý thuyết có thể nhưng thực tế chưa công bố, trừ ghép giác mạc của người chết vì dại." },
    { q: "Thời kỳ lây truyền ở chó mèo?", a: "Thường 3–7 ngày trước khi có dấu hiệu lâm sàng và suốt thời kỳ bệnh; theo WHO trong vòng 10 ngày." },
    { q: "Thời kỳ lây truyền ở dơi, chồn?", a: "Đào thải virus ít nhất 8 ngày trước triệu chứng, có thể tới 18 ngày trước khi chết." },
    { q: "Loài nào không mẫn cảm với bệnh dại?", a: "Loài chim (trừ gây bệnh thí nghiệm)." },
    { q: "Người có miễn dịch tự nhiên với dại không?", a: "Chưa biết miễn dịch tự nhiên ở người; chỉ có miễn dịch sau tiêm vaccine đủ liều." },
    { q: "Đường đi của virus dại trong cơ thể?", a: "Vết thương → tăng sinh ở tế bào cơ → dây thần kinh ngoại vi → tuỷ sống → não (sừng Amon, hành não) → theo dây thần kinh tới tuyến nước bọt, tản khắp hệ thần kinh." },
    { q: "Virus dại tập trung nhiều nhất ở đâu?", a: "Ở não (ngoài ra có trong nước bọt, nước tiểu, dịch não tuỷ)." },
    { q: "Thời gian ủ bệnh phụ thuộc yếu tố nào?", a: "Vị trí, số lượng, tính chất vết cắn và sức đề kháng của người bệnh." },
    { q: "Thời kỳ ủ bệnh dại?", a: "10 ngày đến > 1 năm, trung bình 20–60 ngày; ngắn khi vết cắn nhiều, sâu, gần TKTW, giàu mạch máu (đầu, mặt, cổ, bàn tay)." },
    { q: "Triệu chứng tiền triệu gợi ý dại nhất?", a: "Dị cảm, ngứa, đau, giật cơ tại chỗ hoặc quanh vết cắn." },
    { q: "Hai thể lâm sàng của dại?", a: "Thể hung dữ/co cứng (thể cuồng – kích thích tâm thần vận động) và thể liệt (ít gặp, liệt leo Landry)." },
    { q: "Vì sao có thể liệt? Ở ai?", a: "Thường gặp ở người bị chó dại cắn đã tiêm vaccine nhưng muộn; thường không sợ nước, sợ gió." },
    { q: "Triệu chứng sợ nước do đâu?", a: "Co thắt họng và thanh khí quản: khát không dám uống, nhìn hoặc nghe tiếng nước chảy cũng tăng co thắt, rất đau." },
    { q: "Các kích thích làm tăng co thắt trong dại?", a: "Luồng gió nhẹ (sợ gió), mùi vị, ánh sáng (sợ ánh sáng)." },
    { q: "Đặc điểm diễn biến cơn trong thể cuồng?", a: "Triệu chứng thành từng cơn, ngày càng dày và mạnh; có lúc tỉnh táo giữa các cơn; tử vong TB 3–5 ngày do ngừng hô hấp, ngừng tim." },
    { q: "Thứ tự liệt trong thể liệt (Landry)?", a: "Đau cột sống → liệt chi dưới → rối loạn cơ vòng → liệt chi trên → tổn thương hành não (liệt dây sọ, ngừng hô hấp, tuần hoàn); tử vong 4–12 ngày." },
    { q: "Đặc điểm dại ở trẻ em?", a: "Hay bị cắn vào mặt → ủ bệnh 9–12 ngày; rất ít cơn co thắt nên có thể không sợ nước; bình tĩnh, nôn oẹ, bần thần → li bì → truỵ mạch, tử vong." },
    { q: "Sùi bọt mép trong dại do đâu (GT)?", a: "Tăng tiết nước bọt kết hợp khó nuốt (liệt dây sọ ở giai đoạn rối loạn chức năng cuống não)." },
    { q: "Dịch não tuỷ trong dại?", a: "Như viêm não – màng não do virus: dịch trong, protein tăng nhẹ, bạch cầu tăng nhẹ, đường bình thường." },
    { q: "Công thức máu, nước tiểu trong dại?", a: "BC thường tăng, đa nhân tăng; nước tiểu có protein, bạch cầu." },
    { q: "Xét nghiệm xác định virus dại?", a: "IFA trực tiếp từ mô não hoặc sinh thiết da rìa tóc gáy; phân lập virus trên chuột/nuôi cấy tế bào; phản ứng trung hoà; PCR, RT-PCR." },
    { q: "Thể Negri là gì (GT)?", a: "Thể vùi trong tế bào thần kinh tìm bằng xét nghiệm tế bào học/mô học mô não – Negri mô tả năm 1903." },
    { q: "Phân biệt dại với uốn ván thể sợ nước?", a: "Uốn ván: cứng hàm xuất hiện đầu tiên, sau mới co thắt họng; co cứng liên tục toàn bộ cơ. Dại: nhất thời, từng cơn." },
    { q: "Phân biệt dại với bệnh tưởng (hysteria)?", a: "Hysteria: sợ nước nhưng không sợ gió; dùng an thần thì bớt." },
    { q: "Phân biệt dại thể liệt với bại liệt?", a: "Bại liệt: liệt không thứ tự, nhẽo, không đối xứng, ở gốc chi; không có tiền sử chó cắn." },
    { q: "Các bước xử lý vết cắn?", a: "Rửa ngay bằng nước xà phòng đặc ~15 phút → rửa nước muối → sát khuẩn cồn 70°/cồn iốt → đến cơ sở tiêm chủng; tiêm vaccine uốn ván, kháng sinh nếu cần." },
    { q: "Khi nào được khâu vết thương do chó cắn?", a: "Chỉ khâu khi vết cắn đã quá 5 ngày." },
    { q: "Những điều không được làm sau khi bị chó cắn?", a: "Không dùng thuốc nam, không tự chữa, không nhờ thầy lang; hạn chế làm dập vết thương, không băng kín." },
    { q: "Phân độ I, II, III vết thương do động vật?", a: "Độ I: sờ, cho ăn, liếm trên da lành. Độ II: vết xước, cào, liếm trên da tổn thương, niêm mạc. Độ III: vết cắn/cào chảy máu; nặng nhất khi sâu, nhiều vết, gần TKTW (đầu, mặt, cổ) hoặc vùng nhiều dây thần kinh (đầu chi, sinh dục)." },
    { q: "Độ II, con vật bình thường lúc cắn?", a: "Tiêm vaccine ngay; nếu con vật bình thường suốt 10 ngày thì dừng tiêm sau ngày thứ 10; nếu ốm, có triệu chứng dại, mất tích thì tiêm đủ liều." },
    { q: "Độ III xa TKTW, khi nào cần thêm HTKD?", a: "Khi con vật có triệu chứng dại hoặc không theo dõi được → tiêm HTKD + vaccine ngay." },
    { q: "Độ II, không theo dõi được con vật?", a: "Tiêm vaccine ngay và đủ liều." },
    { q: "Khi nào phải tiêm cả HTKD và vaccine?", a: "Độ III mà con vật có triệu chứng dại/không theo dõi được; hoặc vết cắn sâu, nhiều vết, gần TKTW (đầu, mặt, cổ), vùng nhiều dây thần kinh (đầu chi, sinh dục) dù con vật bình thường – tiêm ngay." },
    { q: "Phác đồ tiêm bắp Verorab?", a: "0,5 ml × 5 liều vào ngày 0, 3, 7, 14, 28." },
    { q: "Phác đồ tiêm trong da Verorab?", a: "0,1 ml × 8 liều: ngày 0, 3, 7 mỗi ngày 2 liều ở 2 vị trí vùng cơ delta; ngày 28 và 90 mỗi ngày 1 liều." },
    { q: "Liều và cách tiêm huyết thanh kháng dại (GT)?", a: "20 UI/kg (nguồn người) hoặc 40 UI/kg (nguồn ngựa); nửa tiêm quanh vết thương, nửa tiêm mông." },
    { q: "Người đã tiêm phòng dại trước nay bị cắn (GT)?", a: "Chỉ tiêm 2 mũi vaccine ngày 0 và ngày 3; không dùng huyết thanh." },
    { q: "Đối tượng cần tiêm phòng dại trước phơi nhiễm?", a: "Nhân viên thú y, kiểm lâm, nhân viên phòng thí nghiệm có virus dại, người thám hiểm hang động, người tiếp xúc thường xuyên với động vật." },
    { q: "Biện pháp phòng dại cộng đồng chủ yếu ở Việt Nam?", a: "Tiêm vaccine dại cho chó, mèo hằng năm; quản lý chó (xích, rọ mõm, dây dẫn); tuyên truyền giáo dục sức khoẻ." }
  ],

  tn: [
    { c: "Hai người bị cùng một con chó dại cắn trong một ngày, cùng không tiêm phòng. Người A bị cắn sâu nhiều vết ở mặt – cổ, phát bệnh sau 15 ngày; người B bị một vết xước nhẹ ở cẳng chân, phát bệnh sau 70 ngày.",
      q: "Cơ chế nào giải thích đúng nhất sự khác biệt thời gian ủ bệnh?",
      o: [
        "Virus đi theo dây thần kinh ngoại vi lên não; vết cắn gần TKTW, nhiều, sâu thì đường đi ngắn và lượng virus lớn",
        "Virus lan theo đường máu lên não; vết cắn ở mặt có nhiều mạch nên virus vào máu nhanh và gây nhiễm virus huyết sớm",
        "Virus lan theo đường bạch huyết về hạch; vết cắn ở cổ gần hạch nên virus nhân lên tại hạch rồi mới lên não",
        "Virus nhân lên trực tiếp tại tuyến nước bọt; vết cắn ở mặt gần tuyến nước bọt nên bệnh khởi phát sớm hơn"
      ], a: 0,
      g: "Virus tăng sinh tại tế bào cơ rồi theo dây thần kinh ngoại vi lên TKTW. Thời gian ủ bệnh phụ thuộc vị trí, số lượng, tính chất vết cắn và sức đề kháng; vết cắn nhiều, sâu, gần TKTW, giàu mạch (đầu, mặt, cổ, bàn tay) → ủ bệnh ngắn." },

    { c: "Nam 30 tuổi bị chó cắn ở bàn tay 40 ngày trước, không tiêm phòng. Hai ngày nay anh sốt nhẹ, mệt mỏi, lo lắng và thấy ngứa, châm chích, giật cơ quanh vết sẹo cũ ở bàn tay.",
      q: "Triệu chứng tại vết sẹo được giải thích như thế nào?",
      o: [
        "Tiền triệu dại: virus nhân lên ở hạch sống lưng dây cảm giác vùng bị cắn gây dị cảm, giật cơ",
        "Nhiễm khuẩn vết sẹo cũ: vi khuẩn từ miệng chó gây viêm mô tế bào và áp xe dưới da ở vùng bàn tay",
        "Uốn ván cục bộ: độc tố uốn ván gây co cứng các cơ quanh vết thương, sắp tiến tới cứng hàm",
        "Phản ứng sẹo lồi: tăng sinh mô xơ quanh vết cắn gây ngứa, không liên quan với virus dại"
      ], a: 0,
      g: "Giai đoạn tiền triệu (1–4 ngày): sốt, mệt, lo lắng; triệu chứng gợi ý giá trị nhất là dị cảm, ngứa, đau, giật cơ tại vết cắn (50–80%), liên quan sự nhân lên của virus ở hạch sống lưng dây cảm giác vùng bị cắn." },

    { c: "Một người bị chó cắn rồi để con chó nhốt theo dõi. Ngày thứ 4 con chó lăn ra chết, xét nghiệm não chó dương tính virus dại; trước khi cắn, con chó hoàn toàn bình thường.",
      q: "Vì sao con chó trông bình thường vẫn truyền được bệnh?",
      o: [
        "Chó dại đã có virus trong nước bọt vài ngày (tới 10 ngày) trước khi có dấu hiệu lâm sàng",
        "Chó dại chỉ truyền bệnh trong lúc lên cơn, nên người này chắc chắn đã bị nhiễm qua đường khác",
        "Chó mang virus dại suốt đời không triệu chứng, nên không bao giờ chết vì bệnh dại cả",
        "Virus dại chỉ có trong máu chó, nên người bị lây khi vết cắn làm chảy máu của chính con chó"
      ], a: 0,
      g: "Ở chó, mèo, virus có trong nước bọt thường 3–7 ngày trước khi có dấu hiệu lâm sàng và suốt thời kỳ bệnh; WHO: trong vòng 10 ngày. Vì vậy theo dõi con vật cắn người 10 ngày (bảng phân độ slide bản mới)." },

    { c: "Nam 45 tuổi được người nhà đưa vào viện: sốt, vã mồ hôi, sùi bọt mép. Khi điều dưỡng đưa cốc nước, anh hoảng hốt, co thắt họng, gạt đi dù rất khát; quạt bật lên anh cũng co giật. Giữa các cơn anh trả lời tỉnh táo.",
      q: "Đặc điểm nào phù hợp nhất với dại thể hung dữ – co cứng?",
      o: [
        "Co thắt họng – thanh quản khi gặp nước, gió; triệu chứng thành từng cơn, tỉnh táo giữa cơn",
        "Cứng hàm xuất hiện đầu tiên, sau đó co cứng toàn thân liên tục, không có lúc nào giãn ra cả",
        "Liệt mềm đi lên từ chi dưới, rối loạn cơ vòng, không sợ nước và không sợ gió khi kích thích",
        "Kích động liên tục không ngừng, không co thắt họng, tiền sử nghiện rượu nhiều năm trước đó"
      ], a: 0,
      g: "Thể hung dữ/co cứng: co thắt họng và thanh khí quản → sợ nước; co thắt tăng với kích thích nhỏ (gió, ánh sáng, mùi); xuất hiện từng cơn, có lúc tỉnh táo giữa cơn; tử vong TB 3–5 ngày. Cứng hàm trước + co cứng liên tục là uốn ván." },

    { c: "Nữ 35 tuổi bị chó dại cắn ở cẳng chân, 2 tuần sau mới đi tiêm vaccine. Ba tuần sau đó chị đau nhiều vùng cột sống, rồi liệt hai chân, bí tiểu, sau đó liệt hai tay; không sợ nước, không sợ gió.",
      q: "Chẩn đoán và tiên lượng phù hợp nhất?",
      o: [
        "Dại thể liệt kiểu Landry, hay gặp khi tiêm vaccine muộn; tổn thương hành não gây tử vong",
        "Dại thể hung dữ, hay gặp khi tiêm vaccine đủ liều; thường tự hồi phục hoàn toàn sau 2–3 tuần liệt",
        "Bại liệt do virus polio, liệt mềm không đối xứng ở gốc chi; không liên quan với chó cắn",
        "Phản ứng sau tiêm vaccine dại tế bào; chỉ cần ngừng vaccine là liệt sẽ tự khỏi hoàn toàn"
      ], a: 0,
      g: "Thể liệt: ít gặp, thường ở người bị chó dại cắn đã tiêm vaccine nhưng muộn; không sợ nước, sợ gió; liệt leo Landry: đau cột sống → liệt chi dưới → rối loạn cơ vòng → liệt chi trên → hành não (liệt dây sọ, ngừng hô hấp, tuần hoàn); tử vong sau 4–12 ngày." },

    { c: "Bé trai 4 tuổi bị chó nhà hàng xóm cắn vào má, gia đình không tiêm phòng. Ngày thứ 11, bé sốt, nôn oẹ, bần thần, buồn bã, kích thích ngắn rồi li bì; không thấy sợ nước.",
      q: "Nhận định đúng nhất?",
      o: [
        "Vẫn nghĩ dại: trẻ bị cắn ở mặt ủ bệnh ngắn 9–12 ngày, ít co thắt nên có thể không sợ nước",
        "Loại trừ dại: dại luôn có sợ nước, và thời gian ủ bệnh không bao giờ ngắn dưới 20 ngày",
        "Loại trừ dại: trẻ em không cảm nhiễm virus dại vì đã có sẵn miễn dịch tự nhiên do mẹ truyền sang",
        "Vẫn nghĩ dại: nhưng trẻ em luôn biểu hiện thể liệt Landry, không bao giờ có kích thích"
      ], a: 0,
      g: "Trẻ hay bị cắn vào mặt nên ủ bệnh thường ngắn (9–12 ngày); rất ít cơn co thắt nên có thể không có dấu hiệu sợ nước; trẻ bình tĩnh, nôn oẹ, bần thần, có thể kích thích ngắn rồi li bì → truỵ mạch, tử vong." },

    { c: "Nam 28 tuổi, 10 ngày trước dẫm phải đinh gỉ; nay há miệng khó, sau đó co thắt họng khi uống nước, cơ toàn thân co cứng liên tục. Không có tiền sử bị chó, mèo cắn.",
      q: "Đặc điểm nào giúp phân biệt bệnh này với dại thể co cứng?",
      o: [
        "Cứng hàm xuất hiện đầu tiên và co cứng liên tục – phù hợp uốn ván thể sợ nước hơn là dại",
        "Sợ nước kèm sợ gió và tỉnh táo giữa các cơn co – phù hợp với dại thể co cứng hơn là uốn ván",
        "Không sốt và dịch não tuỷ có mủ – phù hợp viêm màng não mủ hơn là uốn ván hay bệnh dại",
        "Liệt leo từ chi dưới lên chi trên – phù hợp dại thể liệt Landry hơn là bệnh uốn ván"
      ], a: 0,
      g: "Uốn ván thể sợ nước: dấu hiệu cứng hàm đầu tiên, sau mới co thắt họng; co cứng toàn bộ cơ liên tục, không nhất thời như dại. Dại: từng cơn, sợ nước + sợ gió, có tiền sử bị súc vật cắn." },

    { c: "Nữ 40 tuổi bị chó nhà (đã tiêm phòng, vẫn khoẻ) cắn xước nhẹ. Sau đó chị lo sợ, mất ngủ, cứ thấy ly nước là nghẹn, nhưng ngồi trước quạt vẫn bình thường; uống thuốc an thần thì đỡ nhiều.",
      q: "Chẩn đoán được nghĩ đến nhiều nhất?",
      o: [
        "Bệnh tưởng bị dại (hysteria): sợ nước nhưng không sợ gió, đỡ khi dùng thuốc an thần",
        "Dại thể co cứng: sợ nước điển hình, thuốc an thần làm giảm hẳn các cơn co thắt họng",
        "Dại thể liệt: không sợ gió, chỉ sợ nước nhẹ, tiến triển liệt leo kiểu Landry sau đó",
        "Uốn ván thể sợ nước: sợ nước nhưng không sợ gió, đáp ứng tốt với thuốc an thần"
      ], a: 0,
      g: "Bệnh tưởng bị dại sau khi bị chó thường cắn, ở người lo sợ quá mức: sợ nước nhưng không sợ gió; dùng thuốc an thần có thể bớt; đôi khi phải theo dõi một thời gian mới phân định được." },

    { c: "Bệnh nhân nghi dại, sốt, kích thích, có tiền sử bị chó cắn. Chọc dịch não tuỷ để loại trừ viêm màng não mủ.",
      q: "Kết quả dịch não tuỷ phù hợp với dại là:",
      o: [
        "Dịch trong, protein tăng nhẹ, bạch cầu tăng nhẹ, đường bình thường – như viêm não virus",
        "Dịch đục, protein tăng rất cao, bạch cầu đa nhân tăng nhiều, đường giảm – như viêm mủ",
        "Dịch vàng, protein tăng rất cao, có màng nhện, đường giảm nhẹ – như lao màng não",
        "Dịch hồng, nhiều hồng cầu không đông, protein bình thường – như xuất huyết màng não"
      ], a: 0,
      g: "Slide: dịch não tuỷ trong dại có biểu hiện như viêm não – màng não do virus: dịch trong, tăng nhẹ protein, bạch cầu, đường bình thường." },

    { c: "Bệnh nhân còn sống, nghi dại; bác sĩ muốn khẳng định chẩn đoán mà không cần mô não.",
      q: "Lựa chọn xét nghiệm phù hợp với slide nhất?",
      o: [
        "Miễn dịch huỳnh quang mảnh sinh thiết da rìa tóc gáy, hoặc RT-PCR tìm ARN virus dại",
        "Cấy máu tìm virus dại trên thạch máu, có kết quả dương tính sau 24 giờ nuôi cấy máu",
        "Công thức máu có bạch cầu đa nhân tăng cao là đủ để khẳng định chẩn đoán bệnh dại",
        "Chọc dịch não tuỷ thấy dịch trong, đường bình thường là đủ khẳng định bệnh dại"
      ], a: 0,
      g: "Xác định virus: IFA trực tiếp mô não hoặc phân lập virus; có thể dựa vào miễn dịch huỳnh quang mảnh cắt da đông lạnh lấy từ rìa tóc ở gáy; chẩn đoán huyết thanh (trung hoà); PCR, RT-PCR. BC tăng và DNT kiểu virus chỉ là gợi ý." },

    { c: "Cậu bé 10 tuổi vừa bị chó lạ cắn vào bắp chân, vết thương rách, chảy máu. Mẹ định đắp lá thuốc nam rồi băng chặt lại và hỏi ý kiến bạn.",
      q: "Hướng dẫn sơ cứu đúng là:",
      o: [
        "Rửa liên tục bằng nước và xà phòng khoảng 15 phút, sát khuẩn cồn, không băng kín, đi tiêm ngay",
        "Đắp lá thuốc nam theo kinh nghiệm dân gian, băng ép thật kín, rồi theo dõi tại nhà khoảng 2 tuần",
        "Khâu kín vết thương ngay để cầm máu, rồi chờ xem con chó có chết không mới đi tiêm vaccine",
        "Nặn máu thật nhiều cho chảy ra, đắp tỏi giã nát lên vết cắn, nhờ thầy lang bốc thuốc uống"
      ], a: 0,
      g: "Rửa liên tục vết cắn bằng nước và xà phòng 15 phút → sát khuẩn cồn 70° (cồn iốt) → đến ngay cơ sở tiêm chủng. Hạn chế làm dập, không băng kín; không thuốc nam, không tự chữa, không nhờ thầy lang. Chỉ khâu khi vết cắn đã quá 5 ngày." },

    { c: "Nam 25 tuổi bị chó cắn rách sâu ở cẳng tay 2 giờ trước. Thực tập sinh đề nghị khâu kín ngay vết thương cho thẩm mỹ.",
      q: "Nhận xét đúng theo slide?",
      o: [
        "Không nên khâu ngay; chỉ khâu khi vết cắn đã quá 5 ngày, ưu tiên rửa kỹ và sát khuẩn",
        "Nên khâu kín ngay trong 6 giờ đầu để ngăn virus dại xâm nhập sâu vào trong cơ thể",
        "Nên khâu kín ngay rồi tiêm vaccine, vì khâu càng sớm thì thời gian ủ bệnh sẽ càng dài",
        "Không bao giờ được khâu vết thương do chó cắn, kể cả khi vết cắn đã quá một tháng"
      ], a: 0,
      g: "Xử lý vết thương: rửa ngay thật kỹ bằng nước xà phòng đặc, nước muối, bôi cồn/cồn iốt để giảm lượng virus; chỉ khâu vết thương trong trường hợp vết cắn đã quá 5 ngày; tiêm vaccine uốn ván và chống nhiễm khuẩn nếu cần." },

    { c: "Bà 60 tuổi bị chó nhà liếm lên mu bàn tay, da hoàn toàn lành, không trầy xước. Con chó vẫn khoẻ mạnh.",
      q: "Chỉ định dự phòng theo bảng phân độ trên slide?",
      o: [
        "Độ I – không cần điều trị dự phòng vì da lành, virus không vào qua da nguyên vẹn",
        "Độ II – tiêm vaccine dại ngay và đủ liều vì nước bọt chó luôn chứa virus dại",
        "Độ III – tiêm huyết thanh kháng dại kèm vaccine vì bàn tay là vùng nhiều thần kinh",
        "Độ II – theo dõi con chó 10 ngày, chó vẫn khoẻ thì tiêm huyết thanh kháng dại"
      ], a: 0,
      g: "Độ I: sờ, cho động vật ăn, liếm trên da lành → không điều trị. Virus lây qua da và niêm mạc bị tổn thương (dù rất nhỏ)." },

    { c: "Chị 32 tuổi bị chó nhà cắn xước nhẹ ở mắt cá chân; con chó khoẻ mạnh lúc cắn và được nhốt theo dõi. Ngày thứ 6, con chó bỏ ăn, lấm lét, nằm xó tối rồi cắn cả chủ.",
      q: "Xử trí đúng theo bảng phân độ trên slide (bản mới)?",
      o: [
        "Độ II: lẽ ra tiêm vaccine ngay từ đầu; nay chó có triệu chứng trong 10 ngày nên phải tiêm đủ liều",
        "Không cần làm gì vì con chó khoẻ mạnh lúc cắn, triệu chứng xuất hiện sau đó thì không còn lây",
        "Chỉ tiêm vaccine uốn ván vì vết xước nhẹ xa thần kinh trung ương, hoàn toàn không có nguy cơ dại",
        "Chờ con chó chết hẳn rồi gửi đầu về Viện Pasteur, có kết quả dương tính mới bắt đầu tiêm phòng"
      ], a: 0,
      g: "Độ II (vết xước), con vật bình thường lúc cắn → tiêm vaccine ngay; nếu trong 10 ngày con vật ốm, có triệu chứng dại, mất tích → tiêm đủ liều (khoẻ suốt 10 ngày mới được dừng sau ngày 10). Thay đổi tính nết (lấm lét, nằm xó tối) là dấu hiệu chó dại." },

    { c: "Anh 22 tuổi bị một con chó hoang lạ cắn xước nhẹ ở bắp chân rồi con chó bỏ chạy, không tìm lại được.",
      q: "Chỉ định đúng?",
      o: [
        "Tiêm vaccine dại ngay vì không theo dõi được con vật",
        "Chỉ cần tự theo dõi bản thân 10 ngày, có sốt mới đi tiêm",
        "Không cần tiêm vì vết xước nhẹ và xa thần kinh trung ương",
        "Chỉ tiêm huyết thanh kháng dại, không cần tiêm vaccine dại"
      ], a: 0,
      g: "Độ II (vết xước nhẹ), không theo dõi được con vật → tiêm vaccine ngay và đủ liều. Nếu vết cắn chảy máu (độ III) mà không theo dõi được con vật → HTKD + vaccine. GT: con vật không rõ tung tích, tấn công không bị khiêu khích → coi như có nguy cơ dại." },

    { c: "Bé gái 6 tuổi bị chó cắn nhiều vết sâu ở mặt và đầu. Con chó của nhà, hiện vẫn khoẻ mạnh và được nhốt theo dõi.",
      q: "Xử trí dự phòng đúng nhất?",
      o: [
        "Tiêm huyết thanh kháng dại và vaccine càng sớm càng tốt, dù con chó hiện vẫn khoẻ",
        "Theo dõi con chó 10 ngày, chỉ tiêm vaccine khi con chó bắt đầu xuất hiện triệu chứng dại",
        "Chỉ tiêm vaccine dại vì con chó vẫn khoẻ, không cần huyết thanh kháng dại kèm theo",
        "Không cần tiêm phòng vì chó nhà luôn an toàn, chỉ cần khâu kín vết thương ở mặt"
      ], a: 0,
      g: "Độ III nặng: vết cắn sâu, nhiều vết, gần TKTW (đầu, mặt, cổ) → tiêm HTKD và vaccine ngay dù con vật bình thường. Vết cắn ở mặt – đầu cho thời gian ủ bệnh ngắn (trẻ em 9–12 ngày) nên không thể chờ theo dõi." },

    { c: "Bác sĩ giải thích cho gia đình bệnh nhi bị cắn sâu ở mặt vì sao phải tiêm thêm huyết thanh kháng dại quanh vết thương, ngoài vaccine.",
      q: "Lời giải thích đúng về cơ chế là:",
      o: [
        "Huyết thanh trung hoà virus ngay tại vết thương trong lúc vaccine cần thời gian tạo kháng thể",
        "Huyết thanh tiêu diệt virus đã lên tới não, còn vaccine chỉ có tác dụng phòng cho lần bị cắn sau",
        "Huyết thanh kích thích tế bào cơ tự tạo kháng thể, thay thế hoàn toàn được các mũi vaccine",
        "Huyết thanh làm co mạch quanh vết thương nên virus không vào được máu để lan lên não bộ"
      ], a: 0,
      g: "GT: HTKD là miễn dịch thụ động; một nửa tiêm quanh vết thương, nửa còn lại tiêm mông. Phối hợp vaccine + HTKD tạo kháng thể trung hoà ở hầu hết BN; vaccine đơn thuần thất bại nhiều hơn khi vết cắn sâu, nguy hiểm. Khi virus đã tới não (lên cơn) thì không cứu được." },

    { c: "Nam 60 kg bị chó dại cắn sâu ở bàn tay, có chỉ định huyết thanh kháng dại nguồn gốc người.",
      q: "Liều và cách dùng theo giáo trình?",
      o: [
        "1200 UI: một nửa tiêm quanh vết thương, nửa còn lại tiêm bắp vùng mông",
        "2400 UI: tiêm toàn bộ vào tĩnh mạch chậm trong 30 phút, không tiêm tại chỗ",
        "1200 UI: tiêm toàn bộ vào cơ delta cùng vị trí với mũi vaccine dại đầu tiên",
        "600 UI: một nửa uống, một nửa nhỏ trực tiếp lên vết thương sau khi rửa sạch"
      ], a: 0,
      g: "HTKD nguồn người 20 UI/kg (60 kg → 1200 UI); nguồn ngựa 40 UI/kg. Chia hai phần: một nửa tiêm trực tiếp quanh vết thương, phần còn lại tiêm mông." },

    { c: "Bệnh nhân chưa từng tiêm phòng dại, có chỉ định vaccine Verorab theo phác đồ tiêm bắp.",
      q: "Lịch tiêm đúng theo slide?",
      o: [
        "0,5 ml × 5 liều vào các ngày 0, 3, 7, 14 và 28",
        "0,5 ml × 3 liều vào các ngày 0, 7 và 21 rồi dừng",
        "1 ml × 5 liều vào các ngày 0, 7, 14, 21 và 90",
        "0,1 ml × 8 liều vào các ngày 0, 3, 7, 28 và 90"
      ], a: 0,
      g: "Phác đồ tiêm bắp: 0,5 ml × 5 liều ngày 0, 3, 7, 14, 28. Phác đồ trong da: 0,1 ml × 8 liều (2 liều ngày 0, 3, 7; 1 liều ngày 28 và 90). Ngày 0, 7, 21 là lịch tiêm phòng trước phơi nhiễm (GT)." },

    { c: "Trạm y tế thiếu vaccine nên dùng phác đồ tiêm trong da Verorab để tiết kiệm cho bệnh nhân bị chó cắn.",
      q: "Cách tiêm đúng theo slide?",
      o: [
        "0,1 ml/liều; ngày 0, 3, 7 tiêm 2 liều ở 2 vị trí cơ delta; ngày 28 và 90 tiêm 1 liều",
        "0,5 ml/liều; ngày 0, 3, 7 tiêm 1 liều ở cơ delta; ngày 14 và 28 tiêm thêm 2 liều",
        "0,1 ml/liều; ngày 0 tiêm 8 liều cùng lúc ở 8 vị trí, không cần tiêm thêm ngày khác",
        "0,2 ml/liều; ngày 0, 7, 21 tiêm 2 liều ở mông; ngày 90 tiêm nhắc thêm 1 liều nữa"
      ], a: 0,
      g: "Slide: phác đồ tiêm trong da liều đơn 0,1 ml × 8 liều: ngày 0, 3, 7 mỗi ngày 2 liều vào 2 vị trí khác nhau vùng cơ delta; tiêm tiếp ngày 28 và 90 kể từ mũi đầu, mỗi ngày 1 liều vào cơ delta." },

    { c: "Bác sĩ thú y đã tiêm phòng dại đầy đủ trước phơi nhiễm 1 năm trước. Nay anh bị một con chó nghi dại cắn ở tay.",
      q: "Xử trí dự phòng phù hợp theo giáo trình?",
      o: [
        "Tiêm lại 2 mũi vaccine vào ngày 0 và ngày 3, không cần dùng huyết thanh kháng dại",
        "Tiêm đủ 5 mũi vaccine như người chưa tiêm phòng, kèm huyết thanh kháng dại ngay",
        "Không cần tiêm gì thêm vì người đã tiêm phòng trước có miễn dịch bảo vệ suốt đời",
        "Chỉ tiêm huyết thanh kháng dại liều gấp đôi, không cần tiêm thêm mũi vaccine nào"
      ], a: 0,
      g: "GT: với người đã được tiêm phòng khi có nguy cơ nhiễm virus dại, chỉ cần tiêm lại hai mũi vaccine vào ngày đầu tiên và ngày thứ ba; kháng huyết thanh không dùng trong trường hợp này." },

    { c: "Một nhân viên phòng thí nghiệm nuôi cấy virus dại hỏi về tiêm phòng. Anh đang dùng chloroquin dự phòng sốt rét để chuẩn bị đi công tác.",
      q: "Tư vấn đúng?",
      o: [
        "Thuộc nhóm cần tiêm phòng trước phơi nhiễm; tránh dùng chloroquin cùng lúc vì giảm tạo kháng thể",
        "Không cần tiêm phòng trước vì chỉ người bị chó cắn mới cần tiêm vaccine dại, dùng chloroquin bình thường",
        "Thuộc nhóm cần tiêm phòng; nên dùng chloroquin cùng vaccine để tăng hiệu giá kháng thể trung hoà",
        "Chỉ cần tiêm huyết thanh kháng dại định kỳ mỗi năm, vì vaccine không hiệu quả ở người làm xét nghiệm"
      ], a: 0,
      g: "Người có nguy cơ (thú y, kiểm lâm, phòng thí nghiệm virus dại…) cần gây miễn dịch bằng vaccine dại tế bào và tiêm nhắc theo chỉ định. GT: không nên dùng chloroquin đồng thời với vaccine vì ngăn cản đáp ứng tạo kháng thể." },

    { c: "Một gia đình nuôi chó ở vùng nông thôn hỏi cán bộ y tế xã về biện pháp phòng bệnh dại cho cộng đồng hiệu quả nhất ở Việt Nam.",
      q: "Biện pháp được ưu tiên là:",
      o: [
        "Tiêm vaccine dại cho chó, mèo hằng năm; xích chó, đeo rọ mõm, có dây dẫn khi ra đường",
        "Tiêm vaccine dại cho toàn bộ người dân trong xã hằng năm, không cần quản lý đàn chó",
        "Tiêu diệt toàn bộ dơi trong khu vực vì dơi là ổ chứa chủ yếu của virus dại ở Việt Nam",
        "Tiêm vaccine dại cho gia cầm vì chim là loài cảm nhiễm cao và truyền bệnh cho người"
      ], a: 0,
      g: "Ở Việt Nam chó là ổ chứa chủ yếu (96–97%), mèo 3–4% → phòng dại cộng đồng chủ yếu là phòng dại cho chó: tiêm vaccine hằng năm, quản lý chó (xích, rọ mõm, dây dẫn), tuyên truyền. Chim không mẫn cảm với bệnh dại." },

    { c: "Một người sau khi được ghép giác mạc vài tuần thì xuất hiện sốt, kích thích, sợ nước và tử vong. Người hiến giác mạc trước đó chết vì một bệnh viêm não chưa rõ nguyên nhân.",
      q: "Nhận định dịch tễ nào đúng?",
      o: [
        "Dại lây người – người chưa được ghi nhận, trừ trường hợp ghép giác mạc từ người chết vì dại",
        "Dại lây người – người rất phổ biến qua giọt bắn, nên mọi người tiếp xúc đều phải cách ly",
        "Dại không thể lây qua mô ghép vì virus dại chết ngay khi rời khỏi cơ thể người bệnh dại",
        "Dại chỉ lây qua đường hô hấp, nên người nhận chắc chắn đã hít phải khí dung chứa virus"
      ], a: 0,
      g: "Slide: về lý thuyết người → người có thể xảy ra khi nước dãi người bệnh có virus, nhưng thực tế chưa có tài liệu công bố, trừ trường hợp cấy ghép giác mạc của người chết vì bệnh dại sang người được ghép." },

    { c: "Đồ dùng (khăn, cốc) dính nước bọt của một bệnh nhân dại để ở nhiệt độ phòng 5 ngày. Người nhà có vết xước tay định dùng lại mà không giặt.",
      q: "Lời khuyên đúng dựa trên đặc điểm virus?",
      o: [
        "Nguy hiểm: virus sống được 1–2 tuần ở nhiệt độ phòng; giặt bằng xà phòng hoặc đun sôi trước",
        "An toàn: virus dại chết ngay sau vài phút khi ra ngoài cơ thể ở nhiệt độ phòng bình thường",
        "An toàn: virus dại chỉ tồn tại trong máu, không bao giờ có trong nước bọt của người bệnh",
        "Nguy hiểm: virus chịu nhiệt rất tốt, cần hấp ở 121 °C trong 60 phút mới bất hoạt được"
      ], a: 0,
      g: "Virus sức đề kháng kém với xà phòng, cồn, 60 °C/5 phút, 100 °C/1 phút; nhưng ở nhiệt độ phòng sống 1–2 tuần → đồ vật dính nước bọt chó dại, người bị dại được coi là nguy hiểm." },
    { c: "Anh 35 tuổi bị chó lạ cắn một vết chảy máu ở cẳng chân, con chó chạy mất không tìm được. Vết thương đã được rửa xà phòng 15 phút và sát khuẩn.",
      q: "Chỉ định dự phòng đúng theo bảng phân độ (slide bản mới)?",
      o: [
        "Độ III xa TKTW, không theo dõi được con vật: tiêm HTKD và vaccine ngay",
        "Độ II, không theo dõi được con vật: chỉ tiêm vaccine dại ngay và đủ liều",
        "Độ I vì vết thương xa não: không cần tiêm, chỉ cần theo dõi bản thân",
        "Độ III: tiêm vaccine ngay rồi dừng sau ngày thứ 10 nếu anh vẫn khoẻ"
      ], a: 0,
      g: "Vết cắn/cào chảy máu = độ III. Ở vùng xa TKTW: con vật có triệu chứng dại hoặc không theo dõi được → tiêm huyết thanh kháng dại và vaccine ngay. Dừng sau ngày 10 chỉ áp dụng khi con vật được theo dõi và vẫn bình thường suốt 10 ngày." }
  ]
});
