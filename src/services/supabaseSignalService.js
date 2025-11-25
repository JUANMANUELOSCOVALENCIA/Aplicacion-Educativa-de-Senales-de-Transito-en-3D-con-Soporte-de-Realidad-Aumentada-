import { supabase } from '../supabase/config';

// Obtener todas las señales
export const getAllSignals = async () => {
    try {
        const { data, error } = await supabase
            .from('signals')
            .select('*')
            .order('id', { ascending: true });

        if (error) throw error;
        return data;
    } catch (error) {
        console.error('Error obteniendo señales:', error);
        throw error;
    }
};

// Agregar nueva señal
export const addSignal = async (signalData) => {
    try {
        const { data, error } = await supabase
            .from('signals')
            .insert([signalData])
            .select()
            .single();

        if (error) throw error;
        return data;
    } catch (error) {
        console.error('Error agregando señal:', error);
        throw error;
    }
};

// Actualizar señal
export const updateSignal = async (id, signalData) => {
    try {
        const { data, error } = await supabase
            .from('signals')
            .update(signalData)
            .eq('id', id)
            .select()
            .single();

        if (error) throw error;
        return data;
    } catch (error) {
        console.error('Error actualizando señal:', error);
        throw error;
    }
};

// Obtener señales por categoría
export const getSignalsByCategory = async (category) => {
    try {
        if (category === 'Todas') {
            return await getAllSignals();
        }

        const { data, error } = await supabase
            .from('signals')
            .select('*')
            .eq('categoria', category)
            .order('id', { ascending: true });

        if (error) throw error;
        return data;
    } catch (error) {
        console.error('Error obteniendo señales por categoría:', error);
        throw error;
    }
};

// Obtener señales por subcategoría
export const getSignalsBySubcategory = async (subcategory) => {
    try {
        if (subcategory === 'Todas') {
            const { data, error } = await supabase
                .from('signals')
                .select('*')
                .eq('categoria', 'Reglamentarias')
                .order('id', { ascending: true });

            if (error) throw error;
            return data;
        }

        const { data, error } = await supabase
            .from('signals')
            .select('*')
            .eq('categoria', 'Reglamentarias')
            .eq('subcategoria', subcategory)
            .order('id', { ascending: true });

        if (error) throw error;
        return data;
    } catch (error) {
        console.error('Error obteniendo señales por subcategoría:', error);
        throw error;
    }
};