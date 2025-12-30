'use strict';

import Homey from 'homey';
import { matchesTime, isCurrentTimeBetween, isEarlierThan, isLaterThan, convertDecimalToHHmm, convertHToHHmm, convertHmmToHHmm, parseWildcardTime, ParsedTime } from './lib/time';
import { BL } from 'betterlogiclibrary';

class Timey extends Homey.App {

  previousTime = '';
  currentTime = '';
  timeZone: string = '';
  formatter: Intl.DateTimeFormat | null = null;

  HmmRegEx = new RegExp(/^(?:[01]?[0-9]|2[0-3]):[0-5][0-9]$/);
  HdecimalRegEx = new RegExp(/^(?:[01]?[0-9]|2[0-3])\.[0-9]+$/);
  HRegEx = new RegExp(/^(0?[0-9]|1[0-9]|2[0-3])$/);


  /**
   * onInit is called when the app is initialized.
   */
  async onInit() {
    await this.initFlows();
    await BL.init({ homey: this.homey });
    this.timeZone = await this.homey.clock.getTimezone();
    this.formatter = new Intl.DateTimeFormat([], {
      timeZone: this.timeZone,
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23' // Homeys' example with '12hour: false' uses 24 for midnight
    });
    this.log('Timey has been initialized');
    this.homey.setInterval(() => {
      this.tick();
    }, 1000);
  }

  async validateAndGetTime(timestamp: string): Promise<ParsedTime | null> {
    timestamp = timestamp.trim();
    if (timestamp.startsWith('{[') && timestamp.endsWith(']}')) timestamp = await BL.decode(timestamp);

    const wildcard = parseWildcardTime(timestamp);
    if (wildcard !== null) return wildcard;
    if (timestamp.includes(':') && this.HmmRegEx.test(timestamp)) return convertHmmToHHmm(timestamp);
    if (timestamp.includes('.') && this.HdecimalRegEx.test(timestamp)) return convertDecimalToHHmm(timestamp);
    if (this.HRegEx.test(timestamp)) return convertHToHHmm(timestamp);
    return null;
  }

  async initFlows() {
    this.homey.flow.getConditionCard('time-is-earlier-than').registerRunListener(async (args, _state) => {
      const validatedTime = await this.validateAndGetTime(args.Time.toString());
      if (validatedTime === null) {
        this.error(`Incorrect format '${args.Time}' in condition flow card: 'time-is-earlier-than'`);
        throw this.homey.__("wrong-format", { input: args.Time });
      }

      if (typeof validatedTime !== 'string') {
        this.error(`Wildcard not allowed in condition flow card: 'time-is-earlier-than'`);
        throw this.homey.__("wildcard-not-allowed");
      }
      const result = isEarlierThan(validatedTime, this.currentTime);
      this.log(`Returning ${result} in time-is-earlier-than flow with time ${args.Time} (${validatedTime}) and the time is now ${this.currentTime}`);
      return result;
    })

    this.homey.flow.getConditionCard('timestamp-is-earlier-than').registerRunListener(async (args, _state) => {
      const validatedTime1 = await this.validateAndGetTime(args.Time1.toString());
      const validatedTime2 = await this.validateAndGetTime(args.Time2.toString());
      if (validatedTime1 === null || validatedTime2 === null) {
        const wrong = !validatedTime1 ? args.Time1 : args.Time2;
        this.error(`Incorrect format '${wrong}' in condition flow card: 'timestamp-is-earlier-than'`);
        throw this.homey.__("wrong-format", { input: wrong });
      }

      if (typeof validatedTime1 !== 'string') {
        this.error(`Wildcard not allowed for '${args.Time1}' in condition flow card: 'timestamp-is-earlier-than'`);
        throw this.homey.__("wildcard-not-allowed");
      }

      if (typeof validatedTime2 !== 'string') {
        this.error(`Wildcard not allowed for '${args.Time2}' in condition flow card: 'timestamp-is-earlier-than'`);
        throw this.homey.__("wildcard-not-allowed");
      }

      const result = isEarlierThan(validatedTime2, validatedTime1);
      this.log(`Returning ${result} in timestamp-is-earlier-than flow with time1 ${args.Time1}(${validatedTime1}), time2 ${args.Time2} (${validatedTime2})`);
      return result;
    })

    this.homey.flow.getConditionCard('timestamp-is-later-than').registerRunListener(async (args, _state) => {
      const validatedTime1 = await this.validateAndGetTime(args.Time1.toString());
      const validatedTime2 = await this.validateAndGetTime(args.Time2.toString());
      if (validatedTime1 === null || validatedTime2 === null) {
        const wrong = !validatedTime1 ? args.Time1 : args.Time2;
        this.error(`Incorrect format '${wrong}' in condition flow card: 'timestamp-is-later-than'`);
        throw this.homey.__("wrong-format", { input: wrong });
      }

      if (typeof validatedTime1 !== 'string') {
        this.error(`Wildcard not allowed for '${args.Time1}' in condition flow card: 'timestamp-is-later-than'`);
        throw this.homey.__("wildcard-not-allowed");
      }

      if (typeof validatedTime2 !== 'string') {
        this.error(`Wildcard not allowed for '${args.Time2}' in condition flow card: 'timestamp-is-later-than'`);
        throw this.homey.__("wildcard-not-allowed");
      }

      const result = isLaterThan(validatedTime2, validatedTime1);
      this.log(`Returning ${result} in timestamp-is-later-than flow with time1 ${args.Time1}(${validatedTime1}), time2 ${args.Time2} (${validatedTime2})`);
      return result;
    })

    this.homey.flow.getConditionCard('time-is-later-than').registerRunListener(async (args, _state) => {
      const validatedTime = await this.validateAndGetTime(args.Time.toString());
      if (validatedTime === null) {
        this.error(`Incorrect format '${args.Time}' in condition flow card: 'time-is-later-than'`);
        throw this.homey.__("wrong-format", { input: args.Time });
      }

      if (typeof validatedTime !== 'string') {
        this.error(`Wildcard not allowed in condition flow card: 'time-is-later-than'`);
        throw this.homey.__("wildcard-not-allowed");
      }

      const result = isLaterThan(validatedTime, this.currentTime);
      this.log(`Returning ${result} in time-is-later-than flow with time ${args.Time} (${validatedTime}) and the time is now ${this.currentTime}`);
      return result;
    })

    this.homey.flow.getConditionCard('time-is-between').registerRunListener(async (args, _state) => {
      const validatedTime1 = await this.validateAndGetTime(args.Time1.toString());
      const validatedTime2 = await this.validateAndGetTime(args.Time2.toString());
      if (validatedTime1 === null || validatedTime2 === null) {
        const wrong = !validatedTime1 ? args.Time1 : args.Time2;
        this.error(`Incorrect format '${wrong}' in condition flow card: 'time-is-between'`);
        throw this.homey.__("wrong-format", { input: wrong });
      }

      if (typeof validatedTime1 !== 'string') {
        this.error(`Wildcard not allowed for '${args.Time1}' in condition flow card: 'time-is-between'`);
        throw this.homey.__("wildcard-not-allowed");
      }

      if (typeof validatedTime2 !== 'string') {
        this.error(`Wildcard not allowed for '${args.Time2}' in condition flow card: 'time-is-between'`);
        throw this.homey.__("wildcard-not-allowed");
      }


      const result = isCurrentTimeBetween(validatedTime1, validatedTime2, this.currentTime);
      this.log(`Returning ${result} in time-is-between flow with time1 ${args.Time1}(${validatedTime1}), time2 ${args.Time2} (${validatedTime2}) and the time is now ${this.currentTime}`);
      return result;
    })

    this.homey.flow.getTriggerCard('time-is').registerRunListener(async (args, _state) => {
      const validatedTime = await this.validateAndGetTime(args.Time.toString());
      if (validatedTime === null) {
        this.error(`Incorrect format '${args.Time}' in trigger flow card: 'time-is'`);
        return false;
      }
      if (matchesTime(validatedTime, this.currentTime)) this.log(`Triggering time-is flow with time ${args.Time} (${JSON.stringify(validatedTime)}) since the time is now ${this.currentTime}`);
      return matchesTime(validatedTime, this.currentTime);
    });
  }

  tick() {
    if (this.formatter !== null) {
      const timeParts = this.formatter.formatToParts(new Date()); // Always UTC
      const hour = timeParts.find(part => part.type === 'hour')?.value;
      const minute = timeParts.find(part => part.type === 'minute')?.value;
      this.currentTime = `${hour}:${minute}`;
      if (this.currentTime !== this.previousTime) {
        this.homey.flow.getTriggerCard('time-is')
          .trigger()
          .catch(this.error);
      }
      this.previousTime = this.currentTime;
    }
  }
}

module.exports = Timey;
export default Timey;
