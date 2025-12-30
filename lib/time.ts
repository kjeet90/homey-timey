export type TimeField =
    | '*'
    | number
    | { startsWith: number } // e.g. 4* → { startsWith: 4 }
    | { endsWith: number }; // e.g.: *0 -> { endsWith: 0 } 


export type ParsedTime =
    | string
    | {
        hour: TimeField;
        minute: TimeField;
    };

export function timeToMinutes(time: string) {
    const [hour, minute] = time.split(':').map(Number);
    return hour * 60 + minute;
}

export function isCurrentTimeBetween(startTime: string, endTime: string, currentTime: string) {
    const current = timeToMinutes(currentTime);
    let start = timeToMinutes(startTime);
    let end = timeToMinutes(endTime);

    // If current time is before end time, assume it's after midnight, treat end time as next day
    if (end < start) {
        if (current < end) {
            start -= 24 * 60; // Move start time to the previous day
        } else {
            end += 24 * 60; // Move end time to the next day
        }
    }
    return current >= start && current < end;
}

export function isEarlierThan(time: string, currentTime: string) {
    const totalMinutes1 = timeToMinutes(time);
    const totalMinutes2 = timeToMinutes(currentTime);
    return totalMinutes1 > totalMinutes2;
}

export function isLaterThan(time: string, currentTime: string) {
    const totalMinutes1 = timeToMinutes(time);
    const totalMinutes2 = timeToMinutes(currentTime);
    return totalMinutes1 < totalMinutes2
}

export function convertHmmToHHmm(time: string) {
    return time.padStart(5, '0');
}

export function convertDecimalToHHmm(time: string) {
    const [hours, fraction] = time.split('.').map(Number);

    const truncated = fraction.toString().padEnd(2, '0').slice(0, 2);
    const minutes = Math.round(((Number(truncated) / 100) * 60));

    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
}

export function convertHToHHmm(time: string) {
    const hour = time + ':00';
    return hour.padStart(5, '0');
}

export function matchesTime(parsed: ParsedTime, currentTime: string): boolean {
    if (typeof parsed === 'string') {
        return parsed === currentTime;
    }

    const [h, m] = currentTime.split(':').map(Number);

    const matchField = (field: TimeField, value: number) => {
        if (field === '*') return true;
        if (typeof field === 'number') return field === value;

        const str = value.toString().padStart(2, '0');

        if ('startsWith' in field) {
            return str.startsWith(field.startsWith.toString());
        }

        if ('endsWith' in field) {
            return str.endsWith(field.endsWith.toString());
        }

        return false;
    };


    return matchField(parsed.hour, h) && matchField(parsed.minute, m);
}

export function parseWildcardTime(timestamp: string): ParsedTime | null {
    if (!timestamp.includes(':')) return null;

    const [h, m] = timestamp.split(':');

    const parseField = (value: string, max: number, fieldName: 'hour' | 'minute'): TimeField | null => {
        if (value === '*') return '*';

        // Prefix wildcard (e.g., 2* → startsWith)
        if (/^\d\*$/.test(value)) {
            return { startsWith: Number(value[0]) };
        }

        // Suffix wildcard (e.g., *1 → endsWith)
        if (/^\*\d$/.test(value)) {
            return { endsWith: Number(value[1]) };
        }

        // Exact number
        const num = Number(value);
        if (!Number.isInteger(num) || num < 0 || num > max) return null;

        // Enforce strict 2-digit minutes
        if (fieldName === 'minute' && value.length !== 2) return null;

        return num;
    };

    const hour = parseField(h, 23, 'hour');
    const minute = parseField(m, 59, 'minute');

    if (hour === null || minute === null) return null;

    // Normalize non-wildcard numbers to HH:mm string
    if (typeof hour === 'number' && typeof minute === 'number') {
        return `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
    }

    return { hour, minute };
}
