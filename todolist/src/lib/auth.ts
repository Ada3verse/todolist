import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";

/** 교사/학생 공용 로그인 */
export function loginWithEmail(email: string, password: string) {
  return signInWithEmailAndPassword(auth, email, password);
}

/** 학생 회원가입: Auth 계정 생성 + users/{uid} 문서에 role: "student" 저장 */
export async function signUpStudent(email: string, password: string) {
  const credential = await createUserWithEmailAndPassword(auth, email, password);

  await setDoc(doc(db, "users", credential.user.uid), {
    uid: credential.user.uid,
    email,
    role: "student",
    createdAt: serverTimestamp(),
  });

  return credential;
}

export function logout() {
  return signOut(auth);
}
