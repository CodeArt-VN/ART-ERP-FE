/**
 * Keyword / center filters clip bookings only — halls always stay.
 * Run: npx tsx scripts/hall-booking-keyword-test.ts
 */
import { applyKeywordFilter, matchBookingKeyword } from '../src/app/pages/CRM/hall-booking/hall-booking-filter.util';

let failed = 0;
function assert(cond: boolean, msg: string) {
	if (!cond) {
		failed++;
		console.error('FAIL:', msg);
	} else {
		console.log('OK:', msg);
	}
}

const halls = [
	{ Id: 1, Name: 'Ruby', Code: 'R1' },
	{ Id: 3, Name: 'Amber', Code: 'A1' },
];
const lines = [{ Id: 21, IDParent: 1, Name: 'Line 1' }];
const bookings = [
	{ Id: 100, IDHall: 21, OpportunityName: 'Chị Ánh Linh', HallName: 'Ruby' },
	{ Id: 101, IDHall: 3, OpportunityName: 'A Thắng', HallName: 'Amber' },
];

assert(matchBookingKeyword(bookings[0], 'ánh linh'), 'deal name matches');
assert(!matchBookingKeyword(bookings[0], 'ruby'), 'hall name does not match booking keyword');

const byHall = applyKeywordFilter(halls, lines, bookings, 'amber');
assert(byHall.halls.map((h) => h.Id).join() === '1,3', 'hall keyword keeps all halls');
assert(byHall.bookings.length === 0, 'hall keyword → no bookings');

const byDeal = applyKeywordFilter(halls, lines, bookings, 'ánh linh');
assert(byDeal.bookings.map((b) => b.Id).join() === '100', 'deal keyword keeps booking');
assert(byDeal.halls.map((h) => h.Id).join() === '1,3', 'deal keyword keeps all halls');

if (failed) {
	console.error(`\n${failed} failed`);
	process.exit(1);
}
console.log('\nAll passed');
