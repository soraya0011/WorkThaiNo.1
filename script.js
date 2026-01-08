// =====================
// ข้อมูลสถานที่ท่องเที่ยว
// =====================
const touristPlaces = [
    {
        id: 1,
        name: 'วัดพระแก้ว',
        type: 'วัดวาอาราม',
        zone: 'วัด',
        cost: 500,
        time: 2,
        lat: 13.7515,
        lng: 100.4927,
        description: 'วัดประจำพระบรมมหาราชวัง'
    },
    {
        id: 2,
        name: 'วัดอรุณราชวราราม',
        type: 'วัดวาอาราม',
        zone: 'วัด',
        cost: 100,
        time: 1.5,
        lat: 13.7437,
        lng: 100.4889,
        description: 'วัดริมแม่น้ำเจ้าพระยา'
    },
    {
        id: 3,
        name: 'เจ้าพระยาริเวอร์ครูซ',
        type: 'กิจกรรม',
        zone: 'ริมแม่น้ำ',
        cost: 800,
        time: 2,
        lat: 13.7059,
        lng: 100.4927,
        description: 'นั่งเรือชมวิวริมแม่น้ำเจ้าพระยายามค่ำคืน'
    },
    {
        id: 4,
        name: 'ตลาดน้ำดำเนินสะดวก',
        type: 'ตลาด',
        zone: 'ตลาด',
        cost: 300,
        time: 3,
        lat: 13.5187,
        lng: 99.9596,
        description: 'ตลาดน้ำที่มีชื่อเสียง ชิมอาหารและซื้อของฝาก'
    },
    {
        id: 5,
        name: 'เยาวราช',
        type: 'ย่านอาหาร',
        zone: 'ตลาด',
        cost: 400,
        time: 2,
        lat: 13.7400,
        lng: 100.5090,
        description: 'ย่านไชน่าทาวน์ อาหารอร่อยมากมาย'
    },
    {
        id: 6,
        name: 'ตลาดนัดจตุจักร',
        type: 'ตลาด',
        zone: 'ตลาด',
        cost: 200,
        time: 4,
        lat: 13.7995,
        lng: 100.5492,
        description: 'ตลาดนัดที่ใหญ่ที่สุดในประเทศไทย'
    },
    {
        id: 7,
        name: 'สยามสแควร์',
        type: 'ช้อปปิ้ง',
        zone: 'เมือง',
        cost: 500,
        time: 3,
        lat: 13.7456,
        lng: 100.5347,
        description: 'ศูนย์กลางการช้อปปิ้งและบันเทิง'
    },
    {
        id: 8,
        name: 'พระบรมมหาราชวัง',
        type: 'สถานที่ประวัติศาสตร์',
        zone: 'วัด',
        cost: 500,
        time: 2.5,
        lat: 13.7500,
        lng: 100.4913,
        description: 'พระราชวังหลวงที่สวยงามและมีความสำคัญทางประวัติศาสตร์'
    }
];

// =====================
// แสดงสถานที่ท่องเที่ยว
// =====================
function displayPlaces() {
    const placesGrid = document.getElementById('places-grid');
    let html = '';

    touristPlaces.forEach(place => {
        html += `
            <div class="place-card">
                <h3>${place.name}</h3>

                <div class="place-info">ประเภท: ${place.type}</div>
                <div class="place-info">โซน: ${place.zone}</div>
                <div class="place-info">ค่าใช้จ่าย: ฿${place.cost.toLocaleString()}</div>
                <div class="place-info">เวลา: ${place.time} ชั่วโมง</div>

                <p class="place-description">${place.description}</p>

                <button onclick="showMap(${place.lat}, ${place.lng})">
                    📍 ดูแผนที่
                </button>
            </div>
        `;
    });

    placesGrid.innerHTML = html;
}

// =====================
// แสดง Google Map
// =====================
function showMap(lat, lng) {
    const map = document.getElementById('google-map');
    map.src = `https://www.google.com/maps?q=${lat},${lng}&z=16&output=embed`;
}

// =====================
// เปลี่ยนหน้า
// =====================
function changePage(page) {
    // ซ่อนทุกหน้า
    document.querySelectorAll('.page').forEach(p => {
        p.classList.remove('active');
    });

    // แสดงหน้าที่เลือก
    document.getElementById('page-' + page).classList.add('active');

    // เอา active ออกจากปุ่มทั้งหมด
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    // ใส่ active ให้ปุ่มที่กด
    document.querySelector(`.nav-btn[data-page="${page}"]`).classList.add('active');
}


// =====================
// เริ่มต้นระบบ
// =====================
document.addEventListener('DOMContentLoaded', () => {
    displayPlaces();
    changePage('home');
});


// คำนวณค่าใช้จ่าย
function calculateCost() {
    const budget = parseFloat(document.getElementById('budget').value) || 0;
    const days = parseInt(document.getElementById('days').value) || 1;
    const transport = parseFloat(document.getElementById('transport').value) || 0;
    
    const foodPerDay = 500;
    const accommodationPerDay = 1000;
    const totalFood = foodPerDay * days;
    const totalAccommodation = accommodationPerDay * days;
    const remainingForActivities = budget - transport - totalFood - totalAccommodation;
    
    calculatedCost = {
        budget: budget,
        days: days,
        transport: transport,
        food: totalFood,
        accommodation: totalAccommodation,
        activities: Math.max(0, remainingForActivities),
        total: transport + totalFood + totalAccommodation
    };
    
    return calculatedCost;
}

// คำนวณและแสดงสรุป
function calculateAndShowSummary() {
    calculateCost();
    displaySummary();
    changePage('summary');
}

// วางแผนทริป
function planTrip() {
    const budget = parseFloat(document.getElementById('planner-budget').value) || 0;
    const days = parseInt(document.getElementById('planner-days').value) || 1;
    const transport = parseFloat(document.getElementById('planner-transport').value) || 0;
    
    // อัพเดทค่าในฟอร์มคำนวณ
    document.getElementById('budget').value = budget;
    document.getElementById('days').value = days;
    document.getElementById('transport').value = transport;
    
    // คำนวณค่าใช้จ่าย
    const cost = calculateCost();
    const availableBudget = cost.activities;
    const numDays = cost.days;
    
    let selectedPlaces = [];
    let currentCost = 0;
    let currentTime = 0;
    const maxTimePerDay = 8;
    
    // เลือกสถานที่ตามงบประมาณและเวลา
    for (let place of touristPlaces) {
        if (currentCost + place.cost <= availableBudget && 
            currentTime + place.time <= maxTimePerDay * numDays) {
            selectedPlaces.push(place);
            currentCost += place.cost;
            currentTime += place.time;
        }
    }
    
    tripPlan = {
        places: selectedPlaces,
        totalCost: currentCost,
        totalTime: currentTime,
        days: numDays
    };
    
    displaySummary();
    changePage('summary');
}

// แสดงสรุปค่าใช้จ่าย
function displaySummary() {
    const summaryContent = document.getElementById('summary-content');
    
    let html = '';

    // แสดงรายละเอียดค่าใช้จ่าย
    if (calculatedCost) {
        html += `
            <div class="summary-card">
                <h3>รายละเอียดค่าใช้จ่าย</h3>
                
                <div class="summary-row">
                    <span class="summary-label">งบประมาณทั้งหมด:</span>
                    <span class="summary-value green">฿${calculatedCost.budget.toLocaleString()}</span>
                </div>
                
                <div class="summary-row">
                    <span class="summary-label">ค่าเดินทาง:</span>
                    <span class="summary-value">฿${calculatedCost.transport.toLocaleString()}</span>
                </div>
                
                <div class="summary-row">
                    <span class="summary-label">ค่าอาหาร (${calculatedCost.days} วัน × ฿500):</span>
                    <span class="summary-value">฿${calculatedCost.food.toLocaleString()}</span>
                </div>
                
                <div class="summary-row">
                    <span class="summary-label">ค่าที่พัก (${calculatedCost.days} วัน × ฿1,000):</span>
                    <span class="summary-value">฿${calculatedCost.accommodation.toLocaleString()}</span>
                </div>
                
                <div class="summary-row">
                    <span class="summary-label">งบสำหรับสถานที่ท่องเที่ยว:</span>
                    <span class="summary-value blue">฿${calculatedCost.activities.toLocaleString()}</span>
                </div>
                
                <div class="summary-row total">
                    <span class="summary-label">ค่าใช้จ่ายรวม:</span>
                    <span class="summary-value red">฿${calculatedCost.total.toLocaleString()}</span>
                </div>
                
                <div class="summary-note">
                    <strong>เหลือจากงบประมาณ:</strong> ฿${(calculatedCost.budget - calculatedCost.total).toLocaleString()}
                </div>
            </div>
        `;
    }

    // แสดงแผนการท่องเที่ยว
    if (tripPlan) {
        html += `
            <div class="summary-card">
                <h3>แผนการท่องเที่ยว (${tripPlan.days} วัน)</h3>
        `;
        
        if (tripPlan.places.length > 0) {
            tripPlan.places.forEach((place, index) => {
                html += `
                    <div class="trip-item">
                        <h4>${index + 1}. ${place.name}</h4>
                        <div class="trip-item-info">${place.type} • ฿${place.cost.toLocaleString()} • ${place.time} ชั่วโมง</div>
                        <div class="trip-item-desc">${place.description}</div>
                    </div>
                `;
            });
            
            html += `
                <div class="trip-summary">
                    <p><strong>จำนวนสถานที่:</strong> ${tripPlan.places.length} แห่ง</p>
                    <p><strong>ค่าใช้จ่ายสถานที่ท่องเที่ยวรวม:</strong> ฿${tripPlan.totalCost.toLocaleString()}</p>
                    <p><strong>เวลารวม:</strong> ${tripPlan.totalTime} ชั่วโมง</p>
                </div>
            `;
        } else {
            html += '<p class="empty-summary">ไม่สามารถจัดแผนได้ เนื่องจากงบประมาณไม่เพียงพอ</p>';
        }
        
        html += '</div>';
    }
    
    // ถ้าไม่มีข้อมูลเลย
    if (!calculatedCost && !tripPlan) {
        html = '<div class="empty-summary">กรุณาคำนวณค่าใช้จ่ายหรือวางแผนทริปก่อน</div>';
    }
    
    summaryContent.innerHTML = html;
}

// ส่งข้อเสนอแนะ
function submitFeedback() {
    const feedback = document.getElementById('feedback').value;
    
    if (feedback.trim() === '') {
        alert('กรุณากรอกข้อเสนอแนะก่อนส่ง');
        return;
    }
    
    alert('ขอบคุณสำหรับข้อเสนอแนะของคุณ!\nเราจะนำไปปรับปรุงระบบให้ดียิ่งขึ้น');
    document.getElementById('feedback').value = '';
}

// เริ่มต้นระบบเมื่อโหลดหน้าเว็บ
document.addEventListener('DOMContentLoaded', function() {
    displayPlaces();
    changePage('home');
});