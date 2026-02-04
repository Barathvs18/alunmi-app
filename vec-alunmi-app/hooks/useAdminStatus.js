import { useEffect, useState } from 'react';
import { isAdmin } from '../utils/checkAdmin';

export const useAdminStatus = () => {
  const [admin, setAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const check = async () => {
      const result = await isAdmin();
      setAdmin(result);
      setLoading(false);
    };
    check();
  }, []);

  return { admin, loading };
};
