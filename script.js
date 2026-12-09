const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const store = {
  get(k, fallback){try{return JSON.parse(localStorage.getItem(k)) ?? fallback}catch{return fallback}},
  set(k,v){localStorage.setItem(k,JSON.stringify(v))}
};
const questions = [
 {q:"Thuật toán là gì?",a:["Một ngôn ngữ lập trình cụ thể","Một dãy hữu hạn các bước rõ ràng để giải quyết bài toán","Một thiết bị xử lý dữ liệu","Một loại dữ liệu"],c:1,e:"Thuật toán là dãy hữu hạn các thao tác được xác định rõ ràng, nhằm giải quyết một bài toán."},
 {q:"Trong lập trình, biến dùng để làm gì?",a:["Lưu trữ dữ liệu có thể được sử dụng và thay đổi","Chỉ để trang trí giao diện","Thay thế hệ điều hành","Kết nối Internet"],c:0,e:"Biến là vùng nhớ được đặt tên, dùng để lưu trữ giá trị trong quá trình chương trình hoạt động."},
 {q:"Cấu trúc nào thường dùng khi cần lặp lại một nhóm lệnh?",a:["Rẽ nhánh","Tuần tự","Lặp","Khai báo"],c:2,e:"Cấu trúc lặp cho phép thực hiện một hoặc nhiều câu lệnh nhiều lần theo điều kiện hoặc số lần xác định."},
 {q:"HTML chủ yếu được sử dụng để làm gì?",a:["Quản lý cơ sở dữ liệu","Tạo cấu trúc nội dung trang web","Tăng tốc CPU","Biên dịch C++"],c:1,e:"HTML mô tả cấu trúc và nội dung của trang web bằng các phần tử (element)."},
 {q:"CSS có vai trò chính là gì?",a:["Tạo kiểu và bố cục cho trang web","Lưu trữ tệp","Thay thế máy chủ","Tạo thuật toán tìm kiếm"],c:0,e:"CSS kiểm soát màu sắc, phông chữ, khoảng cách, bố cục và khả năng hiển thị của trang."},
 {q:"Trong JavaScript, từ khóa nào khai báo biến có thể gán lại?",a:["const","let","style","html"],c:1,e:"let khai báo biến có phạm vi khối và có thể được gán lại."},
 {q:"Đâu là một biện pháp bảo vệ tài khoản tốt?",a:["Dùng chung mật khẩu cho mọi nơi","Chia sẻ mã OTP","Dùng mật khẩu mạnh và xác thực nhiều yếu tố","Lưu mật khẩu ở nơi công khai"],c:2,e:"Mật khẩu mạnh, riêng biệt và xác thực nhiều yếu tố giúp tăng cường bảo vệ tài khoản."},
 {q:"Đơn vị thường dùng để đo dung lượng tệp là gì?",a:["Byte","Volt","Hertz","Watt"],c:0,e:"Byte và các bội số như KB, MB, GB thường được dùng để biểu diễn dung lượng dữ liệu."}
];

const extraQuestions = [
{q:"Trong Python, kiểu dữ liệu nào biểu diễn giá trị đúng hoặc sai?",a:["int","str","bool","float"],c:2,e:"bool có hai giá trị là True và False."},
{q:"Kết quả của biểu thức 17 // 5 trong Python là gì?",a:["3.4","3","2","4"],c:1,e:"// là phép chia lấy phần nguyên."},
{q:"Toán tử nào dùng để kiểm tra hai giá trị bằng nhau trong Python?",a:["=","==",":=","!="],c:1,e:"== so sánh bằng; = là phép gán."},
{q:"Hàm input() trong Python trả về dữ liệu kiểu gì nếu không chuyển đổi?",a:["int","float","str","bool"],c:2,e:"input() luôn trả về chuỗi, cần ép kiểu nếu muốn tính toán số học."},
{q:"Lệnh nào chuyển chuỗi s thành số nguyên?",a:["str(s)","int(s)","floatstr(s)","bool(s)"],c:1,e:"int() chuyển giá trị phù hợp thành số nguyên."},
{q:"Vòng lặp nào thường dùng khi biết trước số lần lặp?",a:["if","for","while","try"],c:1,e:"for thường duyệt qua một dãy hoặc lặp theo số lần xác định."},
{q:"Từ khóa nào kết thúc ngay vòng lặp gần nhất?",a:["stop","return","break","continue"],c:2,e:"break thoát khỏi vòng lặp hiện tại."},
{q:"Từ khóa continue có tác dụng gì?",a:["Kết thúc chương trình","Bỏ qua phần còn lại của lượt lặp hiện tại","Xóa vòng lặp","Thoát khỏi hàm"],c:1,e:"continue chuyển sang lượt lặp tiếp theo."},
{q:"range(2, 7) tạo ra dãy số nào?",a:["2,3,4,5,6","2,3,4,5,6,7","1,2,3,4,5,6","3,4,5,6,7"],c:0,e:"Điểm kết thúc của range không được lấy."},
{q:"Chỉ số phần tử đầu tiên của danh sách Python là bao nhiêu?",a:["-1","0","1","Tùy danh sách"],c:1,e:"Python đánh chỉ số từ 0."},
{q:"Phương thức append(x) của list làm gì?",a:["Xóa phần tử cuối","Thêm x vào cuối danh sách","Sắp xếp danh sách","Đếm số phần tử"],c:1,e:"append thêm một phần tử vào cuối list."},
{q:"len([4, 8, 2, 9]) trả về giá trị nào?",a:["3","4","8","9"],c:1,e:"len() trả về số phần tử của danh sách."},
{q:"Phương thức nào sắp xếp trực tiếp danh sách tăng dần?",a:["sort()","append()","pop()","count()"],c:0,e:"list.sort() thay đổi thứ tự ngay trên danh sách."},
{q:"Biểu thức a[1:4] lấy các phần tử có chỉ số nào?",a:["1,2,3","1,2,3,4","0,1,2,3","2,3,4"],c:0,e:"Cắt lát lấy từ vị trí đầu đến trước vị trí cuối."},
{q:"Trong Python, chuỗi có thể thay đổi từng ký tự trực tiếp không?",a:["Có, luôn luôn","Không, chuỗi là bất biến","Chỉ khi dùng input","Chỉ với chuỗi số"],c:1,e:"String là kiểu dữ liệu bất biến; muốn sửa cần tạo chuỗi mới."},
{q:"Phương thức lower() của chuỗi có tác dụng gì?",a:["Viết hoa toàn bộ","Xóa khoảng trắng","Chuyển thành chữ thường","Đảo ngược chuỗi"],c:2,e:"lower() trả về bản chữ thường của chuỗi."},
{q:"Toán tử in khi dùng với chuỗi thường kiểm tra điều gì?",a:["Độ dài chuỗi","Một chuỗi con có xuất hiện hay không","Kiểu dữ liệu","Số lần lặp"],c:1,e:"'ab' in 'abc' cho kết quả True."},
{q:"Hàm nào tách chuỗi thành danh sách các phần?",a:["join()","split()","strip()","find()"],c:1,e:"split() tách chuỗi theo dấu phân cách."},
{q:"Hàm join() thường dùng để làm gì?",a:["Nối các chuỗi trong một iterable","Xóa ký tự","Tìm vị trí","Đếm phần tử"],c:0,e:"Dấu phân cách gọi join để ghép các chuỗi."},
{q:"Cấu trúc if-elif-else dùng để làm gì?",a:["Lặp lại lệnh","Rẽ nhánh theo điều kiện","Khai báo danh sách","Đọc tệp"],c:1,e:"Cấu trúc điều kiện chọn nhánh phù hợp."},
{q:"Hàm trong Python được định nghĩa bằng từ khóa nào?",a:["function","define","def","func"],c:2,e:"Cú pháp định nghĩa hàm bắt đầu bằng def."},
{q:"Từ khóa return trong hàm dùng để làm gì?",a:["In kết quả bắt buộc","Trả kết quả và kết thúc lời gọi hàm","Lặp lại hàm","Khai báo biến toàn cục"],c:1,e:"return gửi giá trị về nơi gọi hàm và kết thúc hàm."},
{q:"Biến được khai báo bên trong hàm thường có phạm vi nào?",a:["Cục bộ","Toàn hệ thống","Luôn toàn cục","Không có phạm vi"],c:0,e:"Biến cục bộ được tạo trong phạm vi hàm."},
{q:"Đệ quy là kỹ thuật gì?",a:["Một hàm tự gọi chính nó","Một vòng lặp vô hạn","Sắp xếp danh sách","Đọc dữ liệu từ tệp"],c:0,e:"Hàm đệ quy gọi lại chính nó và cần điều kiện dừng."},
{q:"Điều gì cần có để đệ quy dừng đúng?",a:["Biến toàn cục","Điều kiện cơ sở","Lệnh print","Danh sách rỗng luôn luôn"],c:1,e:"Điều kiện cơ sở ngăn lời gọi đệ quy tiếp tục vô hạn."},
{q:"Thuật toán tìm kiếm tuyến tính hoạt động như thế nào?",a:["Kiểm tra lần lượt từng phần tử","Chia đôi dãy đã sắp xếp","Chỉ kiểm tra phần tử đầu","Đảo ngược dữ liệu"],c:0,e:"Tìm kiếm tuyến tính duyệt tuần tự cho đến khi tìm thấy hoặc hết dãy."},
{q:"Tìm kiếm nhị phân yêu cầu điều kiện quan trọng nào?",a:["Dữ liệu phải là số âm","Dãy đã được sắp xếp","Dãy có độ dài chẵn","Không có phần tử trùng"],c:1,e:"Tìm kiếm nhị phân loại bỏ một nửa phạm vi mỗi bước trên dãy đã sắp xếp."},
{q:"Độ phức tạp thời gian O(n) thường mô tả điều gì?",a:["Thời gian không đổi","Thời gian tăng tuyến tính theo kích thước đầu vào","Thời gian tăng bình phương","Không thể kết thúc"],c:1,e:"O(n) biểu thị số thao tác tăng tỷ lệ với n ở mức độ tăng trưởng."},
{q:"Độ phức tạp O(n²) thường gặp trong thuật toán nào?",a:["Một vòng lặp đơn","Hai vòng lặp lồng nhau cùng cỡ n","Truy cập phần tử mảng","Gán một biến"],c:1,e:"Hai vòng lặp lồng nhau có thể tạo khoảng n nhân n lượt."},
{q:"Thuật toán sắp xếp nổi bọt (bubble sort) dựa trên thao tác nào?",a:["Đổi chỗ hai phần tử kề nhau khi sai thứ tự","Chia dãy thành hai nửa","Dùng cây nhị phân bắt buộc","Băm khóa"],c:0,e:"Bubble sort so sánh các cặp kề nhau và đổi chỗ nếu cần."},
{q:"Trong Python, toán tử % trả về gì?",a:["Thương nguyên","Số dư phép chia","Lũy thừa","Giá trị tuyệt đối"],c:1,e:"% là phép chia lấy dư."},
{q:"Biểu thức 2 ** 5 có kết quả là bao nhiêu?",a:["10","25","32","64"],c:2,e:"** là phép lũy thừa; 2 mũ 5 bằng 32."},
{q:"Giá trị của bool(0) trong Python là gì?",a:["True","False","0","None"],c:1,e:"Số 0 được xem là giá trị sai trong ngữ cảnh logic."},
{q:"Giá trị của bool('') là gì?",a:["True","False","''","Lỗi"],c:1,e:"Chuỗi rỗng được xem là False."},
{q:"Câu lệnh nào đọc toàn bộ nội dung tệp văn bản đã mở?",a:["f.read()","f.close()","f.write()","f.open()"],c:0,e:"read() đọc nội dung từ tệp."},
{q:"Chế độ 'r' khi mở tệp có ý nghĩa gì?",a:["Ghi mới","Đọc","Ghi nối tiếp","Đổi tên"],c:1,e:"'r' mở tệp để đọc."},
{q:"Vì sao nên dùng with open(...) khi làm việc với tệp?",a:["Tự động đóng tệp khi ra khỏi khối","Tự động mã hóa dữ liệu","Tăng dung lượng tệp","Không cần tên tệp"],c:0,e:"with quản lý tài nguyên và tự đóng tệp khi khối lệnh kết thúc."},
{q:"Ngoại lệ (exception) trong chương trình là gì?",a:["Một kiểu vòng lặp","Sự kiện lỗi xảy ra khi thực thi","Một tên biến","Một dạng chú thích"],c:1,e:"Ngoại lệ báo hiệu tình huống bất thường trong khi chạy chương trình."},
{q:"Cặp từ khóa nào thường dùng để xử lý ngoại lệ?",a:["if/else","for/in","try/except","def/return"],c:2,e:"try chứa đoạn có thể phát sinh lỗi, except xử lý lỗi phù hợp."},
{q:"Mô-đun trong Python được nạp bằng từ khóa nào?",a:["include","import","using","module"],c:1,e:"import đưa mô-đun vào chương trình."},
{q:"Mô-đun math cung cấp nhóm chức năng nào?",a:["Làm việc với hình ảnh","Các hàm toán học","Quản lý mạng xã hội","Tạo trang HTML"],c:1,e:"math có sqrt, sin, cos, pi và nhiều hàm toán học."},
{q:"Hàm abs(-12) trả về gì?",a:["-12","12","0","Lỗi"],c:1,e:"abs() trả về giá trị tuyệt đối."},
{q:"Hàm max([3, 9, 2]) trả về gì?",a:["2","3","9","14"],c:2,e:"max() trả về phần tử lớn nhất."},
{q:"Cách kiểm tra số n là số chẵn trong Python?",a:["n / 2 == 0","n % 2 == 0","n // 2 == 0","n * 2 == 0"],c:1,e:"Số chẵn chia 2 dư 0."},
{q:"Muốn duyệt cả chỉ số và giá trị của danh sách, có thể dùng gì?",a:["enumerate()","append()","round()","type()"],c:0,e:"enumerate() tạo các cặp chỉ số và giá trị."},
{q:"Cấu trúc dữ liệu tuple có đặc điểm nào?",a:["Luôn thay đổi được","Không thể thay đổi phần tử sau khi tạo","Chỉ chứa số nguyên","Không có thứ tự"],c:1,e:"Tuple là dãy có thứ tự và bất biến."},
{q:"Kiểu set có đặc điểm nổi bật nào?",a:["Cho phép trùng lặp mọi phần tử","Lưu các phần tử duy nhất","Chỉ lưu chuỗi","Luôn được sắp xếp"],c:1,e:"Set loại bỏ phần tử trùng lặp và không đảm bảo thứ tự."},
{q:"Dictionary lưu dữ liệu theo dạng nào?",a:["Chỉ số liên tiếp","Cặp khóa - giá trị","Các ký tự đơn","Ma trận cố định"],c:1,e:"dict ánh xạ mỗi khóa tới một giá trị."},
{q:"Cách lấy giá trị ứng với khóa 'name' trong dict d?",a:["d.name","d['name']","d(name)","d->name"],c:1,e:"Có thể truy cập bằng d['name'] hoặc d.get('name')."},
{q:"Thuật toán có tính hữu hạn nghĩa là gì?",a:["Chạy mãi mãi","Kết thúc sau hữu hạn bước","Chỉ dùng số nguyên","Không có đầu vào"],c:1,e:"Một thuật toán phải dừng sau số bước hữu hạn."},
{q:"Sơ đồ khối thường dùng hình thoi để biểu diễn gì?",a:["Bắt đầu/kết thúc","Nhập/xuất","Điều kiện rẽ nhánh","Xử lý"],c:2,e:"Hình thoi biểu diễn phép kiểm tra điều kiện."},
{q:"Trong bảng tính, công thức thường bắt đầu bằng ký tự nào?",a:["#","=","@","&"],c:1,e:"Công thức trong bảng tính thường bắt đầu bằng dấu =."},
{q:"Địa chỉ ô tuyệt đối trong bảng tính có dạng nào?",a:["A1","$A$1","A$1$","A:A"],c:1,e:"Dấu $ cố định cột và hàng khi sao chép công thức."},
{q:"Hàm SUM trong bảng tính dùng để làm gì?",a:["Tính trung bình","Tính tổng","Đếm ô chữ","Tìm giá trị lớn nhất"],c:1,e:"SUM cộng các giá trị trong vùng được chọn."},
{q:"Mạng LAN thường kết nối thiết bị trong phạm vi nào?",a:["Một khu vực nhỏ như phòng hoặc tòa nhà","Toàn thế giới","Nhiều quốc gia bắt buộc","Chỉ vệ tinh"],c:0,e:"LAN là mạng cục bộ trong phạm vi địa lý tương đối nhỏ."},
{q:"DNS có chức năng chính nào?",a:["Mã hóa ổ cứng","Phân giải tên miền thành địa chỉ IP","Tăng RAM","Nén hình ảnh"],c:1,e:"DNS giúp tìm địa chỉ IP tương ứng với tên miền."},
{q:"Giao thức HTTPS bổ sung điều gì cho HTTP?",a:["Mã hóa kết nối bằng TLS","Tăng độ phân giải","Lưu mật khẩu công khai","Xóa cookie"],c:0,e:"HTTPS bảo vệ dữ liệu trao đổi bằng mã hóa TLS."},
{q:"Phishing là hình thức gì?",a:["Nén dữ liệu","Giả mạo để lừa lấy thông tin","Sao lưu dữ liệu","Cập nhật phần mềm"],c:1,e:"Phishing thường giả danh tổ chức đáng tin để dụ người dùng tiết lộ dữ liệu."},
{q:"Khi nhận được liên kết lạ yêu cầu nhập mật khẩu, nên làm gì?",a:["Nhập ngay","Chuyển cho bạn bè","Không nhập, kiểm tra nguồn qua kênh chính thức","Tắt phần mềm bảo vệ"],c:2,e:"Không nhập thông tin qua liên kết đáng ngờ; hãy kiểm tra trực tiếp trang chính thức."},
{q:"Bản quyền phần mềm có ý nghĩa gì?",a:["Cho phép sao chép tùy ý","Bảo vệ quyền của tác giả/chủ sở hữu","Bắt buộc phần mềm miễn phí","Chỉ áp dụng trò chơi"],c:1,e:"Bản quyền quy định quyền sử dụng, sao chép và phân phối phần mềm."},
];
questions.push(...extraQuestions);

const grade11Exercises = [
["Tính tổng từ 1 đến n","Nhập số nguyên dương n. Tính S = 1 + 2 + ... + n.","n = 5","15","n = int(input())\nprint(n * (n + 1) // 2)"],
["Kiểm tra số chẵn lẻ","Nhập số nguyên n. In ra Chan nếu n chẵn, Le nếu n lẻ.","n = 12","Chan","n = int(input())\nprint('Chan' if n % 2 == 0 else 'Le')"],
["Tìm số lớn nhất","Nhập ba số a, b, c. In ra số lớn nhất.","3 9 4","9","a, b, c = map(int, input().split())\nprint(max(a, b, c))"],
["Đếm chữ số","Nhập số nguyên không âm n. Đếm số chữ số của n.","n = 50821","5","n = input().strip()\nprint(len(n))"],
["Tổng các chữ số","Nhập số nguyên không âm n. Tính tổng các chữ số.","n = 2359","19","s = input().strip()\nprint(sum(int(ch) for ch in s))"],
["Đảo ngược số","Nhập một số nguyên không âm. In ra số có thứ tự chữ số đảo ngược.","n = 1204","4021","s = input().strip()\nprint(s[::-1])"],
["Kiểm tra số nguyên tố","Nhập n. In YES nếu n là số nguyên tố, ngược lại in NO.","n = 17","YES","n = int(input())\nif n < 2:\n    print('NO')\nelse:\n    ok = True\n    for i in range(2, int(n ** 0.5) + 1):\n        if n % i == 0:\n            ok = False\n            break\n    print('YES' if ok else 'NO')"],
["Liệt kê ước","Nhập số nguyên dương n. In các ước của n theo thứ tự tăng dần.","n = 12","1 2 3 4 6 12","n = int(input())\nprint(*[i for i in range(1, n + 1) if n % i == 0])"],
["Dãy Fibonacci","Nhập n. In n số Fibonacci đầu tiên, bắt đầu từ 0, 1.","n = 7","0 1 1 2 3 5 8","n = int(input())\na, b = 0, 1\nres = []\nfor _ in range(n):\n    res.append(a)\n    a, b = b, a + b\nprint(*res)"],
["Đếm số lần xuất hiện","Nhập một dãy số nguyên trên một dòng và số x. Đếm số lần x xuất hiện.","Dãy: 1 2 2 3 2; x = 2","3","a = list(map(int, input().split()))\nx = int(input())\nprint(a.count(x))"],
["Tìm vị trí phần tử","Nhập dãy số và x. In chỉ số xuất hiện đầu tiên của x (đánh số từ 0), nếu không có in -1.","Dãy: 4 7 1 7; x = 7","1","a = list(map(int, input().split()))\nx = int(input())\nprint(a.index(x) if x in a else -1)"],
["Sắp xếp dãy","Nhập dãy số nguyên. In dãy theo thứ tự tăng dần.","5 2 8 1 3","1 2 3 5 8","a = list(map(int, input().split()))\na.sort()\nprint(*a)"],
["Loại bỏ phần tử trùng","Nhập dãy số nguyên. In các giá trị khác nhau theo thứ tự xuất hiện đầu tiên.","2 1 2 3 1 4","2 1 3 4","a = list(map(int, input().split()))\nseen = set()\nres = []\nfor x in a:\n    if x not in seen:\n        seen.add(x)\n        res.append(x)\nprint(*res)"],
["Chuẩn hóa họ tên","Nhập một dòng họ tên có thể thừa khoảng trắng. In lại với mỗi từ viết hoa chữ cái đầu.","  nGuYEn   van an  ","Nguyen Van An","s = input().split()\nprint(' '.join(w.capitalize() for w in s))"],
["Đếm nguyên âm","Nhập chuỗi. Đếm số ký tự nguyên âm a, e, i, o, u (không phân biệt hoa thường).","Tin hoc lop 11","3","s = input().lower()\nprint(sum(ch in 'aeiou' for ch in s))"],
["Kiểm tra đối xứng","Nhập chuỗi. In YES nếu chuỗi đọc xuôi và ngược giống nhau.","level","YES","s = input().strip()\nprint('YES' if s == s[::-1] else 'NO')"],
["Tần suất ký tự","Nhập chuỗi và một ký tự c. Đếm số lần c xuất hiện trong chuỗi.","banana; a","3","s = input()\nc = input().strip()\nprint(s.count(c))"],
["Tính trung bình dãy","Nhập n số nguyên trên một dòng. Tính trung bình cộng.","2 4 6 8","5.0","a = list(map(int, input().split()))\nprint(sum(a) / len(a) if a else 0)"],
["Ma trận: tổng từng hàng","Nhập ma trận n x m. In tổng các phần tử của từng hàng.","2 3 / 1 2 3 / 4 5 6","6 / 15","n, m = map(int, input().split())\nfor _ in range(n):\n    row = list(map(int, input().split()))\n    print(sum(row))"],
["Thống kê điểm","Nhập danh sách điểm từ 0 đến 10. Đếm số điểm đạt từ 5 trở lên và tính điểm trung bình.","6 8 4 10 2","3; 6.0","a = list(map(float, input().split()))\npassed = sum(x >= 5 for x in a)\navg = sum(a) / len(a) if a else 0\nprint(passed, avg)"]
];

const topics = [
 {n:"01",title:"Tư duy thuật toán",desc:"Bài toán, thuật toán, biểu diễn và đánh giá thuật toán.",tag:"NỀN TẢNG",color:"violet",body:["Xác định dữ liệu vào (input), dữ liệu ra (output) và yêu cầu bài toán.","Mô tả thuật toán bằng ngôn ngữ tự nhiên, sơ đồ khối hoặc mã giả.","Ba cấu trúc điều khiển cơ bản: tuần tự, rẽ nhánh và lặp.","Đánh giá tính đúng đắn, tính hữu hạn và hiệu quả của thuật toán."],remember:"Hãy thử viết input/output trước khi nghĩ đến cách giải."},
 {n:"02",title:"Lập trình cơ bản",desc:"Biến, kiểu dữ liệu, biểu thức và cấu trúc điều khiển.",tag:"LẬP TRÌNH",color:"cyan",body:["Phân biệt dữ liệu số, văn bản, logic và các kiểu dữ liệu tương ứng.","Sử dụng phép gán, phép toán số học, so sánh và logic.","Hiểu câu lệnh điều kiện và các dạng vòng lặp.","Kiểm thử chương trình với dữ liệu biên và trường hợp đặc biệt."],remember:"Đọc kỹ kiểu dữ liệu và điều kiện dừng của vòng lặp."},
 {n:"03",title:"Cấu trúc dữ liệu",desc:"Mảng, xâu ký tự, danh sách và cách tổ chức dữ liệu.",tag:"DỮ LIỆU",color:"amber",body:["Mảng lưu nhiều phần tử cùng kiểu, truy cập thông qua chỉ số.","Xâu ký tự biểu diễn dữ liệu văn bản và hỗ trợ thao tác xử lý chuỗi.","Chọn cấu trúc dữ liệu phù hợp với yêu cầu bài toán.","Chú ý chỉ số hợp lệ và giới hạn bộ nhớ."],remember:"Chọn cấu trúc dữ liệu dựa trên thao tác cần thực hiện."},
 {n:"04",title:"Mạng máy tính & Internet",desc:"Mạng, giao thức, dịch vụ Internet và điện toán đám mây.",tag:"MẠNG MÁY TÍNH",color:"violet",body:["Phân biệt mạng LAN, WAN và Internet.","Hiểu vai trò cơ bản của địa chỉ IP, DNS và giao thức truyền thông.","Nhận biết dịch vụ web, thư điện tử và lưu trữ đám mây.","Sử dụng tài nguyên mạng có trách nhiệm."],remember:"Internet là mạng kết nối nhiều mạng máy tính trên phạm vi toàn cầu."},
 {n:"05",title:"HTML, CSS & JavaScript",desc:"Xây dựng cấu trúc, giao diện và tương tác cho website.",tag:"THỰC HÀNH WEB",color:"cyan",body:["HTML tạo cấu trúc nội dung bằng các thẻ semantic phù hợp.","CSS định dạng giao diện, bố cục và hỗ trợ responsive.","JavaScript xử lý sự kiện và thay đổi nội dung trang.","Kiểm tra giao diện trên nhiều kích thước màn hình."],remember:"HTML = cấu trúc, CSS = trình bày, JavaScript = tương tác."},
 {n:"06",title:"Cơ sở dữ liệu",desc:"Dữ liệu, bảng, khóa và khai thác thông tin.",tag:"DỮ LIỆU",color:"amber",body:["Cơ sở dữ liệu giúp tổ chức và quản lý dữ liệu có hệ thống.","Bảng gồm các hàng (bản ghi) và cột (trường).","Khóa chính giúp phân biệt duy nhất mỗi bản ghi.","Truy vấn dữ liệu để tìm kiếm, lọc và tổng hợp thông tin."],remember:"Thiết kế dữ liệu tốt giúp giảm trùng lặp và tăng tính nhất quán."},
 {n:"07",title:"An toàn & đạo đức số",desc:"Bảo mật, quyền riêng tư và ứng xử trên môi trường số.",tag:"CÔNG DÂN SỐ",color:"violet",body:["Bảo vệ thông tin cá nhân và kiểm soát quyền riêng tư.","Nhận diện liên kết đáng ngờ, lừa đảo và nội dung giả mạo.","Tôn trọng bản quyền, trích dẫn nguồn và giấy phép sử dụng.","Giao tiếp văn minh, có trách nhiệm trên không gian mạng."],remember:"Suy nghĩ trước khi chia sẻ; không cung cấp OTP hoặc mật khẩu."},
 {n:"08",title:"Trí tuệ nhân tạo",desc:"Khái niệm AI, dữ liệu huấn luyện và sử dụng có trách nhiệm.",tag:"CÔNG NGHỆ MỚI",color:"cyan",body:["AI là lĩnh vực phát triển hệ thống thực hiện các nhiệm vụ cần năng lực thông minh.","Dữ liệu ảnh hưởng lớn đến chất lượng mô hình.","Kết quả AI có thể sai hoặc thiên lệch, cần kiểm chứng.","Không nhập dữ liệu nhạy cảm vào công cụ không đáng tin cậy."],remember:"AI hỗ trợ con người, nhưng người dùng cần đánh giá kết quả."}
];

function renderExercises(filter=""){
  const grid=$("#exerciseGrid");
  if(!grid) return;
  grid.innerHTML="";
  grade11Exercises.forEach((ex,i)=>{
    if(!(ex[0]+" "+ex[1]).toLowerCase().includes(filter.toLowerCase())) return;
    const card=document.createElement("article");
    card.className="panel exercise-card";
    card.innerHTML=`<div class="exercise-top"><span class="pill">BÀI ${String(i+1).padStart(2,"0")}</span><span class="muted">Python • Lớp 11</span></div><h3>${escapeHtml(ex[0])}</h3><p>${escapeHtml(ex[1])}</p><div class="exercise-example"><b>Ví dụ vào:</b><code>${escapeHtml(ex[2])}</code><b>Ví dụ ra:</b><code>${escapeHtml(ex[3])}</code></div><details><summary>Xem lời giải tham khảo</summary><pre><code>${escapeHtml(ex[4])}</code></pre></details>`;
    grid.append(card);
  });
  if(!grid.children.length) grid.innerHTML='<div class="panel empty-state">Không tìm thấy bài tập phù hợp.</div>';
}
$("#exerciseSearch")?.addEventListener("input",e=>renderExercises(e.target.value));

let quizIndex=0, quizAnswers=Array(questions.length).fill(null), quizChecked=false;
let examTimer=null, examSeconds=900, examActive=false;
const flashcards=[
 ["Thuật toán là gì?","Một dãy hữu hạn các bước rõ ràng để giải quyết một bài toán."],
 ["HTML viết tắt của cụm từ nào?","HyperText Markup Language — ngôn ngữ đánh dấu siêu văn bản."],
 ["CSS dùng để làm gì?","Định dạng cách nội dung HTML được hiển thị."],
 ["JavaScript thường đảm nhiệm vai trò nào trên website?","Tạo tương tác và xử lý logic phía trình duyệt."],
 ["Input và Output là gì?","Input là dữ liệu đầu vào; Output là kết quả đầu ra."],
 ["Mật khẩu mạnh nên có đặc điểm gì?","Dài, khó đoán, riêng biệt cho từng tài khoản; nên bật xác thực nhiều yếu tố."],
 ["Cơ sở dữ liệu là gì?","Tập hợp dữ liệu có tổ chức, được lưu trữ và quản lý để khai thác."],
 ["Responsive web là gì?","Thiết kế giúp giao diện thích ứng với nhiều kích thước màn hình."]
];
let flashIndex=0, flashBack=false;
let stats=store.get("thpt_stats",{answered:0,correct:0,topics:[],seconds:0});
let notes=store.get("thpt_notes",[]);
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2300)}
function updateStats(){ $("#topicsCount").textContent=stats.topics.length;$("#answeredCount").textContent=stats.answered;$("#accuracy").textContent=stats.answered?Math.round(stats.correct/stats.answered*100)+"%":"—";$("#studyTime").textContent=Math.floor(stats.seconds/60)+" phút";let p=Math.min(100,Math.round(stats.answered/20*100));$("#goalPercent").textContent=p+"%";$("#goalBar").style.width=p+"%";store.set("thpt_stats",stats)}
function route(){let name=location.hash.replace("#","")||"home";if(name==="contact")name="contact";if(!$(`#page-${name}`))name="home";$$(".page").forEach(p=>p.classList.toggle("active",p.id===`page-${name}`));$$(".nav-link").forEach(a=>a.classList.toggle("active",a.dataset.page===name));$("#crumb").textContent=({home:"Tổng quan",topics:"Chuyên đề kiến thức",practice:"Luyện tập trắc nghiệm",exam:"Thi thử",flashcards:"Thẻ ghi nhớ",notes:"Sổ tay cá nhân",playground:"Góc thực hành web",grade11:"Bài tập Tin học 11",contact:"Thông tin liên hệ"})[name];$("#sidebar").classList.remove("open");if(name==="practice")renderQuiz();if(name==="topics")renderTopics();if(name==="grade11")renderExercises()}
window.addEventListener("hashchange",route);$("#menuBtn").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
$("#today").textContent=new Intl.DateTimeFormat("vi-VN",{weekday:"short",day:"2-digit",month:"2-digit",year:"numeric"}).format(new Date());
function renderTopics(filter=""){let grid=$("#topicGrid");grid.innerHTML="";topics.filter(t=>(t.title+" "+t.desc+" "+t.tag).toLowerCase().includes(filter.toLowerCase())).forEach(t=>{let el=document.createElement("article");el.className="topic-card";el.innerHTML=`<span class="topic-number">${t.n} / 08</span><h3>${t.title}</h3><p>${t.desc}</p><small>${t.tag}　→</small>`;el.addEventListener("click",()=>openTopic(t));grid.append(el)})}
function openTopic(t){stats.topics=[...new Set([...stats.topics,t.n])];updateStats();$("#topicDetail").classList.remove("hidden");$("#topicContent").innerHTML=`<span class="pill">${t.tag}</span><h2>${t.title}</h2><p>${t.desc}</p><h4>Những nội dung trọng tâm</h4><ul>${t.body.map(x=>`<li>${x}</li>`).join("")}</ul><div class="notice"><b>Ghi nhớ:</b> ${t.remember}</div>`;$("#topicDetail").scrollIntoView({behavior:"smooth",block:"start"})}
$("#topicSearch").addEventListener("input",e=>renderTopics(e.target.value));$("#closeTopic").addEventListener("click",()=>$("#topicDetail").classList.add("hidden"));
function renderQuiz(){let q=questions[quizIndex],area=$("#questionArea");$("#qNumber").textContent=`Câu ${quizIndex+1} / ${questions.length}`;$("#quizBar").style.width=((quizIndex+1)/questions.length*100)+"%";area.innerHTML=`<h2 class="question-title">${q.q}</h2><div class="answers">${q.a.map((a,i)=>`<div class="answer-option ${quizAnswers[quizIndex]===i?"selected":""}" data-i="${i}"><span class="answer-key">${"ABCD"[i]}</span>${a}</div>`).join("")}</div>${quizChecked?`<div class="explanation"><b>${quizAnswers[quizIndex]===q.c?"Chính xác!":"Chưa chính xác."}</b> ${q.e}</div>`:""}`;$$(".answer-option",area).forEach(el=>el.addEventListener("click",()=>{if(quizChecked)return;const chosen=+el.dataset.i, previous=quizAnswers[quizIndex];if(previous===null){stats.answered++;if(chosen===q.c)stats.correct++}else{if(previous===q.c)stats.correct--;if(chosen===q.c)stats.correct++}quizAnswers[quizIndex]=chosen;updateStats();renderQuiz()}));updateQuizScore()}
function updateQuizScore(){let done=quizAnswers.filter(x=>x!==null).length,right=quizAnswers.reduce((s,a,i)=>s+(a===questions[i].c?1:0),0);$("#scoreNow").textContent=`${right}/${questions.length}`;$("#rightNum").textContent=right;$("#wrongNum").textContent=done-right;$("#resultRing").style.background=`conic-gradient(#42c7a5 ${right/questions.length*360}deg,#edf0f5 0deg)`}
$("#nextQ").addEventListener("click",()=>{if(quizIndex<questions.length-1){quizIndex++;renderQuiz()}else{quizChecked=true;renderQuiz();toast("Bạn đã đến câu cuối. Có thể xem lại từng câu.")}});
$("#prevQ").addEventListener("click",()=>{if(quizIndex>0){quizIndex--;renderQuiz()}});
$("#resetQuiz").addEventListener("click",()=>{quizIndex=0;quizAnswers=Array(questions.length).fill(null);quizChecked=false;renderQuiz()});
function renderFlash(){let f=flashcards[flashIndex];$("#flashCount").textContent=`${String(flashIndex+1).padStart(2,"0")} / ${flashcards.length}`;$("#flashText").textContent=flashBack?f[1]:f[0];$(".flash-label").textContent=flashBack?"GIẢI ĐÁP":"KHÁI NIỆM";$("#flashHint").textContent=flashBack?"Nhấn để quay lại ↻":"Nhấn để xem đáp án ↻";$("#flashcard").style.background=flashBack?"linear-gradient(145deg,#edfbf6,#fff)":"linear-gradient(145deg,#fff,#f2efff)";$("#flashDots").innerHTML=flashcards.map((_,i)=>`<button class="${i===flashIndex?"active":""}" data-i="${i}" aria-label="Thẻ ${i+1}"></button>`).join("");$$("button",$("#flashDots")).forEach(b=>b.addEventListener("click",()=>{flashIndex=+b.dataset.i;flashBack=false;renderFlash()}))}
function flip(){flashBack=!flashBack;renderFlash()}$("#flashcard").addEventListener("click",flip);$("#flipFlash").addEventListener("click",flip);$("#flashPrev").addEventListener("click",()=>{flashIndex=(flashIndex+flashcards.length-1)%flashcards.length;flashBack=false;renderFlash()});$("#flashNext").addEventListener("click",()=>{flashIndex=(flashIndex+1)%flashcards.length;flashBack=false;renderFlash()});
function renderNotes(){$("#noteCount").textContent=notes.length+" ghi chú";let list=$("#notesList");if(!notes.length){list.innerHTML='<div class="empty-state">Chưa có ghi chú nào. Hãy tạo ghi chú đầu tiên!</div>';return}list.innerHTML=notes.map(n=>`<article class="note-item"><div class="note-item-head"><b>${escapeHtml(n.title)}</b><button class="delete-note" data-id="${n.id}">Xóa</button></div><p>${escapeHtml(n.body)}</p><small>${n.date}</small></article>`).join("");$$(".delete-note").forEach(b=>b.addEventListener("click",()=>{notes=notes.filter(n=>n.id!==b.dataset.id);store.set("thpt_notes",notes);renderNotes();toast("Đã xóa ghi chú.")}))}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
$("#saveNote").addEventListener("click",()=>{let title=$("#noteTitle").value.trim(),body=$("#noteBody").value.trim();if(!title||!body){toast("Hãy nhập cả tiêu đề và nội dung.");return}notes.unshift({id:crypto.randomUUID?crypto.randomUUID():String(Date.now()),title,body,date:new Date().toLocaleString("vi-VN")});store.set("thpt_notes",notes);$("#noteTitle").value="";$("#noteBody").value="";renderNotes();toast("Đã lưu ghi chú trên thiết bị.")});
const examQs=[...questions.slice(0,10)].map(q=>({...q}));
function startExam(){clearInterval(examTimer);examSeconds=900;examActive=true;$("#examResult").classList.add("hidden");$("#examQuestions").innerHTML=examQs.map((q,i)=>`<div class="exam-question"><h4>${i+1}. ${q.q}</h4><div class="answers">${q.a.map((a,j)=>`<label class="answer-option"><input type="radio" name="exam${i}" value="${j}"> <span class="answer-key">${"ABCD"[j]}</span>${escapeHtml(a)}</label>`).join("")}</div></div>`).join("")+`<div style="text-align:right;padding-top:20px"><button class="btn primary" id="submitExam">Nộp bài thi →</button></div>`;$("#submitExam").addEventListener("click",()=>finishExam(false));updateTimer();examTimer=setInterval(()=>{examSeconds--;updateTimer();if(examSeconds<=0)finishExam(true)},1000)}
function updateTimer(){$("#timer").textContent=String(Math.floor(examSeconds/60)).padStart(2,"0")+":"+String(examSeconds%60).padStart(2,"0")}
function finishExam(auto){if(!examActive)return;examActive=false;clearInterval(examTimer);let score=0,answered=0;examQs.forEach((q,i)=>{let val=$(`input[name="exam${i}"]:checked`);if(val){answered++;if(+val.value===q.c)score++}});stats.answered+=answered;stats.correct+=score;updateStats();$("#examResult").classList.remove("hidden");$("#examResult").innerHTML=`<div class="eyebrow">EXAM COMPLETED</div><h2>${auto?"Đã hết giờ!":"Bạn đã hoàn thành bài thi."}</h2><strong>${score}/${examQs.length}</strong><p class="muted">Số câu đã trả lời: ${answered}/${examQs.length}</p><button class="btn primary" id="retryExam">Làm đề khác / làm lại →</button>`;$("#retryExam").addEventListener("click",startExam);$("#examResult").scrollIntoView({behavior:"smooth",block:"center"})}
$("#startExam").addEventListener("click",startExam);
const starter=`<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: Arial, sans-serif; padding: 28px; color: #202b43; }
    h1 { color: #7457ed; }
    button { padding: 10px 14px; border: 0; border-radius: 8px; background: #7457ed; color: white; cursor: pointer; }
  </style>
</head>
<body>
  <h1>Xin chào, Tin học!</h1>
  <p>Đây là trang web đầu tiên của bạn.</p>
  <button onclick="document.querySelector('p').textContent='Bạn vừa chạy JavaScript thành công!'">Thử tương tác</button>
</body>
</html>`;
$("#codeEditor").value=starter;function runCode(){let code=$("#codeEditor").value;$("#preview").srcdoc=code}$("#runCode").addEventListener("click",runCode);runCode();
let startedAt=Date.now();setInterval(()=>{if(document.visibilityState==="visible"){stats.seconds+=Math.max(1,Math.round((Date.now()-startedAt)/1000));startedAt=Date.now();updateStats()}},60000);
renderTopics();renderQuiz();renderFlash();renderNotes();renderExercises();updateStats();route();
