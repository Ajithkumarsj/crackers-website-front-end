import { useContext} from 'react';
import { UserAuthContext } from '../contexts/user-context';

export const useAuthUser = () => {
  const context = useContext(UserAuthContext);

  if (!context) {
    throw new Error('UserAuthContext must be used within an UserAuthProvider');
  }

  return context;
};
