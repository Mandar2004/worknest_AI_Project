import { createContext, useReducer, useEffect } from 'react';
import api from '../services/api';
import supabase from '../services/supabaseClient';

const initialState = {
    token: localStorage.getItem('token'),
    isAuthenticated: null,
    loading: true,
    user: null
};

export const AuthContext = createContext(initialState);

const authReducer = (state, action) => {
    switch (action.type) {
        case 'USER_LOADED':
            return {
                ...state,
                isAuthenticated: true,
                loading: false,
                user: action.payload
            };
        case 'LOGIN_SUCCESS':
        case 'REGISTER_SUCCESS':
            localStorage.setItem('token', action.payload.token);
            localStorage.setItem('user', JSON.stringify(action.payload.user));
            return {
                ...state,
                ...action.payload,
                isAuthenticated: true,
                loading: false
            };
        case 'AUTH_ERROR':
        case 'LOGIN_FAIL':
        case 'LOGOUT':
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            return {
                ...state,
                token: null,
                isAuthenticated: false,
                loading: false,
                user: null
            };
        default:
            return state;
    }
};

export const AuthProvider = ({ children }) => {
    const [state, dispatch] = useReducer(authReducer, initialState);

    // Load User
    const loadUser = async () => {
        const token = localStorage.getItem('token');
        const storedUser = localStorage.getItem('user');

        if (token) {
            let userPayload = { name: 'User', role: 'customer' };
            if (storedUser) {
                try {
                    userPayload = JSON.parse(storedUser);
                } catch (e) {
                    console.error("Failed to parse stored user", e);
                }
            }
            dispatch({ type: 'USER_LOADED', payload: userPayload });
        } else {
            dispatch({ type: 'AUTH_ERROR' });
        }
    };

    useEffect(() => {
        loadUser();

        // Listen for Supabase auth state changes (for OAuth redirect)
        const { data: { subscription } } = supabase.auth.onAuthStateChange(
            async (event, session) => {
                if (event === 'SIGNED_IN' && session) {
                    try {
                        const res = await api.post('/auth/google', {
                            access_token: session.access_token
                        });
                        dispatch({ type: 'LOGIN_SUCCESS', payload: res.data });
                    } catch (err) {
                        console.error('Google auth callback error:', err);
                        dispatch({ type: 'AUTH_ERROR' });
                    }
                }
            }
        );

        return () => {
            subscription.unsubscribe();
        };
    }, []);

    // Register
    const register = async (formData) => {
        try {
            const res = await api.post('/auth/register', formData);
            dispatch({ type: 'REGISTER_SUCCESS', payload: res.data });
        } catch (err) {
            dispatch({ type: 'AUTH_ERROR' });
        }
    };

    // Login
    const login = async (formData) => {
        try {
            const res = await api.post('/auth/login', formData);
            dispatch({ type: 'LOGIN_SUCCESS', payload: res.data });
            return res.data;
        } catch (err) {
            dispatch({ type: 'LOGIN_FAIL' });
            throw err;
        }
    };

    // Google Login
    const googleLogin = async () => {
        const { error } = await supabase.auth.signInWithOAuth({
            provider: 'google',
            options: {
                redirectTo: window.location.origin + '/login'
            }
        });
        if (error) {
            console.error('Google OAuth error:', error);
            dispatch({ type: 'AUTH_ERROR' });
            throw error;
        }
    };

    // Logout
    const logout = async () => {
        // Also sign out of Supabase session
        await supabase.auth.signOut();
        dispatch({ type: 'LOGOUT' });
    };

    return (
        <AuthContext.Provider
            value={{
                token: state.token,
                isAuthenticated: state.isAuthenticated,
                loading: state.loading,
                user: state.user,
                register,
                login,
                googleLogin,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};
