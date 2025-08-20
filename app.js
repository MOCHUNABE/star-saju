// 스타사주 프로토타입 앱 JavaScript

// 전역 변수
let currentUser = {
    birthDate: null,
    birthTime: null,
    gender: null,
    fortuneScore: null
};

let selectedIdol = null;
let votePower = 1;
let selectedVoteCandidate = null;

// 아이돌 데이터
const idolData = [
    { id: 1, name: '지수', group: '블랙핑크', birthDate: '1995-01-03', views: 12450 },
    { id: 2, name: '뷔', group: '방탄소년단', birthDate: '1995-12-30', views: 15230 },
    { id: 3, name: '카리나', group: '에스파', birthDate: '2000-04-11', views: 9876 },
    { id: 4, name: '키', group: '샤이니', birthDate: '1991-09-23', views: 8765 },
    { id: 5, name: '장원영', group: '아이브', birthDate: '2004-08-31', views: 11234 },
    { id: 6, name: '제니', group: '블랙핑크', birthDate: '1996-01-16', views: 13567 },
    { id: 7, name: '정국', group: '방탄소년단', birthDate: '1997-09-01', views: 14890 },
    { id: 8, name: '윈터', group: '에스파', birthDate: '2001-01-01', views: 7654 },
    { id: 9, name: '아이유', group: '솔로', birthDate: '1993-05-16', views: 16789 },
    { id: 10, name: '태연', group: '소녀시대', birthDate: '1989-03-09', views: 10987 }
];

// 투표 데이터
const voteData = {
    theme: '타고난 매력의 소유자',
    question: '가만히 있어도 주변에 사람이 모여든다! 타고난 매력으로 주변을 좋은 인연으로 가득 채울 \'인간 자석\' 아이돌은?',
    candidates: [
        { id: 2, name: '뷔', group: '방탄소년단' },
        { id: 1, name: '지수', group: '블랙핑크' },
        { id: 3, name: '카리나', group: '에스파' },
        { id: 4, name: '키', group: '샤이니' },
        { id: 5, name: '장원영', group: '아이브' }
    ]
};

// 컴백 데이터
const comebackData = [
    { 
        idol: '뉴진스', 
        date: '2024-03-15', 
        title: 'How Sweet', 
        successRate: 92,
        details: {
            chart: 5,
            album: 4,
            global: 5,
            message: '수성의 기운이 강해 글로벌 차트 대박 예상!'
        }
    },
    { 
        idol: '(여자)아이들', 
        date: '2024-04-20', 
        title: 'Fate', 
        successRate: 87,
        details: {
            chart: 4,
            album: 5,
            global: 4,
            message: '금성의 조화로 팬들의 뜨거운 반응 기대!'
        }
    },
    { 
        idol: '스트레이 키즈', 
        date: '2024-05-10', 
        title: 'ATE', 
        successRate: 95,
        details: {
            chart: 5,
            album: 5,
            global: 5,
            message: '화성의 폭발적 에너지로 전 세계 차트 석권!'
        }
    }
];

// 앱 초기화
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    loadUserData();
    populateTimeSelects();
    renderVoteCandidates();
    renderRankingList('hot');
    renderComebackList();
    runDailyGacha();
});

// 앱 초기화
function initializeApp() {
    // 생년월일시 폼 이벤트
    document.getElementById('birth-form').addEventListener('submit', handleBirthSubmit);
    
    // 티켓팅 부적 폼 이벤트
    document.getElementById('ticket-form').addEventListener('submit', handleTicketSubmit);
    
    // 투표 질문 표시
    document.getElementById('vote-question-full').textContent = voteData.question;
}

// 사용자 데이터 로드
function loadUserData() {
    const savedData = localStorage.getItem('starSajuUser');
    if (savedData) {
        currentUser = JSON.parse(savedData);
        if (currentUser.fortuneScore) {
            updateFortuneDisplay(currentUser.fortuneScore);
        }
    }
}

// 사용자 데이터 저장
function saveUserData() {
    localStorage.setItem('starSajuUser', JSON.stringify(currentUser));
}

// 시간 선택 옵션 생성
function populateTimeSelects() {
    const hourSelect = document.getElementById('birth-hour');
    const minuteSelect = document.getElementById('birth-minute');

    // 기본 옵션
    hourSelect.innerHTML = '<option value="">시간</option>';
    minuteSelect.innerHTML = '<option value="">분</option>';

    // 시간 옵션 (0-23)
    for (let i = 0; i < 24; i++) {
        const option = document.createElement('option');
        option.value = i.toString().padStart(2, '0');
        option.textContent = `${i}시`;
        hourSelect.appendChild(option);
    }

    // 분 옵션 (0, 15, 30, 45)
    [0, 15, 30, 45].forEach(minute => {
        const option = document.createElement('option');
        option.value = minute.toString().padStart(2, '0');
        option.textContent = `${minute}분`;
        minuteSelect.appendChild(option);
    });
}

// 생년월일시 입력 모달 열기
function openBirthInput() {
    document.getElementById('birth-modal').classList.add('active');
    
    // 기존 데이터가 있으면 채우기
    if (currentUser.birthDate) {
        document.getElementById('birth-date').value = currentUser.birthDate;
    }
    if (currentUser.birthTime) {
        const [hour, minute] = currentUser.birthTime.split(':');
        document.getElementById('birth-hour').value = hour;
        document.getElementById('birth-minute').value = minute;
    }
    if (currentUser.gender) {
        document.querySelector(`input[name="gender"][value="${currentUser.gender}"]`).checked = true;
    }
}

// 생년월일시 모달 닫기
function closeBirthModal() {
    document.getElementById('birth-modal').classList.remove('active');
}

// 생년월일시 폼 제출
function handleBirthSubmit(e) {
    e.preventDefault();
    
    const birthDate = document.getElementById('birth-date').value;
    const birthHour = document.getElementById('birth-hour').value;
    const birthMinute = document.getElementById('birth-minute').value;
    const gender = document.querySelector('input[name="gender"]:checked')?.value;
    
    if (!birthDate || !birthHour || !birthMinute || !gender) {
        alert('모든 정보를 입력해주세요.');
        return;
    }
    
    // 사용자 데이터 업데이트
    currentUser.birthDate = birthDate;
    currentUser.birthTime = `${birthHour}:${birthMinute}`;
    currentUser.gender = gender;
    
    saveUserData();
    closeBirthModal();
    
    // 운세 계산
    calculateDailyFortune();
}

// 일일 운세 계산
function calculateDailyFortune() {
    showLoading();
    
    setTimeout(() => {
        // 시뮬레이션된 운세 계산
        const today = new Date();
        const birthDate = new Date(currentUser.birthDate);
        const seed = today.getDate() + today.getMonth() * 31 + birthDate.getDate();
        const score = 30 + (seed % 71); // 30-100점 범위
        
        currentUser.fortuneScore = score;
        saveUserData();
        
        updateFortuneDisplay(score);
        updateVotePowerFromFortune(score);
        hideLoading();
    }, 1500);
}

// 운세 표시 업데이트
function updateFortuneDisplay(score) {
    document.getElementById('score-text').textContent = score;
    
    let message, actions = [];
    
    if (score >= 90) {
        message = "🎉 대박 운세! 오늘이 바로 그날!\n한정판 포카 구매와 팬미팅 응모에 최적의 날입니다!";
        actions = ['🎫 팬미팅 응모', '💎 한정판 포카', '🎪 콘서트 티켓팅'];
    } else if (score >= 70) {
        message = "😊 좋은 기운이 가득한 날\n일반 굿즈 구매와 스트리밍 파티 참여에 좋은 날입니다!";
        actions = ['🛍️ 굿즈 구매', '🎵 스트리밍 파티'];
    } else if (score >= 50) {
        message = "💫 평범하지만 소소한 행복\nSNS 서포트와 투표 참여로 덕질을 즐겨보세요!";
        actions = ['📱 SNS 서포트', '🗳️ 투표 참여'];
    } else {
        message = "💤 충전이 필요한 날\n과거 콘텐츠를 복습하며 마음을 달래는 시간을 가져보세요.";
        actions = ['📚 과거 콘텐츠 복습', '✍️ 덕질 일기'];
    }
    
    document.getElementById('fortune-message').textContent = message;
    
    // 조건부 CTA 버튼 생성
    const actionButtons = document.getElementById('action-buttons');
    actionButtons.innerHTML = '';
    
    if (actions.length > 0) {
        actions.forEach(action => {
            const button = document.createElement('button');
            button.className = 'action-button';
            button.textContent = action;
            button.onclick = () => alert(`${action} 기능은 실제 서비스에서 제공됩니다!`);
            actionButtons.appendChild(button);
        });
        actionButtons.style.display = 'flex';
    }
}

// 운세 점수에 따른 투표권 배수 업데이트
function updateVotePowerFromFortune(score) {
    if (score >= 90) {
        votePower = Math.max(votePower, 2);
        updateVotePowerDisplay();
    }
}

// 투표권 표시 업데이트
function updateVotePowerDisplay() {
    const elements = ['vote-power', 'current-vote-power'];
    elements.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = `투표권: ${votePower}표`;
            if (votePower > 1) {
                element.style.background = 'linear-gradient(135deg, #FF6B6B, #FF8E53)';
            }
        }
    });
}

// 투표 후보자 렌더링
function renderVoteCandidates() {
    const container = document.getElementById('vote-candidates');
    container.innerHTML = '';
    
    voteData.candidates.slice(0, 5).forEach(candidate => {
        const div = document.createElement('div');
        div.className = 'vote-candidate-mini';
        div.textContent = candidate.name;
        div.onclick = () => {
            alert(`${candidate.name}을 선택하셨습니다! 투표 모달에서 정식 투표해주세요.`);
        };
        container.appendChild(div);
    });
}

// 투표 모달 열기
function openVoteModal() {
    const modal = document.getElementById('vote-modal');
    const candidatesContainer = document.getElementById('vote-candidates-modal');
    
    candidatesContainer.innerHTML = '';
    
    voteData.candidates.forEach((candidate, index) => {
        const div = document.createElement('div');
        div.className = 'vote-candidate';
        div.onclick = () => selectVoteCandidate(index);
        
        div.innerHTML = `
            <input type="radio" name="vote" value="${candidate.id}" id="vote_${index}">
            <div class="candidate-info">
                <div class="candidate-name">${candidate.name}</div>
                <div class="candidate-group">${candidate.group}</div>
            </div>
        `;
        
        candidatesContainer.appendChild(div);
    });
    
    updateVotePowerDisplay();
    modal.classList.add('active');
}

// 투표 모달 닫기
function closeVoteModal() {
    document.getElementById('vote-modal').classList.remove('active');
    selectedVoteCandidate = null;
    document.getElementById('vote-submit').disabled = true;
}

// 투표 후보자 선택
function selectVoteCandidate(index) {
    document.getElementById(`vote_${index}`).checked = true;
    
    document.querySelectorAll('.vote-candidate').forEach(candidate => {
        candidate.classList.remove('selected');
    });
    document.querySelectorAll('.vote-candidate')[index].classList.add('selected');
    
    selectedVoteCandidate = voteData.candidates[index];
    document.getElementById('vote-submit').disabled = false;
}

// 투표 제출
function submitVote() {
    if (!selectedVoteCandidate) return;
    
    showLoading();
    
    setTimeout(() => {
        alert(`🗳️ ${selectedVoteCandidate.name}에게 ${votePower}표를 투표했습니다!\n\n🎁 투표 참여 보너스: 10 포인트 획득\n💎 ${selectedVoteCandidate.name}의 상세 사주 풀이가 잠금 해제되었습니다!`);
        
        // 투표권 리셋
        votePower = 1;
        updateVotePowerDisplay();
        
        closeVoteModal();
        hideLoading();
        
        // 사주 풀이 표시
        showIdolSajuReward(selectedVoteCandidate);
    }, 1000);
}

// 투표 보상 사주 표시
function showIdolSajuReward(idol) {
    setTimeout(() => {
        alert(`🎁 ${idol.name}의 상세 사주 풀이\n\n타고난 매력의 소유자인 ${idol.name}님은 사람들을 자연스럽게 끌어들이는 카리스마를 가지고 있습니다.\n\n특별한 기운: 화 기운이 강해 무대 위에서 빛을 발하는 타입\n연예계 적성: 높은 표현력과 감정 전달력으로 팬들의 마음을 사로잡음\n팬과의 관계: 진정성 있는 소통으로 깊은 유대감 형성`);
    }, 500);
}

// 랭킹 전환
function switchRanking(type) {
    document.querySelectorAll('.ranking-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelector(`[onclick="switchRanking('${type}')"]`).classList.add('active');
    
    renderRankingList(type);
}

// 랭킹 리스트 렌더링
function renderRankingList(type) {
    const container = document.getElementById('ranking-list');
    let data = [...idolData];
    
    if (type === 'rookie') {
        // 루키는 2000년 이후 출생자로 필터링
        data = data.filter(idol => new Date(idol.birthDate).getFullYear() >= 2000);
    }
    
    // 조회수 기준 정렬
    data.sort((a, b) => b.views - a.views);
    data = data.slice(0, 5);
    
    container.innerHTML = '';
    
    data.forEach((idol, index) => {
        const div = document.createElement('div');
        div.className = 'ranking-item';
        div.onclick = () => selectIdolFromRanking(idol);
        
        div.innerHTML = `
            <div class="ranking-number">${index + 1}</div>
            <div class="ranking-info">
                <div class="ranking-name">${idol.name}</div>
                <div class="ranking-group">${idol.group}</div>
                <div class="ranking-views">${idol.views.toLocaleString()} 조회</div>
            </div>
        `;
        
        container.appendChild(div);
    });
}

// 랭킹에서 아이돌 선택
function selectIdolFromRanking(idol) {
    selectedIdol = idol;
    showIdolDetail(idol);
}

// 아이돌 검색
function searchIdol() {
    const query = document.getElementById('idol-search').value.toLowerCase();
    if (query.length < 2) return;
    
    const results = idolData.filter(idol => 
        idol.name.toLowerCase().includes(query) || 
        idol.group.toLowerCase().includes(query)
    );
    
    if (results.length > 0) {
        selectIdol(results[0]);
    } else {
        alert('검색 결과가 없습니다.');
    }
}

// 아이돌 목록 보기
function showIdolList() {
    const query = document.getElementById('idol-search').value;
    if (query) {
        searchIdol();
    } else {
        // 전체 목록 표시
        let listText = '아이돌 목록:\n\n';
        idolData.forEach((idol, index) => {
            listText += `${index + 1}. ${idol.name} (${idol.group})\n`;
        });
        alert(listText);
    }
}

// 아이돌 선택
function selectIdol(idol) {
    selectedIdol = idol;
    
    const selectedDiv = document.getElementById('selected-idol');
    selectedDiv.innerHTML = `
        <div class="idol-info">
            <div class="idol-details">
                <h4>${idol.name}</h4>
                <p>${idol.group} • ${idol.birthDate}</p>
            </div>
            <button class="view-detail" onclick="showIdolDetail(selectedIdol)">상세보기</button>
        </div>
    `;
    selectedDiv.style.display = 'block';
    
    // 궁합 미리보기 표시
    if (currentUser.birthDate) {
        showCompatibilityPreview(idol);
    }
}

// 궁합 미리보기 표시
function showCompatibilityPreview(idol) {
    const score = calculateCompatibilityScore(idol);
    let summary;
    
    if (score >= 90) {
        summary = "환상적인 궁합! 운명적 만남입니다 💫";
    } else if (score >= 80) {
        summary = "매우 좋은 궁합! 서로를 이해하는 관계 💕";
    } else if (score >= 70) {
        summary = "좋은 궁합! 함께할 때 시너지 효과 ✨";
    } else {
        summary = "평범한 궁합, 노력으로 발전 가능 💪";
    }
    
    const previewDiv = document.getElementById('compatibility-preview');
    previewDiv.innerHTML = `
        <div class="compatibility-score">${score}점</div>
        <div class="compatibility-summary">${summary}</div>
        <button class="premium-cta" onclick="showPremiumOffer(selectedIdol)">
            연애 시나리오 보기 (15,000원)
        </button>
    `;
    previewDiv.style.display = 'block';
    
    // 궁합 점수에 따른 투표권 배수
    if (score >= 90) {
        votePower = Math.max(votePower, 2);
        updateVotePowerDisplay();
    }
}

// 궁합 점수 계산
function calculateCompatibilityScore(idol) {
    const userBirth = new Date(currentUser.birthDate);
    const idolBirth = new Date(idol.birthDate);
    
    // 간단한 궁합 계산 (시뮬레이션)
    const dateDiff = Math.abs(userBirth.getTime() - idolBirth.getTime());
    const daysDiff = Math.ceil(dateDiff / (1000 * 3600 * 24));
    
    let score = 50 + (daysDiff % 50);
    if (score > 100) score = 100 - (score - 100);
    
    return Math.max(30, Math.min(100, score));
}

// 아이돌 상세 정보 표시
function showIdolDetail(idol) {
    const modal = document.getElementById('idol-detail-modal');
    const title = document.getElementById('idol-detail-title');
    const content = document.getElementById('idol-detail-content');
    
    title.textContent = `${idol.name}의 사주`;
    
    content.innerHTML = `
        <div style="text-align: center; margin-bottom: 24px;">
            <h3>${idol.name} (${idol.group})</h3>
            <p style="color: #666; margin-top: 8px;">${idol.birthDate} 출생</p>
        </div>
        
        <div style="background: rgba(123, 104, 238, 0.1); padding: 20px; border-radius: 12px; margin-bottom: 20px;">
            <h4 style="color: #7B68EE; margin-bottom: 12px;">🎭 기본 사주 분석 (무료)</h4>
            <p style="line-height: 1.6; margin-bottom: 12px;">
                <strong>성격:</strong> 타고난 리더십과 카리스마를 가진 ${idol.name}님은 무대 위에서 빛을 발하는 천성을 가지고 있습니다.
            </p>
            <p style="line-height: 1.6; margin-bottom: 12px;">
                <strong>직업운:</strong> 연예계에서 큰 성공을 거둘 운명이며, 특히 글로벌 무대에서 인정받을 가능성이 높습니다.
            </p>
            <p style="line-height: 1.6;">
                <strong>재물운:</strong> 꾸준한 노력으로 안정적인 재물을 축적할 수 있으며, 중년 이후 큰 부를 얻을 운입니다.
            </p>
        </div>
        
        ${currentUser.birthDate ? `
        <div style="background: rgba(255, 215, 0, 0.1); padding: 20px; border-radius: 12px; margin-bottom: 20px;">
            <h4 style="color: #B8860B; margin-bottom: 12px;">💕 궁합 맛보기 (무료)</h4>
            <div style="text-align: center; margin-bottom: 16px;">
                <span style="font-size: 24px; font-weight: 700; color: #B8860B;">${calculateCompatibilityScore(idol)}%</span>
                <span style="margin-left: 8px; color: #666;">궁합도</span>
            </div>
            <p style="line-height: 1.6; text-align: center;">
                "우리는 불꽃같은 사랑을 할 운명! 서로의 장점을 끌어내는 완벽한 조합입니다."
            </p>
        </div>
        ` : ''}
        
        <div style="background: linear-gradient(135deg, rgba(255, 215, 0, 0.2), rgba(255, 165, 0, 0.2)); padding: 20px; border-radius: 12px; border: 2px solid rgba(255, 215, 0, 0.3);">
            <h4 style="color: #B8860B; margin-bottom: 12px;">💎 프리미엄 연애 시나리오 (15,000원)</h4>
            <p style="line-height: 1.6; margin-bottom: 16px; color: #666;">
                만약 ${idol.name}와 사귄다면? 두 사람의 연애 케미, 성격 궁합, 관계 발전 가능성을 10개 이상의 상세 질문과 답변으로 알아보세요!
            </p>
            <ul style="color: #666; margin-bottom: 16px; line-height: 1.6;">
                <li>• 첫 만남에서 느끼는 감정은?</li>
                <li>• 어떤 데이트를 즐길까?</li>
                <li>• 갈등이 생기면 어떻게 해결할까?</li>
                <li>• 장기적인 관계 전망은?</li>
                <li>• + 6가지 추가 시나리오</li>
            </ul>
            <button onclick="showPremiumOffer(selectedIdol)" style="
                width: 100%;
                background: linear-gradient(135deg, #FFD700, #FFA500);
                color: white;
                border: none;
                padding: 12px;
                border-radius: 8px;
                font-weight: 600;
                cursor: pointer;
            ">지금 구매하기 (15,000원)</button>
        </div>
    `;
    
    modal.classList.add('active');
}

// 아이돌 상세 모달 닫기
function closeIdolDetailModal() {
    document.getElementById('idol-detail-modal').classList.remove('active');
}

// 프리미엄 상품 제안
function showPremiumOffer(idol) {
    alert(`💎 ${idol.name}와의 연애 시나리오\n\n실제 서비스에서는 로그인 후 결제를 통해\n상세한 연애 시나리오 콘텐츠를 제공합니다.\n\n• 두 사람의 연애 케미 분석\n• 10가지 상황별 시나리오\n• 관계 발전 가능성 예측\n• PDF 다운로드 제공\n\n가격: 15,000원`);
}

// 컴백 리스트 렌더링
function renderComebackList() {
    const container = document.getElementById('comeback-list');
    container.innerHTML = '';
    
    comebackData.forEach(comeback => {
        const div = document.createElement('div');
        div.className = 'comeback-item';
        div.onclick = () => showComebackDetail(comeback);
        
        const stars = '⭐'.repeat(Math.floor(comeback.successRate / 20));
        
        div.innerHTML = `
            <div class="comeback-header">
                <div class="comeback-title">${comeback.idol} - ${comeback.title}</div>
                <div class="comeback-date">${comeback.date}</div>
            </div>
            <div class="comeback-success">
                <div class="success-rate">${comeback.successRate}%</div>
                <div class="success-stars">${stars}</div>
            </div>
        `;
        
        container.appendChild(div);
    });
}

// 컴백 상세 정보 표시
function showComebackDetail(comeback) {
    const details = comeback.details;
    const chartStars = '⭐'.repeat(details.chart);
    const albumStars = '⭐'.repeat(details.album);
    const globalStars = '⭐'.repeat(details.global);
    
    alert(`🚀 ${comeback.idol} 컴백 대박 예측\n\n📊 종합 성공률: ${comeback.successRate}%\n\n📈 음원 차트: ${chartStars}\n💿 음반 판매: ${albumStars}\n🌍 글로벌 반응: ${globalStars}\n\n🔮 사주 풀이:\n${details.message}`);
}

// 티켓팅 부적 열기
function openTicketAmulet() {
    if (!currentUser.birthDate) {
        alert('먼저 생년월일시를 입력해주세요.');
        openBirthInput();
        return;
    }
    
    document.getElementById('ticket-modal').classList.add('active');
}

// 티켓팅 부적 모달 닫기
function closeTicketModal() {
    document.getElementById('ticket-modal').classList.remove('active');
    document.getElementById('ticket-form').style.display = 'block';
    document.getElementById('amulet-result').style.display = 'none';
}

// 티켓팅 부적 폼 제출
function handleTicketSubmit(e) {
    e.preventDefault();
    
    const concertName = document.getElementById('concert-name').value;
    const concertDate = document.getElementById('concert-date').value;
    const ticketingTime = document.getElementById('ticketing-time').value;
    
    showLoading();
    
    setTimeout(() => {
        generateTicketAmulet(concertName, concertDate, ticketingTime);
        hideLoading();
    }, 1500);
}

// 티켓팅 부적 생성
function generateTicketAmulet(concertName, concertDate, ticketingTime) {
    const birthDate = new Date(currentUser.birthDate);
    const luckyNumbers = [(birthDate.getDate() % 10) + 1, (birthDate.getMonth() + 1), (birthDate.getFullYear() % 100)];
    const [hour, minute] = ticketingTime.split(':');
    const luckyHour = (parseInt(hour) + luckyNumbers[0]) % 24;
    
    document.getElementById('ticket-form').style.display = 'none';
    
    const resultDiv = document.getElementById('amulet-result');
    resultDiv.innerHTML = `
        <div style="text-align: center; background: linear-gradient(45deg, #FFD700, #FFA500); padding: 20px; border-radius: 12px; color: white; margin-bottom: 20px;">
            <div style="font-size: 20px; font-weight: 700; margin-bottom: 8px;">
                🧧 ${concertName} 티켓팅 부적
            </div>
            <div style="font-size: 14px; opacity: 0.9;">
                📅 공연일: ${concertDate}<br>
                🕐 티켓팅: ${ticketingTime}<br>
                ✨ 행운의 기운이 함께합니다
            </div>
        </div>
        
        <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; margin-bottom: 20px;">
            <div style="background: rgba(255, 255, 255, 0.8); padding: 16px; border-radius: 8px; text-align: center;">
                <div style="font-size: 12px; color: #666; margin-bottom: 4px;">행운의 시간</div>
                <div style="font-size: 18px; font-weight: 600; color: #B8860B;">${luckyHour.toString().padStart(2, '0')}:${minute}</div>
            </div>
            <div style="background: rgba(255, 255, 255, 0.8); padding: 16px; border-radius: 8px; text-align: center;">
                <div style="font-size: 12px; color: #666; margin-bottom: 4px;">행운의 숫자</div>
                <div style="font-size: 18px; font-weight: 600; color: #B8860B;">${luckyNumbers.join(', ')}</div>
            </div>
        </div>
        
        <div style="background: rgba(255, 255, 255, 0.9); padding: 16px; border-radius: 8px; text-align: center; margin-bottom: 20px;">
            <p style="font-style: italic; color: #333; line-height: 1.6;">
                "성공적인 티켓팅을 위한 행운의 기원<br>
                빠른 손놀림과 안정적인 인터넷 연결을 기원합니다<br>
                최애와의 소중한 만남이 이루어지기를 기원합니다"
            </p>
        </div>
        
        <div style="display: flex; gap: 12px;">
            <button onclick="downloadAmulet()" style="
                flex: 1;
                background: linear-gradient(135deg, #7B68EE, #9370DB);
                color: white;
                border: none;
                padding: 12px;
                border-radius: 8px;
                font-size: 14px;
                cursor: pointer;
            ">부적 다운로드</button>
            <button onclick="resetTicketForm()" style="
                flex: 1;
                background: #f8f9fa;
                color: #666;
                border: 1px solid #ddd;
                padding: 12px;
                border-radius: 8px;
                font-size: 14px;
                cursor: pointer;
            ">새로 만들기</button>
        </div>
    `;
    
    resultDiv.style.display = 'block';
}

// 부적 다운로드
function downloadAmulet() {
    alert('🧧 부적 다운로드 기능은 실제 서비스에서 PNG/PDF로 제공됩니다.');
}

// 티켓팅 폼 리셋
function resetTicketForm() {
    document.getElementById('ticket-form').style.display = 'block';
    document.getElementById('amulet-result').style.display = 'none';
    document.getElementById('ticket-form').reset();
}

// 일일 가챠 실행
function runDailyGacha() {
    const lastGacha = localStorage.getItem('lastGachaDate');
    const today = new Date().toDateString();
    
    if (lastGacha !== today) {
        const multiplier = dailyGacha();
        votePower *= multiplier;
        
        localStorage.setItem('lastGachaDate', today);
        updateVotePowerDisplay();
        
        if (multiplier > 1) {
            setTimeout(() => {
                alert(`🎰 일일 가챠 결과!\n\n투표권 ${multiplier}배 획득!\n현재 투표권: ${votePower}표`);
            }, 3000);
        }
    }
}

// 가챠 시스템
function dailyGacha() {
    const random = Math.random() * 100;
    
    if (random <= 1) return 5;      // 1%
    if (random <= 5) return 4;      // 4%
    if (random <= 20) return 3;     // 15%
    if (random <= 50) return 2;     // 30%
    return 1;                       // 50%
}

// 탭 전환 (프로토타입에서는 스타사주 탭만 활성화)
function switchTab(tabName) {
    // 모든 탭 비활성화
    document.querySelectorAll('.tab-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // 클릭된 탭 활성화
    document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
    
    // 스타사주가 아닌 탭 클릭 시 안내 메시지
    if (tabName !== 'star-saju') {
        alert(`${tabName === 'home' ? '홈' : 
               tabName === 'horoscope' ? '운세' :
               tabName === 'community' ? '커뮤니티' : '프로필'} 기능은 추후 업데이트 예정입니다.`);
        
        // 다시 스타사주 탭으로 복귀
        setTimeout(() => {
            document.querySelectorAll('.tab-item').forEach(item => {
                item.classList.remove('active');
            });
            document.querySelector('[data-tab="star-saju"]').classList.add('active');
        }, 100);
    }
}

// 탭바 이벤트 리스너 추가
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.tab-item').forEach(item => {
        item.addEventListener('click', function() {
            const tabName = this.getAttribute('data-tab');
            switchTab(tabName);
        });
    });
});

// 로딩 표시/숨기기
function showLoading() {
    document.getElementById('loading').style.display = 'flex';
}

function hideLoading() {
    document.getElementById('loading').style.display = 'none';
}