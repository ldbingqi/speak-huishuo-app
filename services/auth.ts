
import { supabase } from '../lib/supabase';

export const authService = {
    async signUp(email, password) {
        const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: {
                    username: email.split('@')[0],
                },
            },
        });
        if (error) throw error;
        if (data.user) {
            // Best effort profile creation
            const { error: profileError } = await supabase
                .from('profiles')
                .insert([{ id: data.user.id, username: email.split('@')[0] }]);
            if (profileError) console.warn('Profile creation warning:', profileError);
        }
        return data;
    },

    async signIn(email, password) {
        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });
        if (error) throw error;
        return data;
    },

    async signInWithOtp(email) {
        const { data, error } = await supabase.auth.signInWithOtp({
            email
        });
        if (error) throw error;
        return data;
    },

    async signOut() {
        const { error } = await supabase.auth.signOut();
        if (error) throw error;
    },

    async getCurrentUser() {
        const { data: { user } } = await supabase.auth.getUser();
        return user;
    },

    async getSession() {
        const { data: { session } } = await supabase.auth.getSession();
        return session;
    }
};
