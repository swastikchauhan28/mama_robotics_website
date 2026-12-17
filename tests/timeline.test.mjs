import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { clockAt, minuteAt, followScroll } from '../source/src/timeline.mjs';

test('a wheel step eases toward its target and settles exactly after reversing', () => {
  let position = followScroll(1000, 1120, 1 / 60, 720);
  assert.ok(position > 1000 && position < 1120);
  for (let i = 0; i < 90; i++) {
    const next = followScroll(position, 900, 1 / 60, 720);
    assert.ok(next >= 900 && next <= position);
    position = next;
  }
  assert.equal(position, 900);
});

test('film easing uses elapsed time and bounds its distance from the page', () => {
  function afterFrames(rate) {
    let position = 1000;
    for (let i = 0; i < rate / 10; i++) position = followScroll(position, 1060, 1 / rate, 720);
    return position;
  }
  assert.ok(Math.abs(afterFrames(60) - afterFrames(120)) < 1e-8);
  // A flick eases from the current view instead of jumping most of the way in one frame.
  const flick = followScroll(1000, 1600, 1 / 60, 720);
  assert.ok(flick > 1000 && flick < 1120);
  assert.ok(1600 - flick <= 720 * .75 + 1e-8);
  assert.equal(followScroll(1000, 9000, 1 / 60, 720), 9000);
  assert.equal(followScroll(1000, 1080, .25, 720), 1080);
});

test('the hero separates the previous midnight from the next midnight', () => {
  const expected = [
    [-10, '12:00 AM'], [0, '12:00 AM'], [6090, '10:09 AM'], [6100, '10:10 AM'],
    [6110, '10:11 AM'], [7200, '12:00 PM'], [14390, '11:59 PM'],
    [14400, '12:00 AM'], [14410, '12:00 AM'],
  ];
  for (const [y, time] of expected) {
    assert.equal(clockAt(minuteAt(y, 6100, 14400)).label, time);
  }
  assert.equal(clockAt(1440).datetime, '00:00');
});

test('both directions can reach every minute across different layouts', () => {
  for (const [hero, end] of [[6100, 14400], [7101.5, 25177.2], [800, 3800]]) {
    let previous = 0;
    const minutes = [];
    for (let y = 0; y <= Math.ceil(end); y++) {
      const current = minuteAt(y, hero, end);
      assert.ok(current === previous || current === previous + 1);
      minutes.push(current);
      previous = current;
    }
    assert.equal(new Set(minutes).size, 1441);
    for (let y = minutes.length - 1; y >= 0; y--) {
      assert.equal(minuteAt(y, hero, end), minutes[y]);
    }
    assert.equal(minuteAt(hero, hero, end), 610);
  }
});

test('scrolling up encounters exactly the four requested past chapters', () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  const sections = [...html.matchAll(/<section\b[^>]*\bid="([^"]+)"/g)].map(match => match[1]);
  assert.ok(sections.includes('top'));
  assert.deepEqual(sections.slice(0, sections.indexOf('top')).reverse(), ['reach', 'story', 'spray', 'people']);
});
