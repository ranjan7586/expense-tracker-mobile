import { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    StyleSheet,
    Pressable,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
} from 'react-native';

export default function AddExpenseScreen() {
    const [title, setTitle] = useState('');
    const [amount, setAmount] = useState('');
    const [category, setCategory] = useState('');

    const handleSubmit = () => {
        const expenseData = {
            title,
            amount: Number(amount),
            category,
            createdAt: new Date().toISOString(),
        };

        console.log('Expense:', expenseData);

        // Later:
        // 1. Send to backend
        // 2. Close modal
    };

    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            <ScrollView
                contentContainerStyle={styles.container}
                keyboardShouldPersistTaps="handled"
            >
                <Text style={styles.title}>Add Expense</Text>

                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Title</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="e.g. Grocery"
                        placeholderTextColor="#64748b"
                        value={title}
                        onChangeText={setTitle}
                    />
                </View>

                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Amount</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="e.g. 250"
                        placeholderTextColor="#64748b"
                        keyboardType="numeric"
                        value={amount}
                        onChangeText={setAmount}
                    />
                </View>

                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Category</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Food, Travel, Rent..."
                        placeholderTextColor="#64748b"
                        value={category}
                        onChangeText={setCategory}
                    />
                </View>

                <Pressable style={styles.button} onPress={handleSubmit}>
                    <Text style={styles.buttonText}>Save Expense</Text>
                </Pressable>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
        backgroundColor: '#020617',
        flexGrow: 1,
    },
    title: {
        fontSize: 24,
        color: '#fff',
        fontWeight: 'bold',
        marginBottom: 24,
        textAlign: 'center',
    },
    inputGroup: {
        marginBottom: 16,
    },
    label: {
        color: '#94a3b8',
        marginBottom: 6,
        fontSize: 14,
    },
    input: {
        backgroundColor: '#0f172a',
        borderRadius: 12,
        paddingHorizontal: 14,
        paddingVertical: 12,
        color: '#fff',
        fontSize: 16,
    },
    button: {
        backgroundColor: '#22c55e',
        paddingVertical: 16,
        borderRadius: 14,
        alignItems: 'center',
        marginTop: 24,
    },
    buttonText: {
        color: '#022c22',
        fontSize: 16,
        fontWeight: 'bold',
    },
});
