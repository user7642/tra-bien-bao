
const SIGN_DETAILS = {
  "P.101": {
    "meaning": "Báo đường cấm các loại phương tiện đi lại cả hai hướng, trừ các xe được ưu tiên theo quy định.",
    "note": "Nếu đường cấm vì lý do đường, cầu bị tắc thì biển cấm đặt ở giữa phần xe chạy kèm theo có hàng rào chắn ngang trước phần xe chạy như quy định ở Điều 77, các xe được ưu tiên cũng không được phép đi vào. Nếu đường cấm cả người đi bộ, đặt thêm biển số P.112 \"Cấm người đi bộ\" (ở trong khu đông dân cư) hoặc kéo dài hàng rào chắn ngang suốt cả nền đường (ở ngoài khu đông dân cư). Nếu đường cấm vì những lý do khác nhưng cầu, đường vẫn sử dụng được thì biển đặt ở giữa đường nhưng không đặt hàng rào chắn. Nếu phần xe chạy quá hẹp, biển đặt ở giữa phần xe chạy sẽ làm cản trở những xe được phép ra vào đường cấm thì đặt biển ở mép phần xe chạy."
  },
  "P.102": {
    "meaning": "Báo đường cấm các loại xe (cơ giới và thô sơ) đi vào theo chiều đặt biển, trừ các xe được ưu tiên theo quy định.",
    "note": "Người đi bộ được phép đi trên vỉa hè hoặc lề đường. Chiều đi ngược lại với chiều đặt biển P.102 là lối đi thuận chiều, các loại xe được phép đi do đó phải đặt biển chỉ dẫn số I.407a hoặc đặt biển số R.302a, hoặc R.302b ở đầu dải phân cách."
  },
  "P.103a": {
    "meaning": "Báo đường cấm các loại xe cơ giới kể cả xe máy 3 bánh có thùng đi qua, trừ xe máy 2 bánh, xe gắn máy và các xe được ưu tiên theo quy định.",
    "note": "Nếu đường cấm vì lý do đường, cầu bị yếu, có thể đặt hàng rào chắn hay chướng ngại vật trong phần đường xe chạy."
  },
  "P.103b": {
    "meaning": "Báo đường cấm các loại xe cơ giới kể cả xe máy 3 bánh có thùng rẽ phải, trừ xe máy 2 bánh, xe gắn máy và các xe được ưu tiên theo quy định.",
    "note": ""
  },
  "P.103c": {
    "meaning": "Báo đường cấm các loại xe cơ giới kể cả xe máy 3 bánh có thùng rẽ trái, trừ xe máy 2 bánh, xe gắn máy và các xe được ưu tiên theo quy định.",
    "note": ""
  },
  "P.104": {
    "meaning": "Báo đường cấm các loại xe máy, trừ các xe được ưu tiên theo quy định.",
    "note": "Biển không có giá trị cấm đối với người dắt xe máy."
  },
  "P.105": {
    "meaning": "Báo đường cấm các loại xe cơ giới và xe máy đi qua, trừ các xe được ưu tiên theo quy định.",
    "note": ""
  },
  "P.106a": {
    "meaning": "Báo đường cấm các loại xe ô tô tải, trừ các xe được ưu tiên theo quy định.",
    "note": "Biển có hiệu lực cấm đối với cả máy kéo và các xe máy chuyên dùng đi vào đoạn đường đặt biển."
  },
  "P.106b": {
    "meaning": "Báo đường cấm các loại xe ô tô tải có khối lượng chuyên chở (xác định theo Giấy chứng nhận kiểm định an toàn kỹ thuật và bảo vệ môi trường phương tiện giao thông cơ giới đường bộ) lớn hơn giá trị chữ số ghi trong biển (chữ số tấn ghi bằng màu trắng trên hình vẽ xe).",
    "note": "Biển có hiệu lực cấm đối với cả máy kéo và các xe máy chuyên dùng đi vào đoạn đường đặt biển."
  },
  "P.106c": {
    "meaning": "Báo đường cấm các xe chở hàng nguy hiểm.",
    "note": ""
  },
  "P.107": {
    "meaning": "Báo đường cấm xe ô tô chở khách và các loại xe ô tô tải kể cả các loại máy kéo và xe máy chuyên dùng đi qua, trừ các xe được ưu tiên theo quy định.",
    "note": ""
  },
  "P.107a": {
    "meaning": "Báo đường cấm ô tô chở khách đi qua, trừ các xe ưu tiên theo quy định. Biển này không cấm xe buýt.",
    "note": "Trường hợp cấm xe khách theo số chỗ ngồi thì sử dụng biển phụ ghi số chỗ ngồi đối với các xe cần cấm hoặc ghi số chỗ ngồi vào biểu tượng xe bằng chữ trắng."
  },
  "P.107b": {
    "meaning": "Báo đường cấm xe ô tô taxi đi lại.",
    "note": "Trường hợp cấm xe ô tô taxi theo giờ thì đặt biển phụ ghi giờ cấm."
  },
  "P.108": {
    "meaning": "Báo đường cấm các loại xe cơ giới kéo theo rơ-moóc kể cả xe máy, máy kéo, ô tô khách kéo theo rơ-moóc đi lại, trừ loại ô tô sơ-mi rơ-moóc và các xe ưu tiên (có kéo theo rơ-moóc) theo quy định.",
    "note": ""
  },
  "P.108a": {
    "meaning": "Báo đường cấm các loại xe sơ-mi rơ-moóc và các xe kéo rơ-moóc, trừ các xe được ưu tiên (có dạng xe sơ-mi rơ-moóc hoặc có kéo theo rơ-moóc) theo quy định.",
    "note": ""
  },
  "P.109": {
    "meaning": "Báo đường cấm các loại máy kéo, kể cả máy kéo bánh hơi và bánh xích đi qua.",
    "note": ""
  },
  "P.110a": {
    "meaning": "Báo đường cấm xe đạp đi qua.",
    "note": "Biển không có giá trị cấm đối với người dắt xe đạp."
  },
  "P.110b": {
    "meaning": "Báo đường cấm xe đạp thồ đi qua.",
    "note": "Biển không có giá trị cấm đối với người dắt xe đạp thồ."
  },
  "P.111a": {
    "meaning": "Báo đường cấm xe gắn máy đi qua.",
    "note": "Biển không có giá trị đối với xe đạp."
  },
  "P.111b": {
    "meaning": "Báo đường cấm các loại xe ba bánh có động cơ (xe lam, xích lô máy, xe lôi máy...) đi qua.",
    "note": ""
  },
  "P.111c": {
    "meaning": "Báo đường cấm các loại xe ba bánh có động cơ (xe lam, xích lô máy, xe lôi máy...) đi qua.",
    "note": ""
  },
  "P.111d": {
    "meaning": "Báo đường cấm các loại xe ba bánh không có động cơ (xích lô, xe lôi đạp...) đi qua.",
    "note": ""
  },
  "P.112": {
    "meaning": "Báo đường cấm người đi bộ qua lại.",
    "note": ""
  },
  "P.113": {
    "meaning": "Báo đường cấm xe thô sơ chuyển động do người kéo, đẩy đi qua.",
    "note": "Biển không có giá trị cấm đối với xe nôi trẻ em và phương tiện chuyên dùng để đi lại của người khuyết tật."
  },
  "P.114": {
    "meaning": "Báo đường cấm súc vật vận tải hàng hóa hoặc hành khách dù kéo xe hay chở trên lưng đi qua.",
    "note": ""
  },
  "P.115": {
    "meaning": "Báo đường cấm các xe (cơ giới và thô sơ) kể cả các xe được ưu tiên theo quy định, có trọng tải toàn bộ xe (trọng tải bản thân xe cộng với khối lượng người, hành lý và hàng hóa xếp trên xe) vượt quá trị số ghi trên biển đi qua.",
    "note": ""
  },
  "P.116": {
    "meaning": "Báo đường cấm các xe (cơ giới và thô sơ) kể cả các xe được ưu tiên theo quy định, có trọng tải toàn bộ xe (cả xe và hàng) phân bổ trên một trục bất kỳ của xe (tải trọng trục xe) vượt quá trị số ghi trên biển đi qua.",
    "note": ""
  },
  "P.117": {
    "meaning": "Báo hạn chế chiều cao của xe. Biển có hiệu lực cấm các xe (cơ giới và thô sơ) có chiều cao vượt quá trị số ghi trên biển đi qua, kể cả các xe được ưu tiên theo quy định (chiều cao tính từ mặt đường, mặt cầu đến điểm cao nhất của xe hoặc hàng).",
    "note": "Trị số ghi trên biển là khoảng cách từ điểm cao nhất của mặt đường đến điểm thấp nhất của chướng ngại vật vượt trên đường (chiều cao tĩnh không) trừ đi 0,5 m. Cho phép làm tròn số đến 0,1 m theo hướng điều chỉnh tăng (ví dụ: chiều cao thực là 4,65 m; trị số ghi trên biển là: 4,65 - 0,5 = 4,15 làm tròn = 4,2 m). Tất cả những vị trí trên đường có chiều cao tĩnh không dưới 4,75 m, đặt biển số P.117 và biển số W.239b. Trường hợp các vị trí có chiều cao tĩnh không từ 4,75 m đến 5,5 m và các vị trí tĩnh không giới hạn trên đường dân sinh (cống, hầm chui dân sinh,...), chỉ cần đặt biển số W.239b để cảnh báo chiều cao tĩnh không thực tế của các điểm bị hạn chế. Đối với các vị trí có chiều cao tĩnh không trên 5,5 m, không cần đặt biển báo."
  },
  "P.118": {
    "meaning": "Báo hạn chế chiều ngang của xe. Biển có hiệu lực cấm các xe (cơ giới và thô sơ) kể cả các xe được ưu tiên theo quy định có chiều ngang (kể cả xe và hàng hóa) vượt quá trị số ghi trên biển đi qua.",
    "note": "Số ghi trên biển là khoảng cách theo chiều ngang ở trạng thái tĩnh nhỏ nhất của vật chướng ngại trên đường trừ đi 0,4 m. Những vị trí trên đường có chướng ngại vật mà khoảng cách theo chiều ngang ở trạng thái tĩnh nhỏ hơn 3,2 m, đặt biển số P.118."
  },
  "P.119": {
    "meaning": "Báo đường cấm các loại xe (cơ giới và thô sơ) kể cả các xe được ưu tiên theo quy định, có độ dài toàn bộ kể cả xe và hàng lớn hơn trị số ghi trên biển đi qua.",
    "note": "Trị số ghi trên biển là chỉ độ dài cho phép lớn nhất tính bằng mét đối với xe đơn chiếc nhằm ngăn ngừa khả năng gây ách tắc giao thông. Biển được đặt ở những đoạn đường có bán kính đường cong nằm nhỏ, đèo dốc quanh co hoặc ở những đoạn đường mà xe có chiều dài lớn, gây nguy hiểm."
  },
  "P.120": {
    "meaning": "Báo đường cấm các loại xe cơ giới kéo theo moóc kể cả ô tô sơ-mi-rơ-moóc và các loại xe được ưu tiên kéo moóc theo quy định, có độ dài toàn bộ kể cả xe, moóc và hàng lớn hơn trị số ghi trên biển đi qua.",
    "note": "Trị số ghi trên biển là chỉ độ dài cho phép lớn nhất tính bằng mét đối với toàn bộ chiều dài đoàn xe kể cả hàng."
  },
  "P.121": {
    "meaning": "Báo xe ô tô phải đi cách nhau một khoảng tối thiểu. Số ghi trên biển cho biết khoảng cách tối thiểu tính bằng mét. Biển có hiệu lực cấm các xe ô tô kể cả xe được ưu tiên theo quy định đi cách nhau một cự ly nhỏ hơn trị số ghi trên biển báo.",
    "note": "Chiều dài có hiệu lực của biển được báo bằng biển số S.501 \"Phạm vi tác dụng của biển\" đặt dưới biển chính (hoặc từ vị trí đặt biển đến vị trí đặt biển số DP.135 \"Hết tất cả các lệnh cấm\" nếu đồng thời có nhiều biển cấm khác hết tác dụng)."
  },
  "P.123a": {
    "meaning": "Báo cấm rẽ trái (theo hướng mũi tên chỉ) ở những vị trí đường giao nhau. Biển có hiệu lực cấm các loại xe (cơ giới và thô sơ) rẽ sang phía trái, trừ các xe được ưu tiên theo quy định.",
    "note": "Biển không có giá trị cấm quay đầu xe. Trước khi đặt biển cấm rẽ, có thể đặt biển chỉ dẫn hướng đi thích hợp."
  },
  "P.123b": {
    "meaning": "Báo cấm rẽ phải (theo hướng mũi tên chỉ) ở những vị trí đường giao nhau. Biển có hiệu lực cấm các loại xe (cơ giới và thô sơ) rẽ sang phía phải, trừ các xe được ưu tiên theo quy định.",
    "note": "Biển không có giá trị cấm quay đầu xe. Trước khi đặt biển cấm rẽ, có thể đặt biển chỉ dẫn hướng đi thích hợp."
  },
  "P.124a_1": {
    "meaning": "Báo cấm các loại xe quay đầu (theo kiểu chữ U). Biển có hiệu lực cấm các loại xe (cơ giới và thô sơ) quay đầu, trừ các xe được ưu tiên theo quy định.",
    "note": "Chiều mũi tên phù hợp với chiều cấm quay đầu xe. Biển không có giá trị cấm rẽ trái để đi sang hướng đường khác. Nếu đặt ở một đoạn đường không phải là nơi đường giao nhau thì vị trí bắt đầu cấm dùng biển số S.503d \"Hướng tác dụng của biển\" đặt bên dưới biển chính."
  },
  "P.124a_2": {
    "meaning": "Báo cấm các loại xe quay đầu (theo kiểu chữ U). Biển có hiệu lực cấm các loại xe (cơ giới và thô sơ) quay đầu, trừ các xe được ưu tiên theo quy định.",
    "note": "Chiều mũi tên phù hợp với chiều cấm quay đầu xe. Biển không có giá trị cấm rẽ trái để đi sang hướng đường khác. Nếu đặt ở một đoạn đường không phải là nơi đường giao nhau thì vị trí bắt đầu cấm dùng biển số S.503d \"Hướng tác dụng của biển\" đặt bên dưới biển chính."
  },
  "P.124b_1": {
    "meaning": "Báo cấm xe ô tô quay đầu (theo kiểu chữ U). Biển có hiệu lực cấm xe ô tô và xe máy 3 bánh (side car) quay đầu, trừ các xe được ưu tiên theo quy định.",
    "note": "Chiều mũi tên phù hợp với chiều cấm xe ô tô quay đầu. Biển không có giá trị cấm rẽ trái để đi sang hướng đường khác. Nếu đặt ở một đoạn đường không phải là nơi đường giao nhau thì vị trí bắt đầu cấm dùng biển số S.503d \"Hướng tác dụng của biển\" đặt bên dưới biển chính."
  },
  "P.124b_2": {
    "meaning": "Báo cấm xe ô tô quay đầu (theo kiểu chữ U). Biển có hiệu lực cấm xe ô tô và xe máy 3 bánh (side car) quay đầu, trừ các xe được ưu tiên theo quy định.",
    "note": "Chiều mũi tên phù hợp với chiều cấm xe ô tô quay đầu. Biển không có giá trị cấm rẽ trái để đi sang hướng đường khác. Nếu đặt ở một đoạn đường không phải là nơi đường giao nhau thì vị trí bắt đầu cấm dùng biển số S.503d \"Hướng tác dụng của biển\" đặt bên dưới biển chính."
  },
  "P.124c": {
    "meaning": "Báo cấm các loại xe rẽ trái đồng thời cấm quay đầu xe.",
    "note": ""
  },
  "P.124d": {
    "meaning": "Báo cấm các loại xe rẽ phải đồng thời cấm quay đầu xe.",
    "note": ""
  },
  "P.124e": {
    "meaning": "Báo cấm xe ô tô rẽ trái đồng thời cấm quay đầu xe.",
    "note": ""
  },
  "P.124f": {
    "meaning": "Báo cấm xe ô tô rẽ phải đồng thời cấm quay đầu xe.",
    "note": ""
  },
  "P.125": {
    "meaning": "Báo cấm các loại xe cơ giới vượt nhau. Biển có hiệu lực cấm tất cả các loại xe cơ giới vượt nhau (kể cả xe được ưu tiên theo quy định) nhưng được phép vượt xe máy 2 bánh, xe gắn máy.",
    "note": "Biển hết hiệu lực cấm khi có biển số DP.133 \"Hết cấm vượt\" hoặc đến vị trí đặt biển số DP.135 \"Hết tất cả các lệnh cấm\" nếu đồng thời có nhiều biển cấm khác hết tác dụng."
  },
  "P.126": {
    "meaning": "Báo cấm các loại ô tô tải vượt xe cơ giới khác. Biển có hiệu lực cấm các loại ô tô tải có khối lượng chuyên chở (theo Giấy chứng nhận kiểm định an toàn kỹ thuật và bảo vệ môi trường phương tiện giao thông cơ giới đường bộ) lớn hơn 3.500 kg, kể cả các xe được ưu tiên theo quy định, vượt xe cơ giới khác. Được phép vượt xe máy 2 bánh, xe gắn máy.",
    "note": "Biển không có giá trị cấm các loại xe cơ giới khác vượt nhau và vượt ô tô tải. Biển hết hiệu lực cấm khi có biển số DP.133 \"Hết cấm vượt\" hoặc đến vị trí đặt biển số DP.135 \"Hết tất cả các lệnh cấm\" nếu đồng thời có nhiều biển cấm khác hết tác dụng."
  },
  "P.127": {
    "meaning": "Báo tốc độ tối đa cho phép các xe cơ giới chạy. Biển có hiệu lực cấm các loại xe cơ giới chạy với tốc độ tối đa vượt quá trị số ghi trên biển, trừ các xe được ưu tiên theo quy định.",
    "note": "Người điều khiển phương tiện căn cứ vào điều kiện cụ thể khác như khí hậu thời tiết, tình trạng mặt đường, tình hình giao thông, phương tiện, điều kiện sức khỏe để điều khiển phương tiện với tốc độ phù hợp, an toàn và không quá giá trị ghi trên biển. Số ghi trên biển tính bằng km/h và tùy theo tiêu chuẩn kỹ thuật hoặc điều kiện khai thác thực tế của đường mà quy định cho phù hợp. Khi không có các nghiên cứu cụ thể, có thể tham khảo toán đồ trên Hình B.27a để xác định giá trị tốc độ tối đa cho phép cho từng hướng đường. Không sử dụng biển số P.127 một cách tràn lan khi không có nghiên cứu cụ thể. Trong trường hợp chuyển tiếp từ giá trị tốc độ lớn xuống giá trị tốc độ nhỏ mà sự chênh lệch giữa hai giá trị tốc độ này lớn thì nên đặt biển tốc độ tối đa trung gian. Đoạn chuyển tiếp trung gian được quy định là không nhỏ hơn 250 m cho việc chuyển tiếp từ tốc độ 120 km/h xuống 100 km/h; 200 m cho việc chuyển tiếp từ tốc độ 100 km/h xuống 80 km/h; 150 m cho việc chuyển tiếp từ tốc độ 80 km/h xuống 60 km/h; 180 m cho việc chuyển tiếp từ tốc độ 90 km/h xuống 60 km/h hoặc từ tốc độ 80 km/h xuống 50 km/h. Trường hợp đường qua cầu tạm, cầu yếu, qua cầu phao, đường vào phà, trạm kiểm tra giao thông, qua hầm, qua trạm thu phí, công trình kiểm soát tải trọng xe thì tùy theo yêu cầu kỹ thuật để quy định tốc độ tối đa cho phép. Trường hợp đường qua công trường đang thi công sử dụng biển cảnh báo công trường, trường hợp cần thiết thì sử dụng biển hạn chế tốc độ tối đa cho phép tạm thời. Hết phạm vi công trường cần có biển báo hết cấm. Khi công trường hoàn thành hoặc ngừng thi công, phải tháo bỏ biển báo cấm tạm thời ngay sau khi khôi phục lại giao thông bình thường. Khi sử dụng biển số P.127 tại các đoạn nhập làn và tách làn của các vị trí ra và vào đường ô tô, để chỉ rõ hiệu lực của biển chỉ có tác dụng cho các xe nhập làn và tách làn tại vị trí này, sử dụng kèm biển số S.509, trên biển ghi chữ \"Lối vào\" hoặc \"Lối ra\" tương ứng."
  },
  "P.127a": {
    "meaning": "Báo tốc độ tối đa cho phép về ban đêm, áp dụng cho một số trường hợp qua khu đông dân cư vào ban đêm nhằm mục đích nâng cao tốc độ vận hành khi đường ít xe chạy.",
    "note": "Biển chỉ có hiệu lực trong thời gian ghi trên biển và trong phạm vi từ vị trí đặt biển đến vị trí biển số R.421 \"Hết khu đông dân cư\". Biển được đặt sau vị trí biển số R.420 \"Bắt đầu khu đông dân cư\". Số ghi trên biển là tốc độ tối đa cho phép lớn nhất về ban đêm, tính bằng km/h và không lớn hơn 80 km/h. Người tham gia giao thông về ban đêm không được vượt quá giá trị tốc độ ghi trên biển, trừ một số trường hợp ưu tiên được quy định. Trong phạm vi hiệu lực của biển, nếu gặp biển số P.127 \"Tốc độ tối đa cho phép\" thì người lái phải tuân thủ theo giá trị tốc độ tối đa quy định ghi trên biển số P.127."
  },
  "P.127b": {
    "meaning": "Biển ghép quy định tốc độ tối đa cho phép trên từng làn đường, dùng khi chỉ sử dụng biển đặt bên đường hoặc trên cột cần vươn hay giá long môn. Xe chạy trên làn nào phải tuân thủ tốc độ tối đa cho phép trên làn đường đó.",
    "note": "Biển hình chữ nhật nền màu xanh, trên đó thể hiện tốc độ tối đa trên các làn đường. Biển đặt bên đường hoặc treo trên giá long môn, cột cần vươn."
  },
  "P.127c": {
    "meaning": "Biển ghép quy định tốc độ tối đa cho phép theo phương tiện trên từng làn đường. Các loại phương tiện phải đi đúng làn đường và tuân thủ tốc độ tối đa cho phép trên làn đường đó.",
    "note": "Biển hình chữ nhật nền màu xanh, trên đó thể hiện tốc độ tối đa trên các làn đường. Biển đặt bên đường hoặc treo trên cột cần vươn hay giá long môn. Biểu tượng trên biển có thể thay đổi theo điều kiện sử dụng thực tế."
  },
  "DP.127a": {
    "meaning": "Báo hết đoạn đường tốc độ tối đa cho phép theo biển ghép số P.127b, P.127c, tương ứng với các phương án tổ chức giao thông. Biển báo hiệu lực của biển số P.127 (b,c) hết tác dụng.",
    "note": "Kể từ biển này, các xe được phép chạy với tốc độ tối đa đã quy định trong Luật Đường bộ và Luật Trật tự, an toàn giao thông đường bộ. Trường hợp \"Hết tất cả các lệnh cấm\" đặt biển số DP.135."
  },
  "DP.127b": {
    "meaning": "Báo hết đoạn đường tốc độ tối đa cho phép theo biển ghép số P.127b, P.127c, tương ứng với các phương án tổ chức giao thông. Biển báo hiệu lực của biển số P.127 (b,c) hết tác dụng.",
    "note": "Kể từ biển này, các xe được phép chạy với tốc độ tối đa đã quy định trong Luật Đường bộ và Luật Trật tự, an toàn giao thông đường bộ. Trường hợp \"Hết tất cả các lệnh cấm\" đặt biển số DP.135."
  },
  "DP.127c": {
    "meaning": "Báo hết đoạn đường tốc độ tối đa cho phép theo biển ghép số P.127b, P.127c, tương ứng với các phương án tổ chức giao thông. Biển báo hiệu lực của biển số P.127 (b,c) hết tác dụng.",
    "note": "Kể từ biển này, các xe được phép chạy với tốc độ tối đa đã quy định trong Luật Đường bộ và Luật Trật tự, an toàn giao thông đường bộ. Trường hợp \"Hết tất cả các lệnh cấm\" đặt biển số DP.135."
  },
  "P.128": {
    "meaning": "Báo cấm các loại xe sử dụng còi.",
    "note": "Chiều dài có hiệu lực của biển được báo bằng biển số S.501 \"Phạm vi tác dụng của biển\" đặt dưới biển chính (hoặc từ vị trí đặt biển đến vị trí đặt biển số DP.135 \"Hết tất cả các lệnh cấm\" nếu đồng thời có nhiều biển cấm khác hết tác dụng)."
  },
  "P.129": {
    "meaning": "Báo nơi đặt trạm kiểm tra; các loại phương tiện vận tải qua đó phải dừng lại để làm thủ tục kiểm tra, kiểm soát theo quy định.",
    "note": ""
  },
  "P.130": {
    "meaning": "Báo nơi cấm dừng xe và đỗ xe. Biển có hiệu lực cấm các loại xe cơ giới dừng và đỗ ở phía đường có đặt biển, trừ các xe được ưu tiên theo quy định. Xe ô tô buýt chạy theo hành trình quy định được hướng dẫn vị trí dừng thích hợp.",
    "note": "Hiệu lực cấm bắt đầu từ vị trí đặt biển đến nơi đường giao nhau hoặc đến vị trí quy định đỗ xe, dừng xe (hoặc đến vị trí đặt biển DP.135 \"Hết tất cả các lệnh cấm\" nếu đồng thời có nhiều biển cấm khác hết tác dụng). Nếu cần thể hiện đặc biệt thì vị trí bắt đầu cấm phải dùng biển S.503f, vị trí kết thúc dùng biển S.503d \"Hướng tác dụng của biển\" đặt bên dưới biển chính. Trường hợp chỉ cấm dừng, đỗ xe vào thời gian nhất định thì dùng biển S.508 (a, b). Trong phạm vi có hiệu lực của biển, nếu có chỗ mở dải phân cách cho phép xe quay đầu thì cần đặt thêm biển số P.130 nhắc lại."
  },
  "P.131a": {
    "meaning": "Báo nơi cấm đỗ xe, trừ các xe được ưu tiên theo quy định. Biển có hiệu lực cấm các loại xe cơ giới đỗ ở phía đường có đặt biển.",
    "note": "Hiệu lực cấm và thời gian cấm áp dụng theo quy định tại điểm b, c mục B.30 đối với biển P.130. Trong phạm vi có hiệu lực của biển, nếu có chỗ mở dải phân cách cho phép xe quay đầu thì cần đặt thêm biển nhắc lại."
  },
  "P.131b": {
    "meaning": "Báo nơi cấm đỗ xe, trừ các xe được ưu tiên theo quy định. Biển có hiệu lực cấm các loại xe cơ giới đỗ ở phía đường có đặt biển vào những ngày lẻ.",
    "note": "Hiệu lực cấm và thời gian cấm áp dụng theo quy định tại điểm b, c mục B.30 đối với biển P.130. Trong phạm vi có hiệu lực của biển, nếu có chỗ mở dải phân cách cho phép xe quay đầu thì cần đặt thêm biển nhắc lại."
  },
  "P.131c": {
    "meaning": "Báo nơi cấm đỗ xe, trừ các xe được ưu tiên theo quy định. Biển có hiệu lực cấm các loại xe cơ giới đỗ ở phía đường có đặt biển vào những ngày chẵn.",
    "note": "Hiệu lực cấm và thời gian cấm áp dụng theo quy định tại điểm b, c mục B.30 đối với biển P.130. Trong phạm vi có hiệu lực của biển, nếu có chỗ mở dải phân cách cho phép xe quay đầu thì cần đặt thêm biển nhắc lại."
  },
  "P.132": {
    "meaning": "Báo các loại xe (cơ giới và thô sơ), kể cả xe được ưu tiên theo quy định, phải nhường đường cho các loại xe cơ giới đang đi theo hướng ngược lại qua các đoạn đường hẹp hoặc cầu hẹp.",
    "note": "Khi đi vào đoạn đường hẹp có đặt biển mà trên hướng ngược lại đang có xe cơ giới đi tới thì phải dừng lại ở vị trí thích hợp để nhường đường."
  },
  "DP.133": {
    "meaning": "Báo hết đoạn đường cấm vượt.",
    "note": "Biển có tác dụng báo cho người tham gia giao thông biết hiệu lực của các biển số P.125 và P.126 hết tác dụng. Các xe cơ giới được phép vượt nhau nhưng phải theo quy định về điều kiện cho phép vượt nhau. Có thể đặt biển số DP.135 \"Hết tất cả các lệnh cấm\" nếu đồng thời có nhiều biển cấm khác hết tác dụng thay cho biển này."
  },
  "DP.134": {
    "meaning": "Báo hết đoạn đường tốc độ tối đa cho phép.",
    "note": "Biển có giá trị báo cho người tham gia giao thông biết hiệu lực của biển số P.127 hết tác dụng. Kể từ biển này, các xe được phép chạy với tốc độ tối đa đã quy định trong Luật Đường bộ và Luật Trật tự, an toàn giao thông đường bộ. Có thể đặt biển số DP.135 \"Hết tất cả các lệnh cấm\" nếu đồng thời có nhiều biển cấm khác hết tác dụng thay cho biển này."
  },
  "DP.135": {
    "meaning": "Báo hết đoạn đường mà nhiều biển báo cấm cùng hết hiệu lực.",
    "note": "Biển có giá trị báo cho người tham gia giao thông biết hiệu lực của biển số P.121 và nhiều biển cấm khác từ biển số P.125 đến biển số P.131 (a,b,c) được đặt trước đó cùng hết tác dụng."
  },
  "P.136": {
    "meaning": "Báo đường ở phía trước cấm tất cả các loại xe (trừ xe ưu tiên theo quy định) đi thẳng.",
    "note": "Biển được đặt ở vị trí ngay trước nút giao của đường cấm đi thẳng. Nếu có quy định cấm về thời gian và loại xe thì sử dụng biển báo phụ thời gian hoặc hình vẽ loại xe cấm."
  },
  "P.137": {
    "meaning": "Báo các ngả đường phía trước cấm tất cả các loại xe (trừ xe ưu tiên theo quy định) rẽ trái hay rẽ phải.",
    "note": "Biển được đặt ở vị trí ngay trước nút giao của đường cấm rẽ phải, rẽ trái. Nếu có quy định cấm về thời gian hoặc loại xe thì sử dụng biển báo phụ thời gian hoặc hình vẽ loại xe cấm."
  },
  "P.138": {
    "meaning": "Báo đường qua nút giao cấm tất cả các loại xe (trừ xe ưu tiên theo quy định) đi thẳng, rẽ trái.",
    "note": "Biển đặt ở vị trí ngay trước nút giao. Nếu có quy định cấm về thời gian hoặc loại xe thì sử dụng biển báo phụ thời gian hoặc hình vẽ loại xe cấm."
  },
  "P.139": {
    "meaning": "Báo đường qua nút giao cấm tất cả các loại xe (trừ xe ưu tiên theo quy định) đi thẳng, rẽ phải.",
    "note": "Biển đặt ở vị trí ngay trước nút giao. Nếu có quy định cấm về thời gian hoặc loại xe thì sử dụng biển báo phụ thời gian hoặc hình vẽ loại xe cấm."
  },
  "P.140": {
    "meaning": "Báo đường cấm xe công nông và các loại xe tương tự đi qua.",
    "note": ""
  },
  "R.122": {
    "meaning": "Báo các xe (cơ giới và thô sơ) dừng lại. Đây là biển hiệu lệnh dạng đặc biệt. Biển có hiệu lực buộc các loại xe cơ giới và thô sơ kể cả xe được ưu tiên theo quy định dừng lại trước biển hoặc trước vạch ngang đường và chỉ được phép đi khi thấy các tín hiệu (do người điều khiển giao thông hoặc đèn cờ) cho phép đi.",
    "note": "Trong trường hợp trên đường không đặt tín hiệu đèn cờ, không có người điều khiển giao thông hoặc các tín hiệu đèn không bật sáng thì người tham gia giao thông chỉ được phép đi khi trên đường không còn nguy cơ mất an toàn giao thông. Để đảm bảo quyền ưu tiên rẽ tại nơi giao nhau cho người tham gia giao thông ưu tiên, đặt trên đường không ưu tiên biển số R.122 kèm theo biển số S.506b \"Hướng đường ưu tiên\" bên dưới. Biển có hiệu lực bắt buộc người tham gia giao thông trên đường không ưu tiên phải nhường đường (trừ các xe được quyền ưu tiên theo quy định) cho xe trên đường ưu tiên được đi trước qua vị trí giao nhau. Khi tầm nhìn tại nơi đường giao nhau không đảm bảo, cần bố trí biển số R.122 kết hợp với biển phụ ghi chữ \"Dừng lại quan sát\" và vạch sơn gờ giảm tốc trên đường không ưu tiên. Trên đường không ưu tiên, trường hợp đã có biển số R.122 thì có thể không cần bố trí thêm biển W.208 báo hiệu giao với đường ưu tiên."
  },
  "R.301a": {
    "meaning": "Biển có hiệu lực bắt buộc các loại xe (thô sơ và cơ giới) phải đi theo hướng mũi tên chỉ, trừ xe được quyền ưu tiên theo quy định: các xe chỉ được đi thẳng.",
    "note": "Khi đặt biển ở trước nơi đường giao nhau thì hiệu lực tác dụng của biển là ở phạm vi khu vực nơi đường giao nhau phía sau biển, tức là cấm xe rẽ phải hay rẽ trái. Nếu biển này đặt ở sau nơi đường giao nhau (bắt đầu vào đoạn đường phố) thì hiệu lực tác dụng của biển là từ vị trí đặt biển đến nơi đường giao nhau. Trong trường hợp này cấm rẽ trái và quay đầu trong vùng tác dụng của biển, chỉ cho phép rẽ vào cổng nhà hoặc ngõ phố có trên đoạn đường từ nơi đường giao nhau đặt biển đến nơi đường giao nhau tiếp theo."
  },
  "R.301b": {
    "meaning": "Biển có hiệu lực bắt buộc các loại xe (thô sơ và cơ giới) phải đi theo hướng mũi tên chỉ, trừ xe được quyền ưu tiên theo quy định: các xe chỉ được rẽ phải.",
    "note": "Biển R.301(b,c) được đặt ở sau nơi đường giao nhau nhằm chỉ hướng cho phép xe đi ngang qua nơi đường giao nhau và ngăn chặn hướng đi ngược chiều trên đường phố với đường một chiều. Biển bắt buộc người tham gia giao thông chỉ được phép rẽ phải hoặc rẽ trái ở phạm vi nơi đường giao nhau trước mặt biển."
  },
  "R.301c": {
    "meaning": "Biển có hiệu lực bắt buộc các loại xe (thô sơ và cơ giới) phải đi theo hướng mũi tên chỉ, trừ xe được quyền ưu tiên theo quy định: các xe chỉ được rẽ trái.",
    "note": "Biển R.301(b,c) được đặt ở sau nơi đường giao nhau nhằm chỉ hướng cho phép xe đi ngang qua nơi đường giao nhau và ngăn chặn hướng đi ngược chiều trên đường phố với đường một chiều. Biển bắt buộc người tham gia giao thông chỉ được phép rẽ phải hoặc rẽ trái ở phạm vi nơi đường giao nhau trước mặt biển."
  },
  "R.301d": {
    "meaning": "Biển có hiệu lực bắt buộc các loại xe (thô sơ và cơ giới) phải đi theo hướng mũi tên chỉ, trừ xe được quyền ưu tiên theo quy định: các xe chỉ được rẽ phải.",
    "note": "Biển R.301(d,e) được đặt ở trước nơi đường giao nhau. Biển bắt buộc người tham gia giao thông chỉ được phép rẽ phải hoặc rẽ trái ở phạm vi nơi đường giao nhau đằng sau mặt biển."
  },
  "R.301e": {
    "meaning": "Biển có hiệu lực bắt buộc các loại xe (thô sơ và cơ giới) phải đi theo hướng mũi tên chỉ, trừ xe được quyền ưu tiên theo quy định: các xe chỉ được rẽ trái.",
    "note": "Biển R.301(d,e) được đặt ở trước nơi đường giao nhau. Biển bắt buộc người tham gia giao thông chỉ được phép rẽ phải hoặc rẽ trái ở phạm vi nơi đường giao nhau đằng sau mặt biển."
  },
  "R.301f": {
    "meaning": "Biển có hiệu lực bắt buộc các loại xe (thô sơ và cơ giới) phải đi theo hướng mũi tên chỉ, trừ xe được quyền ưu tiên theo quy định: các xe chỉ được đi thẳng và rẽ phải.",
    "note": "Biển được đặt ở trước nơi đường giao nhau. Biển bắt buộc người tham gia giao thông chỉ được phép đi thẳng hay rẽ phải ở phạm vi nơi đường giao nhau đằng sau mặt biển."
  },
  "R.301g": {
    "meaning": "Biển có hiệu lực bắt buộc các loại xe (thô sơ và cơ giới) phải đi theo hướng mũi tên chỉ, trừ xe được quyền ưu tiên theo quy định: các xe chỉ được đi thẳng và rẽ trái.",
    "note": "Biển được đặt ở trước nơi đường giao nhau và người tham gia giao thông chỉ được phép đi thẳng hay rẽ trái và được phép quay đầu xe để đi theo hướng ngược lại."
  },
  "R.301h": {
    "meaning": "Biển có hiệu lực bắt buộc các loại xe (thô sơ và cơ giới) phải đi theo hướng mũi tên chỉ, trừ xe được quyền ưu tiên theo quy định: các xe chỉ được rẽ trái và rẽ phải.",
    "note": "Biển được đặt ở sau nơi đường giao nhau nhằm ngăn ngừa chuyển động ngược chiều trên đường phố với đường một chiều. Biển bắt buộc người tham gia giao thông chỉ được phép rẽ trái, quay đầu hoặc rẽ phải ở phạm vi nơi đường giao nhau trước mặt biển."
  },
  "R.302a": {
    "meaning": "Báo hướng đi để qua một chướng ngại vật cho các loại xe (cơ giới và thô sơ). Biển có hiệu lực bắt buộc các loại xe phải đi vòng chướng ngại vật theo hướng mũi tên chỉ: chỉ được vòng sang phải.",
    "note": "Biển được đặt trước chướng ngại vật. Biển R.302(a,b) còn dùng kết hợp với biển P.102 tại dải phân cách để báo hiệu chiều đi của phần đường một chiều."
  },
  "R.302b": {
    "meaning": "Báo hướng đi để qua một chướng ngại vật cho các loại xe (cơ giới và thô sơ). Biển có hiệu lực bắt buộc các loại xe phải đi vòng chướng ngại vật theo hướng mũi tên chỉ: chỉ được vòng sang trái.",
    "note": "Biển được đặt trước chướng ngại vật. Biển R.302(a,b) còn dùng kết hợp với biển P.102 tại dải phân cách để báo hiệu chiều đi của phần đường một chiều."
  },
  "R.302c": {
    "meaning": "Báo hướng đi để qua một chướng ngại vật cho các loại xe (cơ giới và thô sơ). Biển có hiệu lực bắt buộc các loại xe phải đi vòng chướng ngại vật theo hướng mũi tên chỉ: phải vòng sang trái hoặc sang phải.",
    "note": "Biển được đặt trước chướng ngại vật."
  },
  "R.303": {
    "meaning": "Báo cho các loại xe (thô sơ và cơ giới) phải chạy vòng theo đảo an toàn ở nơi đường giao nhau. Biển có hiệu lực bắt buộc các loại xe muốn chuyển hướng phải chạy vòng theo đảo an toàn theo hướng mũi tên.",
    "note": ""
  },
  "R.304": {
    "meaning": "Báo đường dành cho xe thô sơ (kể cả xe của người khuyết tật) và người đi bộ. Biển có hiệu lực bắt buộc các loại xe thô sơ (kể cả xe của người khuyết tật) và người đi bộ phải dùng đường dành riêng này để đi.",
    "note": "Cấm các xe cơ giới kể cả xe gắn máy, các xe được ưu tiên theo quy định đi vào đường đã đặt biển này, trừ trường hợp đi cắt ngang qua nhưng phải đảm bảo tuyệt đối an toàn cho xe thô sơ và người đi bộ."
  },
  "R.305": {
    "meaning": "Báo đường dành cho người đi bộ.",
    "note": "Các loại xe cơ giới và thô sơ (trừ xe đạp và xe lăn của người khuyết tật), kể cả các xe được ưu tiên theo quy định, không được phép đi vào đường đã đặt biển này, trừ trường hợp đi cắt ngang nhưng phải đảm bảo tuyệt đối an toàn cho người đi bộ."
  },
  "R.306": {
    "meaning": "Báo tốc độ tối thiểu cho phép các xe cơ giới chạy. Biển có hiệu lực bắt buộc các loại xe cơ giới vận hành với tốc độ không nhỏ hơn trị số ghi trên biển trong điều kiện giao thông thuận lợi và an toàn.",
    "note": "Các loại xe có tốc độ tối đa theo quy định của nhà sản xuất không đạt tốc độ tối thiểu đã ghi trên biển không được phép đi vào đường này. Trị số ghi trên biển chỉ tốc độ tối thiểu cho phép tính bằng km/h và được quy định tùy theo tiêu chuẩn kỹ thuật của cầu đường và tổ chức giao thông, không được quy định trị số lớn hơn trị số tốc độ an toàn. Kiểu biển này chỉ áp dụng trên những đoạn đường cần nâng cao năng lực thông xe, ở ngoài khu đông dân cư, xe chạy với tốc độ cao."
  },
  "R.307": {
    "meaning": "Báo đến hết đoạn đường tốc độ tối thiểu (biển \"Hết hạn chế tốc độ tối thiểu\"); có thể đặt biển DP.135 \"Hết tất cả các lệnh cấm\" nếu đồng thời có nhiều biển cấm khác hết tác dụng.",
    "note": "Biển có giá trị báo cho người tham gia giao thông biết hiệu lực của biển R.306 hết tác dụng, kể từ biển này các xe được phép chạy chậm hơn trị số ghi trên biển nhưng không được gây cản trở các xe khác."
  },
  "R.308a": {
    "meaning": "Biểu thị phía trước có cầu vượt, xe có thể đi thẳng hoặc theo chỉ dẫn trên hình vẽ để rẽ trái (biển \"Tuyến đường cầu vượt cắt qua\").",
    "note": "Biển đặt tại vị trí thích hợp trước cầu vượt để hướng dẫn xe đi thẳng hoặc rẽ trái (hay rẽ phải)."
  },
  "R.308b": {
    "meaning": "Biểu thị phía trước có cầu vượt, xe có thể đi thẳng hoặc theo chỉ dẫn trên hình vẽ để rẽ phải (biển \"Tuyến đường cầu vượt cắt qua\").",
    "note": "Biển đặt tại vị trí thích hợp trước cầu vượt để hướng dẫn xe đi thẳng hoặc rẽ trái (hay rẽ phải)."
  },
  "R.309": {
    "meaning": "Biểu thị xe cộ đi đến vị trí đặt biển thì phải ấn còi.",
    "note": "Đặt biển ở trước khúc đường ngoặt gấp hoặc sắp vào đường đèo dốc dọc lớn hơn 10%, tầm nhìn bị hạn chế."
  },
  "R.310a": {
    "meaning": "Báo cho các loại xe chở hàng nguy hiểm phải đi theo hướng quy định (hướng rẽ trái).",
    "note": "Tùy theo hướng đi mà chọn kiểu biển cho phù hợp."
  },
  "R.310b": {
    "meaning": "Báo cho các loại xe chở hàng nguy hiểm phải đi theo hướng quy định (hướng đi thẳng).",
    "note": "Tùy theo hướng đi mà chọn kiểu biển cho phù hợp."
  },
  "R.310c": {
    "meaning": "Báo cho các loại xe chở hàng nguy hiểm phải đi theo hướng quy định (hướng rẽ phải).",
    "note": "Tùy theo hướng đi mà chọn kiểu biển cho phù hợp."
  },
  "R.403a": {
    "meaning": "Báo hiệu bắt đầu đường dành cho các loại ô tô đi lại.",
    "note": "Ngoài các loại phương tiện quy định trên biển được đi lại, các loại phương tiện giao thông khác không được phép đi vào đoạn đường có đặt biển này."
  },
  "R.403b": {
    "meaning": "Báo hiệu bắt đầu đường dành cho các loại ô tô, xe máy đi lại.",
    "note": "Ngoài các loại phương tiện quy định trên biển được đi lại, các loại phương tiện giao thông khác không được phép đi vào đoạn đường có đặt biển này."
  },
  "R.403c": {
    "meaning": "Báo hiệu bắt đầu đường dành cho xe buýt đi lại.",
    "note": "Ngoài các loại phương tiện quy định trên biển được đi lại, các loại phương tiện giao thông khác không được phép đi vào đoạn đường có đặt biển này."
  },
  "R.403d": {
    "meaning": "Báo hiệu bắt đầu đường dành cho xe ô tô con đi lại.",
    "note": "Ngoài các loại phương tiện quy định trên biển được đi lại, các loại phương tiện giao thông khác không được phép đi vào đoạn đường có đặt biển này."
  },
  "R.403e": {
    "meaning": "Báo hiệu bắt đầu đường dành cho xe máy đi lại.",
    "note": "Ngoài các loại phương tiện quy định trên biển được đi lại, các loại phương tiện giao thông khác không được phép đi vào đoạn đường có đặt biển này."
  },
  "R.403f": {
    "meaning": "Báo hiệu bắt đầu đường dành cho xe máy (kể cả xe gắn máy) và xe đạp (kể cả xe thô sơ) đi lại.",
    "note": "Ngoài các loại phương tiện quy định trên biển được đi lại, các loại phương tiện giao thông khác không được phép đi vào đoạn đường có đặt biển này."
  },
  "R.403g": {
    "meaning": "Báo hiệu bắt đầu đường dành cho xe chở hàng bốn bánh gắn động cơ đi lại.",
    "note": "Ngoài các loại phương tiện quy định trên biển được đi lại, các loại phương tiện giao thông khác không được phép đi vào đoạn đường có đặt biển này."
  },
  "R.403h": {
    "meaning": "Báo hiệu bắt đầu đường dành cho xe chở người bốn bánh gắn động cơ đi lại.",
    "note": "Ngoài các loại phương tiện quy định trên biển được đi lại, các loại phương tiện giao thông khác không được phép đi vào đoạn đường có đặt biển này."
  },
  "R.403k": {
    "meaning": "Báo hiệu bắt đầu đường dành cho xe chở hàng, xe chở người bốn bánh gắn động cơ đi lại.",
    "note": "Ngoài các loại phương tiện quy định trên biển được đi lại, các loại phương tiện giao thông khác không được phép đi vào đoạn đường có đặt biển này."
  },
  "R.404a": {
    "meaning": "Báo đến hết đoạn đường dành cho các loại ô tô đi lại.",
    "note": "Hình vẽ trên biển giống biển R.403a nhưng có thêm vạch chéo đỏ từ góc phía trên bên phải xuống phía dưới bên trái."
  },
  "R.404b": {
    "meaning": "Báo đến hết đoạn đường dành cho các loại ô tô, xe máy đi lại.",
    "note": "Hình vẽ trên biển giống biển R.403b nhưng có thêm vạch chéo đỏ từ góc phía trên bên phải xuống phía dưới bên trái."
  },
  "R.404c": {
    "meaning": "Báo đến hết đoạn đường dành cho xe buýt đi lại.",
    "note": "Hình vẽ trên biển giống biển R.403c nhưng có thêm vạch chéo đỏ từ góc phía trên bên phải xuống phía dưới bên trái."
  },
  "R.404d": {
    "meaning": "Báo đến hết đoạn đường dành cho xe ô tô con đi lại.",
    "note": "Hình vẽ trên biển giống biển R.403d nhưng có thêm vạch chéo đỏ từ góc phía trên bên phải xuống phía dưới bên trái."
  },
  "R.404e": {
    "meaning": "Báo đến hết đoạn đường dành cho xe máy đi lại.",
    "note": "Hình vẽ trên biển giống biển R.403e nhưng có thêm vạch chéo đỏ từ góc phía trên bên phải xuống phía dưới bên trái."
  },
  "R.404f": {
    "meaning": "Báo đến hết đoạn đường dành cho xe máy (kể cả xe gắn máy) và xe đạp (kể cả xe thô sơ) đi lại.",
    "note": "Hình vẽ trên biển giống biển R.403f nhưng có thêm vạch chéo đỏ từ góc phía trên bên phải xuống phía dưới bên trái."
  },
  "R.404g": {
    "meaning": "Báo đến hết đoạn đường dành cho xe chở hàng bốn bánh gắn động cơ đi lại.",
    "note": "Hình vẽ trên biển giống biển R.403g nhưng có thêm vạch chéo đỏ từ góc phía trên bên phải xuống phía dưới bên trái."
  },
  "R.404h": {
    "meaning": "Báo đến hết đoạn đường dành cho xe chở người bốn bánh gắn động cơ đi lại.",
    "note": "Hình vẽ trên biển giống biển R.403h nhưng có thêm vạch chéo đỏ từ góc phía trên bên phải xuống phía dưới bên trái."
  },
  "R.404k": {
    "meaning": "Báo đến hết đoạn đường dành cho xe chở hàng, xe chở người bốn bánh gắn động cơ đi lại.",
    "note": "Hình vẽ trên biển giống biển R.403k nhưng có thêm vạch chéo đỏ từ góc phía trên bên phải xuống phía dưới bên trái."
  },
  "R.411": {
    "meaning": "Báo hiệu cho người tham gia giao thông biết số lượng làn đường trên mặt đường và hướng đi trên mỗi làn đường theo vạch kẻ đường. Biển có tác dụng bắt buộc người tham gia giao thông phải đi đúng làn đường đã được chỉ dẫn hướng phù hợp với hành trình của xe.",
    "note": "Biển sử dụng phối hợp với vạch kẻ đường (loại vạch 9.3: vạch mũi tên chỉ hướng trên mặt đường). Tùy theo tình hình thực tế về số lượng làn đường và hướng đi trên mỗi làn đường mà có ký hiệu phù hợp. Số làn đường và hướng mũi tên tùy theo yêu cầu chỉ dẫn thực tế mà vẽ cho phù hợp. Hình trên biển số R.411 chỉ là một trường hợp."
  },
  "R.412a": {
    "meaning": "Báo hiệu làn đường dành cho xe ô tô khách: làn đường dành riêng cho ô tô khách (kể cả ô tô buýt).",
    "note": "Biển được đặt phía trên làn xe, ở đầu đường theo chiều xe chạy. Các loại xe khác không được đi vào làn đường có đặt biển này (trừ các xe được quyền ưu tiên theo quy định). Khi đến gần nơi đường bộ giao nhau, xe được phép chuyển làn để đi theo hành trình mong muốn. Việc chuyển làn phải thực hiện theo đúng các quy định. Trong trường hợp cần phân làn các loại xe khách theo số chỗ ngồi thì ghi số chỗ ngồi cho phép của xe khách lên thân xe trong hình vẽ của biển (Ví dụ: \"<16c\"). Khi báo hiệu làn đường dành riêng cho xe buýt nhanh, bổ sung thêm cụm từ \"BRT\" trên biển số R.412a."
  },
  "R.412b": {
    "meaning": "Báo hiệu làn đường dành cho xe ô tô con.",
    "note": "Biển được đặt phía trên làn xe, ở đầu đường theo chiều xe chạy. Các loại xe khác không được đi vào làn đường có đặt biển này (trừ các xe được quyền ưu tiên theo quy định). Khi đến gần nơi đường bộ giao nhau, xe được phép chuyển làn để đi theo hành trình mong muốn. Việc chuyển làn phải thực hiện theo đúng các quy định."
  },
  "R.412c": {
    "meaning": "Báo hiệu làn đường dành cho xe ô tô tải.",
    "note": "Biển được đặt phía trên làn xe, ở đầu đường theo chiều xe chạy. Các loại xe khác không được đi vào làn đường có đặt biển này (trừ các xe được quyền ưu tiên theo quy định). Khi đến gần nơi đường bộ giao nhau, xe được phép chuyển làn để đi theo hành trình mong muốn. Việc chuyển làn phải thực hiện theo đúng các quy định. Trong trường hợp cần phân làn các loại xe tải theo khối lượng chuyên chở cho phép thì ghi trị số khối lượng chuyên chở cho phép của xe tải lên thân xe trong hình vẽ của biển (Ví dụ: \"<3,5t\")."
  },
  "R.412d": {
    "meaning": "Báo hiệu làn đường dành cho xe máy: làn đường dành riêng cho xe máy và xe gắn máy.",
    "note": "Biển được đặt phía trên làn xe, ở đầu đường theo chiều xe chạy. Các loại xe khác không được đi vào làn đường có đặt biển này (trừ các xe được quyền ưu tiên theo quy định). Khi đến gần nơi đường bộ giao nhau, xe được phép chuyển làn để đi theo hành trình mong muốn. Việc chuyển làn phải thực hiện theo đúng các quy định."
  },
  "R.412e": {
    "meaning": "Báo hiệu làn đường dành cho xe buýt.",
    "note": "Biển được đặt phía trên làn xe, ở đầu đường theo chiều xe chạy. Các loại xe khác không được đi vào làn đường có đặt biển này (trừ các xe được quyền ưu tiên theo quy định). Khi đến gần nơi đường bộ giao nhau, xe được phép chuyển làn để đi theo hành trình mong muốn. Việc chuyển làn phải thực hiện theo đúng các quy định. Riêng biển này, nếu vạch sơn phân làn dành cho xe buýt có dạng nét đứt, các xe khác có thể đi vào làn xe này nhưng phải ưu tiên cho xe buýt (phải nhường đường, chuyển sang làn khác để không ảnh hưởng đến việc vận hành của xe buýt); trường hợp vạch sơn phân làn dành cho xe buýt là nét liền, các phương tiện khác không được đi vào làn đường dành cho xe buýt."
  },
  "R.412f": {
    "meaning": "Báo hiệu làn đường dành cho xe ô tô: làn đường dành cho các loại xe ô tô.",
    "note": "Biển được đặt phía trên làn xe, ở đầu đường theo chiều xe chạy. Các loại xe khác không được đi vào làn đường có đặt biển này (trừ các xe được quyền ưu tiên theo quy định). Khi đến gần nơi đường bộ giao nhau, xe được phép chuyển làn để đi theo hành trình mong muốn. Việc chuyển làn phải thực hiện theo đúng các quy định."
  },
  "R.412g": {
    "meaning": "Báo hiệu làn đường dành cho xe máy và xe đạp: làn đường dành riêng cho xe máy (kể cả xe gắn máy) và xe đạp (kể cả các loại xe thô sơ khác).",
    "note": "Biển được đặt phía trên làn xe, ở đầu đường theo chiều xe chạy. Các loại xe khác không được đi vào làn đường có đặt biển này (trừ các xe được quyền ưu tiên theo quy định). Khi đến gần nơi đường bộ giao nhau, xe được phép chuyển làn để đi theo hành trình mong muốn. Việc chuyển làn phải thực hiện theo đúng các quy định."
  },
  "R.412h": {
    "meaning": "Báo hiệu làn đường dành cho xe đạp: làn đường dành riêng cho xe đạp (kể cả các loại xe thô sơ khác).",
    "note": "Biển được đặt phía trên làn xe, ở đầu đường theo chiều xe chạy. Các loại xe khác không được đi vào làn đường có đặt biển này (trừ các xe được quyền ưu tiên theo quy định). Khi đến gần nơi đường bộ giao nhau, xe được phép chuyển làn để đi theo hành trình mong muốn. Việc chuyển làn phải thực hiện theo đúng các quy định."
  },
  "R.412i": {
    "meaning": "Báo khi kết thúc làn đường dành cho xe ô tô khách đi lại.",
    "note": ""
  },
  "R.412j": {
    "meaning": "Báo khi kết thúc làn đường dành cho xe ô tô con đi lại.",
    "note": ""
  },
  "R.412k": {
    "meaning": "Báo khi kết thúc làn đường dành cho xe ô tô tải đi lại.",
    "note": ""
  },
  "R.412l": {
    "meaning": "Báo khi kết thúc làn đường dành cho xe máy đi lại.",
    "note": ""
  },
  "R.412m": {
    "meaning": "Báo khi kết thúc làn đường dành riêng cho xe buýt đi lại.",
    "note": ""
  },
  "R.412n": {
    "meaning": "Báo khi kết thúc làn đường dành cho xe ô tô đi lại.",
    "note": ""
  },
  "R.412o": {
    "meaning": "Báo khi kết thúc làn đường dành cho xe máy và xe đạp đi lại.",
    "note": ""
  },
  "R.412p": {
    "meaning": "Báo khi kết thúc làn đường dành cho xe đạp đi lại.",
    "note": ""
  },
  "R.415a": {
    "meaning": "Báo hiệu cho người tham gia giao thông biết số lượng làn đường và loại xe được phép lưu thông trên từng làn đường theo quy định (biển \"Biển gộp làn đường theo phương tiện\"). Biển không áp dụng với các xe chuyển làn để ra vào hoặc dừng, đỗ bên đường.",
    "note": "Tùy theo tình hình thực tế về số lượng làn đường và phương án tổ chức giao thông mà sử dụng các ký hiệu phương tiện trên các làn cho phù hợp. Hình trên biển số R.415a chỉ là một trường hợp. Căn cứ vào vạch sơn thực tế trên đường để thực hiện việc chuyển làn cho phù hợp giữa các làn được phép lưu thông. Khi đến gần nơi đường bộ giao nhau, xe được phép chuyển làn để đi theo hành trình mong muốn. Việc chuyển làn phải thực hiện theo đúng các quy định. Biển R.415 là biển hình chữ nhật nền màu xanh, trên đó thể hiện hình vẽ các loại phương tiện cho phép sử dụng trên từng làn đường. Biển đặt bên đường hoặc treo trên cột cần vươn, giá long môn. Biển này chỉ áp dụng với những đoạn đường có 2 đến 4 làn đường cơ giới cho mỗi hướng lưu thông."
  },
  "R.415b": {
    "meaning": "Chỉ dẫn hết đoạn đường lưu thông trên từng làn đường theo quy định (biển \"Kết thúc làn đường theo phương tiện\").",
    "note": "Khi đến gần nơi đường bộ giao nhau, xe được phép chuyển làn để đi theo hành trình mong muốn. Việc chuyển làn phải thực hiện theo đúng các quy định. Biển R.415 là biển hình chữ nhật nền màu xanh, trên đó thể hiện hình vẽ các loại phương tiện cho phép sử dụng trên từng làn đường. Biển đặt bên đường hoặc treo trên cột cần vươn, giá long môn."
  },
  "R.420": {
    "meaning": "Báo hiệu bắt đầu đoạn đường vào phạm vi khu đông dân cư. Biển có tác dụng báo cho người tham gia giao thông biết phạm vi phải tuân theo những quy định đi đường được áp dụng ở khu đông dân cư.",
    "note": "Đoạn đường qua khu vực đông dân cư được xác định bắt đầu bằng biển số R.420 \"Bắt đầu khu đông dân cư\" và kết thúc bằng biển số R.421 \"Hết khu đông dân cư\". Đối với đoạn đường nằm trong đô thị: căn cứ vào mức độ đô thị hóa và mật độ dân cư sinh sống bên đường để đặt biển báo hiệu \"Bắt đầu khu đông dân cư\" (biển số R.420) và biển báo hiệu \"Hết khu đông dân cư\" (biển số R.421) trên các tuyến đường ở vị trí vào, ra đô thị cho phù hợp (không đặt biển báo theo địa giới hành chính được quy hoạch, nếu chưa đô thị hóa hoặc dân cư thưa thớt); biển số R.420 có hiệu lực khu đông dân cư đối với tất cả các tuyến đường nằm trong khu đông dân cư đô thị cho đến vị trí đặt biển số R.421. Đối với đoạn đường nằm ngoài đô thị: đoạn đường được xác định là qua khu đông dân cư khi có chiều dài từ 500 m trở lên, khoảng cách từ nhà tới mép đường (phần xe chạy) từ 6m trở xuống và mật độ các lối ra vào nhà trung bình dưới 10 m; ngoài ra, trong trường hợp đặc biệt khác như tại các nút giao cần phải hạn chế tốc độ mà xen kẹp ngắn với khu dân cư cũng có thể kéo dài khu dân cư qua các nút giao. Trong phạm vi biển số R.420 có hiệu lực, khi gặp biển báo tốc độ tối đa cho phép (biển số P.127) người tham gia giao thông phải chấp hành quy định của biển số P.127."
  },
  "R.421": {
    "meaning": "Báo hiệu hết đoạn đường qua phạm vi khu đông dân cư. Biển có tác dụng báo cho người tham gia giao thông biết phạm vi phải tuân theo những quy định đi đường được áp dụng ở khu đông dân cư đã hết hiệu lực.",
    "note": "Báo cho người tham gia giao thông biết các quy định riêng áp dụng cho khu đông dân cư đã hết hiệu lực."
  },
  "R.E9a": {
    "meaning": "Cấm đỗ xe trong khu vực.",
    "note": "Biển \"Bắt đầu vào khu vực\" báo cấm, hạn chế hay chỉ dẫn có hiệu lực cho tất cả các tuyến đường trong một khu vực (hiệu lực cho cả khu vực). Từ ZONE được biểu thị ở phía trên và chi tiết cấm, hạn chế hay chỉ dẫn được biểu thị ở bên dưới."
  },
  "R.E9b": {
    "meaning": "Cấm đỗ xe theo giờ trong khu vực.",
    "note": "Biển \"Bắt đầu vào khu vực\" báo cấm, hạn chế hay chỉ dẫn có hiệu lực cho tất cả các tuyến đường trong một khu vực (hiệu lực cho cả khu vực). Từ ZONE được biểu thị ở phía trên và chi tiết cấm, hạn chế hay chỉ dẫn được biểu thị ở bên dưới."
  },
  "R.E9c": {
    "meaning": "Quy định khu vực đỗ xe.",
    "note": "Biển \"Bắt đầu vào khu vực\" báo cấm, hạn chế hay chỉ dẫn có hiệu lực cho tất cả các tuyến đường trong một khu vực (hiệu lực cho cả khu vực). Từ ZONE được biểu thị ở phía trên và chi tiết cấm, hạn chế hay chỉ dẫn được biểu thị ở bên dưới."
  },
  "R.E9d": {
    "meaning": "Quy định hạn chế tốc độ tối đa trong khu vực.",
    "note": "Biển \"Bắt đầu vào khu vực\" báo cấm, hạn chế hay chỉ dẫn có hiệu lực cho tất cả các tuyến đường trong một khu vực (hiệu lực cho cả khu vực). Từ ZONE được biểu thị ở phía trên và chi tiết cấm, hạn chế hay chỉ dẫn được biểu thị ở bên dưới."
  },
  "R.E10a": {
    "meaning": "Báo hiệu hết cấm đỗ xe trong khu vực.",
    "note": "Biển \"Ra khỏi khu vực\" để chỉ dẫn ra khỏi khu vực có báo cấm, hạn chế hay chỉ dẫn có hiệu lực trong một khu vực."
  },
  "R.E10b": {
    "meaning": "Báo hiệu hết cấm đỗ xe theo giờ trong khu vực.",
    "note": "Biển \"Ra khỏi khu vực\" để chỉ dẫn ra khỏi khu vực có báo cấm, hạn chế hay chỉ dẫn có hiệu lực trong một khu vực."
  },
  "R.E10c": {
    "meaning": "Quy định hết khu vực đỗ xe.",
    "note": "Biển \"Ra khỏi khu vực\" để chỉ dẫn ra khỏi khu vực có báo cấm, hạn chế hay chỉ dẫn có hiệu lực trong một khu vực."
  },
  "R.E10d": {
    "meaning": "Quy định hết hạn chế tốc độ tối đa trong khu vực.",
    "note": "Biển \"Ra khỏi khu vực\" để chỉ dẫn ra khỏi khu vực có báo cấm, hạn chế hay chỉ dẫn có hiệu lực trong một khu vực."
  },
  "R.E11a": {
    "meaning": "Chỉ dẫn đoạn đường đi qua hầm có áp dụng các quy định giao thông riêng biệt.",
    "note": ""
  },
  "R.E11b": {
    "meaning": "Chỉ dẫn hết đoạn đường qua hầm, các quy định giao thông riêng không còn áp dụng.",
    "note": ""
  },
  "W.201a": {
    "meaning": "Báo trước sắp đến một chỗ ngoặt nguy hiểm vòng bên trái.",
    "note": "Áp dụng khi đường cong có góc chuyển hướng ≥ 45° hoặc bán kính nhỏ (≤ 100 m ở vùng đồng bằng, ≤ 40 m ở vùng núi). Ở nơi khó quan sát (cây rậm, sương mù) hoặc đường cong đầu tiên sau đoạn thẳng dài từ 1 km trở lên, đều coi là chỗ ngoặt nguy hiểm không phân biệt góc hay bán kính."
  },
  "W.201b": {
    "meaning": "Báo trước sắp đến một chỗ ngoặt nguy hiểm vòng bên phải.",
    "note": "Áp dụng khi đường cong có góc chuyển hướng ≥ 45° hoặc bán kính nhỏ (≤ 100 m ở vùng đồng bằng, ≤ 40 m ở vùng núi). Ở nơi khó quan sát (cây rậm, sương mù) hoặc đường cong đầu tiên sau đoạn thẳng dài từ 1 km trở lên, đều coi là chỗ ngoặt nguy hiểm không phân biệt góc hay bán kính."
  },
  "W.201c": {
    "meaning": "Báo trước sắp đến chỗ ngoặt nguy hiểm có khả năng gây lật các xe có trọng tâm cao và trọng tải lớn như xe tải, xe buýt giường nằm, xe chở chất lỏng, v.v... Biển báo chỗ ngoặt nguy hiểm có nguy cơ lật xe bên phải khi đường cong vòng sang trái.",
    "note": ""
  },
  "W.201d": {
    "meaning": "Báo trước sắp đến chỗ ngoặt nguy hiểm có khả năng gây lật các xe có trọng tâm cao và trọng tải lớn như xe tải, xe buýt giường nằm, xe chở chất lỏng, v.v... Biển báo chỗ ngoặt nguy hiểm có nguy cơ lật xe bên trái khi đường cong vòng bên phải.",
    "note": ""
  },
  "W.202a": {
    "meaning": "Báo trước sắp đến hai chỗ ngoặt ngược chiều nhau liên tiếp. Biển đặt trong trường hợp có từ 2 chỗ ngoặt, ở gần nhau, trong đó có ít nhất một chỗ ngoặt nguy hiểm mà chỗ ngoặt đầu tiên hướng vòng bên trái.",
    "note": "Hai chỗ ngoặt gọi là gần nhau khi đoạn thẳng từ tiếp cuối của đường cong trước đến tiếp đầu của đường cong tiếp sau nhỏ hơn 160 m."
  },
  "W.202b": {
    "meaning": "Báo trước sắp đến hai chỗ ngoặt ngược chiều nhau liên tiếp. Biển đặt trong trường hợp có từ 2 chỗ ngoặt, ở gần nhau, trong đó có ít nhất một chỗ ngoặt nguy hiểm mà chỗ ngoặt đầu tiên hướng vòng bên phải.",
    "note": "Hai chỗ ngoặt gọi là gần nhau khi đoạn thẳng từ tiếp cuối của đường cong trước đến tiếp đầu của đường cong tiếp sau nhỏ hơn 160 m."
  },
  "W.203a": {
    "meaning": "Báo trước sắp đến một đoạn đường bị thu hẹp đột ngột. Biển đặt trong trường hợp đường bị thu hẹp cả hai bên.",
    "note": "Đoạn đường bị thu hẹp là đoạn đường mà phần xe chạy bị thu hẹp lại, các làn xe đi ngược chiều nhau gặp khó khăn, nguy hiểm và khả năng thông qua giảm đột ngột so với đoạn đường trước đó. Sau khi đặt biển W.203 (a,b,c) nếu đường bị thu hẹp đến mức không có khả năng thông qua cho hai xe đi ngược chiều thì đặt trước vị trí thu hẹp các biển xác định quyền ưu tiên của chiều đi (biển số P.132 và biển số I.406). Ở tất cả những vị trí đường bị hẹp, người tham gia giao thông phải chú ý quan sát giao thông ngược chiều. Xe đi ở chiều đường bị thu hẹp phải nhường đường cho xe đi ngược chiều. Nếu trước vị trí bị thu hẹp có đặt biển số P.132 thì phải nhường cho xe chạy ngược chiều; nếu đặt biển số I.406, thì xe được ưu tiên qua đường hẹp trước và xe ngược chiều có trách nhiệm chờ đợi."
  },
  "W.203b": {
    "meaning": "Báo trước sắp đến một đoạn đường bị thu hẹp đột ngột. Biển đặt trong trường hợp đường bị thu hẹp về phía trái.",
    "note": "Đoạn đường bị thu hẹp là đoạn đường mà phần xe chạy bị thu hẹp lại, các làn xe đi ngược chiều nhau gặp khó khăn, nguy hiểm và khả năng thông qua giảm đột ngột so với đoạn đường trước đó. Sau khi đặt biển W.203 (a,b,c) nếu đường bị thu hẹp đến mức không có khả năng thông qua cho hai xe đi ngược chiều thì đặt trước vị trí thu hẹp các biển xác định quyền ưu tiên của chiều đi (biển số P.132 và biển số I.406). Ở tất cả những vị trí đường bị hẹp, người tham gia giao thông phải chú ý quan sát giao thông ngược chiều. Xe đi ở chiều đường bị thu hẹp phải nhường đường cho xe đi ngược chiều. Nếu trước vị trí bị thu hẹp có đặt biển số P.132 thì phải nhường cho xe chạy ngược chiều; nếu đặt biển số I.406, thì xe được ưu tiên qua đường hẹp trước và xe ngược chiều có trách nhiệm chờ đợi."
  },
  "W.203c": {
    "meaning": "Báo trước sắp đến một đoạn đường bị thu hẹp đột ngột. Biển đặt trong trường hợp đường bị thu hẹp về phía phải.",
    "note": "Đoạn đường bị thu hẹp là đoạn đường mà phần xe chạy bị thu hẹp lại, các làn xe đi ngược chiều nhau gặp khó khăn, nguy hiểm và khả năng thông qua giảm đột ngột so với đoạn đường trước đó. Sau khi đặt biển W.203 (a,b,c) nếu đường bị thu hẹp đến mức không có khả năng thông qua cho hai xe đi ngược chiều thì đặt trước vị trí thu hẹp các biển xác định quyền ưu tiên của chiều đi (biển số P.132 và biển số I.406). Ở tất cả những vị trí đường bị hẹp, người tham gia giao thông phải chú ý quan sát giao thông ngược chiều. Xe đi ở chiều đường bị thu hẹp phải nhường đường cho xe đi ngược chiều. Nếu trước vị trí bị thu hẹp có đặt biển số P.132 thì phải nhường cho xe chạy ngược chiều; nếu đặt biển số I.406, thì xe được ưu tiên qua đường hẹp trước và xe ngược chiều có trách nhiệm chờ đợi."
  },
  "W.204": {
    "meaning": "Báo trước sắp đến đoạn đường do sửa chữa hoặc có trở ngại ở một phía đường mà phải tổ chức đi lại cho phương tiện cả hai chiều trên phía đường còn lại; hoặc báo trước đoạn đường đôi tạm thời hoặc đoạn đường có chiều xe đi và về đi chung.",
    "note": "Các đoạn đầu và cuối đường có dải phân cách giữa chuyển tiếp sang đường đi chung hai chiều hoặc khi hết đoạn đường một chiều thì đặt biển này."
  },
  "W.205a": {
    "meaning": "Báo trước sắp đến nơi giao nhau cùng mức của các tuyến đường cùng cấp (không có đường nào ưu tiên) trên cùng một mặt bằng.",
    "note": "Biển được đặt trước nơi đường giao nhau ở ngoài phạm vi nội thành, nội thị là chủ yếu. Trong nội thành, nội thị có thể châm chước không đặt biển này."
  },
  "W.205b": {
    "meaning": "Báo trước sắp đến nơi giao nhau cùng mức của các tuyến đường cùng cấp (không có đường nào ưu tiên) trên cùng một mặt bằng.",
    "note": "Biển được đặt trước nơi đường giao nhau ở ngoài phạm vi nội thành, nội thị là chủ yếu. Trong nội thành, nội thị có thể châm chước không đặt biển này."
  },
  "W.205c": {
    "meaning": "Báo trước sắp đến nơi giao nhau cùng mức của các tuyến đường cùng cấp (không có đường nào ưu tiên) trên cùng một mặt bằng.",
    "note": "Biển được đặt trước nơi đường giao nhau ở ngoài phạm vi nội thành, nội thị là chủ yếu. Trong nội thành, nội thị có thể châm chước không đặt biển này."
  },
  "W.205d": {
    "meaning": "Báo trước sắp đến nơi giao nhau cùng mức của các tuyến đường cùng cấp (không có đường nào ưu tiên) trên cùng một mặt bằng.",
    "note": "Biển được đặt trước nơi đường giao nhau ở ngoài phạm vi nội thành, nội thị là chủ yếu. Trong nội thành, nội thị có thể châm chước không đặt biển này."
  },
  "W.205e": {
    "meaning": "Báo trước sắp đến nơi giao nhau cùng mức của các tuyến đường cùng cấp (không có đường nào ưu tiên) trên cùng một mặt bằng.",
    "note": "Biển được đặt trước nơi đường giao nhau ở ngoài phạm vi nội thành, nội thị là chủ yếu. Trong nội thành, nội thị có thể châm chước không đặt biển này."
  },
  "W.206": {
    "meaning": "Báo trước nơi giao nhau có bố trí đảo an toàn ở giữa nút giao, các loại xe qua nút giao phải đi vòng xuyến quanh đảo an toàn theo chiều mũi tên.",
    "note": "Trong nội thành, nội thị có thể không đặt biển này."
  },
  "W.207a": {
    "meaning": "Trên đường ưu tiên, báo trước sắp đến nơi giao nhau với đường không ưu tiên (đường nhánh).",
    "note": "Tùy theo hình dạng nơi giao nhau và hướng đường ưu tiên hay không ưu tiên để chọn kiểu biển hoặc vẽ hình dạng hình vẽ cho phù hợp với thực tế nút giao. Tại chỗ đường giao với các ngõ, ngách, hẻm hoặc tương tự, tùy theo điều kiện giao thông có thể xem xét sử dụng biển số W.207 khi cần thiết. Biển được đặt trước nơi đường giao nhau ở ngoài phạm vi nội thành, nội thị là chính (trong nội thành, nội thị tùy theo điều kiện thực tế để sử dụng biển cho phù hợp). Các xe đi trên đường có đặt biển này được quyền ưu tiên qua nơi giao nhau, chỉ phải nhường đường cho các loại xe được quyền ưu tiên theo quy định."
  },
  "W.207b": {
    "meaning": "Trên đường ưu tiên, báo trước sắp đến nơi giao nhau với đường không ưu tiên (đường nhánh).",
    "note": "Tùy theo hình dạng nơi giao nhau và hướng đường ưu tiên hay không ưu tiên để chọn kiểu biển hoặc vẽ hình dạng hình vẽ cho phù hợp với thực tế nút giao. Tại chỗ đường giao với các ngõ, ngách, hẻm hoặc tương tự, tùy theo điều kiện giao thông có thể xem xét sử dụng biển số W.207 khi cần thiết. Biển được đặt trước nơi đường giao nhau ở ngoài phạm vi nội thành, nội thị là chính (trong nội thành, nội thị tùy theo điều kiện thực tế để sử dụng biển cho phù hợp). Các xe đi trên đường có đặt biển này được quyền ưu tiên qua nơi giao nhau, chỉ phải nhường đường cho các loại xe được quyền ưu tiên theo quy định."
  },
  "W.207c": {
    "meaning": "Trên đường ưu tiên, báo trước sắp đến nơi giao nhau với đường không ưu tiên (đường nhánh).",
    "note": "Tùy theo hình dạng nơi giao nhau và hướng đường ưu tiên hay không ưu tiên để chọn kiểu biển hoặc vẽ hình dạng hình vẽ cho phù hợp với thực tế nút giao. Tại chỗ đường giao với các ngõ, ngách, hẻm hoặc tương tự, tùy theo điều kiện giao thông có thể xem xét sử dụng biển số W.207 khi cần thiết. Biển được đặt trước nơi đường giao nhau ở ngoài phạm vi nội thành, nội thị là chính (trong nội thành, nội thị tùy theo điều kiện thực tế để sử dụng biển cho phù hợp). Các xe đi trên đường có đặt biển này được quyền ưu tiên qua nơi giao nhau, chỉ phải nhường đường cho các loại xe được quyền ưu tiên theo quy định."
  },
  "W.207d": {
    "meaning": "Trên đường ưu tiên, báo trước sắp đến nơi giao nhau với đường không ưu tiên (đường nhánh). Khi đường ưu tiên giao với nhiều đường không ưu tiên liên tiếp với mật độ lớn thì sử dụng biển này.",
    "note": "Tùy theo hình dạng nơi giao nhau và hướng đường ưu tiên hay không ưu tiên để chọn kiểu biển hoặc vẽ hình dạng hình vẽ cho phù hợp với thực tế nút giao. Tại chỗ đường giao với các ngõ, ngách, hẻm hoặc tương tự, tùy theo điều kiện giao thông có thể xem xét sử dụng biển số W.207 khi cần thiết. Biển được đặt trước nơi đường giao nhau ở ngoài phạm vi nội thành, nội thị là chính (trong nội thành, nội thị tùy theo điều kiện thực tế để sử dụng biển cho phù hợp). Các xe đi trên đường có đặt biển này được quyền ưu tiên qua nơi giao nhau, chỉ phải nhường đường cho các loại xe được quyền ưu tiên theo quy định. Biển được sử dụng kết hợp với biển phụ để xác định phạm vi tác dụng của biển (phạm vi đoạn đường giao với nhiều đường không ưu tiên liên tiếp). Trong phạm vi tác dụng của biển số W.207d và W.207e, không cần thiết phải đặt các biển số W.207 khác."
  },
  "W.207e": {
    "meaning": "Trên đường ưu tiên, báo trước sắp đến nơi giao nhau với đường không ưu tiên (đường nhánh). Khi đường ưu tiên giao với nhiều đường không ưu tiên liên tiếp với mật độ lớn thì sử dụng biển này.",
    "note": "Tùy theo hình dạng nơi giao nhau và hướng đường ưu tiên hay không ưu tiên để chọn kiểu biển hoặc vẽ hình dạng hình vẽ cho phù hợp với thực tế nút giao. Tại chỗ đường giao với các ngõ, ngách, hẻm hoặc tương tự, tùy theo điều kiện giao thông có thể xem xét sử dụng biển số W.207 khi cần thiết. Biển được đặt trước nơi đường giao nhau ở ngoài phạm vi nội thành, nội thị là chính (trong nội thành, nội thị tùy theo điều kiện thực tế để sử dụng biển cho phù hợp). Các xe đi trên đường có đặt biển này được quyền ưu tiên qua nơi giao nhau, chỉ phải nhường đường cho các loại xe được quyền ưu tiên theo quy định. Biển được sử dụng kết hợp với biển phụ để xác định phạm vi tác dụng của biển (phạm vi đoạn đường giao với nhiều đường không ưu tiên liên tiếp). Trong phạm vi tác dụng của biển số W.207d và W.207e, không cần thiết phải đặt các biển số W.207 khác."
  },
  "W.207f": {
    "meaning": "Trên đường ưu tiên, báo trước sắp đến nơi giao nhau với đường không ưu tiên (đường nhánh).",
    "note": "Tùy theo hình dạng nơi giao nhau và hướng đường ưu tiên hay không ưu tiên để chọn kiểu biển hoặc vẽ hình dạng hình vẽ cho phù hợp với thực tế nút giao. Tại chỗ đường giao với các ngõ, ngách, hẻm hoặc tương tự, tùy theo điều kiện giao thông có thể xem xét sử dụng biển số W.207 khi cần thiết. Biển được đặt trước nơi đường giao nhau ở ngoài phạm vi nội thành, nội thị là chính (trong nội thành, nội thị tùy theo điều kiện thực tế để sử dụng biển cho phù hợp). Các xe đi trên đường có đặt biển này được quyền ưu tiên qua nơi giao nhau, chỉ phải nhường đường cho các loại xe được quyền ưu tiên theo quy định."
  },
  "W.207g": {
    "meaning": "Trên đường ưu tiên, báo trước sắp đến nơi giao nhau với đường không ưu tiên (đường nhánh).",
    "note": "Tùy theo hình dạng nơi giao nhau và hướng đường ưu tiên hay không ưu tiên để chọn kiểu biển hoặc vẽ hình dạng hình vẽ cho phù hợp với thực tế nút giao. Tại chỗ đường giao với các ngõ, ngách, hẻm hoặc tương tự, tùy theo điều kiện giao thông có thể xem xét sử dụng biển số W.207 khi cần thiết. Biển được đặt trước nơi đường giao nhau ở ngoài phạm vi nội thành, nội thị là chính (trong nội thành, nội thị tùy theo điều kiện thực tế để sử dụng biển cho phù hợp). Các xe đi trên đường có đặt biển này được quyền ưu tiên qua nơi giao nhau, chỉ phải nhường đường cho các loại xe được quyền ưu tiên theo quy định."
  },
  "W.207h": {
    "meaning": "Trên đường ưu tiên, báo trước sắp đến nơi giao nhau với đường không ưu tiên (đường nhánh).",
    "note": "Tùy theo hình dạng nơi giao nhau và hướng đường ưu tiên hay không ưu tiên để chọn kiểu biển hoặc vẽ hình dạng hình vẽ cho phù hợp với thực tế nút giao. Tại chỗ đường giao với các ngõ, ngách, hẻm hoặc tương tự, tùy theo điều kiện giao thông có thể xem xét sử dụng biển số W.207 khi cần thiết. Biển được đặt trước nơi đường giao nhau ở ngoài phạm vi nội thành, nội thị là chính (trong nội thành, nội thị tùy theo điều kiện thực tế để sử dụng biển cho phù hợp). Các xe đi trên đường có đặt biển này được quyền ưu tiên qua nơi giao nhau, chỉ phải nhường đường cho các loại xe được quyền ưu tiên theo quy định."
  },
  "W.207i": {
    "meaning": "Trên đường ưu tiên, báo trước sắp đến nơi giao nhau với đường không ưu tiên (đường nhánh).",
    "note": "Tùy theo hình dạng nơi giao nhau và hướng đường ưu tiên hay không ưu tiên để chọn kiểu biển hoặc vẽ hình dạng hình vẽ cho phù hợp với thực tế nút giao. Tại chỗ đường giao với các ngõ, ngách, hẻm hoặc tương tự, tùy theo điều kiện giao thông có thể xem xét sử dụng biển số W.207 khi cần thiết. Biển được đặt trước nơi đường giao nhau ở ngoài phạm vi nội thành, nội thị là chính (trong nội thành, nội thị tùy theo điều kiện thực tế để sử dụng biển cho phù hợp). Các xe đi trên đường có đặt biển này được quyền ưu tiên qua nơi giao nhau, chỉ phải nhường đường cho các loại xe được quyền ưu tiên theo quy định."
  },
  "W.207k": {
    "meaning": "Trên đường ưu tiên, báo trước sắp đến nơi giao nhau với đường không ưu tiên (đường nhánh).",
    "note": "Tùy theo hình dạng nơi giao nhau và hướng đường ưu tiên hay không ưu tiên để chọn kiểu biển hoặc vẽ hình dạng hình vẽ cho phù hợp với thực tế nút giao. Tại chỗ đường giao với các ngõ, ngách, hẻm hoặc tương tự, tùy theo điều kiện giao thông có thể xem xét sử dụng biển số W.207 khi cần thiết. Biển được đặt trước nơi đường giao nhau ở ngoài phạm vi nội thành, nội thị là chính (trong nội thành, nội thị tùy theo điều kiện thực tế để sử dụng biển cho phù hợp). Các xe đi trên đường có đặt biển này được quyền ưu tiên qua nơi giao nhau, chỉ phải nhường đường cho các loại xe được quyền ưu tiên theo quy định."
  },
  "W.207l": {
    "meaning": "Trên đường ưu tiên, báo trước sắp đến nơi giao nhau với đường không ưu tiên (đường nhánh).",
    "note": "Tùy theo hình dạng nơi giao nhau và hướng đường ưu tiên hay không ưu tiên để chọn kiểu biển hoặc vẽ hình dạng hình vẽ cho phù hợp với thực tế nút giao. Tại chỗ đường giao với các ngõ, ngách, hẻm hoặc tương tự, tùy theo điều kiện giao thông có thể xem xét sử dụng biển số W.207 khi cần thiết. Biển được đặt trước nơi đường giao nhau ở ngoài phạm vi nội thành, nội thị là chính (trong nội thành, nội thị tùy theo điều kiện thực tế để sử dụng biển cho phù hợp). Các xe đi trên đường có đặt biển này được quyền ưu tiên qua nơi giao nhau, chỉ phải nhường đường cho các loại xe được quyền ưu tiên theo quy định."
  },
  "W.208": {
    "meaning": "Trên đường không ưu tiên, báo trước sắp đến nơi giao nhau với đường ưu tiên (đường chính). Các xe đi trên đường có đặt biển này phải nhường đường cho xe đi trên đường ưu tiên khi qua nơi giao nhau (trừ các loại xe được quyền ưu tiên theo quy định).",
    "note": "Trong nội thành, nội thị có thể không đặt biển này. Bên dưới biển này có thể đặt biển số S.506b \"Hướng đường ưu tiên\" nếu ở nơi đường giao nhau đường ưu tiên thay đổi hướng (rẽ ngoặt). Trường hợp đặt biển ở trong khu đông dân cư, biển được đặt trực tiếp trước vị trí giao nhau với đường ưu tiên. Ở ngoài khu đông dân cư, tùy theo đặt xa hay gần mà có thêm biển số S.502 \"Khoảng cách đến đối tượng báo hiệu\". Trên tất cả các nhánh đường giao với đoạn đường ưu tiên (đoạn đường nằm giữa biển số I.401 và biển số I.402) ở nơi đường giao nhau, đặt biển số W.208."
  },
  "W.209": {
    "meaning": "Báo trước nơi giao nhau có điều khiển giao thông bằng tín hiệu đèn trong trường hợp người tham gia giao thông khó quan sát thấy đèn để kịp thời xử lý.",
    "note": "Biển có thể được dùng bổ sung hoặc thay thế cho các biển số W.205, W.206, W.207, W.208. Trường hợp dễ dàng nhận biết đèn tín hiệu thì không nên đặt biển này."
  },
  "W.210": {
    "meaning": "Báo trước sắp đến chỗ giao nhau giữa đường bộ và đường sắt có rào chắn (cần chắn hoặc giàn chắn).",
    "note": ""
  },
  "W.211a": {
    "meaning": "Báo trước sắp đến chỗ giao nhau giữa đường bộ và đường sắt không có rào chắn, không có người điều khiển giao thông.",
    "note": "Nơi đặt biển này, đặt thêm biển số W.242(a,b) \"Nơi đường sắt giao nhau vuông góc với đường bộ\" đặt cách ray ngoài cùng của đường sắt là 10 m. Trong trường hợp có từng đoạn đường bộ và đường sắt cùng đi chung với nhau, như cầu đi chung, đặt một trong hai biển số W.210 hoặc W.211 cho phù hợp với thực tế có hay không có rào chắn."
  },
  "W.212": {
    "meaning": "Báo trước sắp đến cầu có chiều rộng phần xe chạy nhỏ hơn hoặc bằng 4,5 m.",
    "note": "Khi qua cầu này, lái xe phải đi chậm, quan sát, nhường nhau và dừng lại chờ ở hai đầu cầu."
  },
  "W.213": {
    "meaning": "Báo trước sắp đến cầu tạm là loại cầu được làm để sử dụng tạm thời cho xe cộ qua lại.",
    "note": "Nếu trọng tải của cầu thấp và khổ cầu hẹp thì đặt thêm các biển số P.115 \"Hạn chế trọng tải toàn bộ xe\" và biển số P.118 \"Hạn chế chiều ngang xe\" hoặc các biển báo cần thiết khác. Khi gặp báo hiệu cầu tạm, người sử dụng phương tiện tham gia giao thông cần thận trọng, khi nước ngập nhất thiết không được qua cầu."
  },
  "W.214": {
    "meaning": "Báo phía trước gặp cầu quay, cầu cất là loại cầu trong từng thời gian có cắt giao thông đường bộ bằng cách quay hoặc nâng nhịp thông thuyền để cho tàu thuyền qua lại.",
    "note": "Các phương tiện đi trên đường bộ phải dừng lại chờ đợi."
  },
  "W.215a": {
    "meaning": "Biển \"Kè, vực sâu phía trước\". Báo trước sắp tới những vị trí có kè chắn vực sâu hoặc sông suối ở phía trước hoặc đi sát đường, cần đề phòng tình huống nguy hiểm rơi xuống vực sâu hoặc sông suối (thường có ở những chỗ ngoặt nguy hiểm).",
    "note": "Trong trường hợp đường đã có tường bảo vệ, hộ lan thì không nhất thiết đặt biển này."
  },
  "W.215b": {
    "meaning": "Biển \"Kè, vực sâu bên đường phía bên phải\". Báo trước sắp tới những vị trí có kè chắn vực sâu hoặc sông suối ở phía trước hoặc đi sát đường, cần đề phòng tình huống nguy hiểm rơi xuống vực sâu hoặc sông suối (thường có ở những chỗ ngoặt nguy hiểm).",
    "note": "Trong trường hợp đường đã có tường bảo vệ, hộ lan thì không nhất thiết đặt biển này."
  },
  "W.215c": {
    "meaning": "Biển \"Kè, vực sâu bên đường phía bên trái\". Báo trước sắp tới những vị trí có kè chắn vực sâu hoặc sông suối ở phía trước hoặc đi sát đường, cần đề phòng tình huống nguy hiểm rơi xuống vực sâu hoặc sông suối (thường có ở những chỗ ngoặt nguy hiểm).",
    "note": "Trong trường hợp đường đã có tường bảo vệ, hộ lan thì không nhất thiết đặt biển này."
  },
  "W.216a": {
    "meaning": "Báo trước những vị trí có đường ngầm (đường tràn).",
    "note": "Đường ngầm là những đoạn đường vượt qua sông, suối, khe cạn mà nước có thể chảy tràn qua thường xuyên hoặc khi có lũ. Ở hai đầu đường ngầm phải đặt cột báo mức nước (cột thủy chí)."
  },
  "W.216b": {
    "meaning": "Báo trước đường ngầm thường xuyên có lũ quét (biển \"Đường ngầm có nguy cơ lũ quét\").",
    "note": "Khi cần thiết thì đặt thêm biển phụ có chữ \"LŨ\" bên dưới biển này. Đường ngầm là những đoạn đường vượt qua sông, suối, khe cạn mà nước có thể chảy tràn qua thường xuyên hoặc khi có lũ. Ở hai đầu đường ngầm phải đặt cột báo mức nước (cột thủy chí)."
  },
  "W.217": {
    "meaning": "Báo trước sắp đến bến phà.",
    "note": "Người tham gia giao thông phải tuân theo nội quy bến phà."
  },
  "W.218": {
    "meaning": "Báo trước sắp đến đường có cổng chắn ngang (như cổng thành, cầu vượt đường bộ dạng cầu vòm...) có ảnh hưởng đến giao thông.",
    "note": ""
  },
  "W.219": {
    "meaning": "Báo trước sắp tới đoạn đường xuống dốc nguy hiểm.",
    "note": "Con số ghi trong biển chỉ độ dốc thực tế tính bằng %, làm tròn không có số thập phân. Chiều dài của đoạn dốc được chỉ dẫn bằng biển số S.501 \"Phạm vi tác dụng của biển\" đặt bên dưới biển chính. Những vị trí xuống dốc nguy hiểm là: độ dốc từ 6% trở lên và chiều dài dốc trên 600 m; độ dốc từ 10% trở lên và chiều dài dốc trên 140 m. Người lái các phương tiện phải lựa chọn phương thức chạy xe cho phù hợp để xe xuống dốc một cách thuận lợi, an toàn."
  },
  "W.220": {
    "meaning": "Báo trước sắp tới đoạn đường lên dốc nguy hiểm.",
    "note": "Con số ghi trong biển chỉ độ dốc thực tế tính bằng %, làm tròn đến %. Chiều dài của đoạn dốc được chỉ dẫn bằng biển số S.501 \"Phạm vi tác dụng của biển\" đặt bên dưới biển chính. Những vị trí lên dốc nguy hiểm là: độ dốc từ 6% trở lên và chiều dài dốc trên 600 m; độ dốc từ 10% trở lên và chiều dài dốc trên 140 m. Người lái các phương tiện phải lựa chọn phương thức chạy xe cho phù hợp để xe lên dốc một cách thuận lợi, an toàn."
  },
  "W.221a": {
    "meaning": "Báo trước sắp tới đoạn đường có mặt đường không bằng phẳng, lồi lõm, v.v... xe chạy với tốc độ cao sẽ nguy hiểm. Biển \"Đường lồi lõm\" đặt trong trường hợp đường đang tốt, xe chạy nhanh lại đột ngột chuyển sang những đoạn lồi lõm, gập ghềnh, ổ gà, lượn sóng.",
    "note": "Những đoạn đường khi xe chỉ chạy được tốc độ dưới 50 km/h hoặc khi bố trí vạch sơn giảm tốc thì không phải đặt biển W.221a trong trường hợp trên. Chiều dài của đoạn đường không bằng phẳng được chỉ dẫn bằng biển số S.501 \"Phạm vi tác dụng của biển\" đặt bên dưới biển chính."
  },
  "W.221b": {
    "meaning": "Báo hiệu đoạn \"Đường có gồ giảm tốc\" để cảnh báo xe đi chậm trước khi qua những điểm có gồ giảm tốc phía trước hoặc những vị trí tiếp giáp với đầu cầu, cống bị lún, võng.",
    "note": "Chiều dài của đoạn đường không bằng phẳng được chỉ dẫn bằng biển số S.501 \"Phạm vi tác dụng của biển\" đặt bên dưới biển chính."
  },
  "W.222a": {
    "meaning": "Báo trước sắp tới đoạn đường có thể xảy ra trơn trượt đặc biệt là khi thời tiết xấu, mưa phùn (\"Đường trơn\").",
    "note": "Khi gặp biển này, tốc độ xe chạy phải giảm phù hợp và người tham gia giao thông phải thận trọng."
  },
  "W.222b": {
    "meaning": "Báo những nơi lề đường không ổn định, khi xe đi vào dễ gây văng đất đá hoặc bánh xe quay tại chỗ (\"Lề đường nguy hiểm\").",
    "note": ""
  },
  "W.223a": {
    "meaning": "Báo hiệu đường đi sát vách núi (vách núi nằm ở bên trái đường). Biển dùng để báo nguy hiểm cho người tham gia giao thông phải cẩn thận.",
    "note": "Biển đặt ở nơi sắp vào đoạn đường đi sát vách núi vừa hẹp vừa hạn chế tầm nhìn. Khi dùng biển cần chú ý vách núi nằm ở bên trái hay bên phải đường để đặt biển W.223a hoặc W.223b cho phù hợp."
  },
  "W.223b": {
    "meaning": "Báo hiệu đường đi sát vách núi (vách núi nằm ở bên phải đường). Biển dùng để báo nguy hiểm cho người tham gia giao thông phải cẩn thận.",
    "note": "Biển đặt ở nơi sắp vào đoạn đường đi sát vách núi vừa hẹp vừa hạn chế tầm nhìn. Khi dùng biển cần chú ý vách núi nằm ở bên trái hay bên phải đường để đặt biển W.223a hoặc W.223b cho phù hợp."
  },
  "W.224": {
    "meaning": "Báo trước sắp tới phần đường dành cho người đi bộ sang qua đường. Gặp biển này các xe phải giảm tốc độ, nhường ưu tiên cho người đi bộ và chỉ được chạy xe khi không gây nguy hiểm cho người đi bộ.",
    "note": "Phần đường dành cho người đi bộ cắt ngang tại nơi đường giao nhau, trong nội thành, nội thị nơi người qua lại nhiều phải được sơn kẻ vạch đường dành cho người đi bộ. Không cần phải đặt biển này tại các đoạn đường qua khu đông dân cư nếu người tham gia giao thông dễ thấy được phần đường sang ngang của người đi bộ, khi tốc độ hạn chế tối đa dưới 50 km/h hoặc tại vị trí này có hệ thống đèn điều khiển giao thông."
  },
  "W.225": {
    "meaning": "Báo trước là gần đến đoạn đường thường có trẻ em đi ngang qua hoặc tụ tập trên đường như ở vườn trẻ, trường học, câu lạc bộ.",
    "note": "Chiều dài của đoạn đường này được chỉ dẫn bằng biển số S.501 \"Phạm vi tác dụng của biển\" đặt bên dưới biển chính. Gặp biển này, người tham gia giao thông phải đi chậm và thận trọng đề phòng khả năng xuất hiện và di chuyển bất ngờ của trẻ em trên mặt đường."
  },
  "W.226": {
    "meaning": "Báo trước là gần tới vị trí thường có người đi xe đạp từ những đường nhỏ cắt ngang qua hoặc từ đường dành cho xe đạp đi nhập vào đường ô tô.",
    "note": ""
  },
  "W.227": {
    "meaning": "Báo trước gần tới đoạn đường đang tiến hành thi công sửa chữa, cải tạo, nâng cấp có người và máy móc đang làm việc trên mặt đường.",
    "note": "Khi gặp biển báo này tốc độ xe chạy phải giảm cho thích hợp, không gây nguy hiểm cho người và máy móc trên đoạn đường đó."
  },
  "W.228a": {
    "meaning": "Báo trước gần tới đoạn đường có hiện tượng đất đá từ trên ta luy dương sụt lở bất ngờ gây nguy hiểm cho xe cộ và người đi đường, đặc biệt là ở những đoạn đường miền núi.",
    "note": "Chiều dài của đoạn nguy hiểm, sử dụng biển số S.501 \"Phạm vi tác dụng của biển\" đặt dưới biển chính. Khi sử dụng biển này phải căn cứ thực tế mà đặt biển số W.228a hoặc biển số W.228b cho phù hợp. Gặp biển này, người tham gia giao thông phải chú ý; đặc biệt khi thời tiết xấu, hạn chế tầm nhìn, không dừng hay đỗ xe trong khu vực đá lở sau những trận mưa lớn."
  },
  "W.228b": {
    "meaning": "Báo trước gần tới đoạn đường có hiện tượng đất đá từ trên ta luy dương sụt lở bất ngờ gây nguy hiểm cho xe cộ và người đi đường, đặc biệt là ở những đoạn đường miền núi.",
    "note": "Chiều dài của đoạn nguy hiểm, sử dụng biển số S.501 \"Phạm vi tác dụng của biển\" đặt dưới biển chính. Khi sử dụng biển này phải căn cứ thực tế mà đặt biển số W.228a hoặc biển số W.228b cho phù hợp. Gặp biển này, người tham gia giao thông phải chú ý; đặc biệt khi thời tiết xấu, hạn chế tầm nhìn, không dừng hay đỗ xe trong khu vực đá lở sau những trận mưa lớn."
  },
  "W.228c": {
    "meaning": "Báo trước nơi có kết cấu mặt đường rời rạc, khi phương tiện đi qua, làm cho các viên đá, sỏi bắn lên gây nguy hiểm và mất an toàn cho người và phương tiện tham gia giao thông.",
    "note": ""
  },
  "W.228d": {
    "meaning": "Cảnh báo những đoạn nền đường yếu, đoạn đường đang theo dõi lún mà việc vận hành xe ở tốc độ cao có thể gây nguy hiểm.",
    "note": "Lái xe cần chú ý giảm tốc độ hợp lý."
  },
  "W.229": {
    "meaning": "Báo trước đoạn đường ở vùng sát đường băng sân bay và cắt ngang qua hướng máy bay lên xuống ở độ cao không lớn.",
    "note": "Nếu cần thiết, tại những vị trí này phải điều khiển giao thông bằng tín hiệu cờ và đèn đỏ hoặc hiệu lệnh bằng tay của người chỉ huy giao thông."
  },
  "W.230": {
    "meaning": "Báo trước gần tới đoạn đường thường có gia súc thả rông hoặc lùa qua ngang đường, đường ở vùng đồng cỏ của nông trường chăn nuôi, vùng thảo nguyên...",
    "note": "Người tham gia giao thông có trách nhiệm đi chậm, quan sát và dừng lại bảo đảm cho gia súc có thể qua đường không bị nguy hiểm."
  },
  "W.231": {
    "meaning": "Báo trước gần tới đoạn đường thường có thú rừng qua đường như đường đi qua rừng hay khu vực bảo tồn thiên nhiên cấm săn bắn.",
    "note": "Chiều dài của đoạn đường này được chỉ dẫn bằng biển số S.501 \"Phạm vi tác dụng của biển\" đặt bên dưới biển chính. Người tham gia giao thông phải đi chậm, chú ý quan sát hai bên đường và thận trọng đề phòng tai nạn."
  },
  "W.232": {
    "meaning": "Báo trước gần tới đoạn đường thường có gió ngang thổi mạnh gây nguy hiểm.",
    "note": "Người tham gia giao thông cần phải điều chỉnh tốc độ xe chạy cho thích hợp, đề phòng gió thổi mạnh gây lật xe. Biển này chỉ đặt ngoài phạm vi thành phố, khu đông dân cư. Tại vị trí nguy hiểm nên đặt thiết bị đo gió để những người tham gia giao thông biết được hướng và cường độ gió."
  },
  "W.233": {
    "meaning": "Báo có những nguy hiểm trên đường mà không thể vận dụng được các kiểu biển từ biển số W.201a đến biển số W.232 theo quy định từ phần C.1 đến phần C.32 Phụ lục này.",
    "note": ""
  },
  "W.234": {
    "meaning": "Trên đường một chiều, báo hiệu sắp đến vị trí giao nhau với đường hai chiều.",
    "note": "Trong nội thành, nội thị có thể không đặt biển này."
  },
  "W.235": {
    "meaning": "Báo trước sắp đến đoạn đường có chiều đi và chiều về phân biệt bằng dải phân cách cứng.",
    "note": "Trong nội thành, nội thị có thể không đặt biển này."
  },
  "W.236": {
    "meaning": "Báo trước sắp kết thúc đoạn đường có chiều đi và chiều về phân biệt bằng dải phân cách cứng.",
    "note": "Đường hai chiều được phân chia bằng vạch sơn không phải đặt biển này. Trong nội thành, nội thị có thể không đặt biển này."
  },
  "W.237": {
    "meaning": "Nhắc nhở lái xe phải thận trọng.",
    "note": "Biển đặt ở trên đoạn đường sắp đến công trình có độ vồng lớn ảnh hưởng tới tầm nhìn."
  },
  "W.238": {
    "meaning": "Biển được đặt trên đường nhánh nhập vào đường cao tốc để báo cho các phương tiện đi trên đường này biết có \"Đường cao tốc phía trước\".",
    "note": ""
  },
  "W.239a": {
    "meaning": "Báo ở những nơi có đường dây điện cắt ngang phía trên tuyến đường (\"Đường cáp điện ở phía trên\"), kèm theo biển số S.509a \"Chiều cao an toàn\" ở phía dưới.",
    "note": "Biển được đặt phía bên phải cho cả hai chiều đường xe chạy. Khi chiều cao an toàn > 5,5 m không phải đặt biển W.239(a, b), ngoại trừ các trường hợp các đoạn đường có yêu cầu khai thác đặc biệt. Chiều cao an toàn là chiều cao từ điểm võng tĩnh thấp nhất ở trạng thái võng cực đại đến điểm cao nhất của công trình trừ đi chiều cao phóng điện an toàn theo cấp điện."
  },
  "W.239b": {
    "meaning": "Báo chiều cao tĩnh không thực tế của các vị trí có khoảng cách từ điểm cao nhất của mặt đường đến điểm thấp nhất của chướng ngại vật bị giới hạn.",
    "note": "Biển được đặt phía bên phải cho cả hai chiều đường xe chạy. Khi chiều cao an toàn > 5,5 m không phải đặt biển W.239(a, b), ngoại trừ các trường hợp các đoạn đường có yêu cầu khai thác đặc biệt. Chiều cao tĩnh không thực tế là khoảng cách từ điểm cao nhất của mặt đường đến điểm thấp nhất của chướng ngại vật."
  },
  "W.240": {
    "meaning": "Nhắc lái xe chú ý chuẩn bị đi vào hầm đường bộ.",
    "note": ""
  },
  "W.241": {
    "meaning": "Báo đoạn đường hay xảy ra ùn tắc giao thông.",
    "note": ""
  },
  "W.242": {
    "meaning": "Để bổ sung cho biển số W.211 \"Giao nhau với đường sắt không có rào chắn\", chỉ chỗ đường sắt giao vuông góc với đường bộ. Đặt khi tại chỗ giao nhau, đường sắt chỉ có một cặp đường ray cắt ngang đường bộ (biển W.242a).",
    "note": "Biển đặt trên đường bộ cách ray gần nhất của đường sắt 10 m."
  },
  "W.242b": {
    "meaning": "Để bổ sung cho biển số W.211 \"Giao nhau với đường sắt không có rào chắn\", chỉ chỗ đường sắt giao vuông góc với đường bộ. Đặt khi tại chỗ giao nhau, đường sắt có từ hai cặp đường ray trở lên cắt ngang đường bộ.",
    "note": "Biển đặt trên đường bộ cách ray gần nhất của đường sắt 10 m."
  },
  "W.243a": {
    "meaning": "Báo trước sắp đến vị trí giao cắt đường bộ với đường sắt cùng mức, không vuông góc và không có người gác, không có rào chắn.",
    "note": "Biển được đặt ở phía dưới biển số W.211 \"Giao nhau với đường sắt không có rào chắn\". Biển W.243a đặt ở nơi cách ray gần nhất nơi giao đường sắt 50 m."
  },
  "W.243b": {
    "meaning": "Báo trước sắp đến vị trí giao cắt đường bộ với đường sắt cùng mức, không vuông góc và không có người gác, không có rào chắn.",
    "note": "Biển được đặt ở phía dưới biển số W.211 \"Giao nhau với đường sắt không có rào chắn\". Biển W.243b đặt cách ray gần nhất nơi giao đường sắt 100 m."
  },
  "W.243c": {
    "meaning": "Báo trước sắp đến vị trí giao cắt đường bộ với đường sắt cùng mức, không vuông góc và không có người gác, không có rào chắn.",
    "note": "Biển được đặt ở phía dưới biển số W.211 \"Giao nhau với đường sắt không có rào chắn\". Biển W.243c đặt cách ray gần nhất nơi giao đường sắt 150 m."
  },
  "W.244": {
    "meaning": "Cảnh báo nguy hiểm đoạn đường phía trước thường xảy ra tai nạn để lái xe cần đặc biệt chú ý.",
    "note": "Biển được đặt ở vị trí thích hợp nơi sắp vào đoạn đường thường xảy ra tai nạn."
  },
  "W.245a": {
    "meaning": "Nhắc lái xe giảm tốc độ đi chậm.",
    "note": "Biển đặt ở vị trí thích hợp trước khi đến đoạn đường yêu cầu đi chậm. Đối với các tuyến đường đối ngoại, bắt buộc dùng biển số W.245b."
  },
  "W.245b": {
    "meaning": "Nhắc lái xe giảm tốc độ đi chậm.",
    "note": "Biển đặt ở vị trí thích hợp trước khi đến đoạn đường yêu cầu đi chậm. Đối với các tuyến đường đối ngoại, bắt buộc dùng biển số W.245b."
  },
  "W.246a": {
    "meaning": "Báo trước cho lái xe biết phía trước có chướng ngại vật, xe cần giảm tốc độ và đi theo chỉ dẫn trên biển báo. Biển \"Chú ý chướng ngại vật - Vòng tránh ra hai bên\".",
    "note": "Biển này đặt ở vị trí thích hợp trước khi đến đoạn đường có chướng ngại vật."
  },
  "W.246b": {
    "meaning": "Báo trước cho lái xe biết phía trước có chướng ngại vật, xe cần giảm tốc độ và đi theo chỉ dẫn trên biển báo. Biển \"Chú ý chướng ngại vật - Vòng tránh sang bên trái\".",
    "note": "Biển này đặt ở vị trí thích hợp trước khi đến đoạn đường có chướng ngại vật."
  },
  "W.246c": {
    "meaning": "Báo trước cho lái xe biết phía trước có chướng ngại vật, xe cần giảm tốc độ và đi theo chỉ dẫn trên biển báo. Biển \"Chú ý chướng ngại vật - Vòng tránh sang bên phải\".",
    "note": "Biển này đặt ở vị trí thích hợp trước khi đến đoạn đường có chướng ngại vật."
  },
  "W.247": {
    "meaning": "Cảnh báo có các loại xe ô tô, máy kéo, rơ-moóc hoặc sơ-mi rơ-moóc được kéo bởi xe ô tô hoặc ô tô đầu kéo, xe máy chuyên dùng đang đỗ chiếm một phần đường xe chạy.",
    "note": "Biển được đặt trực tiếp trên mặt đường, cách xe phía trước và phía sau xe (theo chiều đi) tối thiểu 5 m. Đối với đường một chiều, chỉ đặt một biển sau xe (hoặc đoàn xe) đỗ. Đối với đoàn xe gồm nhiều xe cùng đỗ, chỉ đặt biển này ở phía trước xe đầu và sau xe cuối của đoàn xe trên đường hai làn xe."
  }
};
