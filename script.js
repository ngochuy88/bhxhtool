// ============================================================
// BẢNG HỆ SỐ TRƯỢT GIÁ (1980 → 2026)
// ============================================================
const SLIDE_MAP = {
    1980: 5.81, 1981: 5.81, 1982: 5.81, 1983: 5.81, 1984: 5.81,
    1985: 5.81, 1986: 5.81, 1987: 5.81, 1988: 5.81, 1989: 5.81,
    1990: 5.81, 1991: 5.81, 1992: 5.81, 1993: 5.81, 1994: 5.81,
    1995: 4.91, 1996: 4.65, 1997: 4.50, 1998: 4.18, 1999: 4.01,
    2000: 4.07, 2001: 4.09, 2002: 3.94, 2003: 3.81, 2004: 3.54,
    2005: 3.27, 2006: 3.05, 2007: 2.81, 2008: 2.29, 2009: 2.14,
    2010: 1.96, 2011: 1.65, 2012: 1.51, 2013: 1.42, 2014: 1.36,
    2015: 1.36, 2016: 1.32, 2017: 1.28, 2018: 1.23, 2019: 1.20,
    2020: 1.16, 2021: 1.14, 2022: 1.11, 2023: 1.07, 2024: 1.03,
    2025: 1.00, 2026: 1.00
};
const FIRST_YEAR = 1980;

// Cấu hình chính: sửa tại đây khi cần; các ô cấu hình trên giao diện chỉ đọc.
const CONFIG = { baseSalary: 2530000, ruralPovertyLine: 2200000, minVoluntaryIncome: 2200000, interestMonthly: 0.0031,
    // Add your GoatCounter site code (e.g. 'yourname') after creating a site. Leave empty until configured.
    goatCounterSiteCode: 'ngochuy88' };
const CALCULATION_AS_OF = '2026-12-18';
const BHXH_SUPPORT_RATE = { normal: 0.20, ethnic: 0.30, nearpoor: 0.40, poor: 0.50 };
const LOCAL_LAOCAI_EXTRA_RATE = 0.10;
const LAST_YEAR = 2026;

function getCoef(year) {
    if (year < 1995) return 5.81;
    if (year > LAST_YEAR) return 1.00;
    return SLIDE_MAP[year] || 1.00;
}

// ============================================================
// HỖ TRỢ THEO ĐỐI TƯỢNG
// ============================================================
const SUPPORT = Object.fromEntries(Object.entries(BHXH_SUPPORT_RATE).map(([key, rate]) => [key, Math.round(CONFIG.minVoluntaryIncome * 0.22 * rate)]));
const SUBJECT_NAME = { normal: 'Bình thường', ethnic: 'Dân tộc thiểu số', nearpoor: 'Cận nghèo', poor: 'Nghèo' };


function supportPerMonth(subject, laocaiEligible) {
    const national = SUPPORT[subject] || 0;
    const local = laocaiEligible && subject !== 'normal'
        ? Math.round(CONFIG.minVoluntaryIncome * 0.22 * LOCAL_LAOCAI_EXTRA_RATE) : 0;
    return national + local;
}
function money(value) { return Math.round(value).toLocaleString('vi-VN'); }
function contributionIncome(id) {
    const entered = parseFloat(document.getElementById(id).value) || CONFIG.minVoluntaryIncome;
    return Math.max(CONFIG.minVoluntaryIncome, entered);
}
function updateConfigDisplay() {
    const values = { cfgBaseSalary: CONFIG.baseSalary, cfgPoverty: CONFIG.ruralPovertyLine,
        cfgInterest: (CONFIG.interestMonthly * 100).toLocaleString('vi-VN') + '%', cfgMinIncome: CONFIG.minVoluntaryIncome };
    Object.entries(values).forEach(([id, value]) => { const el=document.getElementById(id); if(el) el.value = typeof value === 'number' ? money(value) : value; });
}

// ============================================================
// TAB SWITCHING
// ============================================================
document.querySelectorAll('.tab').forEach(btn => {
    btn.addEventListener('click', function() {
        document.querySelectorAll('.tab').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
        document.getElementById(this.dataset.tab).classList.add('active');
    });
});

// ============================================================
// TOGGLE DETAIL (TAB 1)
// ============================================================
document.getElementById('toggleDetailBtn').addEventListener('click', function() {
    const wrap = document.getElementById('detailWrap');
    const arrow = document.getElementById('arrowIcon');
    wrap.classList.toggle('open');
    arrow.classList.toggle('open');
});

// ============================================================
// OVERLAY ĐĂNG KÝ KÊNH (ĐÃ SỬA LẠI ĐỂ ĐẢM BẢO CHẠY)
// ============================================================
(function() {
    // Lấy các phần tử
    const overlay = document.getElementById('overlay');
    const subscribeBtn = document.getElementById('subscribeBtn');
    const skipBtn = document.getElementById('skipBtn');
    const waitingDisplay = document.getElementById('waitingDisplay');
    const subText = document.getElementById('subText');
    const icon = document.querySelector('.overlay-box .icon');
    const title = document.querySelector('.overlay-box h2');
    const desc = document.querySelector('.overlay-box p');
    const btnYoutube = document.querySelector('.btn-youtube');

    // Kiểm tra nếu đã đăng ký trước đó
    if (localStorage.getItem('bhxh_subscribed') === 'true') {
        overlay.classList.add('hidden');
    }

    // Xử lý nút "Đăng ký kênh"
    if (subscribeBtn) {
        subscribeBtn.addEventListener('click', function(e) {
            // Lưu trạng thái
            localStorage.setItem('bhxh_subscribed', 'true');
            // Ẩn các thành phần không cần thiết, hiển thị chờ
            if (icon) icon.style.display = 'none';
            if (title) title.textContent = '⏳ Đang chờ bạn đăng ký';
            if (desc) desc.textContent = 'Vui lòng hoàn tất đăng ký kênh YouTube của chúng tôi.';
            if (btnYoutube) btnYoutube.style.display = 'none';
            if (subText) subText.style.display = 'none';
            if (waitingDisplay) waitingDisplay.style.display = 'block';
            // Sau 5 giây reload
            setTimeout(function() {
                window.location.reload();
            }, 5000);
        });
    }

    // Xử lý nút "Bỏ qua (dùng thử)"
    if (skipBtn) {
        skipBtn.addEventListener('click', function() {
            localStorage.setItem('bhxh_subscribed', 'true');
            overlay.classList.add('hidden');
        });
    }

    // Debug: log ra để kiểm tra
    console.log('Overlay initialized. Subscribe button:', subscribeBtn, 'Skip button:', skipBtn);
})();

function estimatePension(income, gender, birthYear, yearsInput) {
    const retireAge = gender === 'male' ? 62 : 60;
    const maxActualYears = Math.max(0, birthYear + retireAge - 2026);
    const actualYears = Math.min(yearsInput, maxActualYears);
    const buyYears = Math.max(0, yearsInput - actualYears);
    let totalAdj = 0, totalMonths = 0;
    for (let i = 0; i < actualYears; i++) {
        const baseYear = maxActualYears <= 0 ? 2026 + i : 2026 - maxActualYears + 1 + i;
        totalAdj += income * getCoef(baseYear) * 12;
        totalMonths += 12;
    }
    for (let i = 0; i < buyYears; i++) {
        totalAdj += income * 12;
        totalMonths += 12;
    }
    while (totalMonths / 12 < 15) {
        totalAdj += income * 12;
        totalMonths += 12;
    }
    const fullYears = Math.floor(totalMonths / 12);
    let rate = 0;
    if (gender === 'male') rate = fullYears >= 20 ? 45 + (fullYears - 20) * 2 : 40 + (fullYears - 15);
    else if (fullYears >= 15) rate = 45 + (fullYears - 15) * 2;
    rate = Math.min(75, Math.max(0, rate));
    const monthly = totalMonths ? (totalAdj / totalMonths) * rate / 100 : 0;
    return { monthly, years: fullYears, rate, contribution: income * 0.22 * yearsInput * 12, pension10: monthly * 120 };
}

function calcPensionScenarios() {
    const a = Math.max(CONFIG.minVoluntaryIncome, parseFloat(document.getElementById('scenarioIncomeA').value) || CONFIG.minVoluntaryIncome);
    const b = Math.max(CONFIG.minVoluntaryIncome, parseFloat(document.getElementById('scenarioIncomeB').value) || CONFIG.minVoluntaryIncome);
    const gender = document.getElementById('gender').value;
    const birthYear = parseInt(document.getElementById('birthYear').value, 10) || 1988;
    const years = Math.max(15, parseInt(document.getElementById('yearsInput').value, 10) || 15);
    const results = [estimatePension(a, gender, birthYear, years), estimatePension(b, gender, birthYear, years)];
    const labels = ['A', 'B'];
    const health10 = CONFIG.baseSalary * 0.045 * 120;
    const rows = results.map((r, i) => `<tr><td>Kịch bản ${labels[i]}</td><td>${money(i === 0 ? a : b)}</td><td>${money(r.contribution)}</td><td>${r.rate}%</td><td>${money(r.monthly)}</td><td>${money(r.pension10)}</td><td>${money(r.pension10 - r.contribution - health10)}</td></tr>`).join('');
    document.getElementById('scenarioResults').innerHTML = `<table><thead><tr><th>Kịch bản</th><th>Thu nhập/tháng</th><th>Đóng BHXH ${years} năm</th><th>Tỷ lệ mô phỏng</th><th>Hưu/tháng</th><th>Hưu 10 năm</th><th>Chênh lệch*</th></tr></thead><tbody>${rows}</tbody></table><div class="effective-note">*Chênh lệch = lương hưu mô phỏng 10 năm − tổng đóng BHXH theo thu nhập kịch bản − BHYT 10 năm (theo mức lương cơ sở cấu hình hiện tại).</div>`;
}

// ============================================================
// TAB 1: LƯƠNG HƯU (ĐÃ BỎ THÁNG SINH)
// ============================================================
function calcPension() {
    const birthYear = parseInt(document.getElementById('birthYear').value) || 1988;
    const gender = document.getElementById('gender').value;
    const salary = contributionIncome('salary1');
    let yearsInput = parseInt(document.getElementById('yearsInput').value) || 15;
    if (yearsInput < 15) yearsInput = 15;

    const retireAge = gender === 'male' ? 62 : 60;
    const endYear = birthYear + retireAge;
    const currentYear = 2026;

    let maxActualYears = endYear - currentYear;
    if (maxActualYears < 0) maxActualYears = 0;

    let actualYears = Math.min(yearsInput, maxActualYears);
    let buyYears = yearsInput - actualYears;

    const actualStartYear = currentYear;
    const buyStartYear = currentYear + actualYears;

    let rows = [];
    let totalAdj = 0;
    let totalMonths = 0;

    for (let i = 0; i < actualYears; i++) {
        const year = actualStartYear + i;
        let baseYear = currentYear - maxActualYears + 1 + i;
        if (maxActualYears <= 0) baseYear = currentYear + i;
        const coef = getCoef(baseYear);
        const monthly = salary * coef;
        const yearly = monthly * 12;
        totalAdj += yearly;
        totalMonths += 12;
        rows.push({ year, baseYear, coef, monthly, yearly, type: 'thực tế' });
    }

    for (let i = 0; i < buyYears; i++) {
        const year = buyStartYear + i;
        const coef = 1.00;
        const monthly = salary * coef;
        const yearly = monthly * 12;
        totalAdj += yearly;
        totalMonths += 12;
        rows.push({ year, baseYear: year, coef, monthly, yearly, type: 'bù' });
    }

    while (totalMonths / 12 < 15) {
        const year = buyStartYear + buyYears;
        const coef = 1.00;
        const monthly = salary * coef;
        const yearly = monthly * 12;
        totalAdj += yearly;
        totalMonths += 12;
        rows.push({ year, baseYear: year, coef, monthly, yearly, type: 'bù' });
        buyYears++;
    }

    if (totalMonths === 0) {
        document.getElementById('pension1').innerHTML = '⚠️ Không có dữ liệu đóng';
        document.getElementById('years1').textContent = '0';
        document.getElementById('rate1').textContent = '0%';
        document.getElementById('avg1').innerHTML = '0 <small>VNĐ</small>';
        document.getElementById('range1').textContent = '0 năm';
        document.getElementById('retireDate1').textContent = '📅 Nghỉ hưu: năm ' + endYear;
        document.getElementById('detailBody').innerHTML = '<tr><td colspan="6" style="padding:20px;color:#8a9fb0;">Không có dữ liệu</td></tr>';
        document.getElementById('detailFoot').style.display = 'none';
        return;
    }

    const avg = totalAdj / totalMonths;
    const fullYears = Math.floor(totalMonths / 12);

    let rate = 0;
    if (gender === 'male') {
        if (fullYears >= 20) {
            rate = 45 + (fullYears - 20) * 2;
        } else {
            rate = 40 + (fullYears - 15) * 1;
        }
    } else {
        if (fullYears >= 15) {
            rate = 45 + (fullYears - 15) * 2;
        } else {
            rate = 0;
        }
    }
    rate = Math.min(75, Math.max(0, rate));
    const pension = (rate / 100) * avg;
    const contribution15 = salary * 0.22 * 12 * 15;
    const pension10 = pension * 120;
    const health10 = CONFIG.baseSalary * 0.045 * 12 * 10;
    const totalCost = contribution15 + health10;
    document.getElementById('pensionPaid15').textContent = money(contribution15) + ' VNĐ';
    document.getElementById('pensionReceived10').textContent = money(pension10) + ' VNĐ';
    document.getElementById('pensionHealth10').textContent = money(health10) + ' VNĐ';
    document.getElementById('pensionPlusHealth10').textContent = money(pension10 + health10) + ' VNĐ';
    document.getElementById('pensionCostTotal').textContent = money(totalCost) + ' VNĐ';
    document.getElementById('pensionNet10').textContent = money(pension10 - totalCost) + ' VNĐ';

    document.getElementById('pension1').innerHTML = Math.round(pension).toLocaleString() + ' <small>VNĐ</small>';
    calcPensionScenarios();
    document.getElementById('years1').textContent = fullYears + ' năm';
    document.getElementById('rate1').textContent = rate.toFixed(1) + '%';
    document.getElementById('avg1').innerHTML = Math.round(avg).toLocaleString() + ' <small>VNĐ</small>';
    document.getElementById('range1').textContent = yearsInput + ' năm' + (buyYears > 0 ? ' (có ' + buyYears + ' năm đóng bù)' : '');
    document.getElementById('retireDate1').textContent = '📅 Nghỉ hưu: năm ' + endYear;

    let html = '';
    let totalAdjDisplay = 0;
    for (let r of rows) {
        totalAdjDisplay += r.yearly;
        const note = r.type === 'bù' ? ' (bù)' : '';
        html += `<tr class="highlight">
            <td>${r.year}</td>
            <td>${r.baseYear}</td>
            <td>${r.coef.toFixed(2)}</td>
            <td>${Math.round(r.monthly).toLocaleString()}</td>
            <td>${Math.round(r.yearly).toLocaleString()}</td>
            <td>${note}</td>
        </tr>`;
    }
    document.getElementById('detailBody').innerHTML = html;
    document.getElementById('totalAdjDisplay').textContent = Math.round(totalAdjDisplay).toLocaleString();
    document.getElementById('detailFoot').style.display = 'table-footer-group';

    const wrap = document.getElementById('detailWrap');
    const arrow = document.getElementById('arrowIcon');
    if (fullYears > 10) {
        wrap.classList.add('open');
        arrow.classList.add('open');
    } else {
        wrap.classList.remove('open');
        arrow.classList.remove('open');
    }
}

// ============================================================
// TAB 2: ĐÓNG BÙ (ĐÃ SỬA - KHÔNG GHI ĐÈ SỐ THÁNG)
// ============================================================
function calcBuyback() {
    const paidStr = document.getElementById('paid').value || '0/0';
    const gender = document.getElementById('gender2').value;
    const income = contributionIncome('buyIncome');
    const subject = document.getElementById('subject2').value;
    const monthlyRate = parseFloat(document.getElementById('rate2').value) / 100 || CONFIG.interestMonthly;
    let months = parseInt(document.getElementById('months2').value) || 60;
    if (months < 1) months = 1;
    if (months > 60) months = 60;

    // KHÔNG tự động ghi đè months nữa
    // Chỉ hiển thị số tháng còn thiếu để tham khảo (không bắt buộc)
    const [yearPaid, monthPaid] = paidStr.split('/').map(Number);
    const totalPaid = (yearPaid || 0) * 12 + (monthPaid || 0);
    const required = 15 * 12;
    let missing = required - totalPaid;
    if (missing < 0) missing = 0;
    if (missing > 60) missing = 60;

    // Vẫn dùng months nhập từ người dùng (không bị ghi đè)
    const support = supportPerMonth(subject, document.getElementById('laocai_subject2').checked);
    const monthlyContribution = income * 0.22;
    const totalPrincipal = monthlyContribution * months;
    const totalSupport = support * months;

    let totalInterest = 0;
    if (months > 0 && monthlyRate > 0) {
        for (let i = 1; i <= months; i++) {
            const remainingMonths = months - i + 1;
            const futureValue = monthlyContribution * Math.pow(1 + monthlyRate, remainingMonths);
            totalInterest += (futureValue - monthlyContribution);
        }
    }

    const totalFutureValue = totalPrincipal + totalInterest;
    const finalAmount = totalFutureValue - totalSupport;

    document.getElementById('buyTotal').innerHTML = Math.round(finalAmount).toLocaleString() + ' <small>VNĐ</small>';
    document.getElementById('buyPrincipal').innerHTML = Math.round(totalPrincipal).toLocaleString() + ' <small>VNĐ</small>';
    document.getElementById('buyInterest').innerHTML = Math.round(totalInterest).toLocaleString() + ' <small>VNĐ</small>';
    document.getElementById('buySupport').innerHTML = Math.round(totalSupport).toLocaleString() + ' <small>VNĐ</small>';
    document.getElementById('buyMonthly').innerHTML = Math.round(monthlyContribution).toLocaleString() + ' <small>VNĐ</small>';
    document.getElementById('badge2').textContent = months + ' tháng';
    if (months === 0) document.getElementById('badge2').textContent = '✅ Đủ 15 năm';
}

// ============================================================
// TAB 3: ĐÓNG TRƯỚC
// ============================================================
function calcAhead() {
    const income = contributionIncome('aheadIncome');
    const subject = document.getElementById('subject3').value;
    let months = parseInt(document.getElementById('aheadMonthsInput').value) || 60;
    if (months < 24) months = 24;
    if (months > 60) months = 60;
    const rate = parseFloat(document.getElementById('aheadRate').value) / 100 || CONFIG.interestMonthly;

    const monthlyPay = income * 0.22;
    const principal = monthlyPay * months;
    let presentValue = 0;
    for (let i = 1; i <= months; i++) {
        presentValue += monthlyPay / Math.pow(1 + rate, i - 1);
    }
    const discount = principal - presentValue;
    const support = supportPerMonth(subject, document.getElementById('laocai_subject3').checked);
    const supportTotal = support * months;
    const finalAmount = principal - discount - supportTotal;

    document.getElementById('aheadTotal').innerHTML = Math.round(finalAmount).toLocaleString() + ' <small>VNĐ</small>';
    document.getElementById('aheadPrincipal').innerHTML = Math.round(principal).toLocaleString() + ' <small>VNĐ</small>';
    document.getElementById('aheadDiscount').innerHTML = Math.round(discount).toLocaleString() + ' <small>VNĐ</small>';
    document.getElementById('aheadSupport').innerHTML = Math.round(supportTotal).toLocaleString() + ' <small>VNĐ</small>';
    document.getElementById('aheadMonthsDisplay').textContent = months;
    document.getElementById('range3').textContent = months + ' tháng';
}

// ============================================================
// TAB 4: TỰ NGUYỆN
// ============================================================
function calcVoluntary() {
    const income = contributionIncome('volIncome');
    const subject = document.getElementById('subject4').value;
    const method = parseInt(document.getElementById('volMethod').value) || 12;
    const supported = parseInt(document.getElementById('volSupported').value) || 0;

    const support = supportPerMonth(subject, document.getElementById('laocai_subject4').checked);
    const base = income * 0.22;
    const actualSupport = (supported < 120) ? support : 0;
    const actualPay = base - actualSupport;
    const perPay = actualPay * method;
    const times = 12 / method;

    document.getElementById('volBadge').textContent = SUBJECT_NAME[subject] || 'Bình thường';
    document.getElementById('volTotal').innerHTML = Math.round(actualPay).toLocaleString() + ' <small>VNĐ</small>';
    document.getElementById('volBase').innerHTML = Math.round(base).toLocaleString() + ' <small>VNĐ</small>';
    document.getElementById('volSupport').innerHTML = Math.round(actualSupport).toLocaleString() + ' <small>VNĐ</small>';
    document.getElementById('volPerPay').innerHTML = Math.round(perPay).toLocaleString() + ' <small>VNĐ</small>';
    document.getElementById('volTimes').textContent = times + ' lần';
}

// ============================================================
// TAB 5: TỬ TUẤT (MỚI)
// ============================================================
function calcTuat() {
    const income = contributionIncome('tuatIncome');
    const subject = document.getElementById('tuatSubject').value;
    const startYear = parseInt(document.getElementById('tuatStartYear').value) || 2015;
    const startMonth = parseInt(document.getElementById('tuatStartMonth').value) || 7;
    const endYear = parseInt(document.getElementById('tuatEndYear').value) || 2020;
    const endMonth = parseInt(document.getElementById('tuatEndMonth').value) || 6;
    const baseSalary = parseFloat(document.getElementById('tuatBaseSalary').value) || CONFIG.baseSalary;

    const support = supportPerMonth(subject, document.getElementById('laocai_tuatSubject').checked);

    // Xác định số tháng đóng từ startMonth/startYear đến endMonth/endYear
    let totalMonths = 0;
    let rows = [];
    let totalTuat = 0;
    let totalDaDong = 0;

    // Duyệt từng năm từ startYear đến endYear
    for (let y = startYear; y <= endYear; y++) {
        let months = 12;
        if (y === startYear) {
            months = 12 - startMonth + 1; // từ tháng bắt đầu đến tháng 12
        }
        if (y === endYear) {
            months = endMonth; // từ tháng 1 đến tháng kết thúc
        }
        if (y === startYear && y === endYear) {
            months = endMonth - startMonth + 1;
            if (months < 1) months = 0;
        }
        if (months <= 0) continue;

        const coef = getCoef(y);
        const monthlyPay = income * 0.22 - support; // tiền đóng thực tế mỗi tháng
        const yearlyPay = monthlyPay * months;
        totalDaDong += yearlyPay;

        // Tuất năm = thu nhập × hệ số × 2 × (số tháng đóng / 12)
        const tuatYear = income * coef * 2 * (months / 12);
        totalTuat += tuatYear;

        rows.push({
            year: y,
            coef: coef,
            months: months,
            monthlyPay: monthlyPay,
            yearlyPay: yearlyPay,
            tuatYear: tuatYear
        });
        totalMonths += months;
    }

    // Trợ cấp mai táng (tính theo lương cơ sở hiện tại)
    const maiTang = 10 * baseSalary;

    // Tổng quyền lợi
    const total = maiTang + totalTuat;

    // Chênh lệch
    const chenhLech = total - totalDaDong;

    // Hiển thị badge
    const years = Math.floor(totalMonths / 12);
    const monthsRemain = totalMonths % 12;
    let badgeText = years + ' năm';
    if (monthsRemain > 0) badgeText += ' ' + monthsRemain + ' tháng';
    if (totalMonths < 60) {
        document.getElementById('tuatBadge').textContent = '⚠️ ' + badgeText + ' (chưa đủ 5 năm)';
        document.getElementById('tuatBadge').className = 'badge badge-warning';
    } else {
        document.getElementById('tuatBadge').textContent = badgeText + ' (đủ 5 năm)';
        document.getElementById('tuatBadge').className = 'badge badge-danger';
    }

    // Hiển thị kết quả
    document.getElementById('tuatTotal').innerHTML = Math.round(total).toLocaleString() + ' <small>VNĐ</small>';
    document.getElementById('tuatMaiTang').innerHTML = Math.round(maiTang).toLocaleString() + ' <small>VNĐ</small>';
    document.getElementById('tuatTuat').innerHTML = Math.round(totalTuat).toLocaleString() + ' <small>VNĐ</small>';
    document.getElementById('tuatDaDong').innerHTML = Math.round(totalDaDong).toLocaleString() + ' <small>VNĐ</small>';

    const chenhLechEl = document.getElementById('tuatChenhLech');
    chenhLechEl.innerHTML = Math.round(chenhLech).toLocaleString() + ' <small>VNĐ</small>';
    if (chenhLech >= 0) {
        chenhLechEl.className = 'val highlight-green';
    } else {
        chenhLechEl.className = 'val highlight-red';
    }

    document.getElementById('tuatSubInfo').innerHTML =
        '📌 Mai táng: 10 × ' + baseSalary.toLocaleString() + ' = ' + Math.round(maiTang).toLocaleString() +
        ' VNĐ  |  Tuất: Σ (Thu nhập × Hệ số × 2) = ' + Math.round(totalTuat).toLocaleString() + ' VNĐ';

    // Bảng chi tiết
    let html = '';
    let totalTuatDisplay = 0;
    for (let r of rows) {
        totalTuatDisplay += r.tuatYear;
        html += `<tr class="highlight">
            <td>${r.year}</td>
            <td>${r.coef.toFixed(2)}</td>
            <td>${r.months}</td>
            <td>${Math.round(r.monthlyPay).toLocaleString()}</td>
            <td>${Math.round(r.yearlyPay).toLocaleString()}</td>
            <td>${Math.round(r.tuatYear).toLocaleString()}</td>
        </tr>`;
    }
    document.getElementById('detailTuatBody').innerHTML = html;
    document.getElementById('totalTuatDisplay').textContent = Math.round(totalTuatDisplay).toLocaleString();
    document.getElementById('detailTuatFoot').style.display = 'table-footer-group';

    // Tự động mở bảng
    const wrap = document.getElementById('detailTuatWrap');
    const arrow = document.getElementById('arrowTuatIcon');
    if (rows.length > 0) {
        wrap.classList.add('open');
        arrow.classList.add('open');
    }
}

function calcBhytHousehold() {
    const months = Math.max(1, parseInt(document.getElementById('bhytMonths').value, 10) || 3);
    const people = Math.max(1, Math.min(50, parseInt(document.getElementById('bhytPeople').value, 10) || 1));
    const firstMonthly = CONFIG.baseSalary * 0.045;
    const rates = [1, 0.70, 0.60, 0.50];
    let total = 0;
    const lines = [];
    for (let person = 1; person <= people; person++) {
        const ratio = rates[person - 1] ?? 0.40;
        const amount = firstMonthly * ratio * months;
        total += amount;
        lines.push(`Người thứ ${person}: ${money(firstMonthly * ratio)} × ${months} tháng = ${money(amount)} đồng (${Math.round(ratio * 100)}%)`);
    }
    document.getElementById('bhytTotal').innerHTML = money(total) + ' <small>VNĐ</small>';
    document.getElementById('bhytPeriod').textContent = months + ' tháng · ' + people + (people === 1 ? ' người' : ' người');
    document.getElementById('bhytBreakdown').innerHTML = lines.join('<br>') + `<br><strong>Cộng hộ gia đình: ${money(total)} đồng</strong>`;
}

function exportResultsCsv() {
    const rows = [
        ['BHXH Tool — kết quả mô phỏng'], ['Ngày cấu hình', CALCULATION_AS_OF],
        ['Lương cơ sở', CONFIG.baseSalary], ['Mức tối thiểu BHXH tự nguyện', CONFIG.minVoluntaryIncome],
        ['Thu nhập mô phỏng lương hưu/tháng', contributionIncome('salary1')],
        ['Lương hưu dự kiến/tháng', document.getElementById('pension1').innerText],
        ['Đóng BHXH 15 năm', document.getElementById('pensionPaid15').innerText],
        ['Hưu dự kiến 10 năm', document.getElementById('pensionReceived10').innerText],
        ['BHYT 10 năm', document.getElementById('pensionHealth10').innerText],
        ['Tổng hưu 10 năm + BHYT', document.getElementById('pensionPlusHealth10').innerText],
        ['Chênh lệch ròng mô phỏng', document.getElementById('pensionNet10').innerText],
        ['Đóng bù phải nộp', document.getElementById('buyTotal').innerText],
        ['Đóng trước phải nộp', document.getElementById('aheadTotal').innerText],
        ['BHXH tự nguyện mỗi tháng', document.getElementById('volTotal').innerText],
        ['Tử tuất tổng quyền lợi mô phỏng', document.getElementById('tuatTotal').innerText],
        ['BHYT hộ gia đình', document.getElementById('bhytTotal').innerText],
        ['Kịch bản A — thu nhập/tháng', contributionIncome('scenarioIncomeA')],
        ['Kịch bản A — lương hưu/tháng', document.querySelector('#scenarioResults tbody tr:nth-child(1) td:nth-child(5)')?.innerText || ''],
        ['Kịch bản A — lương hưu 10 năm', document.querySelector('#scenarioResults tbody tr:nth-child(1) td:nth-child(6)')?.innerText || ''],
        ['Kịch bản A — chênh lệch mô phỏng', document.querySelector('#scenarioResults tbody tr:nth-child(1) td:nth-child(7)')?.innerText || ''],
        ['Kịch bản B — thu nhập/tháng', contributionIncome('scenarioIncomeB')],
        ['Kịch bản B — lương hưu/tháng', document.querySelector('#scenarioResults tbody tr:nth-child(2) td:nth-child(5)')?.innerText || ''],
        ['Kịch bản B — lương hưu 10 năm', document.querySelector('#scenarioResults tbody tr:nth-child(2) td:nth-child(6)')?.innerText || ''],
        ['Kịch bản B — chênh lệch mô phỏng', document.querySelector('#scenarioResults tbody tr:nth-child(2) td:nth-child(7)')?.innerText || ''],
        ['Ghi chú', 'Kết quả mô phỏng, cần kiểm tra quy định và hồ sơ thực tế']
    ];
    const csv = '\uFEFF' + rows.map(row => row.map(value => '"' + String(value ?? '').replaceAll('"','""') + '"').join(',')).join('\r\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'ket-qua-bhxh-bhyt.csv'; a.click();
    URL.revokeObjectURL(url);
}

function initGoatCounter() {
    const code = (CONFIG.goatCounterSiteCode || '').trim();
    const status = document.getElementById('counterStatus');
    const display = document.getElementById('viewCount');
    if (!code || code === 'YOUR_SITE_CODE') {
        display.textContent = 'chưa cấu hình';
        status.textContent = 'Thêm mã site GoatCounter vào CONFIG.goatCounterSiteCode trong script.js để bật đếm.';
        return;
    }
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://gc.zgo.at/count.js';
    script.dataset.goatcounter = `https://${code}.goatcounter.com/count`;
    script.onload = () => {
        let attempts = 0;
        const timer = setInterval(() => {
            attempts++;
            if (window.goatcounter && typeof window.goatcounter.visit_count === 'function') {
                clearInterval(timer);
                try {
                    window.goatcounter.visit_count({ append: '#viewCount', path: 'TOTAL', no_branding: true });
                    status.textContent = 'Lượt xem do GoatCounter ghi nhận; số hiển thị có thể được cache tạm thời.';
                } catch (e) { display.textContent = '—'; status.textContent = 'Không tải được số đếm; công cụ vẫn hoạt động bình thường.'; }
            } else if (attempts > 50) {
                clearInterval(timer); display.textContent = '—'; status.textContent = 'Dịch vụ thống kê hiện không phản hồi; công cụ vẫn hoạt động.';
            }
        }, 100);
    };
    script.onerror = () => { display.textContent = '—'; status.textContent = 'Không tải được GoatCounter; công cụ vẫn hoạt động bình thường.'; };
    document.head.appendChild(script);
}

// ============================================================
// GÁN SỰ KIỆN CHO CÁC NÚT
// ============================================================
document.getElementById('btnCalcPension').addEventListener('click', calcPension);
document.getElementById('btnCalcBuyback').addEventListener('click', calcBuyback);
document.getElementById('btnCalcAhead').addEventListener('click', calcAhead);
document.getElementById('btnCalcVoluntary').addEventListener('click', calcVoluntary);
document.getElementById('btnCalcTuat').addEventListener('click', calcTuat);
document.getElementById('btnCalcBhyt').addEventListener('click', calcBhytHousehold);
document.getElementById('btnPrint').addEventListener('click', () => window.print());
document.getElementById('btnExportCsv').addEventListener('click', exportResultsCsv);

// ============================================================
// GÁN SỰ KIỆN INPUT CHO TỰ ĐỘNG TÍNH
// ============================================================
document.querySelectorAll('#tab1 input, #tab1 select').forEach(el => {
    el.addEventListener('input', calcPension);
    el.addEventListener('change', calcPension);
});
document.querySelectorAll('#scenarioIncomeA, #scenarioIncomeB').forEach(el => { el.addEventListener('input', calcPensionScenarios); el.addEventListener('change', calcPensionScenarios); });
['#tab2 input','#tab2 select','#tab3 input','#tab3 select','#tab4 input','#tab4 select'].forEach(selector => {
    document.querySelectorAll(selector).forEach(el => {
        const fn = selector.includes('#tab2') ? calcBuyback : selector.includes('#tab3') ? calcAhead : calcVoluntary;
        el.addEventListener('input', fn); el.addEventListener('change', fn);
    });
});

document.querySelectorAll('#tab6 input, #tab6 select').forEach(el => {
    el.addEventListener('input', calcBhytHousehold);
    el.addEventListener('change', calcBhytHousehold);
});

// Tự động tính Tab 5
document.querySelectorAll('#tab5 input, #tab5 select').forEach(el => {
    el.addEventListener('input', calcTuat);
    el.addEventListener('change', calcTuat);
});

// ============================================================
// TOGGLE DETAIL (TAB 5)
// ============================================================
document.getElementById('toggleDetailTuatBtn').addEventListener('click', function() {
    const wrap = document.getElementById('detailTuatWrap');
    const arrow = document.getElementById('arrowTuatIcon');
    wrap.classList.toggle('open');
    arrow.classList.toggle('open');
});

// ============================================================
// KHỞI TẠO - TỰ ĐỘNG TÍNH KHI TẢI TRANG
// ============================================================
window.addEventListener('DOMContentLoaded', function() {
    calcPension();
    calcBuyback();
    calcAhead();
    calcVoluntary();
    calcTuat();
    updateConfigDisplay();
    calcBhytHousehold();
    calcPensionScenarios();
});

// ============================================================
// OVERLAY ĐĂNG KÝ KÊNH (PHẦN CUỐI ĐỂ ĐẢM BẢO)
// ============================================================
(function() {
    const overlay = document.getElementById('overlay');
    const btn = document.getElementById('subscribeBtn');
    const skipBtn = document.getElementById('skipBtn');
    const icon = document.getElementById('iconDisplay');
    const title = document.getElementById('titleDisplay');
    const desc = document.getElementById('descDisplay');
    const subText = document.getElementById('subText');
    const waiting = document.getElementById('waitingDisplay');

    if (localStorage.getItem('bhxh_subscribed') === 'true') {
        overlay.classList.add('hidden');
    }

    btn.addEventListener('click', function(e) {
        localStorage.setItem('bhxh_subscribed', 'true');
        icon.style.display = 'none';
        title.textContent = '⏳ Đang chờ bạn đăng ký';
        desc.textContent = 'Vui lòng hoàn tất đăng ký kênh YouTube của chúng tôi.';
        btn.style.display = 'none';
        subText.style.display = 'none';
        waiting.style.display = 'block';
        setTimeout(function() {
            window.location.reload();
        }, 5000);
    });

    skipBtn.addEventListener('click', function() {
        localStorage.setItem('bhxh_subscribed', 'true');
        overlay.classList.add('hidden');
    });

// GoatCounter: yêu cầu chỉ được gửi nếu đã cấu hình site code.
initGoatCounter();
    <script data-goatcounter="https://ngochuy88.goatcounter.com/count"
        async src="//gc.zgo.at/count.js"></script>
})();
