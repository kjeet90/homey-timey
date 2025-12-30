# Timey

A Homey app for using text variables in time flow cards with a 24-hour format: 'H:mm', 'H.decimal' or 'H'. This will enable the option to change the time in one place and it will update across all your flows.

00:00 is the earliest timestamp
23:59 is the latest timestamp

# Formats

Three formats are accepted.

## 1. Exact time (HH:mm)
- 00:00
- 01:05
- 12:30
- 23:59


**Notes:** Minutes must be two digits (strict). Hours may be 1 or 2 digits (0–23).

This format also accepts [wildcard](#wildcards)

## 2. Decimal hours (H.decimal)
- 7.5 → 07:30
- 12.25 → 12:15

## 3. Single hours (H)
- 2 → 02:00
- 14 → 14:00

## Invalid formats

### Single-digit minutes
- 23:3
- 0:5
- 12:7

**Notes:** Minutes must be two digits unless a [wildcard](#wildcards) is used.

### Invalid hour or minute numbers
- 24:00 → hour too high
- 12:60 → minute too high
- -1:00 → negative hour
- 12:-5 → negative minute

### Invalid wildcard usage
- `*:*1*` → ❌ mixed wildcard in one field
- `**:*` → ❌ double `*` in a field
- `20:4**` → ❌ double `*` in minutes

# Wildcards
Wildcards can only be used in the [Exact time HH:mm](#1-exact-time-hhmm) format

## Full wildcard (*:*)
- `*:*` → every hour and every minute

**Notes:** Colon is mandatory; both hour and minute are required.

## Hour wildcard (*) only
- `*:00` → every hour at minute 00
- `*:30` → every hour at minute 30
- `*:45` → every hour at minute 45

## Minute wildcard (*) only
- `12:*` → hour 12, every minute
- `1*:*` → hours 10–19, every minute
- `2*:*` → hours 20–23, every minute

## Prefix wildcard (n*)
- `1*:00` → hours 10–19, minute 00
- `2*:30` → hours 20–23, minute 30
- `20:4*` → hour 20, minutes 40–49

## Suffix wildcard (*n)
- `*1:30` → hour ends with 1 (1, 11, 21), minute 30
- `2*:*0` → hours 20–23, minutes ending with 0 → 20:00, 20:10 … 23:50
- `*:*5` → every hour, minutes ending in 5 → 00:05, 01:05 … 23:55

**Notes:** Both hour and minute can have prefix or suffix wildcards, but a single field cannot have both (e.g., `*1*` is invalid).


# Expressions

You can use expressions to set the timestamp. You have two options, BLL or Homeys built in logic, but the result of the expressions needs to match the valid timestamps as mentioned above.

## Better Logic Library
You need to first have the Better Logic Library (BLL) installed: [Homey App Store](https://homey.app/en-us/app/net.i-dev.betterlogic/Better-Logic-Library/)

Then wrap your expressions with brackets like this: `{[ expression ]}` and the result must match one of the valid formats mentioned above

Read more about BLL here: [Community Topic](https://community.homey.app/t/app-pro-better-logic-library-for-users/71876)

## Homeys built in logic

Use Homeys built in expression brackets: `{{ expression }}`

# Changelog

## 1.5.0
* Added wildcard support

## 1.4.1
### Bugfix
* Fixed issue where decimal to timestamp would sometimes be incorrect

## 1.4.0
### Feature
* Added time1 is earlier/later than time2 flow cards. 
### Bugfix
* Fixed wording in existing earlier/later flow cards

## 1.3.0
### Feature
* Added support for BetterLogicLibrary

## 1.2.0
### Feature
* Added support 'H' format

## 1.1.1
* Bugfixes

## 1.1.0

### Feature
* Added support for 'H.decimal' format

## 1.0.1

* Updated app description

## 1.0.0

* Initial version
