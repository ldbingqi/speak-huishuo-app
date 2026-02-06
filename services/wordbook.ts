
import { supabase } from '../lib/supabase';
import { Word, WordStatus } from '../types';
import { MOCK_WORDS } from '../constants';

export const wordbookService = {
    async getWords(): Promise<Word[]> {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return [];

        const { data, error } = await supabase
            .from('user_words')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) {
            console.error('Error fetching words:', error);
            return [];
        }

        return data.map(d => ({
            id: d.id,
            spelling: d.spelling,
            phonetic: d.phonetic,
            meaning: d.meaning,
            partOfSpeech: d.part_of_speech,
            status: d.status as WordStatus,
            category: d.category
        }));
    },

    async addWord(word: Omit<Word, 'id' | 'status'>, status: WordStatus = 'new'): Promise<Word | null> {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return null;

        const { data, error } = await supabase
            .from('user_words')
            .insert([
                {
                    user_id: user.id,
                    spelling: word.spelling,
                    phonetic: word.phonetic,
                    meaning: word.meaning,
                    part_of_speech: word.partOfSpeech,
                    status: status,
                    category: word.category || '全部'
                }
            ])
            .select()
            .single();

        if (error) {
            console.error('Error adding word:', error);
            return null;
        }

        return {
            id: data.id,
            spelling: data.spelling,
            phonetic: data.phonetic,
            meaning: data.meaning,
            partOfSpeech: data.part_of_speech,
            status: data.status as WordStatus,
            category: data.category
        };
    },

    async updateWordStatus(id: string, status: WordStatus): Promise<boolean> {
        const { error } = await supabase
            .from('user_words')
            .update({ status: status })
            .eq('id', id);

        if (error) {
            console.error('Error updating word status:', error);
            return false;
        }
        return true;
    },

    async deleteWord(id: string): Promise<boolean> {
        const { error } = await supabase
            .from('user_words')
            .delete()
            .eq('id', id);

        if (error) {
            console.error('Error deleting word:', error);
            return false;
        }
        return true;
    },

    async syncInitialDataIfNeeded() {
        const words = await this.getWords();
        if (words.length === 0) {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) return;

            const toInsert = MOCK_WORDS.map(w => ({
                user_id: user.id,
                spelling: w.spelling,
                phonetic: w.phonetic,
                meaning: w.meaning,
                part_of_speech: w.partOfSpeech,
                status: w.status,
                category: w.category
            }));

            const { error } = await supabase.from('user_words').insert(toInsert);
            if (error) console.error("Error seeding initial words", error);
        }
    }
};
