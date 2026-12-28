// Runs the built node against a fake Apify API. npm test
import assert from 'node:assert';
import { createRequire } from 'node:module';
const { Rowfeed, toList } = createRequire(import.meta.url)('./dist/nodes/Rowfeed/Rowfeed.node.js');

async function run(params, status = 'SUCCEEDED', rows = [{ title: 'x' }]) {
	let input;
	const ctx = {
		getInputData: () => [{ json: {} }],
		getNodeParameter: (name, _i, fallback) => params[name] ?? fallback ?? '',
		getNode: () => ({ name: 'Rowfeed' }),
		continueOnFail: () => false,
		helpers: { httpRequestWithAuthentication: async (_cred, o) => {
			if (o.method === 'POST') { input = o.body; return { data: { id: 'r1', status, statusMessage: 'budget reached', defaultDatasetId: 'd1' } }; }
			return rows;
		} },
	};
	const [out] = await new Rowfeed().execute.call(ctx);
	return { input, out };
}

assert.deepEqual(toList('Eiffel Tower, Paris\nKatz, New York', 'places'), ['Eiffel Tower, Paris', 'Katz, New York']);
assert.deepEqual(toList('shoes, red\r\n boots ', 'keywords'), ['shoes, red', 'boots']);
assert.deepEqual(toList('dentist in Austin, TX', 'searches'), ['dentist in Austin TX']);
assert.deepEqual(toList('a.com, b.com\nc.com', 'domains'), ['a.com', 'b.com', 'c.com']);

let r = await run({ operation: 'googleMaps', list: 'plumber', location: 'Berlin' });
assert.deepEqual(r.input, { searches: ['plumber'], location: 'Berlin' });
r = await run({ operation: 'googleMaps', list: 'plumber' }); // a workflow saved with 0.1.4 has no location
assert.equal(r.input.location, 'United States');
r = await run({ operation: 'googleReviews', list: 'Eiffel Tower, Paris' });
assert.deepEqual(r.input, { places: ['Eiffel Tower, Paris'] });
assert.equal(r.out[0].json.rowfeed_warning, undefined);
for (const status of ['TIMED-OUT', 'ABORTED', 'FAILED']) {
	r = await run({ operation: 'backlinks', list: 'a.com' }, status);
	assert.ok(r.out.length === 1 && r.out[0].json.title === 'x' && r.out[0].json.rowfeed_warning.includes(status));
}
await assert.rejects(run({ operation: 'backlinks', list: 'a.com' }, 'FAILED', []), /Run FAILED: budget reached/);
console.log('OK test');
