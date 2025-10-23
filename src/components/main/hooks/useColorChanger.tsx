export function useColorChanger(value: string): string {
    const parts = value.split('Result: ');
    const num = parseFloat(parts[1]);

    if (!isNaN(num) && num < 0) {
        return 'red';
    }
    return 'black';
}