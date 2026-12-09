// ===== Mã nền (có sẵn, KHÔNG sửa) =====
// Bản lưu báo cáo chung (Nam ghi trước khi giao việc) và báo cáo chạy lại sau khi agent làm, để chạy thử: node script.js
// Bản chạy lại được chép từ máy Windows nên mỗi dòng kết thúc bằng \r\n.
const savedSample = 'Báo cáo tuần đến 11/12/2026\nTổng số việc: 7\nĐã xong: 1\nQuá hạn: 4\nViệc trễ theo người:\n- Nam: 2\n- An: 1\n- Bình: 0\n- Hà: 0\n- Chưa giao: 1\nSắp đến hạn (thứ Bảy – thứ Hai):\n- Chuẩn bị demo · Bình · 14/12\n';
const currentSample = 'Báo cáo tuần đến 11/12/2026\r\nTổng số việc: 7\r\nĐã xong: 1\r\nQuá hạn: 4\r\nViệc trễ theo người:\r\n- Nam: 2\r\n- An: 1\r\n- Chưa giao: 1\r\nSắp đến hạn (thứ Bảy – thứ Hai):\r\n- Chuẩn bị demo · Bình · 14/12\r\n';
// ===== HẾT MÃ NỀN =====

// ===== BÀI LÀM: N3. Hàm so với bản lưu =====
// compareReport(saved, current)
//   Đầu vào: saved - nội dung bản lưu; current - báo cáo vừa chạy (chuỗi nhiều dòng).
//   Đầu ra:  { same, firstDiff, missing, extra } theo quy tắc trong đề.
function compareReport(saved, current) {
  const a = toLines(saved);
  const b = toLines(current);

  // same / firstDiff: so từng dòng theo thứ tự; bản nào hết dòng trước thì dòng thiếu tính là khác.
  let firstDiff = null;
  const n = Math.max(a.length, b.length);
  for (let i = 0; i < n; i++) {
    if (a[i] !== b[i]) {
      firstDiff = i + 1;
      break;
    }
  }

  return {
    same: firstDiff === null,
    firstDiff,
    missing: subtract(a, b),
    extra: subtract(b, a),
  };
}

// Chuẩn hóa rồi tách dòng: bỏ BOM ở đầu, \r\n thành \n, bỏ các dòng trống ở cuối.
function toLines(text) {
  const lines = String(text ?? '')
    .replace(/^\uFEFF/, '')
    .replace(/\r\n/g, '\n')
    .split('\n');
  while (lines.length > 0 && lines[lines.length - 1] === '') lines.pop();
  return lines;
}

// Các dòng của `from` không còn trong `other`, theo thứ tự của `from`; dòng lặp tính đủ số lần.
function subtract(from, other) {
  const left = new Map();
  for (const line of other) left.set(line, (left.get(line) || 0) + 1);
  const result = [];
  for (const line of from) {
    const count = left.get(line) || 0;
    if (count > 0) left.set(line, count - 1);
    else result.push(line);
  }
  return result;
}

module.exports = { savedSample, currentSample, compareReport };

if (require.main === module) {
  console.log(compareReport(savedSample, currentSample));
}
