"use client";

import { useRouter } from "next/navigation";
import { type FormEvent, useState } from "react";
import { signUpStudent } from "@/lib/auth";

export default function SignupForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      await signUpStudent(email, password);
      router.push("/todos");
    } catch {
      setError("회원가입에 실패했습니다. 입력 정보를 확인해주세요.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="auth-form">
      <h1>학생 회원가입</h1>
      <label>
        이메일
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </label>
      <label>
        비밀번호
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={6}
        />
      </label>
      {error && <p className="error">{error}</p>}
      <button type="submit" disabled={submitting}>
        {submitting ? "가입 중..." : "회원가입"}
      </button>
      <p className="auth-switch">
        이미 계정이 있나요? <a href="/login">로그인</a>
      </p>
    </form>
  );
}
