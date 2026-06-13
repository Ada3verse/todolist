# 할 일 관리 앱 (Firebase + Next.js)

교사(로그인)와 학생(회원가입)이 이메일/비밀번호로 인증 후, 각자의 할 일 목록을 CRUD 할 수 있는 앱입니다.

## 폴더 구조

```
src/
├── app/
│   ├── layout.tsx       # 루트 레이아웃 (AuthProvider 적용)
│   ├── page.tsx         # 로그인 상태에 따라 /login 또는 /todos로 이동
│   ├── globals.css
│   ├── login/page.tsx   # 로그인 (교사/학생 공용)
│   ├── signup/page.tsx  # 학생 회원가입
│   └── todos/page.tsx   # 할 일 목록 (로그인 필요)
├── components/
│   ├── LoginForm.tsx
│   ├── SignupForm.tsx
│   ├── AuthGuard.tsx    # 비로그인 시 /login으로 리다이렉트
│   ├── LogoutButton.tsx
│   ├── AddTodoForm.tsx
│   ├── TodoList.tsx
│   └── TodoItem.tsx
├── context/
│   └── AuthContext.tsx  # 로그인 사용자 + Firestore 프로필(role) 상태 제공
├── hooks/
│   └── useTodos.ts      # 현재 사용자의 할 일 목록 실시간 구독
├── lib/
│   ├── firebase.ts      # Firebase 앱/Auth/Firestore 초기화 (env 사용)
│   ├── auth.ts          # 로그인 / 학생 회원가입 / 로그아웃
│   └── todos.ts         # 할 일 CRUD (Firestore)
└── types/
    └── index.ts         # UserProfile, Todo 타입
```

## 데이터 모델 (Firestore)

- `users/{uid}`: `{ uid, email, role: "teacher" | "student", createdAt }`
  - 학생은 회원가입 시 자동으로 `role: "student"` 문서가 생성됩니다.
  - 교사 계정은 Firebase 콘솔 등에서 직접 생성한 뒤, `users/{uid}` 문서에 `role: "teacher"`를 수동으로 추가해주세요.
- `todos/{id}`: `{ uid, title, done, createdAt, updatedAt }`
  - 각 사용자는 자신의 `uid`가 일치하는 할 일만 조회/수정/삭제합니다.

## 환경 변수 설정

1. `.env.local.example`을 복사해서 `.env.local` 파일을 만듭니다.
2. Firebase 콘솔 > 프로젝트 설정 > 일반 > "내 앱"(웹 앱)에서 SDK 설정값을 확인해 채워 넣습니다.

```bash
cp .env.local.example .env.local
```

```
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
```

`.env.local`은 `.gitignore`에 포함되어 있어 GitHub에 올라가지 않습니다.

## Firebase 콘솔에서 해야 할 일

1. **Authentication** > Sign-in method에서 "이메일/비밀번호" 제공업체를 활성화합니다.
2. **Firestore Database**를 생성합니다(프로덕션 모드 권장).
3. 보안 규칙 예시 (본인 데이터만 접근 가능):

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    match /todos/{todoId} {
      allow read, write: if request.auth != null && request.auth.uid == resource.data.uid;
      allow create: if request.auth != null && request.auth.uid == request.resource.data.uid;
    }
  }
}
```

## 개발 서버 실행

```bash
npm install
npm run dev
```

[http://localhost:3000](http://localhost:3000) 에서 확인할 수 있습니다.

## Vercel 배포

1. GitHub 저장소를 생성하고 푸시합니다 (`.env.local`은 자동으로 제외됩니다).
2. Vercel에서 해당 저장소를 Import 합니다.
3. Vercel 프로젝트의 **Settings > Environment Variables**에 `.env.local`과 동일한 키/값을 등록합니다.
4. 배포(Deploy)를 실행합니다.
