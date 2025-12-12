import { ref } from 'vue'; 
import { useApi } from './useApi'; 
export const useSearch = () => {
    const api = useApi();
    
    const query = ref('');
    const results = ref([]);
    const loading = ref(false);
    const error = ref(null);

    const search = async () => {
        if (!query.value.trim()) return; 

        loading.value = true;
        error.value = null;
        results.value = []; 

        try {
            const response = await api.get('games', {
                params: {
                    search: query.value 
                }
            });

            results.value = response.data.results || [];
        } catch (e) {
            error.value = 'Error carregant dades. Potser l\'API Key no és vàlida.';
        } finally {
            loading.value = false;
        }
    };
    
    return { query, results, loading, error, search };
};