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
function route(){let name=location.hash.replace("#","")||"home";if(name==="contact")name="contact";if(!$(`#page-${name}`))name="home";$$(".page").forEach(p=>p.classList.toggle("active",p.id===`page-${name}`));$$(".nav-link").forEach(a=>a.classList.toggle("active",a.dataset.page===name));$("#crumb").textContent=({home:"Tổng quan",topics:"Chuyên đề kiến thức",practice:"Luyện tập trắc nghiệm",exam:"Thi thử",flashcards:"Thẻ ghi nhớ",notes:"Sổ tay cá nhân",playground:"Góc thực hành web",contact:"Thông tin liên hệ"})[name];$("#sidebar").classList.remove("open");if(name==="practice")renderQuiz();if(name==="topics")renderTopics()}
window.addEventListener("hashchange",route);$("#menuBtn").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
$("#today").textContent=new Intl.DateTimeFormat("vi-VN",{weekday:"short",day:"2-digit",month:"2-digit",year:"numeric"}).format(new Date());
function renderTopics(filter=""){let grid=$("#topicGrid");grid.innerHTML="";topics.filter(t=>(t.title+" "+t.desc+" "+t.tag).toLowerCase().includes(filter.toLowerCase())).forEach(t=>{let el=document.createElement("article");el.className="topic-card";el.innerHTML=`<span class="topic-number">${t.n} / 08</span><h3>${t.title}</h3><p>${t.desc}</p><small>${t.tag}　→</small>`;el.addEventListener("click",()=>openTopic(t));grid.append(el)})}
function openTopic(t){stats.topics=[...new Set([...stats.topics,t.n])];updateStats();$("#topicDetail").classList.remove("hidden");$("#topicContent").innerHTML=`<span class="pill">${t.tag}</span><h2>${t.title}</h2><p>${t.desc}</p><h4>Những nội dung trọng tâm</h4><ul>${t.body.map(x=>`<li>${x}</li>`).join("")}</ul><div class="notice"><b>Ghi nhớ:</b> ${t.remember}</div>`;$("#topicDetail").scrollIntoView({behavior:"smooth",block:"start"})}
$("#topicSearch").addEventListener("input",e=>renderTopics(e.target.value));$("#closeTopic").addEventListener("click",()=>$("#topicDetail").classList.add("hidden"));
function renderQuiz(){let q=questions[quizIndex],area=$("#questionArea");$("#qNumber").textContent=`Câu ${quizIndex+1} / ${questions.length}`;$("#quizBar").style.width=((quizIndex+1)/questions.length*100)+"%";area.innerHTML=`<h2 class="question-title">${q.q}</h2><div class="answers">${q.a.map((a,i)=>`<div class="answer-option ${quizAnswers[quizIndex]===i?"selected":""}" data-i="${i}"><span class="answer-key">${"ABCD"[i]}</span>${a}</div>`).join("")}</div>${quizChecked?`<div class="explanation"><b>${quizAnswers[quizIndex]===q.c?"Chính xác!":"Chưa chính xác."}</b> ${q.e}</div>`:""}`;$$(".answer-option",area).forEach(el=>el.addEventListener("click",()=>{if(quizChecked)return;quizAnswers[quizIndex]=+el.dataset.i;stats.answered++;if(+el.dataset.i===q.c)stats.correct++;updateStats();renderQuiz()}));updateQuizScore()}
function updateQuizScore(){let done=quizAnswers.filter(x=>x!==null).length,right=quizAnswers.reduce((s,a,i)=>s+(a===questions[i].c?1:0),0);$("#scoreNow").textContent=`${right}/${questions.length}`;$("#rightNum").textContent=right;$("#wrongNum").textContent=done-right;$("#resultRing").style.background=`conic-gradient(#42c7a5 ${right/questions.length*360}deg,#edf0f5 0deg)`}
$("#nextQ").addEventListener("click",()=>{if(quizIndex<questions.length-1){quizIndex++;renderQuiz()}else{quizChecked=true;renderQuiz();toast("Bạn đã đến câu cuối. Có thể xem lại từng câu.")}});
$("#prevQ").addEventListener("click",()=>{if(quizIndex>0){quizIndex--;renderQuiz()}});
$("#resetQuiz").addEventListener("click",()=>{quizIndex=0;quizAnswers=Array(questions.length).fill(null);quizChecked=false;renderQuiz()});
function renderFlash(){let f=flashcards[flashIndex];$("#flashCount").textContent=`${String(flashIndex+1).padStart(2,"0")} / ${flashcards.length}`;$("#flashText").textContent=flashBack?f[1]:f[0];$(".flash-label").textContent=flashBack?"GIẢI ĐÁP":"KHÁI NIỆM";$("#flashHint").textContent=flashBack?"Nhấn để quay lại ↻":"Nhấn để xem đáp án ↻";$("#flashcard").style.background=flashBack?"linear-gradient(145deg,#edfbf6,#fff)":"linear-gradient(145deg,#fff,#f2efff)";$("#flashDots").innerHTML=flashcards.map((_,i)=>`<button class="${i===flashIndex?"active":""}" data-i="${i}" aria-label="Thẻ ${i+1}"></button>`).join("");$$("button",$("#flashDots")).forEach(b=>b.addEventListener("click",()=>{flashIndex=+b.dataset.i;flashBack=false;renderFlash()}))}
function flip(){flashBack=!flashBack;renderFlash()}$("#flashcard").addEventListener("click",flip);$("#flipFlash").addEventListener("click",flip);$("#flashPrev").addEventListener("click",()=>{flashIndex=(flashIndex+flashcards.length-1)%flashcards.length;flashBack=false;renderFlash()});$("#flashNext").addEventListener("click",()=>{flashIndex=(flashIndex+1)%flashcards.length;flashBack=false;renderFlash()});
function renderNotes(){$("#noteCount").textContent=notes.length+" ghi chú";let list=$("#notesList");if(!notes.length){list.innerHTML='<div class="empty-state">Chưa có ghi chú nào. Hãy tạo ghi chú đầu tiên!</div>';return}list.innerHTML=notes.map(n=>`<article class="note-item"><div class="note-item-head"><b>${escapeHtml(n.title)}</b><button class="delete-note" data-id="${n.id}">Xóa</button></div><p>${escapeHtml(n.body)}</p><small>${n.date}</small></article>`).join("");$$(".delete-note").forEach(b=>b.addEventListener("click",()=>{notes=notes.filter(n=>n.id!==b.dataset.id);store.set("thpt_notes",notes);renderNotes();toast("Đã xóa ghi chú.")}))}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
$("#saveNote").addEventListener("click",()=>{let title=$("#noteTitle").value.trim(),body=$("#noteBody").value.trim();if(!title||!body){toast("Hãy nhập cả tiêu đề và nội dung.");return}notes.unshift({id:crypto.randomUUID?crypto.randomUUID():String(Date.now()),title,body,date:new Date().toLocaleString("vi-VN")});store.set("thpt_notes",notes);$("#noteTitle").value="";$("#noteBody").value="";renderNotes();toast("Đã lưu ghi chú trên thiết bị.")});
const examQs=[...questions,{q:"Thành phần nào thường dùng để tạo liên kết trong HTML?",a:["<a>","<p>","<br>","<img>"],c:0},{q:"Đâu là cách phù hợp để kiểm tra độ tin cậy của thông tin trực tuyến?",a:["Chỉ đọc tiêu đề","Kiểm tra nguồn và đối chiếu nhiều nguồn đáng tin cậy","Tin ngay bài đăng nhiều lượt thích","Chia sẻ ngay"],c:1}];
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
renderTopics();renderQuiz();renderFlash();renderNotes();updateStats();route();
