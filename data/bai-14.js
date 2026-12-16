/* ============================================================
   BÀI 14 – BỆNH LỴ AMIP (giáo trình: Bài 15)
   Nguồn chính: tài liệu bài giảng bộ môn (20 trang, cập nhật CDC/IDSA)
   Bổ sung: Giáo trình Truyền nhiễm ĐH KTYD Đà Nẵng 2020, tr. 97–100
   [GT] = ý lấy từ giáo trình · [!] = bài giảng và giáo trình khác nhau
   ============================================================ */
addLesson({
  id: "bai-14",
  so: 14,
  ten: "Bệnh lỵ amip",
  nguon: "Bài giảng (20 trang) + Giáo trình tr. 97–100",
  mucTieu: [
    "Trình bày được nguyên nhân, đường lây của bệnh lỵ amip.",
    "Phân tích được triệu chứng lâm sàng, cận lâm sàng của bệnh lỵ amip.",
    "Phân tích được chẩn đoán, điều trị và hướng dẫn được cách phòng bệnh lỵ amip."
  ],

  phan: [
    {
      h: "1. Đại cương",
      blocks: [
        { t: "list", items: [
          "Bệnh do **Entamoeba histolytica** gây ra.",
          { x: "Nhiễm ký sinh trùng có thể:", sub: [
            "**Không triệu chứng** (GT: ==khoảng 90%== người nhiễm)",
            "**Viêm đại tràng xâm lấn** (hội chứng lỵ)",
            "**Tổn thương ngoài ruột** – ==áp xe gan là thường gặp nhất== (GT: còn áp xe phổi, não…)"
          ]},
          "**Hội chứng lỵ**: đau quặn bụng, mót rặn, đi ngoài nhiều lần, phân ít có nhầy và máu.",
          "==Không phải mọi nhiễm amip đều có hội chứng lỵ; hội chứng lỵ cũng không đồng nghĩa nhiễm amip== → **xác định căn nguyên quyết định điều trị**.",
          "[GT] Tổn thương đặc trưng là **loét niêm mạc đại tràng**; bệnh có xu hướng **kéo dài, mạn tính** nếu không điều trị tích cực."
        ]},
        { t: "note", kind: "tip", text: "Yêu cầu thực hành: khai thác phơi nhiễm – đánh giá mức độ nặng – chọn xét nghiệm phân – phân biệt amip với nhiễm khuẩn và bệnh viêm ruột – ==giải thích vì sao phải điều trị HAI GIAI ĐOẠN==." },
        { t: "timeline", title: "Lịch sử [GT]", items: [
          { k: "1875", v: "**Lesch** phát hiện amip trong phân BN lỵ (Petersburg)." },
          { k: "1883", v: "**Koch** thấy amip ở vết loét đại tràng và thành ổ áp xe gan." },
          { k: "1891", v: "Councilman và Lafleur đặt tên “bệnh lỵ amip”." },
          { k: "1903", v: "**Schaudinn** đặt tên **Entamoeba histolytica**." },
          { k: "1912", v: "Bắt đầu dùng **emetin** điều trị." }
        ]}
      ]
    },

    {
      h: "2. Tác nhân gây bệnh",
      blocks: [
        { t: "table", title: "Hai dạng của E. histolytica", head: ["", "Thể hoạt động (trophozoite)", "Bào nang (kén)"], rows: [
          ["Đặc điểm", "Di chuyển bằng **chân giả**, sinh sản **phân đôi**, ==có khả năng xâm nhập mô==", "Trưởng thành có ==4 nhân==, có **vách bảo vệ**"],
          ["Sức sống", "**Dễ bị phá huỷ ngoài cơ thể**", "Tồn tại trong **môi trường ẩm, nước nhiễm phân** (GT: 17–20 °C hàng tháng; 45 °C chết sau 30 phút; 85 °C vài giây; Crezyl 1/250 diệt trong 5–15 phút)"],
          ["Gặp ở", "**Phân lỏng**", "**Phân thành khuôn**"],
          ["Vai trò", "**Gây bệnh** (xâm lấn)", "==Dạng lây nhiễm chủ yếu=="]
        ]},
        { t: "list", title: "Ba thể theo giáo trình [GT]", items: [
          "**Thể hoạt động lớn** (forma magna): ở chỗ nhầy máu trong phân, ==bào tương có nhiều hồng cầu== (thể ăn hồng cầu).",
          "**Thể hoạt động nhỏ** (forma minuta): sống trong lòng đại tràng, **không có hồng cầu**.",
          "**Thể kén** (forma cystica): tạo thành từ thể hoạt động nhỏ, **đóng vai trò lây bệnh**."
        ]},
        { t: "list", title: "Ý nghĩa định loài", items: [
          "**E. dispar** và **E. moshkovskii** có ==hình thái giống E. histolytica== → **soi kính hiển vi thông thường không phân biệt đáng tin cậy**.",
          "**E. dispar không cần điều trị đặc hiệu**; ý nghĩa gây bệnh của E. moshkovskii chưa rõ.",
          "**Thể hoạt động chứa hồng cầu** gợi ý mạnh E. histolytica xâm lấn nhưng **không phải tiêu chuẩn duy nhất**; không thấy hồng cầu **không loại trừ** bệnh.",
          "==Phiếu ghi “bào nang Entamoeba spp.” → cần định loài trước khi kết luận lỵ amip=="
        ]}
      ]
    },

    {
      h: "3. Dịch tễ và đường lây",
      blocks: [
        { t: "list", items: [
          "**Nguồn lây**: ==người nhiễm thải bào nang qua phân, kể cả người không triệu chứng== (GT: người bệnh cấp, mạn và người lành mang trùng thải kén).",
          "**Đường lây phân – miệng**: nước uống, **rau sống**, thức ăn, bàn tay, tiếp xúc tình dục có phơi nhiễm phân.",
          "Gặp nhiều ở khu vực **thiếu nước sạch**, xử lý chất thải kém; du lịch/cư trú vùng lưu hành, sống tập trung.",
          "Bệnh có thể xuất hiện ==sau khi rời vùng lưu hành nhiều tuần hoặc lâu hơn==."
        ]},
        { t: "flow", title: "Chuỗi lây truyền", steps: [
          { h: "Người nhiễm thải bào nang" },
          { h: "Ô nhiễm nước, thức ăn, bàn tay" },
          { h: "Nuốt bào nang" },
          { h: "Nhiễm ở đại tràng" }
        ]},
        { t: "list", title: "Khai thác bệnh sử", items: [
          "Nguồn nước, **ăn rau sống**, đi lại, người cùng nhà tiêu chảy, nghề chế biến thực phẩm.",
          "==Tiền sử dùng corticosteroid==, suy giảm miễn dịch.",
          "Tiếp xúc tình dục – hỏi **kín đáo, không phán xét**.",
          "Không có yếu tố dịch tễ **không loại trừ** bệnh; dịch tễ chỉ thay đổi **xác suất trước xét nghiệm**."
        ]},
        { t: "note", kind: "gt", text: "[GT] Miễn dịch: hình thành miễn dịch tại chỗ (thành ruột) và toàn thân nhưng **không bảo vệ chắc chắn** khi tái nhiễm. Chỉ ~**10%** người nhiễm có biểu hiện bệnh." }
      ]
    },

    {
      h: "4. Chu kỳ và cơ chế bệnh sinh",
      blocks: [
        { t: "flow", title: "TỪ BÀO NANG → LOÉT ĐẠI TRÀNG → ÁP XE GAN", steps: [
          { h: "Nuốt bào nang trưởng thành (4 nhân)" },
          { h: "Thoát nang ở RUỘT NON" },
          { h: "Thể hoạt động xuống ĐẠI TRÀNG, sinh sản", d: ["Tiếp tục **tạo bào nang** (thải ra phân → lây) **hoặc** xâm nhập niêm mạc"] },
          { h: "BÁM: lectin Gal/GalNAc gắn vào tế bào biểu mô" },
          { h: "PHÁ HUỶ: protease cysteine, amoebapore, cơ chế gây chết tế bào", d: ["→ phá vỡ hàng rào niêm mạc", "→ viêm + tổn thương mạch máu → **nhầy, máu** trong phân"] },
          { h: "LOÉT HÌNH “CỔ CHAI”", d: ["Ổ loét **lan rộng dưới niêm mạc**, miệng loét **hẹp**", "Hay ở **manh tràng, đại tràng lên** (→ đau **hố chậu phải**); trực tràng và đoạn khác cũng có thể bị"] },
          { h: "LAN NGOÀI RUỘT: theo TĨNH MẠCH CỬA → GAN", d: ["Hoại tử nhu mô → **áp xe gan**", "Có thể lan trực tiếp **qua cơ hoành** (phổi, màng phổi) hoặc hiếm hơn tới cơ quan khác"] }
        ]},
        { t: "note", kind: "key", text: "Cơ chế giải thích ==2 mục tiêu điều trị==: ① **diệt thể xâm lấn tại mô** (đại tràng, gan) bằng thuốc tác dụng tại mô; ② **loại bỏ ký sinh trùng còn trong lòng ruột** (thể hoạt động nhỏ, bào nang) bằng thuốc lòng ruột → giảm tái phát và lây truyền." }
      ]
    },

    {
      h: "5. Lâm sàng – viêm đại tràng amip",
      blocks: [
        { t: "list", items: [
          "Khởi phát ==thường từ từ trong nhiều ngày đến vài tuần== (GT: nung bệnh 1–2 tuần đến 3 tháng).",
          "Đau quặn bụng, tiêu chảy, **phân nhầy máu**, mót rặn.",
          "==Sốt nhẹ hoặc không sốt==; sốt cao **không loại trừ** amip, nhất là bệnh nặng.",
          "Đau khu trú **hố chậu phải**, dọc khung đại tràng hoặc lan toả.",
          "Số lần tăng nhưng lượng phân ít khi tổn thương trực tràng; một số BN **tiêu chảy nước trước khi có máu**.",
          "Khám: mạch, HA, nhiệt độ, tri giác, mất nước, nước tiểu; bụng: điểm đau, chướng, phản ứng thành bụng, **gan to, đau hạ sườn phải**."
        ]},
        { t: "list", title: "Lỵ amip cấp theo giáo trình [GT]", items: [
          "**Nhiễm trùng nhiễm độc không rõ**: không sốt hoặc sốt rất nhẹ, BC không tăng.",
          { x: "**Hội chứng lỵ – 3 triệu chứng**:", sub: [
            "**Đau quặn từng cơn hố chậu phải** (vùng hồi manh tràng); kéo dài → đau cả 2 hố chậu",
            "**Mót rặn và ==đi ngoài “giả”==** (rất mót nhưng không có phân); kéo dài → trĩ, sa niêm mạc trực tràng",
            "Đi ngoài **4–10 lần/ngày**; phân lúc đầu lỏng có bã, sau chỉ còn ==nhầy trong như nhựa chuối và máu, nhầy và máu riêng rẽ=="
          ]},
          "Lỵ cấp kéo dài **4–6 tuần**; không điều trị đặc hiệu → **mạn tính** (từng đợt tái phát hoặc liên tục), có thể **tới 10 năm**."
        ]},
        { t: "list", title: "Thể kéo dài", items: [
          "Tiêu chảy tái diễn, đau bụng, **sụt cân, thiếu máu** → dễ giống ==viêm loét đại tràng, Crohn==.",
          "**U amip (ameboma)**: tổn thương viêm dạng khối, có thể **hẹp, tắc ruột**, **nhầm ung thư** (GT: hay ở manh tràng, đại tràng lên; ==giảm nhanh khi điều trị đặc hiệu==)."
        ]},
        { t: "note", kind: "warn", text: "Không dùng **mức độ sốt** hay **số lần đi ngoài** làm tiêu chuẩn **duy nhất** để phân biệt amip với Shigella (bài giảng). Các đặc điểm kinh điển của GT (hố chậu phải, đi ngoài giả, nhầy nhựa chuối) chỉ **gợi ý**." }
      ]
    },

    {
      h: "6. Thể nặng và biến chứng tại ruột",
      blocks: [
        { t: "list", items: [
          "**Viêm đại tràng amip tối cấp**: sốt, đau bụng dữ dội, chướng bụng, xuất huyết, nhiễm độc, **sốc**.",
          "==Nguy cơ tăng khi BN dùng corticosteroid mà chưa nhận diện amip==."
        ]},
        { t: "table", title: "Biến chứng tại ruột", head: ["Biến chứng", "Đặc điểm"], rows: [
          ["**Thủng đại tràng → viêm phúc mạc**", "GT: nguy hiểm, **khó chẩn đoán** vì diễn ra **từ từ, không điển hình**; khu trú hố chậu phải dễ **nhầm thủng ruột thừa**"],
          ["**Phình đại tràng nhiễm độc**", "Chướng bụng kèm độc tính toàn thân"],
          ["**Xuất huyết tiêu hoá**", "Thiếu máu, mất ổn định huyết động (GT: chỉ ~0,5%)"],
          ["**U amip**", "Hẹp, **tắc ruột**"],
          ["Khác [GT]", "Polip đại tràng, **sa niêm mạc trực tràng** (mạn tái phát), **viêm ruột thừa do amip** (hiếm, tử vong cao)"]
        ]},
        { t: "list", title: "Xử trí ban đầu thể nặng", items: [
          "**ABCDE**, đường truyền; CTM, điện giải, chức năng thận, **lactate** khi nghi sốc.",
          "Bù **dịch tinh thể đẳng trương** theo đáp ứng; theo dõi huyết động, nước tiểu.",
          "**Hội chẩn ngoại khoa sớm** nếu có dấu hiệu phúc mạc hoặc nghi thủng.",
          "==Không nội soi toàn bộ đại tràng== khi nghi phình đại tràng nhiễm độc hoặc thủng.",
          "==Không dùng thuốc giảm nhu động== trong tiêu chảy máu hoặc viêm đại tràng nặng.",
          "**Kháng amip toàn thân kịp thời**; thêm kháng sinh phổ phù hợp nếu nghi nhiễm khuẩn thứ phát/thủng."
        ]}
      ]
    },

    {
      h: "7. Áp xe gan amip",
      blocks: [
        { t: "list", items: [
          "Có thể xuất hiện ==không có tiền sử lỵ rõ==.",
          "**Sốt, đau hạ sườn phải, gan đau**, mệt mỏi, chán ăn; đau **lan lên vai phải** (kích thích cơ hoành).",
          "**Vàng da không thường gặp** trong thể không biến chứng."
        ]},
        { t: "table", title: "Cận lâm sàng áp xe gan", head: ["Xét nghiệm", "Ý nghĩa"], rows: [
          ["CTM, phosphatase kiềm, chỉ số viêm", "Có thể **tăng bạch cầu**, ALP, CRP tăng"],
          ["**Siêu âm**", "==Phương tiện ban đầu==; tổn thương thường **đơn độc ở thuỳ phải** (không phải luôn luôn)"],
          ["**CT**", "Đánh giá vị trí, kích thước, biến chứng"],
          ["**Huyết thanh học E. histolytica**", "Hỗ trợ chẩn đoán, **đặc biệt bệnh ngoài ruột**; dương tính có thể do **nhiễm cũ**; âm tính sớm có thể cần **làm lại**"],
          ["**Xét nghiệm phân**", "==Âm tính KHÔNG loại trừ áp xe gan=="]
        ]},
        { t: "list", title: "Biến chứng và lưu ý", items: [
          "**Vỡ vào phúc mạc, màng phổi, màng tim** – đe doạ tính mạng.",
          "==Áp xe thuỳ trái gần màng tim== → đánh giá nguy cơ vỡ đặc biệt cẩn thận.",
          "**Hình ảnh học không đủ** để phân biệt chắc chắn áp xe amip với áp xe sinh mủ do vi khuẩn."
        ]}
      ]
    },

    {
      h: "8. Cận lâm sàng",
      blocks: [
        { t: "table", title: "Xét nghiệm phân", head: ["Xét nghiệm", "Ý nghĩa – lưu ý"], rows: [
          ["**Lấy mẫu**", "**Trước điều trị** (nếu không chậm cấp cứu); phân lỏng tìm thể hoạt động phải **chuyển nhanh**; mẫu PCR/kháng nguyên bảo quản theo bộ xét nghiệm"],
          ["**Soi phân**", "Thấy **bào nang** hoặc **thể hoạt động**; độ nhạy phụ thuộc mẫu, vận chuyển, người đọc; nghi ngờ cao → ==3 mẫu ở các ngày khác nhau==; ==không định loài đáng tin cậy==. GT: soi phân tươi thấy **thể amip ăn hồng cầu**"],
          ["**Kháng nguyên, PCR**", "==Ưu tiên xét nghiệm đặc hiệu E. histolytica==; kiểm tra test kháng nguyên có phân biệt loài không; **PCR định loài tốt**"],
          ["**Diễn giải**", "Đặc hiệu (+) + viêm đại tràng phù hợp → hỗ trợ mạnh; (+) ở người **không triệu chứng** → **nhiễm lòng ruột**; bệnh cảnh không tương xứng → tìm đồng nhiễm/nguyên nhân khác"]
        ]},
        { t: "list", title: "Xét nghiệm máu, nội soi, huyết thanh", items: [
          "CTM: thiếu máu, viêm; **CRP** đánh giá mức độ viêm nhưng **không xác định căn nguyên**; điện giải, ure, creatinin.",
          "==Tăng bạch cầu ái toan KHÔNG phải dấu hiệu điển hình== của nhiễm amip.",
          "**Nội soi + sinh thiết**: khi xét nghiệm phân chưa xác định hoặc cần phân biệt viêm ruột, ung thư; thấy ==ổ loét rời rạc, niêm mạc giữa các ổ tương đối bảo tồn==; **sinh thiết bờ ổ loét** tìm thể hoạt động (nhuộm **PAS**).",
          "**Không nội soi thường quy** khi đã rõ chẩn đoán; **tránh nội soi** khi nguy cơ thủng hoặc tối cấp.",
          "**Huyết thanh học**: giá trị ==hơn trong áp xe gan== so với nhiễm lòng ruột; vùng lưu hành KT (+) **không nhất thiết** là bệnh đang hoạt động."
        ]},
        { t: "note", kind: "tip", text: "Mỗi xét nghiệm phải trả lời một câu hỏi: **xác định căn nguyên – đánh giá mức độ nặng – hay phát hiện biến chứng?**" }
      ]
    },

    {
      h: "9. Chẩn đoán",
      blocks: [
        { t: "list", title: "Chẩn đoán xác định", items: [
          "**Viêm đại tràng amip** = bệnh cảnh phù hợp + ==bằng chứng E. histolytica đặc hiệu trong phân== **hoặc** bằng chứng **xâm lấn mô**.",
          "Chưa có xét nghiệm đặc hiệu → ghi nhận mức độ chắc chắn, cân nhắc nguyên nhân khác.",
          "**Áp xe gan**: sốt + đau hạ sườn phải + hình ảnh tổn thương gan + huyết thanh học hoặc bằng chứng vi sinh; **cấy máu** nếu nghi áp xe sinh mủ; **chọc hút không bắt buộc** mọi trường hợp.",
          "==Không dùng đáp ứng với metronidazole làm bằng chứng xác định duy nhất== (thuốc cũng diệt vi khuẩn kỵ khí).",
          "[GT] Căn cứ: lâm sàng (hội chứng lỵ, nhiễm trùng nhiễm độc không rõ) + dịch tễ (tiếp xúc người bệnh, cùng bếp ăn, vùng lưu hành) + xét nghiệm (soi phân tươi thấy amip ăn hồng cầu)."
        ]},
        { t: "flow", title: "Tiếp cận thực hành – 5 bước", steps: [
          { h: "Xác định hội chứng tiêu chảy viêm, đánh giá cấp cứu" },
          { h: "Khai thác dịch tễ, thời gian diễn biến, thuốc đã dùng" },
          { h: "Xét nghiệm phân tìm amip đặc hiệu + tác nhân vi khuẩn" },
          { h: "Đánh giá biến chứng: xét nghiệm máu, hình ảnh khi cần" },
          { h: "Tổng hợp dữ kiện, điều trị theo mức độ nặng" }
        ]},
        { t: "table", title: "Chẩn đoán phân biệt", head: ["Bệnh", "Điểm gợi ý"], rows: [
          ["**Lỵ trực khuẩn**", "Khởi phát **cấp**, sốt, đau quặn, mót rặn rõ; cấy phân + KSĐ; ==chồng lấp đáng kể với amip==. GT: nhiễm độc rõ, đau dọc khung đại tràng (xích ma, trực tràng), nhầy **đục, máu lẫn lộn**, nước rửa thịt"],
          ["**STEC**", "Đau bụng nhiều, tiêu chảy máu, **ít sốt**; XN độc tố Shiga; **tránh kháng sinh** khi nghi STEC nguy cơ cao (HUS)"],
          ["**Campylobacter, Salmonella**", "Xét nghiệm vi sinh phù hợp"],
          ["**Viêm loét đại tràng, Crohn**", "Tiêu chảy máu kéo dài, sụt cân, biểu hiện ngoài ruột; nội soi, mô bệnh học; ==không khởi trị corticosteroid khi chưa đánh giá nguy cơ amip=="],
          ["**Thiếu máu cục bộ đại tràng**", "Đau **đột ngột**, có yếu tố nguy cơ mạch máu"],
          ["**Ung thư đại trực tràng**", "Thiếu máu, thay đổi thói quen đại tiện kéo dài, sụt cân"]
        ]}
      ]
    },

    {
      h: "10. Điều trị",
      blocks: [
        { t: "flow", title: "ĐIỀU TRỊ HAI GIAI ĐOẠN (bệnh xâm lấn)", steps: [
          { h: "GĐ 1 – THUỐC TÁC DỤNG TẠI MÔ", d: [
            "**Metronidazole** hoặc **tinidazole** (chọn **một**, không phối hợp thường quy)",
            "Cải thiện tổn thương đại tràng hoặc gan",
            "==Nhưng KHÔNG bảo đảm loại bỏ bào nang trong lòng ruột=="
          ]},
          { h: "GĐ 2 – THUỐC TÁC DỤNG TRONG LÒNG RUỘT", d: [
            "**Paromomycin** (thay thế: iodoquinol, diloxanide furoate)",
            "Loại bỏ ký sinh trùng còn trong lòng ruột → ==giảm tái phát và lây truyền=="
          ]}
        ], note: "Nhiễm **không triệu chứng** đã xác định E. histolytica → **chỉ dùng thuốc lòng ruột**, không cần metronidazole thường quy. **Không điều trị E. dispar** như E. histolytica." },
        { t: "table", title: "Thuốc tác dụng tại mô", head: ["Thuốc", "Liều người lớn", "Lưu ý"], rows: [
          ["**Metronidazole**", "==750 mg uống mỗi 8 giờ × 7–10 ngày== (viêm đại tràng xâm lấn và áp xe gan); nặng/không uống được → TM rồi chuyển uống", "Hoạt hoá trong môi trường khử của KST → chất trung gian **tổn thương DNA**; buồn nôn, **vị kim loại**; độc thần kinh khi dùng kéo dài; tương tác **warfarin**; chỉnh liều suy gan nặng"],
          ["**Tinidazole**", "**2 g/ngày × 3 ngày** (ruột xâm lấn); **3–5 ngày** (áp xe gan)", "Uống cùng thức ăn; **tránh trong thai kỳ** nếu không có chỉ định chuyên khoa"]
        ]},
        { t: "table", title: "Thuốc tác dụng trong lòng ruột", head: ["Thuốc", "Liều", "Lưu ý"], rows: [
          ["**Paromomycin**", "==25–35 mg/kg/ngày uống, chia 3 lần × 7 ngày== (VD 60 kg × 30 mg/kg = 1.800 mg/ngày)", "Aminoglycoside **hấp thu ít**, tác dụng chủ yếu trong lòng ruột; đau bụng, buồn nôn, tiêu chảy; thận trọng khi niêm mạc tổn thương nặng, suy thận"],
          ["Iodoquinol", "650 mg × 3 lần/ngày × **20 ngày**", "Tuỳ khả năng cung ứng"],
          ["Diloxanide furoate", "500 mg × 3 lần/ngày × **10 ngày**", "Tuỳ khả năng cung ứng"]
        ]},
        { t: "note", kind: "warn", text: "[!] Giáo trình (cũ): **metronidazol 25–30 mg/kg/ngày × 10 ngày**, giảm đau chống co thắt (atropin, NO-SPA, papaverin), **không nhắc thuốc lòng ruột**; áp xe gan **> 6–8 cm** → chọc hút/phẫu thuật. Bài giảng mới: **bắt buộc 2 giai đoạn**, quyết định dẫn lưu **không chỉ theo ngưỡng kích thước**. Làm bài theo **bài giảng**." },
        { t: "list", title: "Hỗ trợ và chỉ định nhập viện", items: [
          "**Oresol** pha đúng; truyền dịch đẳng trương khi mất nước nặng, sốc, không uống được; chỉnh **kali**, điện giải; tiếp tục ăn uống, không nhịn ăn kéo dài.",
          "==Không dùng loperamide== trong lỵ hoặc viêm đại tràng nặng.",
          "**Nhập viện**: mất nước nặng, huyết động không ổn, đau bụng dữ dội, **phúc mạc**, xuất huyết đáng kể, không uống được, **nghi áp xe gan biến chứng**; cân nhắc ở người suy giảm miễn dịch, không theo dõi ngoại trú được."
        ]},
        { t: "list", title: "Áp xe gan – điều trị và theo dõi", items: [
          "**Metronidazole/tinidazole** là điều trị chính, ==tiếp theo thuốc lòng ruột==; đa số **đáp ứng không cần dẫn lưu thường quy**.",
          { x: "**Cân nhắc chọc hút/dẫn lưu** khi:", sub: [
            "Chẩn đoán **chưa rõ**, nghi **áp xe sinh mủ** hoặc đồng nhiễm vi khuẩn",
            "==Không cải thiện sau ~3–5 ngày== điều trị thích hợp",
            "**Nguy cơ vỡ cao**, **thuỳ trái gần màng tim**, hoặc biến chứng đã xảy ra",
            "Quyết định theo vị trí, kích thước, hình ảnh, tình trạng BN – **không chỉ một ngưỡng kích thước**"
          ]},
          "Theo dõi sốt, đau, huyết động, ăn uống, chỉ số viêm. ==Hình ảnh ổ áp xe có thể tồn tại nhiều tuần–tháng dù BN đã cải thiện; không kéo dài thuốc chỉ vì còn tổn thương trên siêu âm==.",
          "Diễn biến xấu → đánh giá lại chẩn đoán, tuân thủ, **vỡ**, nhiễm khuẩn thứ phát, nhu cầu can thiệp; hội chẩn đa chuyên khoa."
        ]},
        { t: "table", title: "Đối tượng đặc biệt", head: ["Đối tượng", "Lưu ý"], rows: [
          ["**Thai kỳ, cho con bú**", "Bệnh xâm lấn **không được trì hoãn**; **metronidazole có thể dùng** khi có chỉ định; ==tinidazole thường tránh=="],
          ["**Trẻ em**", "Metronidazole **35–50 mg/kg/ngày chia 3 × 7–10 ngày**; paromomycin 25–35 mg/kg/ngày chia 3 × 7 ngày; không vượt liều người lớn"],
          ["**Suy giảm MD, bệnh viêm ruột**", "==Chủ động loại trừ amip trước khi tăng ức chế miễn dịch== ở BN tiêu chảy máu có nguy cơ phơi nhiễm"],
          ["**Không đáp ứng**", "Kiểm tra liều, tuân thủ, hấp thu, **đã hoàn thành thuốc lòng ruột chưa**, chẩn đoán ban đầu, đồng nhiễm; **không tự lặp nhiều đợt metronidazole**"]
        ]}
      ]
    },

    {
      h: "11. Phòng bệnh và tư vấn",
      blocks: [
        { t: "list", items: [
          "**Rửa tay** bằng xà phòng sau đi vệ sinh, trước chế biến thức ăn và trước ăn.",
          "**Nước uống an toàn** (đun sôi/xử lý); **rửa rau quả bằng nước sạch**, ưu tiên thức ăn nấu chín ở môi trường nguy cơ.",
          "[GT] ==Tuyệt đối không dùng phân tươi bón rau==; rau quả tươi phải rửa sạch, khử trùng.",
          "**Phát hiện và điều trị người nhiễm E. histolytica** theo chỉ định, ==kể cả nhiễm không triệu chứng đã xác định==; quản lý phân, chất thải.",
          "Người đang tiêu chảy **không chế biến thức ăn** cho người khác.",
          "Tư vấn vệ sinh khi quan hệ tình dục có nguy cơ phơi nhiễm phân.",
          "==Không có vaccine== dùng thường quy phòng amip.",
          "**Dặn ra viện**: ==hoàn thành cả hai giai đoạn thuốc==; quay lại ngay nếu đau bụng tăng, sốt cao, chướng bụng, đi ngoài máu nhiều, chóng mặt, tiểu ít, khó thở; **không tự mua corticosteroid hay thuốc cầm tiêu chảy**."
        ]}
      ]
    }
  ],

  tam2: [
    { h: "Ký sinh trùng – định loài", d: [
      "**E. histolytica**: thể hoạt động (xâm lấn, dễ chết) – **bào nang 4 nhân** (dạng lây chủ yếu)",
      "**E. dispar/moshkovskii giống hệt dưới KHV** → soi phân **không định loài**; E. dispar **không điều trị**",
      "“Bào nang Entamoeba spp.” ≠ chẩn đoán lỵ amip → cần **kháng nguyên đặc hiệu/PCR**"
    ]},
    { h: "Dịch tễ", d: [
      "Nguồn: người thải bào nang, **kể cả không triệu chứng** (~90% người nhiễm không triệu chứng)",
      "Phân – miệng: nước, **rau sống**, tay, tình dục",
      "Có thể khởi phát **nhiều tuần sau** khi rời vùng lưu hành"
    ]},
    { h: "Cơ chế bệnh sinh", d: [
      "Nuốt nang → **thoát nang ruột non** → đại tràng",
      "**Lectin Gal/GalNAc** bám → **protease cysteine, amoebapore** phá → loét **cổ chai** (manh tràng, đại tràng lên)",
      "**Tĩnh mạch cửa → áp xe gan**; qua cơ hoành → phổi",
      "→ **2 mục tiêu**: diệt thể ở mô + diệt KST lòng ruột"
    ]},
    { h: "Lâm sàng", d: [
      "Khởi phát **từ từ**, sốt nhẹ/không sốt, đau **hố chậu phải**",
      "GT: **đi ngoài giả**, 4–10 lần/ngày, nhầy **trong như nhựa chuối, riêng rẽ** với máu",
      "Kéo dài: sụt cân, thiếu máu, giống **viêm loét ĐT/Crohn**; **u amip** giống ung thư",
      "**Corticoid** khi chưa nhận diện amip → **tối cấp**"
    ]},
    { h: "Áp xe gan", d: [
      "Sốt + đau **hạ sườn phải** lan vai; **không cần tiền sử lỵ**; vàng da ít gặp",
      "**Siêu âm** đầu tay; đơn độc **thuỳ phải**; **huyết thanh học** hữu ích",
      "**Phân âm tính không loại trừ**; **thuỳ trái gần màng tim** nguy cơ vỡ",
      "Hình ảnh **tồn tại lâu** → không kéo dài thuốc vì siêu âm còn ổ"
    ]},
    { h: "Xét nghiệm", d: [
      "Soi phân **3 mẫu**; không định loài",
      "**Kháng nguyên/PCR đặc hiệu** = ưu tiên",
      "**Tăng ái toan không điển hình**; CRP không cho căn nguyên",
      "Nội soi: **loét rời rạc, niêm mạc giữa bảo tồn**, sinh thiết bờ loét (PAS); **tránh** khi nghi thủng/tối cấp"
    ]},
    { h: "Điều trị 2 giai đoạn – liều", d: [
      "**Metronidazole 750 mg × 3/ngày × 7–10 ngày** hoặc **tinidazole 2 g/ngày × 3 ngày** (áp xe 3–5)",
      "→ **Paromomycin 25–35 mg/kg/ngày chia 3 × 7 ngày**",
      "Không triệu chứng: **chỉ thuốc lòng ruột**",
      "Thai: metronidazole được, **tránh tinidazole**; trẻ: metro **35–50 mg/kg/ngày**"
    ]},
    { h: "Những điều KHÔNG", d: [
      "**Không corticosteroid** khi chưa loại trừ amip",
      "**Không loperamide**",
      "**Không nội soi toàn bộ** khi nghi phình/thủng",
      "**Không dùng đáp ứng metronidazole** làm bằng chứng duy nhất; **không lặp** nhiều đợt metronidazole; **không dẫn lưu thường quy**"
    ]}
  ],

  the: [
    { q: "Tác nhân gây lỵ amip?", a: "Entamoeba histolytica – đơn bào ký sinh ở người." },
    { q: "Ba dạng biểu hiện của nhiễm E. histolytica?", a: "Không triệu chứng, viêm đại tràng xâm lấn, tổn thương ngoài ruột (áp xe gan thường gặp nhất)." },
    { q: "Hai dạng chính của E. histolytica?", a: "Thể hoạt động (chân giả, phân đôi, xâm nhập mô, dễ chết ngoài cơ thể, gặp trong phân lỏng) và bào nang (4 nhân, vách bảo vệ, dạng lây chủ yếu, gặp trong phân khuôn)." },
    { q: "Dạng lây nhiễm chủ yếu của E. histolytica?", a: "Bào nang trưởng thành (4 nhân)." },
    { q: "Vì sao soi phân không đủ định loài?", a: "E. dispar, E. moshkovskii có hình thái tương tự E. histolytica." },
    { q: "E. dispar có cần điều trị không?", a: "Không cần điều trị đặc hiệu." },
    { q: "Ý nghĩa thể hoạt động chứa hồng cầu?", a: "Gợi ý mạnh E. histolytica xâm lấn nhưng không phải tiêu chuẩn duy nhất; không thấy cũng không loại trừ." },
    { q: "Nguồn lây và đường lây lỵ amip?", a: "Người nhiễm thải bào nang (kể cả không triệu chứng); phân – miệng qua nước, rau sống, thức ăn, tay, tình dục có phơi nhiễm phân." },
    { q: "Tỷ lệ nhiễm amip không triệu chứng (GT)?", a: "Khoảng 90%; chỉ ~10% có biểu hiện bệnh." },
    { q: "Thoát nang xảy ra ở đâu?", a: "Ở ruột non; thể hoạt động sau đó xuống đại tràng." },
    { q: "Các yếu tố độc lực của E. histolytica?", a: "Lectin Gal/GalNAc (bám tế bào biểu mô), protease cysteine, amoebapore, cơ chế gây chết tế bào." },
    { q: "Hình dạng ổ loét amip?", a: "Lan rộng dưới niêm mạc, miệng loét hẹp – hình cổ chai; hay ở manh tràng, đại tràng lên." },
    { q: "Amip lan đến gan bằng đường nào?", a: "Theo hệ tĩnh mạch cửa → hoại tử nhu mô → áp xe gan; có thể lan qua cơ hoành." },
    { q: "Cơ chế bệnh sinh giải thích 2 mục tiêu điều trị nào?", a: "Diệt thể xâm lấn tại mô và loại bỏ ký sinh trùng còn tồn tại trong lòng ruột." },
    { q: "Khởi phát và sốt trong viêm đại tràng amip?", a: "Khởi phát từ từ nhiều ngày – vài tuần; sốt nhẹ hoặc không sốt (sốt cao không loại trừ)." },
    { q: "Vị trí đau điển hình trong lỵ amip?", a: "Hố chậu phải (vùng hồi manh tràng); có thể dọc khung đại tràng hoặc lan toả." },
    { q: "Đi ngoài “giả” là gì (GT)?", a: "Rất mót đi ngoài nhưng không có phân." },
    { q: "Tính chất phân lỵ amip (GT)?", a: "4–10 lần/ngày; nhầy trong như nhựa chuối và máu, nhầy và máu riêng rẽ." },
    { q: "Lỵ amip mạn tính (GT)?", a: "Lỵ cấp kéo dài 4–6 tuần, không điều trị → mạn tính từng đợt tái phát hoặc liên tục, có thể tới 10 năm." },
    { q: "U amip (ameboma)?", a: "Tổn thương viêm dạng khối, gây hẹp/tắc ruột, dễ nhầm ung thư; hay ở manh tràng, đại tràng lên; giảm nhanh khi điều trị đặc hiệu." },
    { q: "Yếu tố làm viêm đại tràng amip tối cấp?", a: "Dùng corticosteroid khi chưa nhận diện bệnh amip." },
    { q: "Biến chứng tại ruột của amip?", a: "Thủng đại tràng → viêm phúc mạc, phình đại tràng nhiễm độc, xuất huyết tiêu hoá, u amip gây tắc ruột." },
    { q: "Những điều cấm khi nghi viêm đại tràng amip nặng?", a: "Không nội soi toàn bộ đại tràng khi nghi phình/thủng; không thuốc giảm nhu động." },
    { q: "Lâm sàng áp xe gan amip?", a: "Sốt, đau hạ sườn phải, gan đau, đau lan vai phải; có thể không tiền sử lỵ; vàng da ít gặp." },
    { q: "Phương tiện hình ảnh ban đầu cho áp xe gan?", a: "Siêu âm; CT đánh giá vị trí, kích thước, biến chứng." },
    { q: "Xét nghiệm phân âm tính có loại trừ áp xe gan amip không?", a: "Không." },
    { q: "Huyết thanh học amip có giá trị khi nào?", a: "Đặc biệt trong bệnh ngoài ruột (áp xe gan); dương tính có thể do nhiễm cũ, âm tính sớm có thể làm lại." },
    { q: "Áp xe gan vị trí nào cần thận trọng nhất?", a: "Thuỳ trái gần màng tim – nguy cơ vỡ vào màng tim." },
    { q: "Soi phân tìm amip – lưu ý?", a: "Lấy trước điều trị, phân lỏng chuyển nhanh; nghi ngờ cao làm 3 mẫu các ngày khác nhau; không định loài được." },
    { q: "Xét nghiệm ưu tiên để xác định E. histolytica?", a: "Xét nghiệm đặc hiệu: kháng nguyên phân biệt được loài hoặc PCR." },
    { q: "Tăng bạch cầu ái toan trong amip?", a: "Không phải dấu hiệu điển hình." },
    { q: "Hình ảnh nội soi viêm đại tràng amip?", a: "Ổ loét rời rạc, niêm mạc giữa các ổ tương đối bảo tồn; sinh thiết bờ ổ loét tìm thể hoạt động (nhuộm PAS)." },
    { q: "Chẩn đoán xác định viêm đại tràng amip?", a: "Bệnh cảnh phù hợp + bằng chứng E. histolytica đặc hiệu trong phân hoặc bằng chứng xâm lấn mô." },
    { q: "Vì sao không dùng đáp ứng metronidazole làm bằng chứng duy nhất?", a: "Metronidazole cũng tác dụng trên vi khuẩn kỵ khí (áp xe sinh mủ có thể đáp ứng)." },
    { q: "Sai lầm nguy hiểm khi nhầm amip với viêm loét đại tràng?", a: "Dùng corticosteroid khi chưa đánh giá nhiễm amip → viêm đại tràng tối cấp." },
    { q: "Nguyên tắc điều trị bệnh amip xâm lấn?", a: "Hai giai đoạn: thuốc tác dụng tại mô (metronidazole/tinidazole) rồi thuốc lòng ruột (paromomycin)." },
    { q: "Liều metronidazole người lớn?", a: "750 mg uống mỗi 8 giờ × 7–10 ngày (viêm đại tràng xâm lấn và áp xe gan)." },
    { q: "Liều tinidazole?", a: "2 g/ngày × 3 ngày (bệnh ruột xâm lấn); 3–5 ngày (áp xe gan); tránh trong thai kỳ." },
    { q: "Cơ chế tác dụng metronidazole trên amip?", a: "Hoạt hoá trong môi trường khử của ký sinh trùng, tạo chất trung gian gây tổn thương DNA." },
    { q: "Liều paromomycin?", a: "25–35 mg/kg/ngày uống, chia 3 lần × 7 ngày (aminoglycoside hấp thu ít, tác dụng lòng ruột)." },
    { q: "Thuốc lòng ruột thay thế paromomycin?", a: "Iodoquinol 650 mg × 3 lần/ngày × 20 ngày; diloxanide furoate 500 mg × 3 lần/ngày × 10 ngày." },
    { q: "Nhiễm E. histolytica không triệu chứng điều trị thế nào?", a: "Chỉ dùng thuốc lòng ruột; không cần metronidazole thường quy." },
    { q: "Khi nào cân nhắc chọc hút/dẫn lưu áp xe gan amip?", a: "Chẩn đoán chưa rõ/nghi sinh mủ; không cải thiện sau 3–5 ngày; nguy cơ vỡ cao, thuỳ trái gần màng tim; biến chứng đã xảy ra." },
    { q: "Ổ áp xe còn trên siêu âm sau điều trị có cần kéo dài thuốc?", a: "Không – hình ảnh có thể tồn tại nhiều tuần, tháng dù bệnh nhân đã cải thiện." },
    { q: "Điều trị amip ở phụ nữ có thai?", a: "Không trì hoãn bệnh xâm lấn; metronidazole có thể dùng khi có chỉ định; tinidazole thường tránh." },
    { q: "Liều metronidazole cho trẻ em?", a: "35–50 mg/kg/ngày chia 3 lần × 7–10 ngày." },
    { q: "Không đáp ứng điều trị amip – làm gì?", a: "Kiểm tra liều, tuân thủ, hấp thu, đã hoàn thành thuốc lòng ruột chưa, chẩn đoán, đồng nhiễm; không tự lặp nhiều đợt metronidazole." },
    { q: "Phòng bệnh amip?", a: "Rửa tay, nước an toàn, rửa rau sạch, không bón phân tươi, điều trị người nhiễm kể cả không triệu chứng, quản lý phân; không có vaccine." }
  ],

  tn: [
    { c: "Nam 32 tuổi, tiêu chảy 12 ngày, phân nhầy máu 5–7 lần/ngày, đau quặn bụng, mót rặn, 37,5 °C, HA 118/75 mmHg; thói quen ăn rau sống. Phiếu soi phân ghi “bào nang Entamoeba spp.”.",
      q: "Nhận định đúng nhất về chẩn đoán?",
      o: [
        "Chưa xác định: soi phân không định loài, cần kháng nguyên/PCR đặc hiệu",
        "Đã xác định lỵ amip: thấy bào nang Entamoeba là đủ để bắt đầu điều trị luôn",
        "Loại trừ lỵ amip: chỉ thể hoạt động mới gây bệnh, bào nang thì vô hại",
        "Đã xác định lỵ trực khuẩn: bào nang Entamoeba là vi khuẩn gây lỵ cấp"
      ], a: 0,
      g: "Soi phân không phân biệt đáng tin cậy E. histolytica với E. dispar/E. moshkovskii. “Bào nang Entamoeba spp.” → cần định loài (kháng nguyên đặc hiệu/PCR), đồng thời xem xét cấy phân, tác nhân gây tiêu chảy máu khác." },

    { c: "Sinh viên giải thích vì sao bệnh nhân đã uống metronidazole đủ 10 ngày, hết đau bụng, nhưng vài tháng sau tái phát và vợ cũng bị nhiễm.",
      q: "Giải thích dựa trên cơ chế bệnh sinh đúng nhất?",
      o: [
        "Thuốc tại mô không loại hết ký sinh trùng lòng ruột; thiếu giai đoạn thuốc lòng ruột",
        "Metronidazole chỉ diệt bào nang, không có tác dụng gì trên thể hoạt động xâm lấn ở mô",
        "Amip đã kháng metronidazole tuyệt đối, phải tăng gấp đôi liều và lặp lại thêm nhiều đợt",
        "Bệnh nhân tái nhiễm do miễn dịch sau mắc amip bền vững nên chắc chắn đây là bệnh khác"
      ], a: 0,
      g: "Điều trị bệnh xâm lấn gồm thuốc tại mô (cải thiện tổn thương) tiếp theo thuốc lòng ruột; thuốc tại mô không bảo đảm loại bỏ bào nang trong lòng ruột → tái phát, lây truyền. Không tự lặp nhiều đợt metronidazole." },

    { c: "Bệnh nhân lỵ amip được nội soi: các ổ loét rời rạc, miệng loét nhỏ nhưng phá rộng bên dưới, niêm mạc giữa các ổ gần như bình thường, tập trung ở manh tràng.",
      q: "Cơ chế tạo nên hình ảnh tổn thương này?",
      o: [
        "Lectin Gal/GalNAc bám, protease cysteine, amoebapore phá mô dưới niêm mạc: loét cổ chai",
        "Độc tố Shiga ức chế tổng hợp protein, gây viêm lan toả toàn bộ niêm mạc và loét nông rộng",
        "Độc tố tả tăng cAMP gây tiết dịch đẳng trương, không phá huỷ niêm mạc ruột ở bất kỳ đâu",
        "Vi khuẩn lan theo actin sang tế bào bên cạnh, gây viêm đa nhân lan toả khắp trực tràng"
      ], a: 0,
      g: "Lectin Gal/GalNAc giúp bám tế bào biểu mô; protease cysteine, amoebapore, cơ chế gây chết tế bào phá hàng rào niêm mạc; ổ loét lan rộng dưới niêm mạc, miệng hẹp (cổ chai); hay ở manh tràng, đại tràng lên; nội soi thấy loét rời rạc, niêm mạc giữa bảo tồn." },

    { c: "Nam 45 tuổi, sốt 39 °C 8 ngày, đau hạ sườn phải lan vai phải, không tiêu chảy. Siêu âm: ổ dịch 6 cm thuỳ phải. HA ổn định, bạch cầu tăng, xét nghiệm phân âm tính.",
      q: "Nhận định nào đúng?",
      o: [
        "Chưa loại trừ áp xe gan amip; làm huyết thanh học, cấy máu nếu nghi sinh mủ",
        "Loại trừ áp xe gan amip vì không tiêu chảy và xét nghiệm phân hoàn toàn âm tính",
        "Chắc chắn áp xe gan amip vì ổ đơn độc thuỳ phải, không cần thêm xét nghiệm nào",
        "Phải phẫu thuật mở ổ bụng dẫn lưu ngay vì mọi ổ áp xe trên 5 cm đều sắp vỡ"
      ], a: 0,
      g: "Nhiều BN áp xe gan amip không có triệu chứng ruột và xét nghiệm phân âm tính. Cần huyết thanh học, dịch tễ, cấy máu nếu nghi sinh mủ, CT khi cần. Hình ảnh không đủ phân biệt amip với sinh mủ. Không dẫn lưu thường quy nếu ổn định." },

    { c: "Bệnh nhân áp xe gan amip 6 cm thuỳ phải, huyết động ổn, đã có huyết thanh học amip dương tính, đáp ứng phù hợp.",
      q: "Kế hoạch điều trị đúng?",
      o: [
        "Metronidazole 750 mg mỗi 8 giờ × 7–10 ngày, rồi paromomycin; chưa cần dẫn lưu",
        "Dẫn lưu ổ áp xe qua da ngay cho mọi trường hợp, không cần dùng thuốc diệt amip toàn thân",
        "Chỉ dùng paromomycin 7 ngày vì thuốc này tác dụng mạnh nhất với thể xâm lấn tại gan",
        "Metronidazole kéo dài đến khi siêu âm hết hẳn ổ áp xe, dù có thể phải dùng nhiều tháng"
      ], a: 0,
      g: "Metronidazole/tinidazole là điều trị chính cho áp xe gan không biến chứng, tiếp theo thuốc lòng ruột; đa số đáp ứng không cần dẫn lưu thường quy. Không kéo dài thuốc chỉ vì còn tổn thương trên siêu âm." },

    { c: "Bệnh nhân áp xe gan amip đã dùng metronidazole đủ liều 4 ngày nhưng vẫn sốt cao, đau tăng; siêu âm ổ áp xe to thêm, sát bao gan.",
      q: "Xử trí phù hợp nhất?",
      o: [
        "Đánh giá lại hình ảnh, biến chứng, đồng nhiễm; hội chẩn cân nhắc chọc hút, dẫn lưu",
        "Chỉ cần tăng gấp đôi liều metronidazole, không cần đánh giá gì thêm vì đây là kháng thuốc",
        "Chuyển sang paromomycin đơn độc vì metronidazole đã thất bại hoàn toàn với áp xe gan",
        "Thêm corticosteroid liều cao để giảm phản ứng viêm quanh ổ áp xe và hạ sốt nhanh"
      ], a: 0,
      g: "Cân nhắc chọc hút/dẫn lưu khi không cải thiện sau khoảng 3–5 ngày, nguy cơ vỡ cao, chẩn đoán chưa rõ. Sau 4 ngày vẫn sốt, đau tăng: đánh giá lại hình ảnh, biến chứng, đồng nhiễm; hội chẩn; không chỉ tăng liều metronidazole. Corticoid làm nặng amip." },

    { c: "Nữ 35 tuổi sốt, đau ngực trái, khó thở tăng dần; CT thấy ổ áp xe gan thuỳ trái nằm sát màng ngoài tim, huyết thanh học amip dương tính.",
      q: "Điều cần lưu ý đặc biệt?",
      o: [
        "Nguy cơ vỡ vào màng tim – đánh giá kỹ, hội chẩn sớm, có thể cần chọc hút/dẫn lưu",
        "Áp xe thuỳ trái luôn lành tính hơn thuỳ phải, chỉ cần uống thuốc tại nhà theo dõi",
        "Chỉ cần paromomycin vì ổ áp xe ở thuỳ trái không chịu tác dụng của metronidazole",
        "Không cần quan tâm vị trí ổ áp xe vì quyết định chỉ dựa vào kích thước trên 10 cm"
      ], a: 0,
      g: "Vỡ vào phúc mạc, màng phổi, màng tim có thể đe doạ tính mạng; áp xe thuỳ trái gần màng tim cần đánh giá nguy cơ vỡ đặc biệt cẩn thận – một chỉ định cân nhắc chọc hút/dẫn lưu. Quyết định không chỉ dựa ngưỡng kích thước." },

    { c: "Nam 40 tuổi tiêu chảy máu kéo dài 6 tuần, sụt cân, được nghĩ “viêm loét đại tràng” và kê prednisolon. Ba ngày sau: sốt cao, bụng chướng căng, đau dữ dội, mạch nhanh, HA tụt. Từng sống ở vùng có amip lưu hành.",
      q: "Nhận định đúng nhất?",
      o: [
        "Có thể viêm đại tràng amip tối cấp do dùng corticosteroid khi chưa loại trừ amip",
        "Viêm loét đại tràng đáp ứng tốt với corticoid, cần tăng liều prednisolon lên gấp đôi",
        "Dị ứng prednisolon đơn thuần, chỉ cần ngừng thuốc là triệu chứng tự hết sau vài giờ",
        "Ung thư đại tràng giai đoạn cuối, không liên quan gì tới việc dùng corticosteroid"
      ], a: 0,
      g: "Viêm đại tràng amip tối cấp: sốt, đau dữ dội, chướng, xuất huyết, sốc; nguy cơ tăng khi dùng corticosteroid mà chưa nhận diện amip. Không khởi trị corticosteroid khi chưa đánh giá nguy cơ amip; chủ động loại trừ amip trước ức chế miễn dịch." },

    { c: "Bệnh nhân nghi viêm đại tràng amip nặng: bụng chướng căng, đau toàn bụng, sốt cao, X-quang nghi phình đại tràng. Thực tập sinh đề nghị nội soi toàn bộ đại tràng ngay để sinh thiết tìm amip.",
      q: "Nhận xét đúng?",
      o: [
        "Không nên: tránh nội soi khi nghi phình/thủng; hồi sức, hội chẩn ngoại sớm",
        "Nên làm ngay: nội soi là xét nghiệm đầu tay bắt buộc để chẩn đoán mọi ca amip nặng",
        "Nên làm ngay kèm bơm hơi mạnh để quan sát rõ, vì nguy cơ thủng ở amip là rất thấp",
        "Không cần làm gì: chỉ cho loperamide giảm nhu động để đại tràng được nghỉ ngơi"
      ], a: 0,
      g: "Không nội soi toàn bộ đại tràng khi nghi phình đại tràng nhiễm độc hoặc thủng; không thuốc giảm nhu động. Xử trí: ABCDE, đường truyền, xét nghiệm, bù dịch, hội chẩn ngoại khoa sớm, kháng amip toàn thân kịp thời ± kháng sinh nếu nghi nhiễm khuẩn thứ phát." },

    { c: "Một người chế biến thức ăn khoẻ mạnh, xét nghiệm định kỳ phát hiện E. histolytica bằng PCR phân; không có triệu chứng tiêu hoá, không có tổn thương gan.",
      q: "Xử trí đúng?",
      o: [
        "Điều trị bằng thuốc lòng ruột (paromomycin); không cần metronidazole thường quy",
        "Không điều trị vì người không triệu chứng không bao giờ lây và không bao giờ phát bệnh",
        "Metronidazole 750 mg mỗi 8 giờ trong 10 ngày là đủ, không cần dùng thêm thuốc khác",
        "Phẫu thuật cắt đoạn đại tràng dự phòng vì amip sẽ chắc chắn gây ung thư sau này"
      ], a: 0,
      g: "Xác định E. histolytica ở người không có biểu hiện xâm lấn → điều trị bằng thuốc lòng ruột; không cần metronidazole thường quy. Phát hiện và điều trị người nhiễm kể cả không triệu chứng để kiểm soát nguồn lây." },

    { c: "Xét nghiệm phân của một nữ sinh không triệu chứng: PCR xác định Entamoeba dispar.",
      q: "Xử trí phù hợp?",
      o: [
        "Không cần điều trị đặc hiệu vì E. dispar không phải loài gây bệnh",
        "Điều trị hai giai đoạn như E. histolytica vì hai loài giống hệt nhau",
        "Chỉ dùng metronidazole 3 ngày vì E. dispar luôn gây áp xe gan về sau",
        "Dùng corticoid để ngăn E. dispar chuyển thành thể xâm lấn trong gan"
      ], a: 0,
      g: "E. dispar có hình thái giống E. histolytica nhưng không cần điều trị đặc hiệu; không điều trị E. dispar như E. histolytica. PCR có khả năng định loài tốt." },

    { c: "Bệnh nhân viêm đại tràng amip xâm lấn, nặng 60 kg, uống được, không biến chứng.",
      q: "Phác đồ đúng theo bài giảng?",
      o: [
        "Metronidazole 750 mg × 3 lần/ngày × 7–10 ngày, rồi paromomycin 1.800 mg/ngày chia 3 × 7 ngày",
        "Metronidazole 250 mg × 1 lần/ngày × 3 ngày, không cần thêm bất kỳ thuốc lòng ruột nào sau đó",
        "Paromomycin 1.800 mg/ngày trước, rồi mới dùng metronidazole nếu bệnh nhân còn đau bụng nhiều",
        "Phối hợp đồng thời metronidazole và tinidazole liều đầy đủ để tăng hiệu quả diệt amip tại mô"
      ], a: 0,
      g: "Metronidazole 750 mg uống mỗi 8 giờ × 7–10 ngày, tiếp theo paromomycin 25–35 mg/kg/ngày chia 3 × 7 ngày (60 kg × 30 mg/kg = 1.800 mg/ngày). Chọn một trong hai thuốc tại mô, không phối hợp metronidazole + tinidazole thường quy." },

    { c: "Phụ nữ mang thai 24 tuần, viêm đại tràng amip xâm lấn đã xác định bằng PCR, đau bụng, phân máu nhiều.",
      q: "Lựa chọn hợp lý?",
      o: [
        "Không trì hoãn điều trị; metronidazole có thể dùng khi có chỉ định, tránh tinidazole",
        "Trì hoãn mọi điều trị đến sau sinh vì thuốc diệt amip chống chỉ định tuyệt đối khi mang thai",
        "Dùng tinidazole 2 g/ngày × 3 ngày vì đây là lựa chọn an toàn nhất trong thai kỳ hiện nay",
        "Chỉ dùng loperamide để giảm số lần đi ngoài, tránh mọi thuốc diệt amip đến khi sinh"
      ], a: 0,
      g: "Thai kỳ: cân nhắc lợi ích – nguy cơ; bệnh xâm lấn không được trì hoãn điều trị cần thiết; metronidazole có thể dùng khi có chỉ định; tinidazole thường tránh. Không dùng loperamide." },

    { c: "Bé 6 tuổi, nặng 20 kg, viêm đại tràng amip xâm lấn đã xác định.",
      q: "Liều metronidazole phù hợp?",
      o: [
        "700–1.000 mg/ngày chia 3 lần (35–50 mg/kg/ngày) trong 7–10 ngày",
        "2.250 mg/ngày chia 3 lần, bằng đúng liều người lớn, trong 10 ngày",
        "200 mg/ngày uống một lần (10 mg/kg/ngày) trong 3 ngày là đủ khỏi",
        "Không dùng metronidazole cho trẻ em, chỉ dùng paromomycin đơn độc"
      ], a: 0,
      g: "Trẻ em: metronidazole 35–50 mg/kg/ngày chia 3 lần × 7–10 ngày (20 kg → 700–1.000 mg/ngày), không vượt liều người lớn; tiếp theo paromomycin 25–35 mg/kg/ngày chia 3 × 7 ngày." },

    { c: "Bệnh nhân nghi áp xe gan được dùng metronidazole và hết sốt sau 3 ngày. Bác sĩ trẻ kết luận: “Đáp ứng metronidazole, vậy chắc chắn là áp xe gan amip”.",
      q: "Nhận xét đúng?",
      o: [
        "Chưa chắc: metronidazole cũng diệt vi khuẩn kỵ khí, đáp ứng thuốc không phải bằng chứng duy nhất",
        "Đúng: chỉ amip mới đáp ứng với metronidazole nên đáp ứng thuốc là tiêu chuẩn vàng chẩn đoán",
        "Đúng: hết sốt sau 3 ngày chứng tỏ amip, không cần làm thêm huyết thanh học hay cấy máu nữa",
        "Sai: áp xe gan amip không bao giờ đáp ứng metronidazole, chắc chắn đây là áp xe sinh mủ"
      ], a: 0,
      g: "Không dùng đáp ứng với metronidazole làm bằng chứng xác định duy nhất vì thuốc cũng tác dụng trên một số vi khuẩn kỵ khí. Chẩn đoán áp xe gan kết hợp lâm sàng, hình ảnh, huyết thanh học hoặc bằng chứng vi sinh; cấy máu nếu nghi sinh mủ." },

    { c: "Bệnh nhân áp xe gan amip đã khỏi sốt, hết đau, ăn uống tốt sau 10 ngày metronidazole và đang dùng paromomycin. Siêu âm vẫn còn ổ 4 cm.",
      q: "Quyết định đúng?",
      o: [
        "Hoàn thành thuốc lòng ruột; không kéo dài metronidazole chỉ vì ổ còn trên siêu âm",
        "Tiếp tục metronidazole đến khi ổ áp xe biến mất hoàn toàn trên siêu âm, dù nhiều tháng",
        "Dẫn lưu ngay ổ áp xe còn lại vì còn hình ảnh trên siêu âm nghĩa là điều trị thất bại",
        "Ngừng paromomycin và lặp lại một đợt metronidazole mới để làm sạch ổ áp xe còn sót"
      ], a: 0,
      g: "Hình ảnh ổ áp xe có thể tồn tại nhiều tuần hoặc tháng dù BN đã cải thiện; không kéo dài thuốc chỉ vì còn tổn thương trên siêu âm. Thuốc lòng ruột vẫn cần thiết sau điều trị áp xe gan." },

    { c: "Nam 26 tuổi tiêu chảy máu cấp 2 ngày, sốt 39,5 °C, đau quặn dọc khung đại tràng trái, mót rặn, đi ngoài 25 lần/ngày, phân nhầy đục lẫn máu; nhiều người cùng ký túc xá bị tương tự.",
      q: "Hướng chẩn đoán và xét nghiệm phù hợp hơn?",
      o: [
        "Nghĩ lỵ trực khuẩn: khởi phát cấp, sốt cao, dịch tễ tập thể – cấy phân, kháng sinh đồ",
        "Chắc chắn lỵ amip vì có mót rặn và phân máu – chỉ cần soi phân tìm bào nang là đủ",
        "Nghĩ áp xe gan amip vì sốt cao – siêu âm gan là xét nghiệm duy nhất cần làm ngay",
        "Nghĩ viêm loét đại tràng – dùng ngay corticosteroid liều cao trước khi có xét nghiệm"
      ], a: 0,
      g: "Lỵ trực khuẩn thường khởi phát cấp, sốt, đau quặn, mót rặn rõ; cấy phân + KSĐ. GT: nhiễm độc rõ, đau dọc khung đại tràng, nhầy đục máu lẫn lộn. Tuy nhiên có chồng lấp; không dùng sốt/số lần làm tiêu chuẩn duy nhất; không corticoid khi chưa loại trừ amip." },

    { c: "Bệnh nhân 55 tuổi tiêu chảy kéo dài, thiếu máu, sụt cân; CT thấy khối ở manh tràng gây hẹp lòng ruột, nghi ung thư. Huyết thanh học amip dương tính; từng sống ở vùng lưu hành.",
      q: "Chẩn đoán cần nghĩ đến bên cạnh ung thư?",
      o: [
        "U amip – tổn thương viêm dạng khối, có thể gây hẹp, tắc ruột, nhầm ung thư",
        "Áp xe gan amip vỡ vào ruột – luôn tạo khối ở manh tràng gây hẹp lòng ruột",
        "Polip tăng sản lành tính – không bao giờ liên quan đến nhiễm amip trước đó",
        "Lỵ trực khuẩn mạn – Shigella tạo khối u viêm ở manh tràng sau nhiều năm"
      ], a: 0,
      g: "U amip là tổn thương viêm dạng khối, có thể gây hẹp/tắc ruột và nhầm với ung thư; GT: hay ở manh tràng, đại tràng lên, giảm nhanh khi điều trị đặc hiệu. Ung thư vẫn cần loại trừ khi thiếu máu, sụt cân." },

    { c: "Bệnh nhân lỵ amip ngoại trú đang uống metronidazole; người nhà mua thêm loperamide và prednisolon “cho mau khỏi”.",
      q: "Dặn dò đúng?",
      o: [
        "Không tự dùng thuốc cầm tiêu chảy, corticosteroid; hoàn thành cả hai giai đoạn thuốc",
        "Dùng loperamide được vì đã có metronidazole bảo vệ, còn prednisolon giúp lành vết loét",
        "Có thể ngừng metronidazole khi hết đau bụng và thay bằng prednisolon để đỡ tác dụng phụ",
        "Chỉ cần uống prednisolon thêm 1 tuần là đủ ngăn tái phát, không cần thuốc lòng ruột"
      ], a: 0,
      g: "Dặn ra viện: hoàn thành cả hai giai đoạn thuốc; không tự mua corticosteroid hay thuốc cầm tiêu chảy; quay lại ngay khi đau bụng tăng, sốt cao, chướng bụng, đi ngoài máu nhiều, chóng mặt, tiểu ít, khó thở." },

    { c: "Bệnh nhân lỵ amip đã điều trị metronidazole 10 ngày nhưng vẫn còn tiêu chảy, phân có ít nhầy.",
      q: "Hướng xử trí đúng?",
      o: [
        "Kiểm tra liều, tuân thủ, đã dùng thuốc lòng ruột chưa, đồng nhiễm, chẩn đoán khác",
        "Kết luận ngay amip kháng thuốc và lặp liên tiếp ba đợt metronidazole liều cao hơn",
        "Chuyển sang corticosteroid vì tiêu chảy kéo dài chứng tỏ là viêm loét đại tràng",
        "Ngừng mọi điều trị vì amip sẽ tự hết sau 6 tháng nếu không dùng thêm thuốc gì"
      ], a: 0,
      g: "Không đáp ứng: kiểm tra liều, tuân thủ, hấp thu, việc hoàn thành thuốc lòng ruột, chẩn đoán ban đầu và đồng nhiễm; không tự động lặp nhiều đợt metronidazole; không kết luận kháng thuốc chỉ từ triệu chứng kéo dài." },

    { c: "Cán bộ y tế xã lập kế hoạch phòng bệnh amip ở vùng trồng rau dùng phân tươi bón ruộng, người dân hay ăn rau sống.",
      q: "Biện pháp phù hợp nhất?",
      o: [
        "Không bón phân tươi, rửa rau bằng nước sạch, nước an toàn, rửa tay, điều trị người nhiễm",
        "Tiêm vaccine phòng amip cho toàn bộ người dân vì vaccine amip đã được dùng thường quy",
        "Cho toàn xã uống metronidazole dự phòng mỗi tháng để diệt mọi bào nang trong lòng ruột",
        "Chỉ cần phun thuốc diệt muỗi vì muỗi là vật trung gian truyền bào nang amip sang người"
      ], a: 0,
      g: "Phòng bệnh: rửa tay, nước an toàn, rửa rau quả bằng nước sạch, ưu tiên nấu chín; GT: tuyệt đối không dùng phân tươi bón rau; phát hiện và điều trị người nhiễm E. histolytica kể cả không triệu chứng; không có vaccine thường quy." },

    { c: "Bệnh nhân áp xe gan được làm huyết thanh học E. histolytica dương tính; anh sống ở vùng lưu hành amip từ nhỏ, từng bị lỵ cách đây 5 năm.",
      q: "Diễn giải kết quả đúng?",
      o: [
        "Hỗ trợ chẩn đoán nhưng dương tính có thể do nhiễm cũ; cần kết hợp lâm sàng, hình ảnh",
        "Khẳng định chắc chắn áp xe gan amip đang hoạt động, không cần xét thêm yếu tố nào khác",
        "Loại trừ áp xe sinh mủ do vi khuẩn, nên không bao giờ cần cấy máu cho bệnh nhân này",
        "Vô giá trị vì huyết thanh học amip chỉ dùng trong lỵ ruột, không dùng trong áp xe gan"
      ], a: 0,
      g: "Huyết thanh học hỗ trợ chẩn đoán, đặc biệt bệnh ngoài ruột; có giá trị hơn trong áp xe gan so với nhiễm lòng ruột; dương tính có thể tồn tại sau nhiễm cũ; ở vùng lưu hành kháng thể dương tính không nhất thiết phản ánh bệnh đang hoạt động." },

    { c: "Bệnh nhân bị nghi lỵ amip; phòng xét nghiệm báo soi phân lần 1 âm tính. Lâm sàng vẫn rất nghi ngờ.",
      q: "Bước tiếp theo hợp lý?",
      o: [
        "Làm thêm mẫu các ngày khác nhau (tới 3 mẫu) hoặc kháng nguyên/PCR đặc hiệu",
        "Kết luận loại trừ amip vì soi phân âm tính một lần có độ nhạy tuyệt đối 100%",
        "Chỉ định ngay nội soi đại tràng toàn bộ cho mọi bệnh nhân có soi phân lần 1 âm tính",
        "Đo bạch cầu ái toan máu vì tăng ái toan là dấu hiệu điển hình chẩn đoán amip"
      ], a: 0,
      g: "Độ nhạy soi phân phụ thuộc chất lượng mẫu, vận chuyển, người đọc; nghi ngờ cao có thể xét nghiệm 3 mẫu ở các ngày khác nhau; ưu tiên kháng nguyên/PCR đặc hiệu. Tăng ái toan không điển hình. Nội soi không thường quy." },

    { c: "Bệnh nhân tiêu chảy máu kéo dài được sinh thiết qua nội soi; giải phẫu bệnh thấy các ổ loét rời rạc, niêm mạc giữa tương đối bảo tồn, có thể hoạt động ăn hồng cầu ở bờ ổ loét (nhuộm PAS).",
      q: "Kết luận phù hợp nhất?",
      o: [
        "Bằng chứng xâm lấn mô của E. histolytica – phù hợp viêm đại tràng amip",
        "Phù hợp viêm loét đại tràng – cần khởi trị corticosteroid liều cao ngay",
        "Phù hợp lỵ trực khuẩn – loét nông lan toả, đa nhân trung tính chiếm ưu thế",
        "Phù hợp ung thư đại tràng – thể hoạt động là tế bào ung thư biệt hoá kém"
      ], a: 0,
      g: "Nội soi: loét rời rạc, niêm mạc giữa bảo tồn; sinh thiết bờ ổ loét có thể phát hiện thể hoạt động, nhuộm PAS hỗ trợ. Chẩn đoán xác định = bệnh cảnh phù hợp + bằng chứng E. histolytica đặc hiệu trong phân hoặc bằng chứng xâm lấn mô." }
  ]
});
