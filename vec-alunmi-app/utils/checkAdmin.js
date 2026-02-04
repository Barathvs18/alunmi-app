import { getDoc, doc } from 'firebase/firestore';
import { auth, db } from '../firebase';

export const isAdmin = async () => {
  const user = auth.currentUser;
  if (!user) return false;
  const userDoc = await getDoc(doc(db, 'users', user.uid));
  return userDoc.exists() && userDoc.data().isAdmin === true;
};
