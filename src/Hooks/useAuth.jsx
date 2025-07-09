import React, { use } from 'react';
import { AuthContext } from '../Context/Authcontext';

const useAuth = () => {
    const authinfo = use(AuthContext)
    return authinfo
};

export default useAuth;