# 🍓 프레시과일 - Firebase 과일 쇼핑몰 웹앱

정적 HTML/CSS/JS + Firebase Firestore 기반 과일 판매 쇼핑몰입니다.

---

## 📁 폴더 구조

```
fruit-shop/
├── index.html          ← 메인 상품 목록
├── cart.html           ← 장바구니
├── checkout.html       ← 주문서 작성
├── admin.html          ← 관리자 (상품 등록 + 주문 목록)
├── netlify.toml        ← Netlify 배포 설정
├── css/
│   └── style.css       ← 공통 스타일
└── js/
    ├── firebase-config.js  ← Firebase 초기화 (★ 설정 필요)
    └── utils.js            ← 장바구니·토스트·유틸리티
```

---

## ⚙️ Firebase 설정 방법

### 1. Firebase 프로젝트 생성
1. [Firebase Console](https://console.firebase.google.com/) 접속
2. "프로젝트 추가" 클릭 → 이름 입력 → 생성
3. 프로젝트 설정 → "앱 추가" → 웹(</>) 선택
4. 앱 등록 후 **firebaseConfig** 값 복사

### 2. js/firebase-config.js 수정
```js
const firebaseConfig = {
  apiKey:            "실제-API-KEY",
  authDomain:        "프로젝트ID.firebaseapp.com",
  projectId:         "프로젝트ID",
  storageBucket:     "프로젝트ID.appspot.com",
  messagingSenderId: "발신자ID",
  appId:             "앱ID"
};
```

### 3. Firestore 데이터베이스 생성
1. Firebase Console → Firestore Database → "데이터베이스 만들기"
2. **테스트 모드**로 시작 (이후 보안 규칙 설정 권장)
3. 리전: `asia-northeast3` (서울) 선택

### 4. Firestore 보안 규칙 (테스트용)
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /products/{doc} {
      allow read: if true;
      allow write: if true;  // 운영 시 인증 추가 필요
    }
    match /orders/{doc} {
      allow read, write: if true;  // 운영 시 인증 추가 필요
    }
  }
}
```

---

## 🚀 Netlify 배포 방법

### 방법 1: GitHub 연동 (권장)
1. GitHub에 이 폴더 푸시
2. [Netlify](https://netlify.com) → "Add new site" → GitHub 연동
3. Repository 선택 → Branch: `main`
4. Build command: **(비워두기)**
5. Publish directory: `.` (루트)
6. Deploy!

### 방법 2: 폴더 드래그 앤 드롭
1. Netlify → "Sites" → "Deploy manually"
2. `fruit-shop` 폴더를 드래그 앤 드롭

---

## 💡 주요 기능

| 기능 | 설명 |
|------|------|
| 상품 목록 | Firestore `products` 컬렉션에서 실시간 로드 |
| 카테고리 필터 | 딸기류·감귤류·핵과류·포도류·기타 |
| 검색 | 상품명 실시간 검색 |
| 장바구니 | localStorage 기반, 수량 조절·삭제 |
| 무료배송 | 30,000원 이상 자동 적용 |
| 주문 저장 | Firestore `orders` 컬렉션에 저장 |
| 관리자 | 상품 등록/삭제, 주문 목록, 상태 변경 |

---

## 📱 기술 스택

- **Frontend**: 순수 HTML5 / CSS3 / JavaScript (ES Modules)
- **Database**: Firebase Firestore
- **Storage**: localStorage (장바구니)
- **Hosting**: Netlify (정적 배포)
- **Fonts**: Google Fonts (Noto Serif KR + Noto Sans KR)

---

## ⚠️ 운영 전 체크리스트

- [ ] Firebase 설정값 교체
- [ ] Firestore 보안 규칙 강화 (인증 적용)
- [ ] admin.html 접근 제한 (Firebase Auth 적용 권장)
- [ ] Netlify 환경변수로 API Key 관리 고려

---

> 문의·커스텀: 김폼 | 한강이남 1타 AI 강사 🔥
