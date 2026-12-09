/**
 * Hall-booking list commands: Cancel Ids + matrix intersection (PageBase style).
 * Run: npx tsx scripts/hall-booking-list-commands-test.ts
 */
import { toolbarCommandRules } from '../src/app/services/static/toolbar-command-rules';
import { canonicalizeHallBookingStatus, hallBookingStatusesForCommand } from '../src/app/pages/CRM/hall-booking/hall-booking.util';

let failed = 0;
function assert(cond: boolean, msg: string) {
	if (!cond) {
		failed++;
		console.error('FAIL:', msg);
	} else {
		console.log('OK:', msg);
	}
}

/** Mirrors CRM_HallBookingService.cancel Id extraction. */
function cancelIds(items: any) {
	const list = Array.isArray(items) ? items : items ? [items] : [];
	return list.map((i) => Number(i?.Id ?? i)).filter((id) => Number.isFinite(id) && id > 0);
}

/** Mirrors PageBase.showCommandBySelectedRows intersection. */
function commonShowButtons(statuses: string[]) {
	const rules = (toolbarCommandRules.getRules('CRM_HallBooking') || []).filter((r: any) => statuses.includes(r.Status));
	if (!rules.length) return [] as string[];
	return rules.reduce(
		(acc: string[], rule: any) => acc.filter((btn) => (rule.ShowBtns || []).includes(btn)),
		[...(rules[0].ShowBtns || [])]
	);
}

assert(JSON.stringify(cancelIds([{ Id: 1 }, { Id: 2 }])) === JSON.stringify([1, 2]), 'cancel Ids from rows');
assert(JSON.stringify(cancelIds({ Id: 9 })) === JSON.stringify([9]), 'cancel Id from single');
assert(cancelIds([]).length === 0, 'cancel empty');

assert(canonicalizeHallBookingStatus('Cancelled') === 'Canceled', 'legacy Cancelled → Canceled');

const hold = commonShowButtons(['Hold']);
assert(hold.includes('ShowSubmit') === hallBookingStatusesForCommand('Submit').includes('Hold'), 'Hold ShowSubmit');
assert(hold.includes('ShowCancel') === hallBookingStatusesForCommand('Cancel').includes('Hold'), 'Hold ShowCancel');
assert(hold.includes('ShowDelete') === hallBookingStatusesForCommand('Delete').includes('Hold'), 'Hold ShowDelete');
assert(!hold.includes('ShowApprove'), 'Hold no Approve');

const submitted = commonShowButtons(['Submitted']);
assert(submitted.includes('ShowApprove') === hallBookingStatusesForCommand('Approve').includes('Submitted'), 'Submitted Approve');
assert(submitted.includes('ShowCancel') === hallBookingStatusesForCommand('Cancel').includes('Submitted'), 'Submitted Cancel');
assert(!submitted.includes('ShowSubmit'), 'Submitted no Submit');
assert(!submitted.includes('ShowDelete'), 'Submitted no Delete');

const mixed = commonShowButtons(['Hold', 'Submitted']);
assert(JSON.stringify(mixed) === JSON.stringify(['ShowCancel']), 'Hold∩Submitted → Cancel only');

/** After soft-delete: normalize Id so string/number selection still drops the row. */
function dropDeleted(all: any[], selected: any[]) {
	const idSet = new Set(selected.map((s) => Number(s?.Id)).filter((id) => Number.isFinite(id) && id > 0));
	return all.filter((b) => !idSet.has(Number(b?.Id)));
}
assert(
	JSON.stringify(dropDeleted([{ Id: 1 }, { Id: 2 }], [{ Id: '1' }]).map((b) => b.Id)) === JSON.stringify([2]),
	'delete drops row when selected Id is string'
);

if (failed) {
	console.error(`\n${failed} failed`);
	process.exit(1);
}
console.log('\nAll passed');
