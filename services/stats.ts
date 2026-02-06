
import { supabase } from '../lib/supabase';
import { LearningStats } from '../types';

export const statsService = {
    async getStats(): Promise<LearningStats> {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) {
            return {
                totalPoints: 0,
                streak: 0,
                learningTimeMinutes: 0,
                wordsMastered: 0
            };
        }

        const { data, error } = await supabase
            .from('profiles')
            .select('total_points, streak, learning_time_minutes, words_mastered')
            .eq('id', user.id)
            .single();

        if (error || !data) {
            return {
                totalPoints: 0,
                streak: 0,
                learningTimeMinutes: 0,
                wordsMastered: 0
            };
        }

        return {
            totalPoints: data.total_points || 0,
            streak: data.streak || 0,
            learningTimeMinutes: data.learning_time_minutes || 0,
            wordsMastered: data.words_mastered || 0,
        };
    },

    async updateStats(newStats: Partial<LearningStats>): Promise<boolean> {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return false;

        // Map camelCase to snake_case
        const updates: any = {};
        if (newStats.totalPoints !== undefined) updates.total_points = newStats.totalPoints;
        if (newStats.streak !== undefined) updates.streak = newStats.streak;
        if (newStats.learningTimeMinutes !== undefined) updates.learning_time_minutes = newStats.learningTimeMinutes;
        if (newStats.wordsMastered !== undefined) updates.words_mastered = newStats.wordsMastered;

        updates.updated_at = new Date().toISOString();

        const { error } = await supabase
            .from('profiles')
            .update(updates)
            .eq('id', user.id);

        if (error) {
            console.error('Error updating stats:', error);
            return false;
        }
        return true;
    }
};
