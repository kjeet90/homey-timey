import { it, describe, expect } from 'vitest';
import * as time from './time';

describe('timeToMinutes', () => {
    it('should return 120 when 02:00 is passed', () => {
        expect(time.timeToMinutes('02:00')).toBe(120);
    })

    it('should return 55 when 00:55 is passed', () => {
        expect(time.timeToMinutes('00:55')).toBe(55);
    })

    it('should return 960 when 16:00 is passed', () => {
        expect(time.timeToMinutes('16:00')).toBe(960);
    })
});

describe('isCurrentTimeBetween', () => {

    describe('same day', () => {
        describe('between limits', () => {
            it('should return true when start = 13:00, end = 15:00 and time = 14:00', () => {
                expect(time.isCurrentTimeBetween('13:00', '15:00', '14:00')).toBe(true);
            })

            it('should return false when start = 13:00, end = 15:00 and time = 16:00', () => {
                expect(time.isCurrentTimeBetween('13:00', '15:00', '16:00')).toBe(false);
            })

            it('should return false when start = 13:00, end = 15:00 and time = 12:00', () => {
                expect(time.isCurrentTimeBetween('13:00', '15:00', '12:00')).toBe(false);
            })

            it('should return true when start = 17:29, end = 17:31 and time = 17:30', () => {
                expect(time.isCurrentTimeBetween('17:29', '17:31', '17:30')).toBe(true);
            })
        })

        describe('on limits', () => {
            it('should return true when start = 17:29, end = 17:31 and time = 17:29', () => {
                expect(time.isCurrentTimeBetween('17:29', '17:31', '17:29')).toBe(true);
            })

            it('should return false when start = 17:29, end = 17:31 and time = 17:31', () => {
                expect(time.isCurrentTimeBetween('17:29', '17:31', '17:31')).toBe(false);
            })
        })
    })

    describe('end is next day', () => {
        describe('between limits', () => {
            it('should return true when start = 13:00, end = 12:00 and time is 11:00', () => {
                expect(time.isCurrentTimeBetween('13:00', '12:00', '11:00')).toBe(true);
            })

            it('should return true when start = 13:00, end = 12:00 and time is 18:00', () => {
                expect(time.isCurrentTimeBetween('13:00', '12:00', '18:00')).toBe(true);
            })

            it('should return false when start = 22:00, end = 04:00 and time is 21:00', () => {
                expect(time.isCurrentTimeBetween('22:00', '04:00', '21:00')).toBe(false);
            })

            it('should return true when start = 22:00, end = 04:00 and time = 00:00', () => {
                expect(time.isCurrentTimeBetween('22:00', '04:00', '00:00')).toBe(true);
            })

            it('should return true when start = 22:00, end = 04:00 and time is 00:55', () => {
                expect(time.isCurrentTimeBetween('22:00', '04:00', '00:55')).toBe(true);
            })

            it('should return false when start = 22:00, end = 04:00 and time is 05:00', () => {
                expect(time.isCurrentTimeBetween('22:00', '04:00', '05:00')).toBe(false);
            })
        });

        describe('on limits', () => {
            it('should return true when start = 13:00, end = 12:00 and time = 13:00', () => {
                expect(time.isCurrentTimeBetween('13:00', '12:00', '13:00')).toBe(true);
            })

            it('should return false when start = 13:00, end = 12:00 and time = 12:00', () => {
                expect(time.isCurrentTimeBetween('13:00', '12:00', '12:00')).toBe(false);
            })
        });
    });
});

describe('isEarlierThan', () => {
    it('should return true when time = 13:00 and current time is 12:59', () => {
        expect(time.isEarlierThan('13:00', '12:59')).toBe(true);
    })

    it('should return false when time = 13:00 and current time is 13:00', () => {
        expect(time.isEarlierThan('13:00', '13:00')).toBe(false);
    })

    it('should return false when time = 13:00 and current time is 13:01', () => {
        expect(time.isEarlierThan('13:00', '13:01')).toBe(false);
    })

});

describe('isLaterThan', () => {
    it('should return false when time = 13:00 and current time is 12:59', () => {
        expect(time.isLaterThan('13:00', '12:59')).toBe(false);
    })

    it('should return false when time = 13:00 and current time is 13:00', () => {
        expect(time.isLaterThan('13:00', '13:00')).toBe(false);
    })

    it('should return true when time = 13:00 and current time is 13:01', () => {
        expect(time.isLaterThan('13:00', '13:01')).toBe(true);
    })

});

describe('convertHmmToHHmm', () => {
    it('should return 10:30 when 10:30 is passed', () => {
        expect(time.convertHmmToHHmm('10:30')).toBe('10:30');
    })

    it('should return 09:30 when 9:30 is passed', () => {
        expect(time.convertHmmToHHmm('9:30')).toBe('09:30');
    })
});

describe('convertDecimalToHHmm', () => {
    it('should return 10:30 when 10.5 is passed', () => {
        expect(time.convertDecimalToHHmm('10.5')).toBe('10:30');
    })

    it('should return 10:30 when 10.50 is passed', () => {
        expect(time.convertDecimalToHHmm('10.50')).toBe('10:30');
    })

    it('should return 22:30 when 22.5 is passed', () => {
        expect(time.convertDecimalToHHmm('22.5')).toBe('22:30');
    })

    it('should return 22:30 when 22.50 is passed', () => {
        expect(time.convertDecimalToHHmm('22.50')).toBe('22:30');
    })

    it('should return 02:15 when 2.25 is passed', () => {
        expect(time.convertDecimalToHHmm('2.25')).toBe('02:15');
    })

    it('should return 02:15 when 2.25000 is passed', () => {
        expect(time.convertDecimalToHHmm('2.25000')).toBe('02:15');
    })

    it('should return 08:45 when 8.75 is passed', () => {
        expect(time.convertDecimalToHHmm('8.75')).toBe('08:45');
    })

    it('should return 08:45 when 8.75000000 is passed', () => {
        expect(time.convertDecimalToHHmm('8.75000000')).toBe('08:45');
    })

    it('should return 08:42 when 8.7 is passed', () => {
        expect(time.convertDecimalToHHmm('8.7')).toBe('08:42');
    })

    it('should return 14:07 when 14.11 is passed', () => {
        expect(time.convertDecimalToHHmm('14.11')).toBe('14:07');
    })

    it('should return 14:12 when 14.02 is passed', () => {
        expect(time.convertDecimalToHHmm('14.02')).toBe('14:12');
    })
})

describe('convertHToHHmm', () => {
    it('should return 10:00 when 10 is passed', () => {
        expect(time.convertHToHHmm('10')).toBe('10:00');
    })

    it('should return 01:00 when 1 is passed', () => {
        expect(time.convertHToHHmm('1')).toBe('01:00');
    })

    it('should return 00:00 when 0 is passed', () => {
        expect(time.convertHToHHmm('0')).toBe('00:00');
    })

    it('should return 23:00 when 23 is passed', () => {
        expect(time.convertHToHHmm('23')).toBe('23:00');
    })
});

describe('matchesTime', () => {
    it('should match exact string times', () => {
        expect(time.matchesTime('10:00', '10:00')).toBe(true);
        expect(time.matchesTime('10:00', '10:01')).toBe(false);
    });

    it('should match numeric hours and minutes', () => {
        expect(time.matchesTime({ hour: 10, minute: 0 }, '10:00')).toBe(true);
        expect(time.matchesTime({ hour: 10, minute: 0 }, '10:01')).toBe(false);
        expect(time.matchesTime({ hour: 10, minute: 0 }, '11:00')).toBe(false);
    });

    it('should match wildcards "*" for hour and minute', () => {
        expect(time.matchesTime({ hour: '*', minute: 0 }, '10:00')).toBe(true);
        expect(time.matchesTime({ hour: '*', minute: '*' }, '23:59')).toBe(true);
        expect(time.matchesTime({ hour: 10, minute: '*' }, '10:30')).toBe(true);
        expect(time.matchesTime({ hour: 10, minute: '*' }, '11:00')).toBe(false);
    });

    it('should match startsWith wildcard for hours', () => {
        expect(time.matchesTime({ hour: { startsWith: 1 }, minute: 0 }, '10:00')).toBe(true);
        expect(time.matchesTime({ hour: { startsWith: 2 }, minute: 0 }, '20:00')).toBe(true);
        expect(time.matchesTime({ hour: { startsWith: 1 }, minute: 0 }, '11:00')).toBe(true);
        expect(time.matchesTime({ hour: { startsWith: 1 }, minute: 0 }, '20:00')).toBe(false);
    });

    it('should match startsWith wildcard for minutes', () => {
        expect(time.matchesTime({ hour: 10, minute: { startsWith: 5 } }, '10:50')).toBe(true);
        expect(time.matchesTime({ hour: 10, minute: { startsWith: 5 } }, '10:51')).toBe(true);
        expect(time.matchesTime({ hour: 10, minute: { startsWith: 5 } }, '10:58')).toBe(true);
        expect(time.matchesTime({ hour: 10, minute: { startsWith: 5 } }, '10:45')).toBe(false);
    });

    it('should match endsWith wildcard for hours', () => {
        expect(time.matchesTime({ hour: { endsWith: 3 }, minute: 0 }, '03:00')).toBe(true);
        expect(time.matchesTime({ hour: { endsWith: 3 }, minute: 0 }, '13:00')).toBe(true);
        expect(time.matchesTime({ hour: { endsWith: 3 }, minute: 0 }, '23:00')).toBe(true);
        expect(time.matchesTime({ hour: { endsWith: 3 }, minute: 0 }, '12:00')).toBe(false);
    });

    it('should match endsWith wildcard for minutes', () => {
        expect(time.matchesTime({ hour: 10, minute: { endsWith: 5 } }, '10:05')).toBe(true);
        expect(time.matchesTime({ hour: 10, minute: { endsWith: 5 } }, '10:15')).toBe(true);
        expect(time.matchesTime({ hour: 10, minute: { endsWith: 5 } }, '10:25')).toBe(true);
        expect(time.matchesTime({ hour: 10, minute: { endsWith: 5 } }, '10:30')).toBe(false);
    });

    it('should return false for malformed TimeField objects', () => {
        const parsed = {
            hour: { foo: 1 } as any, // invalid field object 
            minute: 0
        };
        expect(time.matchesTime(parsed, '10:00')).toBe(false);
    });


});

describe('parseWildcardTime', () => {
    it('should parse exact times', () => {
        expect(time.parseWildcardTime('10:00')).toEqual('10:00');
        expect(time.parseWildcardTime('00:05')).toEqual('00:05');
    });

    it('should parse "*" wildcards', () => {
        expect(time.parseWildcardTime('*:00')).toEqual({ hour: '*', minute: 0 });
        expect(time.parseWildcardTime('10:*')).toEqual({ hour: 10, minute: '*' });
        expect(time.parseWildcardTime('*:*')).toEqual({ hour: '*', minute: '*' });
    });

    it('should parse startsWith wildcards', () => {
        expect(time.parseWildcardTime('1*:00')).toEqual({ hour: { startsWith: 1 }, minute: 0 });
        expect(time.parseWildcardTime('2*:5*')).toEqual({
            hour: { startsWith: 2 },
            minute: { startsWith: 5 }
        });
    });

    it('should parse endsWith wildcards', () => {
        expect(time.parseWildcardTime('*0:5*')).toEqual({
            hour: { endsWith: 0 },
            minute: { startsWith: 5 }
        });
        expect(time.parseWildcardTime('*3:*9')).toEqual({
            hour: { endsWith: 3 },
            minute: { endsWith: 9 }
        });
    });

    it('should return null for invalid input', () => {
        expect(time.parseWildcardTime('24:00')).toBeNull(); // invalid hour
        expect(time.parseWildcardTime('12:60')).toBeNull(); // invalid minute
        expect(time.parseWildcardTime('abc')).toBeNull();   // no colon
        expect(time.parseWildcardTime('1x:00')).toBeNull(); // invalid format
    });

    it('should return null when minute is numeric but not exactly 2 digits', () => {
        expect(time.parseWildcardTime('10:5')).toBeNull();
        expect(time.parseWildcardTime('10:7')).toBeNull();
        expect(time.parseWildcardTime('10:123')).toBeNull();
    });

});
